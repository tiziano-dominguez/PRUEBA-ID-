import type { Project, Service } from "./types";

// Datos que se muestran si Supabase todavía no está configurado.
export const fallbackServices: Service[] = [
  { id: "1", slug: "estrategia-digital", title: "Estrategia digital", icon: "🧭",
    summary: "Definimos objetivos, públicos y canales para que tu presencia digital genere impacto medible.",
    features: ["Diagnóstico digital", "Plan de comunicación", "KPIs y medición"] },
  { id: "2", slug: "diseno-web", title: "Diseño y desarrollo web", icon: "💻",
    summary: "Sitios rápidos, accesibles y fáciles de administrar, pensados para convertir visitas en acción.",
    features: ["Diseño UX/UI", "Desarrollo a medida", "Accesibilidad y SEO"] },
  { id: "3", slug: "redes-sociales", title: "Redes sociales y contenido", icon: "📣",
    summary: "Contenido que conecta con tu comunidad y la moviliza alrededor de tu causa.",
    features: ["Calendario editorial", "Producción de contenido", "Community management"] },
  { id: "4", slug: "datos-automatizacion", title: "Datos y automatización", icon: "⚙️",
    summary: "Herramientas y flujos que ahorran tiempo a tu equipo y te ayudan a decidir con datos.",
    features: ["Dashboards", "Integraciones y CRM", "Automatización con IA"] },
];

export const fallbackProjects: Project[] = [
  { id: "1", slug: "proyecto-ejemplo-1", title: "Proyecto de ejemplo", client: "Cliente ejemplo",
    summary: "Reemplaza este texto con un caso real: el reto, lo que hicimos y el resultado.",
    image_url: null, project_url: null, tags: ["Web", "Estrategia"] },
  { id: "2", slug: "proyecto-ejemplo-2", title: "Otro proyecto de ejemplo", client: "Cliente ejemplo",
    summary: "Describe brevemente el impacto logrado (por ejemplo, +40% de donaciones online).",
    image_url: null, project_url: null, tags: ["Redes sociales"] },
];
