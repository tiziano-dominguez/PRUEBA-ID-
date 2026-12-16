-- Datos de ejemplo: edítalos con los servicios y proyectos reales.
insert into public.services (slug, title, summary, features, icon, sort_order) values
  ('estrategia-digital', 'Estrategia digital',
   'Definimos objetivos, públicos y canales para que tu presencia digital genere impacto medible.',
   array['Diagnóstico digital','Plan de comunicación','KPIs y medición'], '🧭', 1),
  ('diseno-web', 'Diseño y desarrollo web',
   'Sitios rápidos, accesibles y fáciles de administrar, pensados para convertir visitas en acción.',
   array['Diseño UX/UI','Desarrollo a medida','Accesibilidad y SEO'], '💻', 2),
  ('redes-sociales', 'Redes sociales y contenido',
   'Contenido que conecta con tu comunidad y la moviliza alrededor de tu causa.',
   array['Calendario editorial','Producción de contenido','Community management'], '📣', 3),
  ('datos-automatizacion', 'Datos y automatización',
   'Herramientas y flujos que ahorran tiempo a tu equipo y te ayudan a decidir con datos.',
   array['Dashboards','Integraciones y CRM','Automatización con IA'], '⚙️', 4)
on conflict (slug) do nothing;

insert into public.projects (slug, title, client, summary, tags, sort_order) values
  ('proyecto-ejemplo-1', 'Proyecto de ejemplo', 'Cliente ejemplo',
   'Reemplaza este texto con un caso real: el reto, lo que hicimos y el resultado.',
   array['Web','Estrategia'], 1),
  ('proyecto-ejemplo-2', 'Otro proyecto de ejemplo', 'Cliente ejemplo',
   'Describe brevemente el impacto logrado (por ejemplo, +40% de donaciones online).',
   array['Redes sociales'], 2)
on conflict (slug) do nothing;
