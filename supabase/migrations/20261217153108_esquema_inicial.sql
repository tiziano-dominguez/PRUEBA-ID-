-- =========================================================
-- Impacto Digital · Esquema inicial
--   services  = las categorías de servicio
--   projects  = casos de ejemplo, cada uno dentro de una categoría
--   leads     = mensajes del formulario de contacto
-- =========================================================

create table public.services (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  summary     text not null,
  features    text[] not null default '{}',
  icon        text,
  sort_order  int  not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table public.projects (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  client      text,
  summary     text not null,
  image_url   text,
  project_url text,
  tags        text[] not null default '{}',
  service_id  uuid references public.services(id) on delete set null,
  sort_order  int  not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);
create index projects_service_id_idx on public.projects (service_id);

create table public.leads (
  id           uuid primary key default gen_random_uuid(),
  name         text not null check (char_length(name) between 2 and 120),
  email        text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  organization text check (char_length(organization) <= 160),
  service      text check (char_length(service) <= 120),
  message      text not null check (char_length(message) between 10 and 4000),
  created_at   timestamptz not null default now()
);

-- Seguridad: el público puede LEER servicios y casos publicados
-- y ENVIAR mensajes, pero nunca leer los mensajes guardados.
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.leads    enable row level security;

create policy "services_public_read" on public.services
  for select to anon, authenticated using (published = true);

create policy "projects_public_read" on public.projects
  for select to anon, authenticated using (published = true);

create policy "leads_public_insert" on public.leads
  for insert to anon, authenticated with check (true);

grant select on public.services, public.projects to anon, authenticated;
grant insert on public.leads to anon, authenticated;
