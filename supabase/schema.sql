-- =========================================================
-- Impacto Digital · Esquema inicial
-- Ejecutar en Supabase: SQL Editor → New query → Run
-- =========================================================

-- Servicios que ofrece Impacto Digital
create table if not exists public.services (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  summary     text not null,
  features    text[] not null default '{}',
  icon        text,                         -- emoji o nombre de icono
  sort_order  int  not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);

-- Proyectos / casos de éxito del portfolio
create table if not exists public.projects (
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

-- Mensajes del formulario de contacto
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 2 and 120),
  email       text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  organization text check (char_length(organization) <= 160),
  service     text check (char_length(service) <= 120),
  message     text not null check (char_length(message) between 10 and 4000),
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------
-- Seguridad (Row Level Security)
-- Lo público puede LEER servicios/proyectos publicados
-- y CREAR leads, pero nunca leer los leads de otros.
-- ---------------------------------------------------------
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.leads    enable row level security;

drop policy if exists "services_public_read" on public.services;
create policy "services_public_read" on public.services
  for select to anon, authenticated using (published = true);

drop policy if exists "projects_public_read" on public.projects;
create policy "projects_public_read" on public.projects
  for select to anon, authenticated using (published = true);

drop policy if exists "leads_public_insert" on public.leads;
create policy "leads_public_insert" on public.leads
  for insert to anon, authenticated with check (true);
