const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  },
});

function env(key: string) {
  return globalThis.Netlify?.env?.get?.(key) || "";
}

function supabaseUrl() {
  return env("SUPABASE_URL").replace(/\/$/, "");
}

function serviceRoleKey() {
  return env("SUPABASE_SERVICE_ROLE_KEY");
}

function serviceHeaders() {
  const key = serviceRoleKey();
  return {
    apikey: key,
    authorization: `Bearer ${key}`,
    "content-type": "application/json",
  };
}

async function supabaseRequest(path: string, options: RequestInit = {}) {
  const response = await fetch(`${supabaseUrl()}/rest/v1/${path}`, {
    ...options,
    headers: {
      ...serviceHeaders(),
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Supabase ${response.status}: ${body}`);
  }

  if (response.status === 204) return null;

  const body = await response.text();
  if (!body) return null;
  return JSON.parse(body);
}

async function getSessionUser(request: Request) {
  const token = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) throw new Error("Falta la sesion de ACTIVA.");

  const response = await fetch(`${supabaseUrl()}/auth/v1/user`, {
    headers: {
      apikey: serviceRoleKey(),
      authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("La sesion de ACTIVA no es valida.");
  return response.json() as Promise<{ id: string; email?: string }>;
}

function inferMessageState(textValue: string) {
  const value = textValue.toLowerCase();
  if (value.includes("precio") || value.includes("cuanto") || value.includes("cuánto") || value.includes("cuesta")) {
    return { status: "Interesado", interest_level: "Caliente", tag: "Pregunta de precio" };
  }
  if (value.includes("pago") || value.includes("sinpe") || value.includes("transfer")) {
    return { status: "Pendiente de pago", interest_level: "Caliente", tag: "Pago pendiente" };
  }
  if (value.includes("mayorista") || value.includes("paquete") || value.includes("varias")) {
    return { status: "Cotizado", interest_level: "Tibio", tag: "Mayorista" };
  }
  return { status: "Nuevo", interest_level: "Tibio", tag: "Nuevo WhatsApp" };
}

export default async (request: Request) => {
  if (request.method !== "POST") return json({ error: "Metodo no permitido." }, 405);

  try {
    if (!supabaseUrl() || !serviceRoleKey()) {
      return json({ error: "Faltan variables seguras de Supabase en Netlify." }, 500);
    }

    const user = await getSessionUser(request);
    const body = await request.json().catch(() => ({}));
    const text = String(body.text || "Hola, vi el anuncio. ¿Cuánto cuesta y cuándo entregan?").slice(0, 1000);
    const contactName = String(body.name || "Cliente prueba WhatsApp").slice(0, 120);
    const contactPhone = String(body.phone || `5067000${Math.floor(1000 + Math.random() * 8999)}`).replace(/\D/g, "");

    const connections = await supabaseRequest(
      `whatsapp_connections?user_id=eq.${user.id}&status=eq.connected&select=id,user_id,phone_number_id,business_account_id,display_phone_number&order=created_at.desc&limit=1`,
    ) as Array<{ id: string; user_id: string; phone_number_id: string }>;
    const connection = connections?.[0];
    if (!connection?.phone_number_id) {
      return json({ error: "Primero guardá la conexión de WhatsApp en ACTIVA." }, 400);
    }

    const now = new Date();
    const messageId = `wamid.test_${now.getTime()}`;
    const payload = {
      object: "whatsapp_business_account",
      entry: [{
        changes: [{
          field: "messages",
          value: {
            metadata: { phone_number_id: connection.phone_number_id },
            contacts: [{ wa_id: contactPhone, profile: { name: contactName } }],
            messages: [{ id: messageId, from: contactPhone, type: "text", text: { body: text }, timestamp: String(Math.floor(now.getTime() / 1000)) }],
          },
        }],
      }],
      simulated_by: "ACTIVA CRM",
    };

    await supabaseRequest("whatsapp_webhook_events", {
      method: "POST",
      headers: { prefer: "return=minimal" },
      body: JSON.stringify({
        user_id: user.id,
        whatsapp_connection_id: connection.id,
        provider_message_id: messageId,
        event_type: "message.test",
        payload,
        processed_at: now.toISOString(),
      }),
    });

    const state = inferMessageState(text);
    const existingClients = await supabaseRequest(
      `clients?user_id=eq.${user.id}&phone=eq.${contactPhone}&select=*`,
    ) as Array<Record<string, unknown>>;

    let client = existingClients?.[0];
    if (client?.id) {
      const updated = await supabaseRequest(`clients?id=eq.${client.id}&select=*`, {
        method: "PATCH",
        headers: { prefer: "return=representation" },
        body: JSON.stringify({
          status: state.status,
          interest_level: state.interest_level,
          whatsapp_contact_id: contactPhone,
          whatsapp_last_message_at: now.toISOString(),
          last_contact_date: now.toISOString().slice(0, 10),
        }),
      }) as Array<Record<string, unknown>>;
      client = updated?.[0] || client;
    } else {
      const created = await supabaseRequest("clients?select=*", {
        method: "POST",
        headers: { prefer: "return=representation" },
        body: JSON.stringify({
          user_id: user.id,
          name: contactName,
          phone: contactPhone,
          source: "WhatsApp",
          product_interest: "Mensaje entrante WhatsApp",
          status: state.status,
          interest_level: state.interest_level,
          whatsapp_contact_id: contactPhone,
          whatsapp_last_message_at: now.toISOString(),
          first_contact_date: now.toISOString().slice(0, 10),
          last_contact_date: now.toISOString().slice(0, 10),
          notes: `Creado por prueba controlada de WhatsApp. Etiqueta sugerida: ${state.tag}.`,
        }),
      }) as Array<Record<string, unknown>>;
      client = created?.[0];
    }

    const messages = await supabaseRequest("messages?select=*", {
      method: "POST",
      headers: { prefer: "return=representation" },
      body: JSON.stringify({
        user_id: user.id,
        client_id: client?.id,
        whatsapp_message_id: messageId,
        direction: "in",
        text,
        read: false,
      }),
    }) as Array<Record<string, unknown>>;

    await supabaseRequest(`whatsapp_connections?id=eq.${connection.id}`, {
      method: "PATCH",
      headers: { prefer: "return=minimal" },
      body: JSON.stringify({ last_webhook_at: now.toISOString(), error_message: null }),
    });

    return json({ ok: true, client, message: messages?.[0], connectionId: connection.id });
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "No se pudo probar WhatsApp." }, 500);
  }
};

export const config = {
  path: "/api/whatsapp/test-message",
};
