const ACTIVA_CONFIG = {
  ready: false,
  enabled: false,
  client: null,
  appEnv: "production",
  error: "",
};

function normalizeSupabaseUser(sessionUser) {
  if (!sessionUser) return null;
  const metadata = sessionUser.user_metadata || {};
  return {
    id: sessionUser.id,
    name: metadata.name || sessionUser.email?.split("@")[0] || "Usuario",
    email: sessionUser.email,
    role: metadata.role || "admin",
    created_at: sessionUser.created_at || new Date().toISOString(),
  };
}

async function ensureUserProfile(sessionUser) {
  if (!ACTIVA_CONFIG.enabled || !sessionUser) return;
  const metadata = sessionUser.user_metadata || {};
  const { error } = await ACTIVA_CONFIG.client.rpc("ensure_current_user_profile", {
    profile_name: metadata.name || sessionUser.email?.split("@")[0] || "Usuario",
  });
  if (error && !String(error.message || "").includes("Could not find the function")) {
    throw error;
  }
}

async function initSupabase() {
  try {
    const response = await fetch("/api/public-config", { cache: "no-store" });
    if (!response.ok) throw new Error("No se pudo leer la configuracion publica.");
    const config = await response.json();
    ACTIVA_CONFIG.appEnv = config.appEnv || "production";

    if (!config.supabaseUrl || !config.supabaseAnonKey) {
      ACTIVA_CONFIG.ready = true;
      ACTIVA_CONFIG.enabled = false;
      ACTIVA_CONFIG.error = "Faltan SUPABASE_URL y SUPABASE_ANON_KEY en Netlify.";
      return ACTIVA_CONFIG;
    }

    if (!window.supabase?.createClient) {
      throw new Error("No cargo la libreria publica de Supabase.");
    }

    ACTIVA_CONFIG.client = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
    ACTIVA_CONFIG.ready = true;
    ACTIVA_CONFIG.enabled = true;
    return ACTIVA_CONFIG;
  } catch (error) {
    ACTIVA_CONFIG.ready = true;
    ACTIVA_CONFIG.enabled = false;
    ACTIVA_CONFIG.error = error.message || "No se pudo iniciar Supabase.";
    return ACTIVA_CONFIG;
  }
}

async function getSupabaseSessionUser() {
  if (!ACTIVA_CONFIG.enabled) return null;
  const { data, error } = await ACTIVA_CONFIG.client.auth.getSession();
  if (error) throw error;
  await ensureUserProfile(data.session?.user);
  return normalizeSupabaseUser(data.session?.user);
}

async function getSupabaseAccessToken() {
  if (!ACTIVA_CONFIG.enabled) return "";
  const { data, error } = await ACTIVA_CONFIG.client.auth.getSession();
  if (error) throw error;
  return data.session?.access_token || "";
}

async function signInWithSupabase(email, password) {
  const { data, error } = await ACTIVA_CONFIG.client.auth.signInWithPassword({ email, password });
  if (error) throw error;
  await ensureUserProfile(data.user);
  return normalizeSupabaseUser(data.user);
}

async function signUpWithSupabase(email, password, name) {
  const { data, error } = await ACTIVA_CONFIG.client.auth.signUp({
    email,
    password,
    options: { data: { name, role: "admin" } },
  });
  if (error) throw error;
  await ensureUserProfile(data.user);
  return normalizeSupabaseUser(data.user);
}

async function signOutSupabase() {
  if (!ACTIVA_CONFIG.enabled) return;
  await ACTIVA_CONFIG.client.auth.signOut();
}

window.ACTIVA_SUPABASE = {
  config: ACTIVA_CONFIG,
  init: initSupabase,
  getSessionUser: getSupabaseSessionUser,
  getAccessToken: getSupabaseAccessToken,
  signIn: signInWithSupabase,
  signUp: signUpWithSupabase,
  signOut: signOutSupabase,
};
