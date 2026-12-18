# Impacto Digital · Portfolio de servicios

Página de servicios hecha con **Next.js** (código de la página), **Supabase** (guarda los mensajes del formulario) y **Vercel** (la publica en internet).

## Cómo funciona

```
GitHub (código) ──▶ Vercel (publica la página) ──▶ visitante
                                                     │ envía el formulario
                         Supabase (tabla leads) ◀────┘
```

- Los **servicios y casos** están en `src/lib/content.ts` (se editan en el código).
- Los **mensajes del formulario** se guardan en Supabase, en la tabla `leads`. Se ven en Supabase → Table Editor → `leads`.
- Cada cambio que se guarda en GitHub se publica solo en Vercel.

## Variables de entorno

La dirección de Supabase ya está escrita en `src/lib/supabase.ts` (no es secreta). Opcionalmente se puede cambiar con estas variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://kksfhogzxuvtqabjynqz.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

- En tu computadora: en el archivo `.env.local` (no se sube a GitHub).
- En Vercel: Project → Settings → Environment Variables.

## Emails (Resend)

Cuando llega una consulta, `src/lib/email.ts` manda:
1. un aviso al equipo (a `CONTACT_TO_EMAIL`), y
2. una confirmación al visitante (solo cuando el dominio está verificado en Resend y se define `RESEND_FROM`).

Variables que se cargan en Vercel (son secretas, no van en el código):

```
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=tu@email.org
RESEND_FROM=Impacto Digital <hola@tudominio.org>   # opcional, con dominio verificado
```

## Base de datos

Los cambios de la base quedan guardados como migraciones en `supabase/migrations/`.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrí http://localhost:3000.

## Estructura

```
src/app/page.tsx                 Página principal
src/app/actions.ts               Guarda el formulario en Supabase
src/components/ContactForm.tsx   Formulario (nombre y apellido, email, consulta)
src/components/CasesByCategory.tsx  Casos filtrados por categoría
src/lib/content.ts               Servicios y casos
src/lib/supabase.ts              Conexión con Supabase
supabase/migrations/             Tabla leads + reglas de seguridad
```
