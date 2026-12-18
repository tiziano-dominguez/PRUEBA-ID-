// Envío de emails con Resend (https://resend.com).
// Variables de entorno (se cargan en Vercel, NO en el código):
//   RESEND_API_KEY     llave secreta de Resend
//   CONTACT_TO_EMAIL   a dónde llegan los avisos de nuevas consultas
//   RESEND_FROM        remitente. Mientras el dominio no esté verificado en Resend,
//                      se usa "onboarding@resend.dev", que solo puede escribir al
//                      email de tu cuenta de Resend (por eso no se manda la confirmación
//                      al visitante hasta verificar el dominio).

const TEST_SENDER = "Impacto Digital <onboarding@resend.dev>";

type Lead = { name: string; email: string; message: string };

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendEmail(payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`Resend respondió ${res.status}: ${await res.text()}`);
  }
}

/**
 * Manda el aviso al equipo y la confirmación al visitante.
 * Nunca lanza errores: si algo falla, lo registra y la consulta
 * igual queda guardada en Supabase.
 */
export async function sendLeadEmails(lead: Lead) {
  const to = process.env.CONTACT_TO_EMAIL;
  if (!process.env.RESEND_API_KEY || !to) {
    console.warn("Emails desactivados: faltan RESEND_API_KEY o CONTACT_TO_EMAIL.");
    return;
  }
  const from = process.env.RESEND_FROM || TEST_SENDER;
  const domainVerified = !from.includes("resend.dev");

  const name = escapeHtml(lead.name);
  const message = escapeHtml(lead.message).replace(/\n/g, "<br>");

  const tasks: Promise<void>[] = [
    // 1. Aviso para el equipo. "Responder" le contesta directo al visitante.
    sendEmail({
      from,
      to: [to],
      reply_to: lead.email,
      subject: `Nueva consulta de ${lead.name}`,
      html: `<p><strong>Nombre y apellido:</strong> ${name}</p>
<p><strong>Email:</strong> ${escapeHtml(lead.email)}</p>
<p><strong>Consulta:</strong><br>${message}</p>
<p style="color:#888">Respondé este email para contestarle directamente.</p>`,
    }),
  ];

  // 2. Confirmación para el visitante (solo con dominio verificado en Resend).
  if (domainVerified) {
    tasks.push(
      sendEmail({
        from,
        to: [lead.email],
        reply_to: to,
        subject: "Recibimos tu consulta · Impacto Digital",
        html: `<p>Hola ${name},</p>
<p>¡Gracias por escribirnos! Recibimos tu consulta y te vamos a responder muy pronto.</p>
<p>Esto es lo que nos enviaste:</p>
<blockquote style="border-left:3px solid #ff5a36;padding-left:12px;color:#555">${message}</blockquote>
<p>Saludos,<br>El equipo de Impacto Digital</p>`,
      }),
    );
  }

  const results = await Promise.allSettled(tasks);
  for (const r of results) {
    if (r.status === "rejected") console.error("Error enviando email:", r.reason);
  }
}
