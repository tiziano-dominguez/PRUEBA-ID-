"use server";

import { getSupabase } from "@/lib/supabase";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fields?: Record<string, string>;
};

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const fields = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    organization: String(formData.get("organization") ?? "").trim(),
    service: String(formData.get("service") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  // Campo trampa anti-spam: los humanos no lo ven, los bots lo rellenan.
  if (formData.get("website")) return { status: "success" };

  if (fields.name.length < 2) return { status: "error", message: "Escribe tu nombre.", fields };
  if (!EMAIL_RE.test(fields.email)) return { status: "error", message: "El email no parece válido.", fields };
  if (fields.message.length < 10) return { status: "error", message: "Cuéntanos un poco más (mínimo 10 caracteres).", fields };

  const supabase = getSupabase();
  if (!supabase) {
    return { status: "error", message: "El formulario aún no está conectado a Supabase.", fields };
  }

  const { error } = await supabase.from("leads").insert({
    name: fields.name.slice(0, 120),
    email: fields.email,
    organization: fields.organization.slice(0, 160) || null,
    service: fields.service.slice(0, 120) || null,
    message: fields.message.slice(0, 4000),
  });

  if (error) {
    console.error("Error guardando lead:", error.message);
    return { status: "error", message: "No pudimos enviar tu mensaje. Inténtalo de nuevo.", fields };
  }

  return { status: "success", message: "¡Gracias! Te responderemos muy pronto." };
}
