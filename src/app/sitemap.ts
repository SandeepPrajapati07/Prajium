import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { articles } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${siteConfig.url}${p}`;
  return [
    { url: u("/"), changeFrequency: "monthly", priority: 1 },
    ...["/about", "/services", "/work", "/blog", "/contact"].map((p) => ({
      url: u(p),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...services.map((s) => ({ url: u(`/services/${s.slug}`), priority: 0.7 })),
    ...solutions.map((s) => ({ url: u(`/solutions/${s.slug}`), priority: 0.8 })),
    ...projects.map((p) => ({ url: u(`/work/${p.slug}`), priority: p.featured ? 0.7 : 0.5 })),
    ...articles.map((a) => ({ url: u(`/blog/${a.slug}`), lastModified: a.updated ?? a.date, priority: 0.6 })),
  ];
}
