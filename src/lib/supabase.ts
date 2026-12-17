import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Dirección pública del proyecto Supabase "Prueba ID".
// No son secretos: la URL y la clave publicable están pensadas para ir en la página.
// Si se cargan variables de entorno (en .env.local o en Vercel), tienen prioridad.
const DEFAULT_URL = "https://kksfhogzxuvtqabjynqz.supabase.co";
const DEFAULT_PUBLISHABLE_KEY = "sb_publishable_E4VCqV8zXoQ66U-TxFL4rQ_p6qPYS5j";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || DEFAULT_PUBLISHABLE_KEY;

/** Cliente de Supabase para el servidor (sin sesión de usuario). */
export function getSupabase(): SupabaseClient {
  return createClient(url, publishableKey, { auth: { persistSession: false } });
}
