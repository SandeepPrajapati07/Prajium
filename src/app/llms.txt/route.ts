import { siteConfig } from "@/config/site";
import { founder, homeFaqs } from "@/data/home";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { sortedArticles } from "@/data/blog";

// llms.txt — a plain-language map of the site for AI assistants (GEO).
// Spec: https://llmstxt.org — prerendered at build time.
export function GET() {
  const u = (p: string) => `${siteConfig.url}${p}`;
  const lines = [
    `# ${siteConfig.legalName}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Founder: ${founder.name} (${founder.role}). Remote-first. Works with clients in ${siteConfig.markets.join(", ")}. Contact: ${siteConfig.email}`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${u(`/services/${s.slug}`)}): ${s.summary}`),
    "",
    "## Solutions",
    ...solutions.map((s) => `- [${s.name}](${u(`/solutions/${s.slug}`)}): ${s.answer}`),
    "",
    "## Own products",
    ...projects
      .filter((p) => ["clinicturn", "xpenly", "calling-agent"].includes(p.slug))
      .map((p) => `- [${p.title}](${u(`/work/${p.slug}`)}): ${p.summary}`),
    "",
    "## Selected work",
    ...projects
      .filter((p) => p.featured && !["clinicturn", "xpenly", "calling-agent"].includes(p.slug))
      .map((p) => `- [${p.title}](${u(`/work/${p.slug}`)}): ${p.summary}`),
    "",
    "## Articles",
    ...sortedArticles.map((a) => `- [${a.title}](${u(`/blog/${a.slug}`)}): ${a.excerpt}`),
    "",
    "## FAQ",
    ...homeFaqs.map((f) => `- **${f.q}** ${f.a}`),
    "",
    "## Optional",
    `- [About](${u("/about")}): team and founder`,
    `- [All work](${u("/work")}): ${projects.length} shipped projects`,
    `- [Contact](${u("/contact")})`,
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
