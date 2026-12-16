"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/actions";

const initialState: ContactState = { status: "idle" };

const inputClass =
  "w-full rounded-xl border border-line bg-card px-4 py-3 text-foreground placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

export function ContactForm({ services }: { services: string[] }) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-line bg-card p-8 text-center" role="status">
        <p className="text-2xl font-semibold">{state.message ?? "¡Gracias!"}</p>
      </div>
    );
  }

  const f = state.fields ?? {};

  return (
    <form action={formAction} className="grid gap-4 rounded-2xl border border-line bg-card p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          Nombre
          <input name="name" required minLength={2} defaultValue={f.name} className={inputClass} autoComplete="name" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Email
          <input name="email" type="email" required defaultValue={f.email} className={inputClass} autoComplete="email" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          <span>Organización <span className="font-normal text-muted">(opcional)</span></span>
          <input name="organization" defaultValue={f.organization} className={inputClass} autoComplete="organization" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Servicio de interés
          <select name="service" defaultValue={f.service ?? ""} className={inputClass}>
            <option value="">Aún no lo sé</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium">
        ¿En qué podemos ayudarte?
        <textarea name="message" required minLength={10} rows={5} defaultValue={f.message} className={inputClass} />
      </label>

      {/* Campo trampa anti-spam (oculto para personas) */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {state.status === "error" && (
        <p className="text-sm font-medium text-red-600" role="alert">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="justify-self-start rounded-full bg-accent px-6 py-3 font-semibold text-accent-ink transition hover:brightness-95 disabled:opacity-60"
      >
        {pending ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  );
}
