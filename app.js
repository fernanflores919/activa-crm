const STATUS = [
  "Nuevo",
  "En conversación",
  "Interesado",
  "Cotizado",
  "Pendiente de pago",
  "Vendido",
  "Perdido",
  "Recuperar después",
];

const INTEREST = ["Frío", "Tibio", "Caliente"];
const SOURCES = ["WhatsApp", "Facebook", "Instagram", "Referido", "Otro"];
const TAGS = [
  { id: "new-lead", label: "Nuevo lead", color: "blue" },
  { id: "hot-lead", label: "Cliente caliente", color: "green" },
  { id: "pending-payment", label: "Pendiente de pago", color: "orange" },
  { id: "wholesale", label: "Mayorista", color: "cyan" },
  { id: "no-response", label: "No respondió", color: "red" },
  { id: "repurchase", label: "Recompra", color: "green" },
  { id: "support", label: "Soporte", color: "blue" },
  { id: "delivery", label: "Envío pendiente", color: "orange" },
];

const PLANS = [
  { id: "basico", name: "Básico", monthly: 7, clientLimit: 100, productLimit: 25, limit: "100 clientes · 25 productos", features: ["CRM manual", "Etiquetas internas", "Plantillas ACTIVA", "Seguimientos", "Inventario básico"] },
  { id: "pro", name: "Pro", monthly: 15, clientLimit: Infinity, productLimit: 250, limit: "Clientes ilimitados · 250 productos", features: ["WhatsApp conectado", "Clientes automáticos", "Inbox ACTIVA", "Automatizaciones", "Inventario Pro"] },
  { id: "agencia", name: "Agencia", monthly: 39, clientLimit: Infinity, productLimit: 1000, limit: "Varias marcas · 1000 productos", features: ["Multiusuario", "Varios números", "Reportes por vendedor", "Roles", "Inventario por cuenta"] },
];

const PRO_FEATURES = ["WhatsApp API", "Creación automática", "Inbox ACTIVA", "Etiquetas WhatsApp", "Automatizaciones"];
const DEFAULT_BRAND = { name: "ACTIVA CRM", initial: "A", logo: "assets/activa-crm-logo.png" };
const DEFAULT_WHATSAPP_TEST = {
  phone_number_id: "1015481921658203",
  business_account_id: "837219002765330",
  display_phone_number: "+1 555 188 6040",
  business_name: "ACTIVA CRM prueba Meta",
};
const today = new Date();
today.setHours(12, 0, 0, 0);

const seedTemplates = [
  ["Primer contacto", "Primer contacto", "Cuando el cliente escribe por primera vez", "¡Hola! 😊 Gracias por escribirnos. Con gusto te ayudo. Para recomendarte la mejor opción, ¿estás buscando algo para uso personal o para comprar varias prendas?"],
  ["Cliente pregunta precio", "Precio al detalle o paquete", "Cuando pregunta cuánto cuesta", "Claro 😊 El precio depende del diseño y la cantidad. Te puedo pasar la opción al detalle o también precio por paquete si querés varias prendas. ¿Buscás solo una prenda o varias?"],
  ["Cliente dice está caro", "Trabajar valor sin presionar", "Cuando compara solo por precio", "Te entiendo completamente 😊 La diferencia está en que trabajamos prendas con buena tela, mejor ajuste y producción cuidada. Más que solo comprar una prenda, la idea es que te quede cómoda, bonita y que te dure. ¿Querés que te recomiende una opción más económica?"],
  ["Cliente pide catálogo", "Enviar catálogo con guía", "Cuando quiere ver opciones", "Claro 😊 Te paso las opciones disponibles. Para enviarte lo más parecido a lo que necesitás, ¿buscás algo para entrenar, uso diario o para revender?"],
  ["Cliente no responde", "Seguimiento amable", "Cuando quedó en silencio", "Hola 😊 Te escribo rapidito para saber si todavía querés que te ayude con la prenda que estabas viendo. Así te puedo confirmar disponibilidad y opciones."],
  ["Cliente interesado pero no paga", "Activar pago pendiente", "Cuando falta confirmar pago", "Perfecto 😊 Para dejar tu pedido activo, solo quedaría realizar el pago. Apenas me confirmés, lo pasamos a producción."],
  ["Cliente que compró", "Agradecimiento postventa", "Después de confirmar compra", "Gracias por tu compra 😊 Nos alegra mucho que confiaras en nosotros. Cualquier consulta con tu pedido, estoy por acá para ayudarte."],
  ["Cliente perdido", "Recuperar oportunidad", "Cuando no compró antes", "Hola 😊 Vi que teníamos pendiente ayudarte con tu pedido. Si todavía te interesa, puedo revisar disponibilidad y pasarte una opción que se ajuste mejor a lo que buscabas."],
  ["Cliente para recompra", "Nuevas opciones", "Para activar recompra", "Hola 😊 Espero que estés muy bien. Te escribo porque ya tenemos nuevas opciones disponibles y pensé que podrían gustarte. ¿Querés que te pase algunas recomendaciones?"],
  ["Cliente mayorista", "Mayorista", "Cuando quiere comprar varias prendas", "¡Excelente! 😊 Para compras por paquete manejamos mejores precios. Contame cuántas prendas te gustaría comprar y qué tipo de producto buscás para pasarte la opción más conveniente."],
];

const seedClients = [
  {
    id: crypto.randomUUID(), name: "María González", phone: "88881234", source: "Instagram",
    product_interest: "Leggings deportivos", status: "Pendiente de pago", interest_level: "Caliente",
    tag: "pending-payment",
    estimated_value: 60, first_contact_date: "2026-04-22", last_contact_date: "2026-04-28",
    next_follow_up_date: "2026-04-29", notes: "Quiere dos leggings negros talla M.",
    created_at: "2026-04-22T10:00:00", updated_at: "2026-04-28T15:30:00",
  },
  {
    id: crypto.randomUUID(), name: "Andrés Mora", phone: "70112233", source: "Facebook",
    product_interest: "Paquete mayorista", status: "Cotizado", interest_level: "Tibio",
    tag: "wholesale",
    estimated_value: 280, first_contact_date: "2026-04-20", last_contact_date: "2026-04-27",
    next_follow_up_date: "2026-04-30", notes: "Pidió precio para revender en Puntarenas.",
    created_at: "2026-04-20T09:00:00", updated_at: "2026-04-27T11:00:00",
  },
  {
    id: crypto.randomUUID(), name: "Sofía Ramírez", phone: "60998877", source: "WhatsApp",
    product_interest: "Blusa deportiva", status: "Vendido", interest_level: "Caliente",
    tag: "repurchase",
    estimated_value: 35, first_contact_date: "2026-04-24", last_contact_date: "2026-04-26",
    next_follow_up_date: "2026-05-10", notes: "Compró blusa blanca. Recomendar set nuevo.",
    created_at: "2026-04-24T13:00:00", updated_at: "2026-04-26T16:00:00",
  },
  {
    id: crypto.randomUUID(), name: "Carla Vega", phone: "89990011", source: "Referido",
    product_interest: "Shorts deportivos", status: "Recuperar después", interest_level: "Frío",
    tag: "no-response",
    estimated_value: 45, first_contact_date: "2026-04-12", last_contact_date: "2026-04-15",
    next_follow_up_date: "2026-04-28", notes: "Dijo que tal vez compra cuando le paguen.",
    created_at: "2026-04-12T09:40:00", updated_at: "2026-04-15T12:00:00",
  },
  {
    id: crypto.randomUUID(), name: "Daniela Castro", phone: "61234567", source: "Instagram",
    product_interest: "Set completo", status: "Interesado", interest_level: "Caliente",
    tag: "hot-lead",
    estimated_value: 90, first_contact_date: "2026-04-29", last_contact_date: "2026-04-29",
    next_follow_up_date: "2026-04-29", notes: "Viene de anuncio. Preguntó por disponibilidad.",
    created_at: "2026-04-29T08:00:00", updated_at: "2026-04-29T08:20:00",
  },
];

const seedProducts = [
  { id: crypto.randomUUID(), name: "Producto estrella", sku: "ACT-001", category: "Más vendido", price: 29, stock: 18, min_stock: 5, status: "Activo", created_at: "2026-04-25T10:00:00" },
  { id: crypto.randomUUID(), name: "Paquete inicial", sku: "ACT-002", category: "Paquetes", price: 79, stock: 7, min_stock: 3, status: "Activo", created_at: "2026-04-25T10:00:00" },
  { id: crypto.randomUUID(), name: "Servicio premium", sku: "ACT-003", category: "Servicios", price: 120, stock: 1, min_stock: 1, status: "Activo", created_at: "2026-04-25T10:00:00" },
  { id: crypto.randomUUID(), name: "Producto por reponer", sku: "ACT-004", category: "Inventario", price: 18, stock: 2, min_stock: 5, status: "Activo", created_at: "2026-04-25T10:00:00" },
];

function buildSeedMessages(clients) {
  const byTag = Object.fromEntries(clients.map((client) => [client.tag, client]));
  const fallback = clients[0];
  return [
    { id: crypto.randomUUID(), client_id: (byTag["pending-payment"] || fallback).id, direction: "in", text: "Perfecto, ¿me pasás el número para hacer el pago?", created_at: "2026-04-29T09:15:00", read: false },
    { id: crypto.randomUUID(), client_id: (byTag["wholesale"] || fallback).id, direction: "in", text: "Hola, quiero precio mayorista para varias prendas.", created_at: "2026-04-29T10:20:00", read: false },
    { id: crypto.randomUUID(), client_id: (byTag["hot-lead"] || fallback).id, direction: "in", text: "Vi el anuncio. ¿Cuánto cuesta el set completo?", created_at: "2026-04-29T11:05:00", read: true },
    { id: crypto.randomUUID(), client_id: (byTag["repurchase"] || fallback).id, direction: "out", text: "Hola 😊 Ya tenemos nuevas opciones disponibles. ¿Querés que te pase recomendaciones?", created_at: "2026-04-28T15:40:00", read: true },
  ];
}

function storageKey(key) {
  const user = JSON.parse(localStorage.getItem("activa_user") || "null");
  return user?.id && user.id !== "demo-user" && user.id !== "pending-confirmation" ? `${key}_${user.id}` : key;
}

function isProductionAccount() {
  const user = JSON.parse(localStorage.getItem("activa_user") || "null");
  return Boolean(window.ACTIVA_SUPABASE?.config.enabled && user?.id && !["demo-user", "pending-confirmation"].includes(user.id));
}

