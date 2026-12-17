import { cacheLife, cacheTag } from "next/cache";
import { getSupabase } from "./supabase";
import { fallbackProjects, fallbackServices } from "./fallback";
import type { Project, Service } from "./types";

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("services");

  const supabase = getSupabase();
  if (!supabase) return fallbackServices;

  const { data, error } = await supabase
    .from("services")
    .select("id, slug, title, summary, features, icon")
    .eq("published", true)
    .order("sort_order");

  if (error) {
    console.error("Error cargando servicios:", error.message);
    return fallbackServices;
  }
  return data;
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  const supabase = getSupabase();
  if (!supabase) return fallbackProjects;

  const { data, error } = await supabase
    .from("projects")
    .select("id, slug, title, client, summary, image_url, project_url, tags, service_id")
    .eq("published", true)
    .order("sort_order");

  if (error) {
    console.error("Error cargando proyectos:", error.message);
    return fallbackProjects;
  }
  return data;
}
