# Impacto Digital · Portfolio de servicios

Sitio de portfolio hecho con **Next.js 16** (App Router + Tailwind), **Supabase** (base de datos) y **Vercel** (hosting).

- Servicios y proyectos se leen de Supabase (se cachean 1 hora).
- El formulario de contacto guarda los mensajes en la tabla `leads`.
- Sin Supabase configurado, el sitio muestra datos de ejemplo (`src/lib/fallback.ts`).

## 1. Configurar Supabase

1. Crea un proyecto en https://supabase.com.
2. En **SQL Editor**, ejecuta `supabase/schema.sql` (tablas + seguridad RLS) y luego `supabase/seed.sql` (datos de ejemplo).
3. En **Project Settings → API**, copia la *Project URL* y la *anon / publishable key*.
4. Copia `.env.example` a `.env.local` y pega esos valores.

Para editar servicios o proyectos usa el **Table Editor** de Supabase. Los mensajes del formulario aparecen en la tabla `leads`.

## 2. Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## 3. Publicar en Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. En https://vercel.com → **Add New → Project**, importa el repositorio.
3. En **Environment Variables**, añade `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. **Deploy**. (También puedes usar la integración oficial de Supabase en el Marketplace de Vercel, que añade las variables automáticamente.)

## Estructura

```
supabase/schema.sql      Tablas services, projects, leads + políticas RLS
supabase/seed.sql        Datos de ejemplo
src/app/page.tsx         Página principal (hero, servicios, proyectos, proceso, contacto)
src/app/actions.ts       Server Action del formulario de contacto
src/components/ContactForm.tsx
src/lib/data.ts          Lectura de datos desde Supabase (con caché)
src/lib/supabase.ts      Cliente de Supabase
src/app/globals.css      Colores de marca (variables --accent, --foreground…)
```
