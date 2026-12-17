"use client";

import { useState } from "react";
import type { Project, Service } from "@/lib/types";

export function CasesByCategory({ services, projects }: { services: Service[]; projects: Project[] }) {
  const [active, setActive] = useState<string>("all");
  const categories = services.filter((s) => projects.some((p) => p.service_id === s.id));
  const visible = active === "all" ? projects : projects.filter((p) => p.service_id === active);
  const categoryName = (id: string | null) => services.find((s) => s.id === id)?.title;

  const tab = (id: string, label: string) => (
    <button
      key={id}
      type="button"
      onClick={() => setActive(id)}
      aria-pressed={active === id}
      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
        active === id ? "border-foreground bg-foreground text-background" : "border-line bg-card hover:border-foreground/30"
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        {tab("all", "Todos")}
        {categories.map((c) => tab(c.id, c.title))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {visible.map((p) => (
          <article key={p.id} className="overflow-hidden rounded-2xl border border-line bg-card">
            {p.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image_url} alt={p.title} className="aspect-video w-full object-cover" />
            ) : (
              <div className="aspect-video w-full bg-gradient-to-br from-accent/80 to-foreground" aria-hidden="true" />
            )}
            <div className="p-7">
              <p className="text-sm font-medium text-accent">
                {categoryName(p.service_id)}
                {p.client && <span className="text-muted"> · {p.client}</span>}
              </p>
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
    </>
  );
}
