export default async () => {
  const getEnv = (key: string) => globalThis.Netlify?.env?.get?.(key) || "";
  const anonKey = getEnv("SUPABASE_ANON_KEY");

  try {
    const encodedPayload = (anonKey.split(".")[1] || "").replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(encodedPayload));
    if (payload.role === "service_role") {
      return new Response(JSON.stringify({ error: "SUPABASE_ANON_KEY no puede ser service_role." }), {
        status: 500,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "no-store",
        },
      });
    }
  } catch {
    // Supabase anon keys are JWTs today; if that changes, avoid blocking startup.
  }

  const config = {
    supabaseUrl: getEnv("SUPABASE_URL"),
    supabaseAnonKey: anonKey,
    appEnv: getEnv("APP_ENV") || "production",
  };

  return new Response(JSON.stringify(config), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
};

export const config = {
  path: "/api/public-config",
};
