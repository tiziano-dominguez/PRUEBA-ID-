-- Datos de ejemplo. Editalos desde el Table Editor de Supabase.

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

insert into public.projects (slug, title, client, summary, tags, service_id, sort_order)
select v.slug, v.title, v.client, v.summary, v.tags, s.id, v.sort_order
from (values
  ('caso-estrategia-1', 'Plan digital para una fundación educativa', 'Cliente de ejemplo',
   'Caso de ejemplo: diagnóstico y plan de comunicación a 12 meses.', array['Diagnóstico','Plan'], 'estrategia-digital', 1),
  ('caso-estrategia-2', 'Tablero de indicadores de impacto', 'Cliente de ejemplo',
   'Caso de ejemplo: definición de KPIs y medición mensual de resultados.', array['KPIs'], 'estrategia-digital', 2),
  ('caso-web-1', 'Sitio web para una ONG ambiental', 'Cliente de ejemplo',
   'Caso de ejemplo: sitio accesible con sección de donaciones online.', array['Web','Donaciones'], 'diseno-web', 3),
  ('caso-web-2', 'Landing para una campaña de voluntariado', 'Cliente de ejemplo',
   'Caso de ejemplo: página de inscripción con formulario y seguimiento.', array['Landing'], 'diseno-web', 4),
  ('caso-redes-1', 'Campaña en redes por el Día del Agua', 'Cliente de ejemplo',
   'Caso de ejemplo: calendario editorial y piezas para Instagram y LinkedIn.', array['Instagram','Campaña'], 'redes-sociales', 5),
  ('caso-redes-2', 'Comunidad online para emprendedores', 'Cliente de ejemplo',
   'Caso de ejemplo: gestión de comunidad y contenido semanal.', array['Comunidad'], 'redes-sociales', 6),
  ('caso-datos-1', 'CRM de donantes', 'Cliente de ejemplo',
   'Caso de ejemplo: migración de planillas a un CRM con reportes automáticos.', array['CRM'], 'datos-automatizacion', 7),
  ('caso-datos-2', 'Automatización de reportes con IA', 'Cliente de ejemplo',
   'Caso de ejemplo: resúmenes mensuales generados automáticamente.', array['IA','Reportes'], 'datos-automatizacion', 8)
) as v(slug, title, client, summary, tags, service_slug, sort_order)
join public.services s on s.slug = v.service_slug
on conflict (slug) do nothing;
