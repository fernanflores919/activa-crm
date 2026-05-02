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

  // Next step: persist the event with a Supabase service-role key available only
  // to this function, then upsert clients/messages by phone_number_id.
  return json({ received: true, source: "whatsapp", payloadStored: false, payload });
};

export const config = {
  path: "/api/whatsapp/webhook",
};
