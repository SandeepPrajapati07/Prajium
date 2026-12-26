import { describe, expect, it } from "vitest";
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd, projectJsonLd, serviceJsonLd } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { getProject, projects } from "@/data/projects";
import { solutions } from "@/data/solutions";
import { articles } from "@/data/blog";
import { fullTitle, pageMeta } from "@/lib/page-meta";
import { services } from "@/data/services";
import { homeFaqs } from "@/data/home";
import { GET as llms } from "@/app/llms.txt/route";
import robots from "@/app/robots";

describe("structured data", () => {
  it("describes the organization as serving every market, with no raw '<'", () => {
    const json = organizationJsonLd();
    expect(json).not.toContain("<");
    const org = JSON.parse(json)["@graph"].find((n: { "@type": string[] }) => Array.isArray(n["@type"]));
    expect(org.name).toBe(siteConfig.legalName);
    expect(org.areaServed.map((a: { name: string }) => a.name)).toEqual(siteConfig.markets);
    expect(org.founder.name).toBe("Sandeep Prajapati");
  });

  it("builds breadcrumbs with Home first and omits item for the current page", () => {
    const data = JSON.parse(breadcrumbJsonLd([{ label: "Work", href: "/work" }, { label: "ClinicTurn" }]));
    expect(data.itemListElement.map((i: { name: string }) => i.name)).toEqual(["Home", "Work", "ClinicTurn"]);
    expect(data.itemListElement[2].item).toBeUndefined();
  });

  it("marks own products as SoftwareApplication and client work as CreativeWork", () => {
    expect(JSON.parse(projectJsonLd(getProject("clinicturn")!))["@type"]).toBe("SoftwareApplication");
    expect(JSON.parse(projectJsonLd(getProject("api-gateway")!))["@type"]).toBe("CreativeWork");
  });

  it("emits Service and FAQPage schema", () => {
    expect(JSON.parse(serviceJsonLd(services[0]))["@type"]).toBe("Service");
    expect(JSON.parse(faqJsonLd(homeFaqs)).mainEntity).toHaveLength(homeFaqs.length);
  });
});

describe("search snippets", () => {
  const entries = [
    ...services.map((s) => [s.seoTitle, s.seoDescription]),
    ...solutions.map((s) => [s.seoTitle, s.description]),
    ...projects.map((p) => [p.seoTitle ?? p.title, p.seoDescription ?? p.summary]),
    ...articles.map((a) => [a.seoTitle ?? a.title, a.excerpt]),
  ];

  it("fit in a search result and are unique", () => {
    for (const [title, description] of entries) {
      expect(fullTitle(title).length, title).toBeLessThanOrEqual(65);
      expect(description.length, title).toBeLessThanOrEqual(165);
    }
    expect(new Set(entries.map(([t]) => t)).size).toBe(entries.length);
    expect(siteConfig.metaDescription.length).toBeLessThanOrEqual(165);
  });

  it("give every page its own share image, title and URL", () => {
    const meta = pageMeta({ title: "T", description: "D", path: "/x" });
    expect(meta.openGraph).toMatchObject({ title: "T", url: "/x" });
    expect(meta.openGraph?.images).toBeTruthy();
  });
});

describe("GEO endpoints", () => {
  it("serves llms.txt with the company, services and FAQ", async () => {
    const res = llms();
    expect(res.headers.get("content-type")).toContain("text/plain");
    const text = await res.text();
    expect(text.startsWith(`# ${siteConfig.legalName}`)).toBe(true);
    expect(text).toContain("## Services");
    expect(text).toContain("ClinicTurn");
    expect(text).toContain("## FAQ");
  });

  it("welcomes AI crawlers but keeps /api private", () => {
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    const ai = rules.find((x) => Array.isArray(x.userAgent) && x.userAgent.includes("GPTBot"));
    expect(ai?.allow).toBe("/");
    expect(rules.every((x) => x.disallow === "/api/")).toBe(true);
  });
});

describe("icons", () => {
  it("gives Google a raster logo and lists every manifest icon that exists", async () => {
    const { existsSync } = await import("node:fs");
    const org = JSON.parse(organizationJsonLd())["@graph"][0];
    expect(org.logo.url).toMatch(/\/icon-512\.png$/);
    const { default: manifest } = await import("@/app/manifest");
    for (const icon of manifest().icons ?? []) {
      const file = ["favicon.ico", "icon.svg"].includes(icon.src.slice(1)) ? `src/app${icon.src}` : `public${icon.src}`;
      expect(existsSync(file), file).toBe(true);
    }
  });
});
