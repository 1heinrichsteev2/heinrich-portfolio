import type { MetadataRoute } from "next";
import { PROJECTS, SITE } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const lastModified = new Date();
  return [
    { url: base, lastModified, priority: 1 },
    ...PROJECTS.map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified,
      priority: 0.8,
    })),
  ];
}
