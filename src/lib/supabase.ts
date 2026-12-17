import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/**
 * Cliente de Supabase para el servidor (sin sesión de usuario).
 * Devuelve null si faltan las variables de entorno, para que el sitio
 * funcione con datos de ejemplo mientras configuras Supabase.
 */
export function getSupabase(): SupabaseClient | null {
  if (!url || !publishableKey) return null;
  return createClient(url, publishableKey, { auth: { persistSession: false } });
}