function initialList(seed = []) {
  return isProductionAccount() ? [] : seed;
}

const store = {
  get user() {
    return JSON.parse(localStorage.getItem("activa_user") || "null");
  },
  set user(value) {
    localStorage.setItem("activa_user", JSON.stringify(value));
  },
  get clients() {
    const clients = JSON.parse(localStorage.getItem(storageKey("activa_clients")) || "null") || initialList(seedClients);
    return clients.map((client) => ({ ...client, tag: client.tag || suggestedTag(client) }));
  },
  set clients(value) {
    localStorage.setItem(storageKey("activa_clients"), JSON.stringify(value));
  },
  get templates() {
    return JSON.parse(localStorage.getItem(storageKey("activa_templates")) || "null") || seedTemplates.map(([category, title, moment, message]) => ({
      id: crypto.randomUUID(), category, title, moment, message, created_at: new Date().toISOString(),
    }));
  },
  set templates(value) {
    localStorage.setItem(storageKey("activa_templates"), JSON.stringify(value));
  },
  get followUps() {
    const saved = JSON.parse(localStorage.getItem(storageKey("activa_followups")) || "null");
    if (saved) return saved;
    const clients = this.clients;
    if (isProductionAccount() || clients.length < 4) return [];
    return [
      { id: crypto.randomUUID(), client_id: clients[0].id, title: "Confirmar pago", description: "Recordar pago para pasar a producción.", due_date: "2026-04-29", status: "Pendiente", created_at: new Date().toISOString(), completed_at: null },
      { id: crypto.randomUUID(), client_id: clients[1].id, title: "Resolver dudas mayoristas", description: "Enviar opciones por paquete.", due_date: "2026-04-30", status: "Pendiente", created_at: new Date().toISOString(), completed_at: null },
      { id: crypto.randomUUID(), client_id: clients[3].id, title: "Recuperar cliente", description: "Preguntar si desea ver opción más económica.", due_date: "2026-04-28", status: "Pendiente", created_at: new Date().toISOString(), completed_at: null },
    ];
  },
  set followUps(value) {
    localStorage.setItem(storageKey("activa_followups"), JSON.stringify(value));
  },
  get notes() {
    return JSON.parse(localStorage.getItem(storageKey("activa_notes")) || "[]");
  },
  set notes(value) {
    localStorage.setItem(storageKey("activa_notes"), JSON.stringify(value));
  },
  get messages() {
    const saved = JSON.parse(localStorage.getItem(storageKey("activa_messages")) || "null");
    if (saved) return saved;
    const clients = this.clients;
    return isProductionAccount() || !clients.length ? [] : buildSeedMessages(clients);
  },
  set messages(value) {
    localStorage.setItem(storageKey("activa_messages"), JSON.stringify(value));
  },
  get products() {
    return JSON.parse(localStorage.getItem(storageKey("activa_products")) || "null") || initialList(seedProducts);
  },
  set products(value) {
    localStorage.setItem(storageKey("activa_products"), JSON.stringify(value));
  },
  get calendarConnected() {
    return JSON.parse(localStorage.getItem(storageKey("activa_calendar_connected")) || "false");
  },
  set calendarConnected(value) {
    localStorage.setItem(storageKey("activa_calendar_connected"), JSON.stringify(value));
  },
  get plan() {
    return localStorage.getItem(storageKey("activa_plan")) || "basico";
  },
  set plan(value) {
    localStorage.setItem(storageKey("activa_plan"), value);
  },
  get billing() {
    return localStorage.getItem(storageKey("activa_billing")) || "monthly";
  },
  set billing(value) {
    localStorage.setItem(storageKey("activa_billing"), value);
  },
  get brand() {
    return { ...DEFAULT_BRAND, ...(JSON.parse(localStorage.getItem(storageKey("activa_brand")) || "null") || {}) };
  },
  set brand(value) {
    localStorage.setItem(storageKey("activa_brand"), JSON.stringify(value));
  },
  get whatsappConnection() {
    return JSON.parse(localStorage.getItem(storageKey("activa_whatsapp_connection")) || "null");
  },
  set whatsappConnection(value) {
    if (!value) {
      localStorage.removeItem(storageKey("activa_whatsapp_connection"));
      return;
    }
    localStorage.setItem(storageKey("activa_whatsapp_connection"), JSON.stringify(value));
  },
};

const state = {
  page: "onboarding",
  publicPage: "landing",
  authMode: "login",
  authBusy: false,
  booting: true,
  selectedClientId: null,
  clientFilters: { q: "", status: "", interest: "", tag: "" },
  templateCategory: "Todas",
};

const app = document.querySelector("#app");

function cleanText(value, max = 500) {
  return String(value || "").replace(/[<>]/g, "").trim().slice(0, max);
}

function cleanPhone(value) {
  return String(value || "").replace(/\D/g, "").slice(0, 15);
}

function cleanMoney(value) {
  return Math.max(0, Number(value || 0));
}

function cleanDigits(value, max = 40) {
  return String(value || "").replace(/\D/g, "").slice(0, max);
}

function setSubmitting(form, busy) {
  const button = form?.querySelector("button[type='submit']");
  if (!button) return;
  button.disabled = busy;
  button.dataset.originalText ||= button.textContent;
  button.textContent = busy ? "Procesando..." : button.dataset.originalText;
}

function money(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(value || 0));
}

function fmt(date) {
  if (!date) return "Sin fecha";
  return new Date(`${date}T12:00:00`).toLocaleDateString("es-CR", { day: "2-digit", month: "short", year: "numeric" });
}

function days(date) {
  const one = 1000 * 60 * 60 * 24;
  return Math.round((new Date(`${date}T12:00:00`) - today) / one);
}

function statusBadge(status) {
  const cls = {
    "Nuevo": "b-new",
    "En conversación": "b-talk",
    "Interesado": "b-hot",
    "Cotizado": "b-pending",
    "Pendiente de pago": "b-pending",
    "Vendido": "b-sold",
    "Perdido": "b-lost",
    "Recuperar después": "b-overdue",
  }[status] || "b-new";
  return `<span class="badge ${cls}">${status}</span>`;
}

function interestBadge(level) {
  const cls = { "Frío": "b-cold", "Tibio": "b-warm", "Caliente": "b-hot" }[level] || "b-cold";
  return `<span class="badge ${cls}">${level}</span>`;
}

function suggestedTag(client) {
  if (client.status === "Pendiente de pago") return "pending-payment";
  if (client.product_interest?.toLowerCase().includes("mayorista")) return "wholesale";
  if (client.status === "Vendido") return "repurchase";
  if (client.status === "Recuperar después" || client.status === "Perdido") return "no-response";
  if (client.interest_level === "Caliente") return "hot-lead";
  return "new-lead";
}

function tagMeta(tagId) {
  return TAGS.find((tag) => tag.id === tagId) || TAGS[0];
}

function tagBadge(tagId) {
  const tag = tagMeta(tagId);
  const cls = { blue: "b-new", green: "b-hot", orange: "b-pending", red: "b-lost", cyan: "b-cyan" }[tag.color] || "b-new";
  return `<span class="badge ${cls}">${tag.label}</span>`;
}

function currentPlan() {
  return PLANS.find((plan) => plan.id === store.plan) || PLANS[0];
}

function isLocalDemoAllowed() {
  const env = window.ACTIVA_SUPABASE?.config.appEnv || "production";
  return env !== "production" || window.location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(window.location.hostname);
}

function hasPro() {
  return ["pro", "agencia"].includes(store.plan);
}

function connectionStatusLabel(connection) {
  if (!connection) return { label: "Sin conectar", cls: "b-pending" };
  if (connection.status === "connected") return { label: "Modo prueba conectado", cls: "b-hot" };
  if (connection.status === "error") return { label: "Revisar conexión", cls: "b-lost" };
  return { label: "Pendiente", cls: "b-pending" };
}

function setPlan(planId) {
  store.plan = planId;
  toast(`Plan ${currentPlan().name} activado en demo`);
  render();
}

function setBilling(value) {
  store.billing = value;
  toast(value === "annual" ? "Pago anual con 25% de descuento" : "Pago mensual seleccionado");
  renderPlans();
}

function planPrice(plan) {
  if (store.billing === "annual") {
    const annual = Math.round(plan.monthly * 12 * 0.75);
    return { main: `$${annual}`, period: "/año", note: `Equivale a $${Math.round(annual / 12)}/mes con 25% de descuento` };
  }
  return { main: `$${plan.monthly}`, period: "/mes", note: "14 días gratis, luego pago mensual" };
}

function productLimit() {
  return currentPlan().productLimit;
}

function inventoryMetrics() {
  const products = store.products;
  return {
    total: products.length,
    limit: productLimit(),
    lowStock: products.filter((product) => Number(product.stock) <= Number(product.min_stock)).length,
    value: products.reduce((sum, product) => sum + Number(product.price || 0) * Number(product.stock || 0), 0),
  };
}

function logoMark() {
  const brand = store.brand;
  return `<div class="logo-mark">${brand.logo ? `<img src="${brand.logo}" alt="${brand.name}">` : brand.initial}</div>`;
}

function saveBrand(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  store.brand = {
    name: data.brand_name || "ACTIVA CRM",
    initial: (data.brand_initial || "A").slice(0, 2).toUpperCase(),
    logo: store.brand.logo || DEFAULT_BRAND.logo,
  };
  toast("Marca guardada");
  renderSettings();
}

function previewLogo(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    store.brand = { ...store.brand, logo: reader.result };
    toast("Logo cargado");
    renderSettings();
  };
  reader.readAsDataURL(file);
}

function clearLogo() {
  store.brand = { ...store.brand, logo: DEFAULT_BRAND.logo };
  toast("Logo restaurado");
  renderSettings();
}

async function loadWhatsAppConnection() {
  if (!isProductionAccount() || !window.ACTIVA_SUPABASE?.config.enabled) return;
  const client = window.ACTIVA_SUPABASE.config.client;
  const { data, error } = await client
    .from("whatsapp_connections")
    .select("id,status,business_account_id,phone_number_id,display_phone_number,business_name,connected_at,last_webhook_at,error_message")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  if (data) store.whatsappConnection = data;
}

