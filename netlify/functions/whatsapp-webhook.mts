import crypto from "node:crypto";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  },
});

const text = (body: string, status = 200) => new Response(body, {
  status,
  headers: {
    "content-type": "text/plain; charset=utf-8",
    "cache-control": "no-store",
  },
});

function env(key: string) {
  return globalThis.Netlify?.env?.get?.(key) || "";
}

function supabaseHeaders() {
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  return {
    apikey: key,
    authorization: `Bearer ${key}`,
    "content-type": "application/json",
  };
}

function supabaseReady() {
  return Boolean(env("SUPABASE_URL") && env("SUPABASE_SERVICE_ROLE_KEY"));
}

async function supabaseRequest(path: string, options: RequestInit = {}) {
  const response = await fetch(`${env("SUPABASE_URL").replace(/\/$/, "")}/rest/v1/${path}`, {
    ...options,
    headers: {
      ...supabaseHeaders(),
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

function timingSafeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

async function verifyMetaSignature(request: Request, rawBody: string) {
  const appSecret = env("WHATSAPP_APP_SECRET");
  if (!appSecret) return false;

  const signature = request.headers.get("x-hub-signature-256") || "";
  const expected = `sha256=${crypto.createHmac("sha256", appSecret).update(rawBody).digest("hex")}`;
  return timingSafeEqual(signature, expected);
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

type IncomingMessage = {
  phoneNumberId: string;
  contactPhone: string;
  contactName: string;
  messageId: string;
  messageType: string;
  text: string;
  payload: unknown;
};

function extractIncomingMessages(payload: any): IncomingMessage[] {
  const messages: IncomingMessage[] = [];
  for (const entry of payload?.entry || []) {
    for (const change of entry?.changes || []) {
      const value = change?.value || {};
      const phoneNumberId = value?.metadata?.phone_number_id;
      const contactsByPhone = new Map<string, string>();
      for (const contact of value?.contacts || []) {
        contactsByPhone.set(contact?.wa_id, contact?.profile?.name || "Cliente WhatsApp");
      }
      for (const message of value?.messages || []) {
        if (!phoneNumberId || !message?.from || !message?.id) continue;
        const textValue = message?.text?.body || message?.button?.text || message?.interactive?.button_reply?.title || `[${message?.type || "mensaje"}]`;
        messages.push({
          phoneNumberId,
          contactPhone: message.from,
          contactName: contactsByPhone.get(message.from) || "Cliente WhatsApp",
          messageId: message.id,
          messageType: message.type || "unknown",
          text: textValue,
          payload: message,
        });
      }
    }
  }
  return messages;
}

async function storeIncomingMessage(message: IncomingMessage, fullPayload: unknown) {
  const connections = await supabaseRequest(
    `whatsapp_connections?phone_number_id=eq.${encodeURIComponent(message.phoneNumberId)}&status=eq.connected&select=id,user_id`,
  ) as Array<{ id: string; user_id: string }>;
  const connection = connections?.[0];
  if (!connection) return { stored: false, reason: "connection_not_found" };

  await supabaseRequest("whatsapp_webhook_events", {
    method: "POST",
    headers: { prefer: "return=minimal" },
    body: JSON.stringify({
      user_id: connection.user_id,
      whatsapp_connection_id: connection.id,
      provider_message_id: message.messageId,
      event_type: "message",
      payload: fullPayload,
      processed_at: new Date().toISOString(),
    }),
  });

  const existingClients = await supabaseRequest(
    `clients?user_id=eq.${connection.user_id}&phone=eq.${encodeURIComponent(message.contactPhone)}&select=id`,
  ) as Array<{ id: string }>;
  const state = inferMessageState(message.text);
  let clientId = existingClients?.[0]?.id;

  if (clientId) {
    await supabaseRequest(`clients?id=eq.${clientId}`, {
      method: "PATCH",
      headers: { prefer: "return=minimal" },
      body: JSON.stringify({
        status: state.status,
        interest_level: state.interest_level,
        whatsapp_contact_id: message.contactPhone,
        whatsapp_last_message_at: new Date().toISOString(),
        last_contact_date: new Date().toISOString().slice(0, 10),
      }),
    });
  } else {
    const created = await supabaseRequest("clients?select=id", {
      method: "POST",
      headers: { prefer: "return=representation" },
      body: JSON.stringify({
        user_id: connection.user_id,
        name: message.contactName,
        phone: message.contactPhone,
        source: "WhatsApp",
        product_interest: "Mensaje entrante WhatsApp",
        status: state.status,
        interest_level: state.interest_level,
        whatsapp_contact_id: message.contactPhone,
        whatsapp_last_message_at: new Date().toISOString(),
        first_contact_date: new Date().toISOString().slice(0, 10),
        last_contact_date: new Date().toISOString().slice(0, 10),
        notes: `Creado automaticamente desde WhatsApp. Etiqueta sugerida: ${state.tag}.`,
      }),
    }) as Array<{ id: string }>;
    clientId = created?.[0]?.id;
  }

  if (clientId) {
    await supabaseRequest("messages", {
      method: "POST",
      headers: { prefer: "return=minimal" },
      body: JSON.stringify({
        user_id: connection.user_id,
        client_id: clientId,
        whatsapp_message_id: message.messageId,
        direction: "in",
        text: message.text,
        read: false,
      }),
    });
  }

  await supabaseRequest(`whatsapp_connections?id=eq.${connection.id}`, {
    method: "PATCH",
    headers: { prefer: "return=minimal" },
    body: JSON.stringify({ last_webhook_at: new Date().toISOString(), error_message: null }),
  });

  return { stored: true, clientId };
}

export default async (request: Request) => {
  const url = new URL(request.url);

  if (request.method === "GET") {
    const mode = url.searchParams.get("hub.mode");
    const token = url.searchParams.get("hub.verify_token");
    const challenge = url.searchParams.get("hub.challenge") || "";

    if (mode === "subscribe" && token && token === env("WHATSAPP_VERIFY_TOKEN")) {
      return text(challenge);
    }

    return text("Verification failed", 403);
  }

  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  const rawBody = await request.text();
  const hasAppSecret = Boolean(env("WHATSAPP_APP_SECRET"));
  if (hasAppSecret && !(await verifyMetaSignature(request, rawBody))) {
    return json({ error: "Invalid signature" }, 401);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  if (!supabaseReady()) {
    return json({ received: true, source: "whatsapp", payloadStored: false, reason: "missing_service_role" });
  }

  try {
    const incomingMessages = extractIncomingMessages(payload);
    const results = [];
    for (const incoming of incomingMessages) {
      results.push(await storeIncomingMessage(incoming, payload));
    }
    return json({ received: true, source: "whatsapp", payloadStored: results.some((result) => result.stored), processed: results.length, results });
  } catch (error) {
    return json({ received: false, source: "whatsapp", error: error instanceof Error ? error.message : "Webhook processing failed" }, 500);
  }
};

export const config = {
  path: "/api/whatsapp/webhook",
};
