type AuthRequest = {
  action?: "signup" | "confirm-email";
  email?: string;
  password?: string;
  name?: string;
};

const jsonHeaders = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

const getEnv = (key: string) => globalThis.Netlify?.env?.get?.(key) || "";

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: jsonHeaders });
}

function normalizeEmail(email = "") {
  return email.trim().toLowerCase();
}

function adminHeaders(serviceRoleKey: string) {
  return {
    apikey: serviceRoleKey,
    authorization: `Bearer ${serviceRoleKey}`,
    "content-type": "application/json",
  };
}

async function supabaseFetch(path: string, init: RequestInit = {}) {
  const supabaseUrl = getEnv("SUPABASE_URL");
  const serviceRoleKey = getEnv("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en Netlify.");
  }

  return fetch(`${supabaseUrl}${path}`, {
    ...init,
    headers: {
      ...adminHeaders(serviceRoleKey),
      ...(init.headers || {}),
    },
  });
}

async function parseError(response: Response) {
  const data = await response.json().catch(() => ({}));
  return String(data.msg || data.message || data.error_description || data.error || "No se pudo completar la accion.");
}

async function findUserByEmail(email: string) {
  const response = await supabaseFetch("/auth/v1/admin/users?page=1&per_page=1000");
  if (!response.ok) throw new Error(await parseError(response));
  const data = await response.json();
  const users = Array.isArray(data?.users) ? data.users : [];
  return users.find((user: { email?: string }) => normalizeEmail(user.email) === email);
}

async function confirmExistingUser(email: string, name?: string) {
  const user = await findUserByEmail(email);
  if (!user?.id) throw new Error("No encontramos esa cuenta en Supabase.");

  const metadata = {
    ...(user.user_metadata || {}),
    name: name || user.user_metadata?.name || email.split("@")[0],
    role: user.user_metadata?.role || "admin",
  };

  const response = await supabaseFetch(`/auth/v1/admin/users/${user.id}`, {
    method: "PATCH",
    body: JSON.stringify({
      email_confirm: true,
      user_metadata: metadata,
    }),
  });

  if (!response.ok) throw new Error(await parseError(response));
  const updated = await response.json();
  await upsertPublicUser(updated, metadata.name);
  return updated;
}

async function upsertPublicUser(user: { id?: string; email?: string }, name: string) {
  if (!user.id || !user.email) return;
  const response = await supabaseFetch("/rest/v1/users?on_conflict=id", {
    method: "POST",
    headers: { prefer: "resolution=merge-duplicates" },
    body: JSON.stringify({
      id: user.id,
      name,
      email: normalizeEmail(user.email),
      role: "admin",
      plan: "basico",
      created_by: user.id,
      updated_by: user.id,
    }),
  });

  if (!response.ok) throw new Error(await parseError(response));
}

async function createConfirmedUser(email: string, password: string, name: string) {
  const response = await supabaseFetch("/auth/v1/admin/users", {
    method: "POST",
    body: JSON.stringify({
      email,
      password,
      email_confirm: true,
      user_metadata: { name, role: "admin" },
    }),
  });

  if (response.ok) {
    const user = await response.json();
    await upsertPublicUser(user, name);
    return user;
  }

  const message = await parseError(response);
  if (message.toLowerCase().includes("already") || message.toLowerCase().includes("registered")) {
    return confirmExistingUser(email, name);
  }

  throw new Error(message);
}

export default async (request: Request) => {
  if (request.method !== "POST") return json({ error: "Metodo no permitido." }, 405);

  try {
    const body = (await request.json()) as AuthRequest;
    const email = normalizeEmail(body.email);
    const name = String(body.name || email.split("@")[0] || "Usuario").trim().slice(0, 120);

    if (!email || !email.includes("@")) return json({ error: "Email invalido." }, 400);

    if (body.action === "confirm-email") {
      const user = await confirmExistingUser(email, name);
      return json({ ok: true, user: { id: user.id, email: user.email } });
    }

    if (body.action === "signup") {
      const password = String(body.password || "");
      if (password.length < 8) return json({ error: "La contrasena debe tener al menos 8 caracteres." }, 400);
      const user = await createConfirmedUser(email, password, name);
      return json({ ok: true, user: { id: user.id, email: user.email } });
    }

    return json({ error: "Accion no soportada." }, 400);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "No se pudo completar la accion." }, 500);
  }
};

export const config = {
  path: "/api/auth/admin",
};