async function saveWhatsAppConnection(event) {
  event.preventDefault();
  const form = event.target;
  setSubmitting(form, true);
  const data = Object.fromEntries(new FormData(form));
  const payload = {
    provider: "meta",
    status: "connected",
    business_account_id: cleanDigits(data.business_account_id),
    phone_number_id: cleanDigits(data.phone_number_id),
    display_phone_number: cleanText(data.display_phone_number, 40),
    business_name: cleanText(data.business_name, 120) || "ACTIVA CRM prueba Meta",
    connected_at: new Date().toISOString(),
  };

  if (!payload.business_account_id || !payload.phone_number_id) {
    toast("Faltan los dos IDs de Meta");
    setSubmitting(form, false);
    return;
  }

  try {
    if (isProductionAccount() && window.ACTIVA_SUPABASE?.config.enabled) {
      const client = window.ACTIVA_SUPABASE.config.client;
      const current = store.whatsappConnection;
      const request = current?.id
        ? client.from("whatsapp_connections").update(payload).eq("id", current.id).select().single()
        : client.from("whatsapp_connections").insert(payload).select().single();
      const { data: saved, error } = await request;
      if (error) throw error;
      store.whatsappConnection = saved;
    } else {
      store.whatsappConnection = { id: crypto.randomUUID(), ...payload };
    }
    toast("WhatsApp guardado en modo prueba");
    renderSettings();
  } catch (error) {
    toast(error.message || "No se pudo guardar WhatsApp");
  } finally {
    setSubmitting(form, false);
  }
}

async function testWhatsAppWebhook() {
  if (!store.whatsappConnection) {
    toast("Primero guardá la conexión de WhatsApp.");
    return;
  }
  try {
    const token = await window.ACTIVA_SUPABASE?.getAccessToken?.();
    if (!token) throw new Error("Iniciá sesión de nuevo para probar WhatsApp.");

    const response = await fetch("/api/whatsapp/test-message", {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        name: "Cliente prueba WhatsApp",
        text: "Hola, vi el anuncio. ¿Cuánto cuesta y cuándo entregan?",
      }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) throw new Error(result.error || "No se pudo probar el webhook.");

    if (result.client) {
      const localClient = {
        ...result.client,
        tag: "hot-lead",
        estimated_value: Number(result.client.estimated_value || 0),
      };
      store.clients = [localClient, ...store.clients.filter((client) => client.id !== localClient.id)];
    }
    if (result.message) {
      store.messages = [result.message, ...store.messages.filter((message) => message.id !== result.message.id)];
    }
    await loadWhatsAppConnection();
    state.page = "inbox";
    renderInbox();
    toast("Prueba lista: se creó un cliente desde WhatsApp");
  } catch (error) {
    toast(error.message || "No se pudo probar WhatsApp");
  }
}

function lockedCard(title, description) {
  return `<div class="locked-card">
    <div><span class="badge b-pending">Pro</span></div>
    <b>${title}</b>
    <p class="muted">${description}</p>
    <button class="primary" onclick="setPage('plans')">Ver planes</button>
  </div>`;
}

function inferAutomation(message) {
  const text = message.toLowerCase();
  if (text.includes("mayorista") || text.includes("paquete") || text.includes("varias")) {
    return { tag: "wholesale", status: "Cotizado", interest: "Tibio", reason: "Detectó intención mayorista" };
  }
  if (text.includes("pago") || text.includes("transfer") || text.includes("sinpe")) {
    return { tag: "pending-payment", status: "Pendiente de pago", interest: "Caliente", reason: "Detectó intención de pago" };
  }
  if (text.includes("precio") || text.includes("cuánto") || text.includes("cuanto") || text.includes("cuesta")) {
    return { tag: "hot-lead", status: "Interesado", interest: "Caliente", reason: "Detectó pregunta de precio" };
  }
  if (text.includes("envío") || text.includes("envio") || text.includes("entrega")) {
    return { tag: "delivery", status: "En conversación", interest: "Tibio", reason: "Detectó consulta de envío" };
  }
  return { tag: "new-lead", status: "Nuevo", interest: "Tibio", reason: "Nuevo mensaje entrante" };
}

function applyAutomation(clientId, text) {
  const rule = inferAutomation(text);
  store.clients = store.clients.map((client) => client.id === clientId ? {
    ...client,
    tag: rule.tag,
    status: rule.status,
    interest_level: rule.interest,
    last_contact_date: new Date().toISOString().slice(0, 10),
    updated_at: new Date().toISOString(),
  } : client);
  return rule;
}

function toast(message, duration = 2200) {
  let node = document.querySelector(".toast");
  if (!node) {
    node = document.createElement("div");
    node.className = "toast";
    document.body.appendChild(node);
  }
  node.textContent = message;
  node.classList.add("show");
  setTimeout(() => node.classList.remove("show"), duration);
}

function copyText(text) {
  navigator.clipboard?.writeText(text).then(() => toast("Mensaje copiado"));
}

function cleanPhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  return digits.startsWith("506") ? digits : `506${digits}`;
}

function openWhatsApp(client, message = "") {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  window.open(`https://wa.me/${cleanPhone(client.phone)}${text}`, "_blank");
}

function calendarStamp(date, hour = 9) {
  const value = new Date(`${date}T${String(hour).padStart(2, "0")}:00:00`);
  return value.toISOString().replace(/[-:]|\.\d{3}/g, "");
}

