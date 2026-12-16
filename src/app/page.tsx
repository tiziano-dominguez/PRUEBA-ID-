import { getProjects, getServices } from "@/lib/data";
import { ContactForm } from "@/components/ContactForm";

const steps = [
  { n: "01", title: "Escuchamos", text: "Entendemos tu misión, tu público y lo que necesitas lograr." },
  { n: "02", title: "Diseñamos", text: "Proponemos una estrategia y un plan de trabajo claros." },
  { n: "03", title: "Construimos", text: "Ejecutamos con entregas frecuentes y comunicación constante." },
  { n: "04", title: "Medimos", text: "Analizamos resultados y mejoramos de forma continua." },
];

export default async function Home() {
  const [services, projects] = await Promise.all([getServices(), getProjects()]);

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line/70 bg-background/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold tracking-tight">
            Impacto<span className="text-accent">Digital</span>
          </a>
          <div className="hidden gap-8 text-sm font-medium text-muted sm:flex">
            <a href="#servicios" className="hover:text-foreground">Servicios</a>
            <a href="#proyectos" className="hover:text-foreground">Proyectos</a>
            <a href="#proceso" className="hover:text-foreground">Proceso</a>
          </div>
          <a href="#contacto" className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background hover:opacity-90">
            Hablemos
          </a>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28">
          <p className="mb-5 inline-block rounded-full border border-line bg-card px-3 py-1 text-sm text-muted">
            Agencia digital para organizaciones con propósito
          </p>
          <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
            Tecnología y comunicación para <span className="text-accent">multiplicar tu impacto</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            Ayudamos a ONGs, fundaciones y empresas sociales a crecer en digital: estrategia, web,
            contenido y datos, con un equipo que entiende tu causa.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#contacto" className="rounded-full bg-accent px-6 py-3 font-semibold text-accent-ink hover:brightness-95">
              Cuéntanos tu proyecto
            </a>
            <a href="#servicios" className="rounded-full border border-line bg-card px-6 py-3 font-semibold hover:border-foreground/30">
              Ver servicios
            </a>
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" className="scroll-mt-20 border-t border-line bg-card/60">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Servicios</h2>
            <p className="mt-3 max-w-2xl text-muted">Soluciones a medida, solas o combinadas, según la etapa de tu organización.</p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {services.map((s) => (
                <article key={s.id} className="rounded-2xl border border-line bg-card p-7 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-foreground/5">
                  {s.icon && <div className="mb-4 text-3xl" aria-hidden="true">{s.icon}</div>}
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.summary}</p>
                  {s.features.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.features.map((f) => (
                        <li key={f} className="rounded-full bg-background px-3 py-1 text-sm">{f}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Proyectos */}
        <section id="proyectos" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Proyectos</h2>
          <p className="mt-3 max-w-2xl text-muted">Algunos trabajos de los que estamos orgullosos.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.id} className="overflow-hidden rounded-2xl border border-line bg-card">
                {p.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image_url} alt={p.title} className="aspect-video w-full object-cover" />
                ) : (
                  <div className="aspect-video w-full bg-gradient-to-br from-accent/80 to-foreground" aria-hidden="true" />
                )}
                <div className="p-7">
                  {p.client && <p className="text-sm font-medium text-accent">{p.client}</p>}
                  <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-muted">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-line px-3 py-1 text-xs">{t}</span>
                    ))}
                    {p.project_url && (
                      <a href={p.project_url} target="_blank" rel="noopener noreferrer" className="ml-auto text-sm font-semibold underline underline-offset-4">
                        Ver proyecto →
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Proceso */}
        <section id="proceso" className="scroll-mt-20 bg-foreground text-background">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Cómo trabajamos</h2>
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <li key={s.n}>
                  <span className="font-mono text-sm text-accent">{s.n}</span>
                  <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-background/70">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="scroll-mt-20 mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Hablemos de tu proyecto</h2>
            <p className="mt-3 text-muted">
              Escríbenos y te respondemos en menos de 48 horas con próximos pasos.
            </p>
          </div>
          <ContactForm services={services.map((s) => s.title)} />
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:justify-between">
          <p>© <CurrentYear /> Impacto Digital</p>
          <p>Hecho con Next.js, Supabase y Vercel</p>
        </div>
      </footer>
    </>
  );
}

async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}
