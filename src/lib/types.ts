export type Service = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  features: string[];
  icon: string | null;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  client: string | null;
  summary: string;
  image_url: string | null;
  project_url: string | null;
  tags: string[];
  service_id: string | null;
};