function googleCalendarUrl(followUp) {
  const client = followUp.client || store.clients.find((c) => c.id === followUp.client_id);
  const title = `ACTIVA: ${followUp.title} - ${client?.name || "Cliente"}`;
  const details = [
    followUp.description,
    client ? `Cliente: ${client.name}` : "",
    client?.phone ? `WhatsApp: +${cleanPhone(client.phone)}` : "",
    client?.product_interest ? `Producto: ${client.product_interest}` : "",
  ].filter(Boolean).join("\n");
  const dates = `${calendarStamp(followUp.due_date, 9)}/${calendarStamp(followUp.due_date, 10)}`;
  const params = new URLSearchParams({ action: "TEMPLATE", text: title, dates, details });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function openFollowupCalendar(id) {
  const clients = store.clients;
  const followUp = store.followUps
    .map((f) => ({ ...f, client: clients.find((c) => c.id === f.client_id) }))
    .find((f) => f.id === id);
  if (!followUp) return;
  window.open(googleCalendarUrl(followUp), "_blank");
}

function toggleGoogleCalendar() {
  store.calendarConnected = !store.calendarConnected;
  toast(store.calendarConnected ? "Google Calendar activado" : "Google Calendar desactivado");
  renderSettings();
}

function setPage(page) {
  state.page = page;
  state.selectedClientId = null;
  render();
}

function metrics() {
  const clients = store.clients;
  const followUps = store.followUps.filter((f) => f.status !== "Realizado");
  const sold = clients.filter((c) => c.status === "Vendido");
  const lost = clients.filter((c) => c.status === "Perdido");
  const pending = clients.filter((c) => !["Vendido", "Perdido"].includes(c.status));
  const overdue = followUps.filter((f) => days(f.due_date) < 0);
  return {
    total: clients.length,
    newClients: clients.filter((c) => days(c.first_contact_date) === 0 || c.status === "Nuevo").length,
    hot: clients.filter((c) => c.interest_level === "Caliente").length,
    pending: pending.length,
    sold: sold.length,
    lost: lost.length,
    value: clients.reduce((sum, c) => sum + Number(c.estimated_value || 0), 0),
    overdue: overdue.length,
    closeRate: clients.length ? Math.round((sold.length / clients.length) * 100) : 0,
  };
}

function layout(title, content, action = "") {
  const nav = [
    ["onboarding", "Inicio"], ["dashboard", "Dashboard"], ["inbox", "Inbox"], ["clients", "Clientes"],
    ["followups", "Seguimientos"], ["inventory", "Inventario"], ["templates", "Plantillas"], ["plans", "Planes"],
    ["settings", "Configuración"],
  ];
  return `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="logo">${logoMark()}<div><b>${store.brand.name}</b><br><small>Convierte más conversaciones en ventas.</small></div></div>
        <nav class="nav">${nav.map(([id, label]) => `<button class="${state.page === id ? "active" : ""}" onclick="setPage('${id}')">${label}</button>`).join("")}</nav>
        <div class="sidebar-note"><b>Método ACTIVA</b><br>Atraer, conectar, trabajar objeciones, impulsar decisión, vender y acompañar.</div>
      </aside>
      <main class="main">
        <div class="mobile-nav">${nav.slice(0, 6).map(([id, label]) => `<button onclick="setPage('${id}')">${label}</button>`).join("")}</div>
        <header class="topbar">
          <div><h1>${title}</h1><div class="muted">Hola, ${store.user?.name || "Fernando"} · Plan ${currentPlan().name}</div></div>
          <div class="actions">${action}<button class="ghost" onclick="logout()">Salir</button></div>
        </header>
        <section class="content">${content}</section>
      </main>
    </div>
    <div id="drawer" class="drawer"></div>
  `;
}

function renderAuth() {
  const usingSupabase = window.ACTIVA_SUPABASE?.config.enabled;
  const localDemoAllowed = isLocalDemoAllowed();
  const authNote = usingSupabase
    ? "Acceso protegido con Supabase Auth."
    : localDemoAllowed
      ? "Modo demo local. Para producción faltan las variables de Supabase en Netlify."
      : "Acceso pausado: faltan las variables seguras de Supabase en Netlify.";
  const demoDefaults = localDemoAllowed;
  app.innerHTML = `
    <div class="auth-shell">
      <section class="auth-brand">
        <div class="logo">${logoMark()}<b>${store.brand.name}</b></div>
        <div>
          <h1>${store.brand.name}</h1>
          <p>Convierte más conversaciones en ventas. Organizá clientes, seguimientos y respuestas de WhatsApp en un solo lugar.</p>
          <div class="hero-board">
            <div class="hero-card">
              <div class="hero-row"><b>Nuevo mensaje</b><span class="hero-chip">Cliente caliente</span></div>
              <span>“Hola, vi el anuncio. ¿Cuánto cuesta y cuándo entregan?”</span>
            </div>
            <div class="hero-card alt">
              <div class="hero-row"><b>Seguimiento hoy</b><span class="hero-chip">Pendiente de pago</span></div>
              <span>ACTIVA crea tarea, etiqueta y sugiere respuesta.</span>
            </div>
          </div>
        </div>
      </section>
      <section class="auth-card">
        <button class="ghost" onclick="showLanding()" style="width:max-content;margin-bottom:18px">Volver al sitio</button>
        <h2>${state.authMode === "login" ? "Entrar" : "Crear cuenta"}</h2>
        <p class="muted">${authNote}</p>
        <div class="auth-tabs">
          <button class="${state.authMode === "login" ? "active" : ""}" onclick="state.authMode='login';render()">Login</button>
          <button class="${state.authMode === "register" ? "active" : ""}" onclick="state.authMode='register';render()">Registro</button>
        </div>
        <form onsubmit="authSubmit(event)">
          ${state.authMode === "register" ? `<div class="field"><label>Nombre</label><input name="name" required value="${demoDefaults ? "Fernando Flores" : ""}"></div>` : ""}
          <div class="field"><label>Email</label><input name="email" type="email" required value="${demoDefaults ? "demo@activa.cr" : ""}"></div>
          <div class="field"><label>Contraseña</label><input name="password" type="password" required value="${demoDefaults ? "activa123" : ""}"></div>
          <button class="primary" type="submit" style="width:100%">${state.authMode === "login" ? "Entrar al CRM" : "Crear mi cuenta"}</button>
        </form>
      </section>
    </div>
  `;
}

function showAuth(mode = "login") {
  state.authMode = mode;
  state.publicPage = "auth";
  render();
}

function showLanding() {
  state.publicPage = "landing";
  render();
}

function showLegal(kind) {
  state.publicPage = kind;
  render();
}

function authErrorMessage(error, mode) {
  const message = String(error?.message || error || "").toLowerCase();
  if (message.includes("email rate limit")) {
    return "Supabase bloqueó temporalmente los correos de registro. Si la cuenta ya existe, entrá por Login; si no, esperá unos minutos o desactivá confirmación de email.";
  }
  if (message.includes("already registered") || message.includes("user already")) {
    return "Ese correo ya está registrado. Cambié la pantalla a Login para que entrés con esa cuenta.";
  }
  if (message.includes("invalid login credentials")) {
    return "El correo o la contraseña no coinciden. Revisá si estás en Login y no en Registro.";
  }
  if (message.includes("email not confirmed") || message.includes("not confirmed")) {
    return "La cuenta existe, pero Supabase todavia la marca sin confirmar. Intentá entrar de nuevo en unos segundos.";
  }
  return error?.message || (mode === "register" ? "No se pudo crear la cuenta." : "No se pudo iniciar sesion.");
}

function publicShell(content) {
  return `
    <div class="landing-shell">
      <header class="landing-nav">
        <div class="logo">${logoMark()}<b>ACTIVA CRM</b></div>
        <div class="landing-actions">
          <button class="ghost" onclick="showAuth('login')">Entrar</button>
          <button class="primary" onclick="showAuth('register')">Probar 14 días gratis</button>
        </div>
      </header>
      ${content}
      ${renderFooter()}
    </div>
  `;
}

function renderLanding() {
  const monthly = PLANS.map((plan) => ({ ...plan, price: `$${plan.monthly}` }));
  app.innerHTML = publicShell(`
    <section class="landing-hero">
      <div>
        <span class="badge b-hot">CRM para ventas por WhatsApp</span>
        <h1>Convierte más conversaciones en ventas.</h1>
        <p>ACTIVA organiza clientes, seguimientos, plantillas, inventario e inbox para que ningún mensaje se pierda.</p>
        <div class="actions">
          <button class="primary" onclick="showAuth('register')">Probar 14 días gratis</button>
          <button class="ghost" onclick="showAuth('login')">Ver demo</button>
        </div>
      </div>
      <div class="landing-preview">
        <div class="hero-card"><div class="hero-row"><b>Mensaje entrante</b><span class="hero-chip">Cliente caliente</span></div><span>“Hola, ¿cuánto cuesta y cuándo entregan?”</span></div>
        <div class="hero-card alt"><div class="hero-row"><b>Seguimiento</b><span class="hero-chip">Hoy</span></div><span>Recordar pago y enviar plantilla ACTIVA.</span></div>
        <div class="hero-card"><div class="hero-row"><b>Inventario</b><span class="hero-chip">Stock bajo</span></div><span>Producto por reponer · 2 disponibles.</span></div>
      </div>
    </section>
    <section class="landing-section">
      <div class="section-title"><h2>Hecho para negocios que venden por mensajes</h2><p class="muted">Tiendas, servicios, emprendedores, salones, marcas locales y equipos de venta.</p></div>
      <div class="landing-grid">
        ${["Clientes y etiquetas", "Seguimientos diarios", "Plantillas ACTIVA", "Inbox WhatsApp Pro", "Inventario interno", "Métricas simples"].map((item) => `<div class="landing-card"><b>${item}</b><p class="muted">Diseñado para ahorrar tiempo y ayudar a cerrar más ventas.</p></div>`).join("")}
      </div>
    </section>
    <section class="landing-section">
      <div class="section-title"><h2>Planes simples</h2><p class="muted">Mensual con 14 días gratis o anual con 25% de descuento.</p></div>
      <div class="pricing-grid">
        ${monthly.map((plan) => `<article class="price-card">
          <h2>${plan.name}</h2>
          <div class="price">${plan.price}<small>/mes</small></div>
          <p class="muted">${plan.limit}</p>
          <div class="plan-features">${plan.features.map((feature) => `<div>${feature}</div>`).join("")}</div>
          <button class="primary" onclick="showAuth('register')">Empezar gratis</button>
        </article>`).join("")}
      </div>
    </section>
    <section class="landing-section">
      <div class="section-title"><h2>Preguntas frecuentes</h2></div>
      <div class="faq-grid">
        <div><b>¿Necesito WhatsApp API para empezar?</b><p class="muted">No. Podés iniciar manual con botón de WhatsApp y luego conectar WhatsApp Pro.</p></div>
        <div><b>¿La prueba pide tarjeta?</b><p class="muted">La propuesta es 14 días gratis para probar antes de pagar.</p></div>
        <div><b>¿Puedo usar mi marca?</b><p class="muted">Sí. En Configuración se puede cambiar nombre, inicial y logo.</p></div>
      </div>
    </section>
  `);
}

function renderFooter() {
  return `<footer class="landing-footer">
    <div><b>ACTIVA CRM</b><br><span>Organiza conversaciones, clientes y ventas por WhatsApp.</span></div>
    <div class="footer-links">
      <button onclick="showLegal('terms')">Términos</button>
      <button onclick="showLegal('privacy')">Privacidad</button>
      <button onclick="showLegal('acceptable')">Restricciones de uso</button>
    </div>
  </footer>`;
}

function renderLegalPage(kind) {
  const pages = {
    terms: ["Términos y condiciones", "ACTIVA CRM se ofrece como herramienta de organización comercial. El usuario es responsable por la información que registra, por el uso de WhatsApp y por cumplir las normas comerciales aplicables."],
    privacy: ["Política de privacidad", "ACTIVA CRM debe proteger datos de clientes, teléfonos, notas, mensajes y registros comerciales. En la versión conectada, estos datos se almacenarán en infraestructura segura y no deben venderse a terceros."],
    acceptable: ["Restricciones de uso", "No se permite usar ACTIVA CRM para spam, fraude, suplantación, mensajes no autorizados, actividades ilegales ni campañas que incumplan políticas de WhatsApp o Meta."],
  };
  const page = pages[kind] || pages.terms;
  app.innerHTML = publicShell(`
    <section class="legal-page">
      <button class="ghost" onclick="showLanding()">Volver</button>
      <h1>${page[0]}</h1>
      <p>${page[1]}</p>
      <p class="muted">Texto preliminar para demo. Antes del lanzamiento comercial conviene revisarlo legalmente.</p>
    </section>
  `);
}

async function authSubmit(event) {
  event.preventDefault();
  if (state.authBusy) return;
  state.authBusy = true;
  setSubmitting(event.target, true);
  const data = Object.fromEntries(new FormData(event.target));
  const email = cleanText(data.email, 120).toLowerCase();
  const password = String(data.password || "");
  const name = cleanText(data.name || "Fernando", 120);

  try {
    if (!email || password.length < 8) {
      throw new Error("Usa un email valido y una contraseña de al menos 8 caracteres.");
    }

    if (window.ACTIVA_SUPABASE?.config.enabled) {
      const user = state.authMode === "register"
        ? await window.ACTIVA_SUPABASE.signUp(email, password, name)
        : await window.ACTIVA_SUPABASE.signIn(email, password);
      store.user = user || { id: "pending-confirmation", name, email, created_at: new Date().toISOString() };
    } else if (!isLocalDemoAllowed()) {
      throw new Error("Para entrar al CRM en produccion primero hay que configurar Supabase en Netlify.");
    } else {
      store.user = { id: "demo-user", name, email, role: "admin", created_at: new Date().toISOString() };
    }

    state.page = "onboarding";
    render();
  } catch (error) {
    const friendly = authErrorMessage(error, state.authMode);
    if (String(error?.message || "").toLowerCase().includes("already registered")) {
      state.authMode = "login";
      render();
    }
    toast(friendly, 5200);
  } finally {
    state.authBusy = false;
    setSubmitting(event.target, false);
  }
}

async function logout() {
  try {
    await window.ACTIVA_SUPABASE?.signOut?.();
  } catch (error) {
    toast("No se pudo cerrar la sesion remota, pero se limpio este navegador.");
  }
  localStorage.removeItem("activa_user");
  render();
}

function renderOnboarding() {
  const content = `
    <div class="onboarding">
      <div class="section-title">
        <div>
          <h2>Bienvenido a ACTIVA CRM</h2>
          <p class="muted">Organizá tus conversaciones, da seguimiento a tus clientes y convertí más mensajes en ventas.</p>
        </div>
        <button class="primary" onclick="openClientForm()">Registrar primer cliente</button>
      </div>
      <div class="steps">
        <div class="step"><b>1. Registrá</b><span class="muted">Guardá nombre, teléfono, canal y producto de interés.</span></div>
        <div class="step"><b>2. Clasificá</b><span class="muted">Elegí estado de venta y nivel de interés.</span></div>
        <div class="step"><b>3. Agendá</b><span class="muted">Creá el próximo seguimiento para que no se pierda.</span></div>
        <div class="step"><b>4. Respondé</b><span class="muted">Copiá una plantilla ACTIVA y abrí WhatsApp.</span></div>
      </div>
    </div>
    ${renderDashboardContent()}
  `;
  app.innerHTML = layout("Inicio", content, `<button class="primary" onclick="setPage('clients')">Ver clientes</button>`);
}

function renderDashboardContent() {
  const m = metrics();
  const pipelineStages = ["Nuevo", "En conversación", "Interesado", "Cotizado", "Pendiente de pago", "Vendido"];
  const latest = [...store.clients].sort((a, b) => b.updated_at.localeCompare(a.updated_at)).slice(0, 5);
  return `
    <div class="grid metrics">
      ${metric("Total clientes", m.total)}
      ${metric("Clientes nuevos", m.newClients)}
      ${metric("Clientes calientes", m.hot)}
      ${metric("Pendientes", m.pending)}
      ${metric("Clientes cerrados", m.sold)}
      ${metric("Clientes perdidos", m.lost)}
      ${metric("Ventas estimadas", money(m.value))}
      ${metric("Seguimientos vencidos", m.overdue)}
    </div>
    <div class="grid two-col">
      <div class="panel">
        <div class="panel-head"><h2>Embudo ACTIVA</h2><span class="badge b-hot">Tasa de cierre ${m.closeRate}%</span></div>
        <div class="pipeline" style="margin-top:14px">
          ${pipelineStages.map((stage) => `<div class="stage"><strong>${stage}</strong><span>${store.clients.filter((c) => c.status === stage).length}</span></div>`).join("")}
        </div>
      </div>
      <div class="panel">
        <h2>Método ABC</h2>
        <p class="muted"><b>A</b>linear con lo que necesita. <b>B</b>eneficio claro. <b>C</b>errar con pregunta o siguiente paso.</p>
        <p>“Claro 😊 Este producto tiene un precio de $____. Es una opción pensada para lo que necesitás y con buena relación valor-beneficio. ¿Lo buscás para uso personal o para tu negocio?”</p>
      </div>
    </div>
    <div class="grid two-col">
      <div class="panel">
        <div class="panel-head"><h2>WhatsApp Pro</h2><span class="badge ${hasPro() ? "b-hot" : "b-pending"}">${hasPro() ? "Disponible" : "Bloqueado"}</span></div>
        ${hasPro() ? renderInboxPreview() : lockedCard("Conectar WhatsApp directo", "Captura mensajes entrantes, crea clientes automáticos y etiqueta conversaciones desde ACTIVA.")}
      </div>
      <div class="panel">
        <h2>Funciones del plan</h2>
        <div class="feature-list">${PRO_FEATURES.map((feature) => `<div><span>${hasPro() ? "Activo" : "Pro"}</span><b>${feature}</b></div>`).join("")}</div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-head"><h2>Actividad reciente</h2><button class="ghost" onclick="setPage('clients')">Gestionar clientes</button></div>
      <div class="table-wrap"><table><thead><tr><th>Cliente</th><th>Producto</th><th>Estado</th><th>Interés</th><th>Seguimiento</th><th>Valor</th></tr></thead><tbody>
        ${latest.map((c) => `<tr onclick="openClientDetail('${c.id}')"><td><b>${c.name}</b><br><span class="muted">${c.phone}</span></td><td>${c.product_interest}</td><td>${statusBadge(c.status)}</td><td>${interestBadge(c.interest_level)}</td><td>${fmt(c.next_follow_up_date)}</td><td>${money(c.estimated_value)}</td></tr>`).join("")}
      </tbody></table></div>
    </div>
  `;
}

function metric(label, value) {
  return `<div class="metric"><div class="value">${value}</div><div class="label">${label}</div></div>`;
}

function renderDashboard() {
  app.innerHTML = layout("Dashboard", renderDashboardContent(), `<button class="primary" onclick="openClientForm()">Nuevo cliente</button>`);
}

function renderInboxPreview() {
  return `<div class="inbox-preview">
    <div><b>Mensaje entrante</b><span class="muted">WhatsApp API</span></div>
    <p>“Hola, vi el anuncio. ¿Tenés leggings talla M?”</p>
    <div class="actions">${tagBadge("new-lead")}${tagBadge("hot-lead")}</div>
    <small class="muted">ACTIVA crea el cliente, guarda el mensaje y sugiere etiqueta.</small>
  </div>`;
}

function renderWhatsAppConnectionPanel() {
  const endpoint = "https://activa-crm-demo.netlify.app/api/whatsapp/webhook";
  const active = hasPro();
  const connection = store.whatsappConnection;
  const status = connectionStatusLabel(connection);
  return `<div class="whatsapp-setup">
    <div class="section-title">
      <div>
        <h3>Estado de conexión</h3>
        <p class="muted">${connection ? `Número ${connection.display_phone_number || "sin nombre visible"} · WABA ${connection.business_account_id || "sin ID"}` : "Guardá los IDs oficiales de Meta para activar el modo prueba."}</p>
      </div>
      <span class="badge ${status.cls}">${status.label}</span>
    </div>
    <div class="roadmap">
      <div><b>1. Plan activo</b><span>${active ? "Tu plan permite conectar WhatsApp Business." : "Disponible para Pro y Agencia."}</span></div>
      <div><b>2. Meta Business</b><span>El negocio autoriza ACTIVA con Embedded Signup oficial.</span></div>
      <div><b>3. Webhook</b><span>${endpoint}</span></div>
      <div><b>4. Sincronización</b><span>Mensajes entrantes crean clientes, notas y etiquetas internas.</span></div>
    </div>
    <form class="form-grid" onsubmit="saveWhatsAppConnection(event)" style="margin-top:16px">
      <div class="field">
        <label>Phone Number ID</label>
        <input name="phone_number_id" inputmode="numeric" value="${connection?.phone_number_id || DEFAULT_WHATSAPP_TEST.phone_number_id}" placeholder="Identificador de número de teléfono">
      </div>
      <div class="field">
        <label>WhatsApp Business Account ID</label>
        <input name="business_account_id" inputmode="numeric" value="${connection?.business_account_id || DEFAULT_WHATSAPP_TEST.business_account_id}" placeholder="Identificador de cuenta WhatsApp Business">
      </div>
      <div class="field">
        <label>Número visible</label>
        <input name="display_phone_number" value="${connection?.display_phone_number || DEFAULT_WHATSAPP_TEST.display_phone_number}" placeholder="+506 0000 0000">
      </div>
      <div class="field">
        <label>Nombre interno</label>
        <input name="business_name" value="${connection?.business_name || DEFAULT_WHATSAPP_TEST.business_name}" placeholder="Nombre del negocio">
      </div>
      <div class="field full">
        <label>Webhook oficial</label>
        <input readonly value="${endpoint}">
      </div>
      <div class="actions full">
        <button class="${active ? "primary" : "ghost"}" type="submit">${connection ? "Actualizar conexión" : "Guardar conexión de prueba"}</button>
        <button class="ghost" type="button" onclick='copyText(${JSON.stringify(endpoint)})'>Copiar webhook</button>
        <button class="secondary" type="button" onclick="testWhatsAppWebhook()">Probar mensaje entrante</button>
      </div>
    </form>
    <div class="actions" style="margin-top:14px">
      <button class="ghost" onclick="toast('${active ? "La conexión queda en modo prueba hasta tener token permanente y revisión de Meta." : "Subí a Pro para conectar WhatsApp Business."}')">${active ? "Ver estado técnico" : "Función Pro"}</button>
    </div>
    <p class="muted" style="margin-top:12px">No usamos sesiones no oficiales tipo WhatsApp Web. ACTIVA se prepara para WhatsApp Business Platform, plantillas aprobadas y webhooks de Meta.</p>
  </div>`;
}

function inboxRows() {
  const clients = store.clients;
  return store.messages
    .map((message) => ({ ...message, client: clients.find((client) => client.id === message.client_id) }))
    .filter((message) => message.client)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

function renderInbox() {
  const messages = inboxRows();
  const latestByClient = messages.filter((message, index, all) => all.findIndex((item) => item.client_id === message.client_id) === index);
  const content = `
    <div class="panel">
      <div class="panel-head">
        <div>
          <h2>Inbox ACTIVA</h2>
          <p class="muted">Demo del flujo Pro: mensajes entrantes, creación/clasificación automática y respuesta con plantillas.</p>
        </div>
        <span class="badge ${hasPro() ? "b-hot" : "b-pending"}">${hasPro() ? "Pro activo" : "Demo Pro"}</span>
      </div>
    </div>
    <div class="inbox-layout">
      <div class="panel inbox-list">
        <h2>Conversaciones</h2>
        ${latestByClient.map((message) => conversationCard(message)).join("") || `<div class="empty">No hay mensajes todavía.</div>`}
      </div>
      <div class="panel">
        <h2>Reglas automáticas</h2>
        <div class="roadmap">
          <div><b>“precio”</b><span>Etiqueta Cliente caliente y estado Interesado.</span></div>
          <div><b>“mayorista”</b><span>Etiqueta Mayorista y estado Cotizado.</span></div>
          <div><b>“pago”</b><span>Etiqueta Pendiente de pago y estado Pendiente de pago.</span></div>
          <div><b>“envío”</b><span>Etiqueta Envío pendiente y mantiene conversación activa.</span></div>
        </div>
        ${hasPro() ? `<p class="muted">En la versión real estas reglas correrían desde el webhook de WhatsApp.</p>` : lockedCard("Automatizaciones reales", "El demo muestra cómo funcionaría; la conexión directa queda para el plan Pro.")}
      </div>
    </div>
  `;
  app.innerHTML = layout("Inbox", content, `<button class="primary" onclick="openIncomingMessageForm()">Simular mensaje entrante</button>`);
}

function conversationCard(message) {
  const client = message.client;
  const suggested = inferAutomation(message.text);
  return `<article class="conversation-card">
    <div class="conversation-head">
      <div><b>${client.name}</b><br><small class="muted">${client.phone} · ${new Date(message.created_at).toLocaleString("es-CR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</small></div>
      ${message.read ? "" : `<span class="badge b-pending">Nuevo</span>`}
    </div>
    <p>${message.text}</p>
    <div class="actions">${tagBadge(client.tag)} ${statusBadge(client.status)}</div>
    <small class="muted">Regla sugerida: ${suggested.reason}</small>
    <div class="actions">
      <button class="ghost" onclick="openClientDetail('${client.id}')">Cliente</button>
      <button class="secondary" onclick="openReplyDrawer('${client.id}')">Responder</button>
    </div>
  </article>`;
}

function openIncomingMessageForm() {
  document.querySelector("#drawer").innerHTML = `
    <div class="drawer-panel">
      <div class="section-title"><h2>Simular mensaje entrante</h2><button class="ghost" onclick="closeDrawer()">Cerrar</button></div>
      <form onsubmit="saveIncomingMessage(event)" style="margin-top:18px">
        <div class="field"><label>Nombre</label><input name="name" value="Cliente WhatsApp"></div>
        <div class="field"><label>Teléfono</label><input name="phone" value="87001122" required></div>
        <div class="field"><label>Mensaje</label><textarea name="text" required>Hola, quiero saber el precio y si hacen envío.</textarea></div>
        <button class="primary" type="submit">Procesar mensaje</button>
      </form>
    </div>`;
  document.querySelector("#drawer").classList.add("open");
}

function saveIncomingMessage(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  const phone = cleanPhone(data.phone);
  const text = cleanText(data.text, 1000);
  const name = cleanText(data.name || "Cliente WhatsApp", 120);
  if (!phone || !text) {
    toast("Telefono y mensaje son obligatorios.");
    return;
  }
  let client = store.clients.find((item) => String(item.phone || "").replace(/\D/g, "") === phone);
  const now = new Date().toISOString();
  if (!client) {
    const rule = inferAutomation(text);
    client = {
      id: crypto.randomUUID(),
      name,
      phone,
      source: "WhatsApp",
      product_interest: "Por definir",
      status: rule.status,
      interest_level: rule.interest,
      tag: rule.tag,
      estimated_value: 0,
      first_contact_date: now.slice(0, 10),
      last_contact_date: now.slice(0, 10),
      next_follow_up_date: "",
      notes: "Creado automáticamente desde Inbox demo.",
      created_at: now,
      updated_at: now,
    };
    store.clients = [client, ...store.clients];
  } else {
    applyAutomation(client.id, text);
  }
  store.messages = [{ id: crypto.randomUUID(), client_id: client.id, direction: "in", text, created_at: now, read: false }, ...store.messages];
  closeDrawer();
  renderInbox();
  toast("Mensaje procesado y cliente etiquetado");
}

function openReplyDrawer(clientId) {
  const client = store.clients.find((item) => item.id === clientId);
  const recommended = templatesForStatus(client.status)[0] || store.templates[0];
  document.querySelector("#drawer").innerHTML = `
    <div class="drawer-panel">
      <div class="section-title"><h2>Responder a ${client.name}</h2><button class="ghost" onclick="closeDrawer()">Cerrar</button></div>
      <div class="panel" style="margin-top:16px">
        <h2>Respuesta sugerida</h2>
        <p>${recommended.message}</p>
        <div class="actions">
          <button class="ghost" onclick='copyText(${JSON.stringify(recommended.message)})'>Copiar</button>
          <button class="secondary" onclick='openWhatsApp(${JSON.stringify(client)}, ${JSON.stringify(recommended.message)})'>Abrir WhatsApp</button>
        </div>
      </div>
    </div>`;
  document.querySelector("#drawer").classList.add("open");
}

function filteredClients() {
  const { q, status, interest, tag } = state.clientFilters;
  return store.clients.filter((c) => {
    const term = `${c.name} ${c.phone} ${c.product_interest}`.toLowerCase();
    return (!q || term.includes(q.toLowerCase())) && (!status || c.status === status) && (!interest || c.interest_level === interest) && (!tag || c.tag === tag);
  });
}

function renderClients() {
  const clients = filteredClients();
  const content = `
    <div class="panel">
      <div class="panel-head">
        <h2>Clientes</h2>
        <div class="filters">
          <input class="search" placeholder="Buscar nombre o teléfono" value="${state.clientFilters.q}" oninput="state.clientFilters.q=this.value;renderClients()">
          <select class="search" onchange="state.clientFilters.status=this.value;renderClients()"><option value="">Todos los estados</option>${STATUS.map((s) => `<option ${state.clientFilters.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>
          <select class="search" onchange="state.clientFilters.interest=this.value;renderClients()"><option value="">Todo interés</option>${INTEREST.map((s) => `<option ${state.clientFilters.interest === s ? "selected" : ""}>${s}</option>`).join("")}</select>
          <select class="search" onchange="state.clientFilters.tag=this.value;renderClients()"><option value="">Todas las etiquetas</option>${TAGS.map((tag) => `<option value="${tag.id}" ${state.clientFilters.tag === tag.id ? "selected" : ""}>${tag.label}</option>`).join("")}</select>
        </div>
      </div>
      <div class="table-wrap"><table><thead><tr><th>Cliente</th><th>Canal</th><th>Producto</th><th>Etiqueta</th><th>Estado</th><th>Interés</th><th>Próximo seguimiento</th><th></th></tr></thead><tbody>
        ${clients.map((c) => `<tr><td onclick="openClientDetail('${c.id}')"><b>${c.name}</b><br><span class="muted">${c.phone}</span></td><td>${c.source}</td><td>${c.product_interest}</td><td>${tagBadge(c.tag)}</td><td>${statusBadge(c.status)}</td><td>${interestBadge(c.interest_level)}</td><td>${fmt(c.next_follow_up_date)}</td><td><button class="icon-btn" onclick="openWhatsAppById('${c.id}')">WhatsApp</button></td></tr>`).join("") || `<tr><td colspan="8" class="empty">No hay clientes con esos filtros.</td></tr>`}
      </tbody></table></div>
    </div>`;
  app.innerHTML = layout("Clientes", content, `<button class="primary" onclick="openClientForm()">Nuevo cliente</button>`);
}

function openWhatsAppById(id) {
  const client = store.clients.find((c) => c.id === id);
  openWhatsApp(client);
}

function openClientForm(id = "") {
  const client = store.clients.find((c) => c.id === id) || {};
  document.querySelector("#drawer").innerHTML = `
    <div class="drawer-panel">
      <div class="section-title"><h2>${id ? "Editar cliente" : "Nuevo cliente"}</h2><button class="ghost" onclick="closeDrawer()">Cerrar</button></div>
      <form onsubmit="saveClient(event, '${id}')" style="margin-top:18px">
        <div class="form-grid">
          ${field("name", "Nombre", client.name || "", "text", true)}
          ${field("phone", "Teléfono", client.phone || "", "tel", true)}
          ${selectField("source", "Canal de entrada", SOURCES, client.source || "WhatsApp")}
          ${field("product_interest", "Producto de interés", client.product_interest || "", "text", true)}
          ${selectField("status", "Estado", STATUS, client.status || "Nuevo")}
          ${selectField("interest_level", "Nivel de interés", INTEREST, client.interest_level || "Tibio")}
          ${tagSelectField(client.tag || suggestedTag(client))}
          ${field("estimated_value", "Valor estimado", client.estimated_value || "", "number")}
          ${field("first_contact_date", "Primer contacto", client.first_contact_date || new Date().toISOString().slice(0, 10), "date")}
          ${field("last_contact_date", "Último contacto", client.last_contact_date || new Date().toISOString().slice(0, 10), "date")}
          ${field("next_follow_up_date", "Próximo seguimiento", client.next_follow_up_date || "", "date")}
          <div class="field full"><label>Notas</label><textarea name="notes">${client.notes || ""}</textarea></div>
        </div>
        <div class="actions"><button class="primary" type="submit">Guardar cliente</button>${id ? `<button class="danger" type="button" onclick="deleteClient('${id}')">Eliminar</button>` : ""}</div>
      </form>
    </div>`;
  document.querySelector("#drawer").classList.add("open");
}

function field(name, label, value, type = "text", required = false) {
  return `<div class="field"><label>${label}</label><input name="${name}" type="${type}" value="${value}" ${required ? "required" : ""}></div>`;
}

function selectField(name, label, options, value) {
  return `<div class="field"><label>${label}</label><select name="${name}">${options.map((o) => `<option ${value === o ? "selected" : ""}>${o}</option>`).join("")}</select></div>`;
}

function tagSelectField(value) {
  return `<div class="field"><label>Etiqueta interna</label><select name="tag">${TAGS.map((tag) => `<option value="${tag.id}" ${value === tag.id ? "selected" : ""}>${tag.label}</option>`).join("")}</select></div>`;
}

function closeDrawer() {
  document.querySelector("#drawer").classList.remove("open");
}

function saveClient(event, id) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  data.name = cleanText(data.name, 120);
  data.phone = cleanPhone(data.phone);
  data.product_interest = cleanText(data.product_interest, 180);
  data.notes = cleanText(data.notes, 1000);
  data.estimated_value = cleanMoney(data.estimated_value);
  if (!data.name || !data.phone || !data.product_interest) {
    toast("Nombre, telefono y producto de interes son obligatorios.");
    return;
  }
  const now = new Date().toISOString();
  let clients = store.clients;
  if (id) {
    clients = clients.map((c) => c.id === id ? { ...c, ...data, tag: data.tag || suggestedTag(data), estimated_value: data.estimated_value, updated_at: now } : c);
  } else {
    clients = [{ id: crypto.randomUUID(), ...data, tag: data.tag || suggestedTag(data), estimated_value: data.estimated_value, created_at: now, updated_at: now }, ...clients];
  }
  store.clients = clients;
  closeDrawer();
  render();
  toast("Cliente guardado");
}

function deleteClient(id) {
  if (!confirm("¿Eliminar este cliente?")) return;
  store.clients = store.clients.filter((c) => c.id !== id);
  store.followUps = store.followUps.filter((f) => f.client_id !== id);
  store.notes = store.notes.filter((n) => n.client_id !== id);
  closeDrawer();
  render();
}

function openClientDetail(id) {
  const client = store.clients.find((c) => c.id === id);
  const notes = store.notes.filter((n) => n.client_id === id);
  const recommended = templatesForStatus(client.status);
  document.querySelector("#drawer").innerHTML = `
    <div class="drawer-panel">
      <div class="section-title">
        <div><h2>${client.name}</h2><p class="muted">${client.product_interest} · ${client.source}</p></div>
        <button class="ghost" onclick="closeDrawer()">Cerrar</button>
      </div>
      <div class="grid" style="margin-top:16px">
        <div class="panel">
          <div class="section-title">
            <div>${statusBadge(client.status)} ${interestBadge(client.interest_level)} ${tagBadge(client.tag)}</div>
            <div class="actions"><button class="secondary" onclick="openWhatsAppById('${client.id}')">Abrir WhatsApp</button><button class="ghost" onclick="openClientForm('${client.id}')">Editar</button></div>
          </div>
          <p><b>Teléfono:</b> ${client.phone}</p>
          <p><b>Valor estimado:</b> ${money(client.estimated_value)}</p>
          <p><b>Próximo seguimiento:</b> ${fmt(client.next_follow_up_date)}</p>
          <p><b>Notas:</b> ${client.notes || "Sin notas generales."}</p>
        </div>
        <div class="panel">
          <h2>Etiquetas</h2>
          <p class="muted">Interna ACTIVA: ${tagBadge(client.tag)}</p>
          ${hasPro() ? `<p>WhatsApp: ${tagBadge(client.tag)} <span class="badge b-hot">Sincronizable</span></p>` : lockedCard("Etiquetas de WhatsApp", "En Pro se podrán sincronizar etiquetas desde WhatsApp cuando la conexión lo permita.")}
        </div>
        <div class="panel">
          <h2>Agregar nota</h2>
          <form onsubmit="addNote(event, '${client.id}')">
            <div class="field"><textarea name="note" required placeholder="Ej: Preguntó por talla M y envío."></textarea></div>
            <button class="primary" type="submit">Guardar nota</button>
          </form>
          <div class="notes-list" style="margin-top:14px">${notes.map((n) => `<div class="note"><p>${n.note}</p><small class="muted">${new Date(n.created_at).toLocaleString("es-CR")}</small></div>`).join("") || `<div class="empty">Aún no hay notas de historial.</div>`}</div>
        </div>
        <div class="panel">
          <h2>Plantillas recomendadas</h2>
          <div class="template-grid" style="margin-top:14px">${recommended.map((t) => templateCard(t, client)).join("")}</div>
        </div>
      </div>
    </div>`;
  document.querySelector("#drawer").classList.add("open");
}

function templatesForStatus(status) {
  const map = {
    "Nuevo": ["Primer contacto", "Cliente pide catálogo"],
    "En conversación": ["Cliente pregunta precio", "Cliente pide catálogo"],
    "Interesado": ["Cliente pregunta precio", "Cliente dice está caro"],
    "Cotizado": ["Cliente no responde", "Cliente dice está caro"],
    "Pendiente de pago": ["Cliente interesado pero no paga"],
    "Vendido": ["Cliente que compró", "Cliente para recompra"],
    "Perdido": ["Cliente perdido"],
    "Recuperar después": ["Cliente perdido", "Cliente para recompra"],
  };
  return store.templates.filter((t) => (map[status] || []).includes(t.category)).slice(0, 4);
}

function addNote(event, clientId) {
  event.preventDefault();
  const note = cleanText(new FormData(event.target).get("note"), 1000);
  if (!note) {
    toast("La nota no puede estar vacia.");
    return;
  }
  store.notes = [{ id: crypto.randomUUID(), client_id: clientId, note, created_at: new Date().toISOString() }, ...store.notes];
  openClientDetail(clientId);
}

function renderFollowups() {
  const clients = store.clients;
  const rows = store.followUps.map((f) => ({ ...f, client: clients.find((c) => c.id === f.client_id) })).filter((f) => f.client);
  const group = (fn) => rows.filter((f) => f.status !== "Realizado" && fn(days(f.due_date)));
  const section = (title, items) => `<div class="panel"><h2>${title}</h2><div class="follow-list" style="margin-top:14px">${items.map(followItem).join("") || `<div class="empty">No hay seguimientos aquí.</div>`}</div></div>`;
  app.innerHTML = layout("Seguimientos", `
    <div class="grid">
      ${section("Vencidos", group((d) => d < 0))}
      ${section("Hoy", group((d) => d === 0))}
      ${section("Próximos", group((d) => d > 0))}
    </div>
  `, `<button class="primary" onclick="openFollowupForm()">Nuevo seguimiento</button>`);
}

function followItem(f) {
  const overdue = days(f.due_date) < 0;
  return `<div class="follow-item">
    <div><b>${f.title}</b> ${overdue ? `<span class="badge b-overdue">Vencido</span>` : ""}<p class="muted">${f.client.name} · ${f.description}</p><small>${fmt(f.due_date)}</small></div>
    <div class="actions"><button class="ghost" onclick="openClientDetail('${f.client_id}')">Cliente</button><button class="ghost" onclick="openFollowupCalendar('${f.id}')">Calendario</button><button class="secondary" onclick="completeFollowup('${f.id}')">Realizado</button></div>
  </div>`;
}

function openFollowupForm() {
  document.querySelector("#drawer").innerHTML = `
    <div class="drawer-panel">
      <div class="section-title"><h2>Nuevo seguimiento</h2><button class="ghost" onclick="closeDrawer()">Cerrar</button></div>
      <form onsubmit="saveFollowup(event)" style="margin-top:18px">
        ${selectField("client_id", "Cliente", store.clients.map((c) => `${c.id}|${c.name}`), "")}
        <div class="field"><label>Motivo</label><input name="title" required placeholder="Confirmar pago"></div>
        <div class="field"><label>Descripción</label><textarea name="description"></textarea></div>
        <div class="field"><label>Fecha</label><input name="due_date" type="date" required></div>
        <button class="primary" type="submit">Guardar seguimiento</button>
      </form>
    </div>`;
  const select = document.querySelector("[name='client_id']");
  select.innerHTML = store.clients.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");
  document.querySelector("#drawer").classList.add("open");
}

function saveFollowup(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  data.title = cleanText(data.title, 160);
  data.description = cleanText(data.description, 500);
  if (!data.client_id || !data.title || !data.due_date) {
    toast("Cliente, motivo y fecha son obligatorios.");
    return;
  }
  store.followUps = [{ id: crypto.randomUUID(), ...data, status: "Pendiente", created_at: new Date().toISOString(), completed_at: null }, ...store.followUps];
  closeDrawer();
  renderFollowups();
}

function completeFollowup(id) {
  store.followUps = store.followUps.map((f) => f.id === id ? { ...f, status: "Realizado", completed_at: new Date().toISOString() } : f);
  renderFollowups();
}

function renderTemplates() {
  const categories = ["Todas", ...new Set(store.templates.map((t) => t.category))];
  const templates = state.templateCategory === "Todas" ? store.templates : store.templates.filter((t) => t.category === state.templateCategory);
  app.innerHTML = layout("Plantillas ACTIVA", `
    <div class="panel">
      <div class="segmented">${categories.map((c) => `<button class="${state.templateCategory === c ? "active" : ""}" onclick="state.templateCategory='${c}';renderTemplates()">${c}</button>`).join("")}</div>
    </div>
    <div class="panel">
      <div class="panel-head"><h2>Plantillas oficiales de WhatsApp</h2><span class="badge ${hasPro() ? "b-hot" : "b-pending"}">${hasPro() ? "Pro activo" : "Pro"}</span></div>
      ${hasPro() ? `<p class="muted">Aquí se conectarán las plantillas aprobadas por Meta para enviar mensajes fuera de la ventana de 24 horas.</p>` : lockedCard("Enviar plantillas aprobadas", "Para automatizar mensajes fuera de la ventana normal de WhatsApp se necesitan plantillas oficiales y consumo por mensaje.")}
    </div>
    <div class="template-grid">${templates.map((t) => templateCard(t)).join("")}</div>
  `);
}

function templateCard(t, client = null) {
  return `<article class="template-card">
    <div><span class="badge b-new">${t.category}</span></div>
    <div><b>${t.title}</b><br><small class="muted">${t.moment}</small></div>
    <p>${t.message}</p>
    <div class="actions"><button class="ghost" onclick='copyText(${JSON.stringify(t.message)})'>Copiar</button>${client ? `<button class="secondary" onclick='openWhatsApp(${JSON.stringify(client)}, ${JSON.stringify(t.message)})'>Enviar por WhatsApp</button>` : ""}</div>
  </article>`;
}

function renderInventory() {
  const metrics = inventoryMetrics();
  const full = metrics.total >= metrics.limit;
  const content = `
    <div class="grid metrics">
      ${metric("Productos", `${metrics.total}/${metrics.limit}`)}
      ${metric("Stock bajo", metrics.lowStock)}
      ${metric("Valor inventario", money(metrics.value))}
      ${metric("Plan", currentPlan().name)}
    </div>
    <div class="panel">
      <div class="panel-head">
        <div>
          <h2>Inventario interno</h2>
          <p class="muted">Control básico para cotizar por WhatsApp sin convertir ACTIVA en sistema pesado de inventario.</p>
        </div>
        ${full ? `<span class="badge b-overdue">Límite alcanzado</span>` : `<span class="badge b-hot">${metrics.limit - metrics.total} disponibles</span>`}
      </div>
      ${full ? lockedCard("Aumentar límite de productos", `Tu plan ${currentPlan().name} permite ${metrics.limit} productos. Subí de plan para agregar más.`) : ""}
      <div class="table-wrap" style="margin-top:14px"><table><thead><tr><th>Producto</th><th>Categoría</th><th>Precio</th><th>Stock</th><th>Estado</th><th></th></tr></thead><tbody>
        ${store.products.map((product) => `<tr><td><b>${product.name}</b><br><span class="muted">${product.sku}</span></td><td>${product.category}</td><td>${money(product.price)}</td><td>${product.stock <= product.min_stock ? `<span class="badge b-overdue">${product.stock}</span>` : product.stock}</td><td>${product.status}</td><td><button class="ghost" onclick="copyProductMessage('${product.id}')">Copiar</button></td></tr>`).join("")}
      </tbody></table></div>
    </div>
  `;
  app.innerHTML = layout("Inventario", content, `<button class="primary" onclick="openProductForm()" ${full ? "disabled" : ""}>Nuevo producto</button>`);
}

function openProductForm() {
  const metrics = inventoryMetrics();
  if (metrics.total >= metrics.limit) {
    toast("Límite de productos alcanzado");
    return;
  }
  document.querySelector("#drawer").innerHTML = `
    <div class="drawer-panel">
      <div class="section-title"><h2>Nuevo producto</h2><button class="ghost" onclick="closeDrawer()">Cerrar</button></div>
      <form onsubmit="saveProduct(event)" style="margin-top:18px">
        <div class="form-grid">
          <div class="field"><label>Nombre</label><input name="name" required placeholder="Producto o servicio"></div>
          <div class="field"><label>SKU</label><input name="sku" placeholder="ACT-005"></div>
          <div class="field"><label>Categoría</label><input name="category" value="General"></div>
          <div class="field"><label>Precio USD</label><input name="price" type="number" min="0" step="1" value="25"></div>
          <div class="field"><label>Stock</label><input name="stock" type="number" min="0" value="10"></div>
          <div class="field"><label>Alerta stock bajo</label><input name="min_stock" type="number" min="0" value="3"></div>
        </div>
        <button class="primary" type="submit">Guardar producto</button>
      </form>
    </div>`;
  document.querySelector("#drawer").classList.add("open");
}

function saveProduct(event) {
  event.preventDefault();
  const metrics = inventoryMetrics();
  if (metrics.total >= metrics.limit) {
    toast("Límite de productos alcanzado");
    return;
  }
  const data = Object.fromEntries(new FormData(event.target));
  data.name = cleanText(data.name, 140);
  data.sku = cleanText(data.sku, 60);
  data.category = cleanText(data.category || "General", 80);
  if (!data.name) {
    toast("El nombre del producto es obligatorio.");
    return;
  }
  store.products = [{
    id: crypto.randomUUID(),
    name: data.name,
    sku: data.sku || `ACT-${String(store.products.length + 1).padStart(3, "0")}`,
    category: data.category || "General",
    price: Number(data.price || 0),
    stock: Number(data.stock || 0),
    min_stock: Number(data.min_stock || 0),
    status: "Activo",
    created_at: new Date().toISOString(),
  }, ...store.products];
  closeDrawer();
  renderInventory();
  toast("Producto guardado");
}

function copyProductMessage(id) {
  const product = store.products.find((item) => item.id === id);
  if (!product) return;
  copyText(`Te comparto la opción: ${product.name}. Precio: ${money(product.price)}. Disponibles: ${product.stock}. ¿Querés que te ayude a reservarlo?`);
}

function renderPlans() {
  const content = `
    <div class="panel">
      <div class="panel-head">
        <div>
          <h2>Planes ACTIVA</h2>
          <p class="muted">Mensual incluye 14 días gratis. El pago anual tiene 25% de descuento.</p>
        </div>
        <span class="badge b-hot">Plan actual: ${currentPlan().name}</span>
      </div>
      <div class="billing-toggle">
        <button class="${store.billing === "monthly" ? "active" : ""}" onclick="setBilling('monthly')">Mensual</button>
        <button class="${store.billing === "annual" ? "active" : ""}" onclick="setBilling('annual')">Anual -25%</button>
      </div>
    </div>
    <div class="pricing-grid">
      ${PLANS.map((plan) => {
        const price = planPrice(plan);
        return `<article class="price-card ${store.plan === plan.id ? "active-plan" : ""}">
          <div class="panel-head"><h2>${plan.name}</h2>${store.plan === plan.id ? `<span class="badge b-hot">Activo</span>` : ""}</div>
          <div class="price">${price.main}<small>${price.period}</small></div>
          <p class="muted">${price.note} · ${plan.limit}</p>
          <div class="plan-features">${plan.features.map((feature) => `<div>${feature}</div>`).join("")}</div>
          <button class="${store.plan === plan.id ? "ghost" : "primary"}" onclick="setPlan('${plan.id}')">${store.plan === plan.id ? "Plan activo" : store.billing === "monthly" ? "Iniciar 14 días gratis" : "Activar anual demo"}</button>
        </article>`;
      }).join("")}
    </div>
    <div class="panel">
      <h2>Ruta WhatsApp Pro</h2>
      <div class="roadmap">
        <div><b>1. Conexión</b><span>WhatsApp Business Platform, número, cuenta Meta y webhook.</span></div>
        <div><b>2. Captura</b><span>Cada mensaje entrante crea o actualiza cliente automáticamente.</span></div>
        <div><b>3. Etiquetas</b><span>ACTIVA aplica etiquetas internas y, si el proveedor lo permite, sincroniza etiquetas de WhatsApp.</span></div>
        <div><b>4. Automatización</b><span>Reglas, plantillas aprobadas y secuencias según estado del embudo.</span></div>
      </div>
    </div>
  `;
  app.innerHTML = layout("Planes", content);
}

function renderSettings() {
  const calendarStatus = store.calendarConnected;
  const brand = store.brand;
  app.innerHTML = layout("Configuración", `
    <div class="grid two-col">
      <div class="panel">
        <h2>Marca del negocio</h2>
        <form onsubmit="saveBrand(event)" style="margin-top:14px">
          <div class="brand-preview">${logoMark()}<div><b>${brand.name}</b><br><span class="muted">Así se verá para el cliente después de comprar.</span></div></div>
          <div class="form-grid" style="margin-top:14px">
            <div class="field"><label>Nombre de marca</label><input name="brand_name" value="${brand.name}"></div>
            <div class="field"><label>Inicial</label><input name="brand_initial" maxlength="2" value="${brand.initial}"></div>
            <div class="field full"><label>Logo</label><input type="file" accept="image/*" onchange="previewLogo(event)"></div>
            <div class="field full"><label>Mensaje interno</label><textarea>Usar ACTIVA y ABC para responder con contexto, beneficio y siguiente paso.</textarea></div>
          </div>
          <div class="actions"><button class="primary" type="submit">Guardar marca</button><button class="ghost" type="button" onclick="clearLogo()">Usar logo ACTIVA</button></div>
        </form>
      </div>
      <div class="panel">
        <h2>Datos del negocio</h2>
        <div class="form-grid" style="margin-top:14px">
          <div class="field"><label>País por defecto</label><input value="+506 Costa Rica"></div>
          <div class="field"><label>Tipo de negocio</label><select><option>Negocio local</option><option>Salón de belleza</option><option>Tienda</option><option>Servicios</option><option>Mayorista</option></select></div>
        </div>
        <button class="primary" onclick="toast('Configuración guardada')">Guardar datos</button>
      </div>
      <div class="panel">
        <div class="section-title">
          <div>
            <h2>Google Calendar</h2>
            <p class="muted">Crea eventos de seguimiento en Google Calendar con cliente, WhatsApp, producto y motivo listos.</p>
          </div>
          <span class="badge ${calendarStatus ? "b-hot" : "b-pending"}">${calendarStatus ? "Activo" : "Demo"}</span>
        </div>
        <div class="calendar-preview">
          <b>Seguimiento ACTIVA</b>
          <span>9:00 AM - 10:00 AM</span>
          <small class="muted">Desde Seguimientos tocá “Calendario” para enviarlo a Google.</small>
        </div>
        <button class="${calendarStatus ? "ghost" : "primary"}" onclick="toggleGoogleCalendar()">${calendarStatus ? "Desactivar demo" : "Activar conector demo"}</button>
      </div>
      <div class="panel">
        <h2>Base para futuras versiones</h2>
        <p class="muted">Este MVP queda listo para conectar Supabase, OAuth real de Google Calendar, WhatsApp Business API, IA, Meta Ads, reportes, pagos y exportación a Excel.</p>
        <button class="danger" onclick="resetDemo()">Reiniciar datos demo</button>
      </div>
      <div class="panel">
        <div class="section-title">
          <div>
            <h2>Conectar WhatsApp Business</h2>
            <p class="muted">Conexión oficial para crear clientes desde mensajes entrantes, responder desde ACTIVA y usar plantillas aprobadas.</p>
          </div>
          <span class="badge ${hasPro() ? "b-hot" : "b-pending"}">${hasPro() ? "Pro activo" : "Pro"}</span>
        </div>
        ${renderWhatsAppConnectionPanel()}
      </div>
    </div>
  `);
}

function resetDemo() {
  if (!confirm("¿Reiniciar los datos de ejemplo?")) return;
  ["activa_clients", "activa_followups", "activa_templates", "activa_notes", "activa_messages", "activa_products"].forEach((k) => localStorage.removeItem(storageKey(k)));
  store.clients = seedClients;
  store.templates = store.templates;
  store.followUps = store.followUps;
  render();
}

function render() {
  if (state.booting) {
    app.innerHTML = `<div class="auth-shell"><section class="auth-card"><h2>Cargando ACTIVA CRM</h2><p class="muted">Verificando configuracion segura...</p></section></div>`;
    return;
  }
  if (!store.user) {
    if (state.publicPage === "auth") return renderAuth();
    if (["terms", "privacy", "acceptable"].includes(state.publicPage)) return renderLegalPage(state.publicPage);
    return renderLanding();
  }
  if (state.page === "onboarding") return renderOnboarding();
  if (state.page === "dashboard") return renderDashboard();
  if (state.page === "inbox") return renderInbox();
  if (state.page === "clients") return renderClients();
  if (state.page === "followups") return renderFollowups();
  if (state.page === "inventory") return renderInventory();
  if (state.page === "templates") return renderTemplates();
  if (state.page === "plans") return renderPlans();
  if (state.page === "settings") return renderSettings();
}

window.setPage = setPage;
window.state = state;
window.render = render;
window.showAuth = showAuth;
window.showLanding = showLanding;
window.showLegal = showLegal;
window.renderClients = renderClients;
window.renderInbox = renderInbox;
window.renderInventory = renderInventory;
window.renderTemplates = renderTemplates;
window.renderPlans = renderPlans;
window.authSubmit = authSubmit;
window.logout = logout;
window.openClientForm = openClientForm;
window.closeDrawer = closeDrawer;
window.saveClient = saveClient;
window.deleteClient = deleteClient;
window.openClientDetail = openClientDetail;
window.addNote = addNote;
window.openWhatsAppById = openWhatsAppById;
window.openWhatsApp = openWhatsApp;
window.copyText = copyText;
window.openIncomingMessageForm = openIncomingMessageForm;
window.saveIncomingMessage = saveIncomingMessage;
window.openReplyDrawer = openReplyDrawer;
window.openProductForm = openProductForm;
window.saveProduct = saveProduct;
window.copyProductMessage = copyProductMessage;
window.openFollowupForm = openFollowupForm;
window.saveFollowup = saveFollowup;
window.completeFollowup = completeFollowup;
window.openFollowupCalendar = openFollowupCalendar;
window.toggleGoogleCalendar = toggleGoogleCalendar;
window.setPlan = setPlan;
window.setBilling = setBilling;
window.resetDemo = resetDemo;
window.saveWhatsAppConnection = saveWhatsAppConnection;
window.testWhatsAppWebhook = testWhatsAppWebhook;

async function bootstrap() {
  render();
  await window.ACTIVA_SUPABASE?.init?.();
  try {
    const sessionUser = await window.ACTIVA_SUPABASE?.getSessionUser?.();
    if (sessionUser) {
      store.user = sessionUser;
      try {
        await loadWhatsAppConnection();
      } catch (error) {
        console.warn("No se pudo cargar la conexión WhatsApp", error);
      }
    } else if (window.ACTIVA_SUPABASE?.config.enabled || !isLocalDemoAllowed()) {
      localStorage.removeItem("activa_user");
    }
  } catch (error) {
    localStorage.removeItem("activa_user");
  }
  state.booting = false;
  render();
}

bootstrap();
