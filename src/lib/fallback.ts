import type { Project, Service } from "./types";

// Datos que se muestran solo si Supabase no está configurado.
export const fallbackServices: Service[] = [
  { id: "s1", slug: "estrategia-digital", title: "Estrategia digital", icon: "🧭",
    summary: "Definimos objetivos, públicos y canales para que tu presencia digital genere impacto medible.",
    features: ["Diagnóstico digital", "Plan de comunicación", "KPIs y medición"] },
  { id: "s2", slug: "diseno-web", title: "Diseño y desarrollo web", icon: "💻",
    summary: "Sitios rápidos, accesibles y fáciles de administrar, pensados para convertir visitas en acción.",
    features: ["Diseño UX/UI", "Desarrollo a medida", "Accesibilidad y SEO"] },
];

export const fallbackProjects: Project[] = [
  { id: "p1", slug: "ejemplo-1", title: "Caso de ejemplo (sin Supabase)", client: "Cliente de ejemplo",
    summary: "Este caso viene del código. Cuando Supabase esté conectado vas a ver los casos de la base de datos.",
    image_url: null, project_url: null, tags: ["Ejemplo"], service_id: "s1" },
  { id: "p2", slug: "ejemplo-2", title: "Otro caso de ejemplo (sin Supabase)", client: "Cliente de ejemplo",
    summary: "Este caso también viene del código.",
    image_url: null, project_url: null, tags: ["Ejemplo"], service_id: "s2" },
];
