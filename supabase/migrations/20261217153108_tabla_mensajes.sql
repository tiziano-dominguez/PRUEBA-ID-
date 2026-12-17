-- =========================================================
-- Impacto Digital · Mensajes del formulario de contacto
-- =========================================================

create table public.leads (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 2 and 120),   -- nombre y apellido
  email      text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  message    text not null check (char_length(message) between 10 and 4000), -- consulta
  created_at timestamptz not null default now()
);

-- Seguridad: cualquiera puede ENVIAR un mensaje,
-- pero nadie de afuera puede leerlos, cambiarlos ni borrarlos.
alter table public.leads enable row level security;

create policy "leads_public_insert" on public.leads
  for insert to anon, authenticated with check (true);

grant insert on public.leads to anon, authenticated;
