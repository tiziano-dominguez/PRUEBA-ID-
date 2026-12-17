import type { Project, Service } from "./types";

// Contenido de la página (opción 2: se edita en el código).
// Por ahora son ejemplos; en el paso 4 cargamos los servicios y casos reales.
export const services: Service[] = [
  { id: "s1", slug: "estrategia-digital", title: "Estrategia digital", icon: "🧭",
    summary: "Definimos objetivos, públicos y canales para que tu presencia digital genere impacto medible.",
    features: ["Diagnóstico digital", "Plan de comunicación", "KPIs y medición"] },
  { id: "s2", slug: "diseno-web", title: "Diseño y desarrollo web", icon: "💻",
    summary: "Sitios rápidos, accesibles y fáciles de administrar, pensados para convertir visitas en acción.",
    features: ["Diseño UX/UI", "Desarrollo a medida", "Accesibilidad y SEO"] },
];

export const projects: Project[] = [
  { id: "p1", slug: "ejemplo-1", title: "Caso de ejemplo", client: "Cliente de ejemplo",
    summary: "Caso de ejemplo. Lo reemplazamos por los casos reales más adelante.",
    image_url: null, project_url: null, tags: ["Ejemplo"], service_id: "s1" },
  { id: "p2", slug: "ejemplo-2", title: "Otro caso de ejemplo", client: "Cliente de ejemplo",
    summary: "Otro caso de ejemplo.",
    image_url: null, project_url: null, tags: ["Ejemplo"], service_id: "s2" },
];
