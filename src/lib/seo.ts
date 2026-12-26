import { activeSocials, siteConfig } from "@/config/site";
import { founder } from "@/data/home";
import type { Project } from "@/data/projects";
import type { Service } from "@/data/services";
import type { Article } from "@/data/blog";
import type { Solution } from "@/data/solutions";

/*
 * Structured data (schema.org JSON-LD) for SEO + GEO/AEO.
 * Only facts that are visible on the page are described here.
 */

const ORG_ID = `${siteConfig.url}/#organization`;
/** The founder's own site describes the same person under this id, so both sites point at one entity. */
const FOUNDER_ID = `${founder.links[0].href}/#person`;
const SITE_ID = `${siteConfig.url}/#website`;

/** Serialise safely for a <script type="application/ld+json"> (no raw "<"). */
export const ld = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

const areaServed = siteConfig.markets.map((name) => ({ "@type": "Place", name }));

export function organizationJsonLd() {
  return ld({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: siteConfig.legalName,
        url: siteConfig.url,
        // Google needs a raster logo (min 112×112) for the knowledge panel / result logo.
        logo: { "@type": "ImageObject", url: `${siteConfig.url}/icon-512.png`, width: 512, height: 512 },
        image: `${siteConfig.url}/icon-512.png`,
        email: siteConfig.email,
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        numberOfEmployees: { "@type": "QuantitativeValue", value: 10 },
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        areaServed,
        knowsAbout: siteConfig.knowsAbout,
        founder: { "@type": "Person", "@id": FOUNDER_ID, name: founder.name, jobTitle: founder.role, url: founder.links[0].href },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: siteConfig.email,
          availableLanguage: ["English", "Hindi"],
          areaServed: siteConfig.areaServed,
        },
        ...(activeSocials.length ? { sameAs: activeSocials.map((s) => s.href) } : {}),
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: siteConfig.url,
        name: siteConfig.legalName,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
      },
    ],
  });
}

export type Crumb = { label: string; href?: string };

/** BreadcrumbList for inner pages (Home is prepended automatically). */
export function breadcrumbJsonLd(crumbs: Crumb[], currentPath?: string) {
  const items = [{ label: "Home", href: "/" }, ...crumbs];
  return ld({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      // The current page (no href) may omit `item`, per Google's breadcrumb guidelines.
      ...(c.href || currentPath ? { item: `${siteConfig.url}${c.href ?? currentPath}` } : {}),
    })),
  });
}

export function serviceJsonLd(s: Service) {
  return ld({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    serviceType: s.tag,
    description: s.intro,
    url: `${siteConfig.url}/services/${s.slug}`,
    provider: { "@id": ORG_ID, "@type": "Organization", name: siteConfig.legalName },
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${s.title} deliverables`,
      itemListElement: s.deliverables.map((d) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: d.title, description: d.body },
      })),
    },
  });
}

/** Our own products are described as software; client work as a creative work. */
const OWN_PRODUCTS: Record<string, { category: string; os: string }> = {
  clinicturn: { category: "BusinessApplication", os: "Web" },
  xpenly: { category: "FinanceApplication", os: "iOS" },
  "calling-agent": { category: "BusinessApplication", os: "Web" },
};

export function projectJsonLd(p: Project) {
  const own = OWN_PRODUCTS[p.slug];
  const base = {
    "@context": "https://schema.org",
    name: p.title,
    description: p.summary,
    url: `${siteConfig.url}/work/${p.slug}`,
    keywords: p.stack.join(", "),
  };
  if (own) {
    return ld({
      ...base,
      "@type": "SoftwareApplication",
      applicationCategory: own.category,
      operatingSystem: own.os,
      publisher: { "@id": ORG_ID, "@type": "Organization", name: siteConfig.legalName },
      ...(p.link ? { sameAs: [p.link.href] } : {}),
    });
  }
  return ld({ ...base, "@type": "CreativeWork", creator: { "@id": ORG_ID, "@type": "Organization", name: siteConfig.legalName } });
}

export function solutionJsonLd(s: Solution) {
  return ld({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    serviceType: s.name,
    description: s.answer,
    url: `${siteConfig.url}/solutions/${s.slug}`,
    provider: { "@id": ORG_ID, "@type": "Organization", name: siteConfig.legalName },
    areaServed,
  });
}

export function articleJsonLd(a: Article) {
  const url = `${siteConfig.url}/blog/${a.slug}`;
  return ld({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: a.title,
    description: a.excerpt,
    image: `${siteConfig.url}/opengraph-image`,
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    author: { "@type": "Person", "@id": FOUNDER_ID, name: a.author.name, jobTitle: a.author.role, url: founder.links[0].href },
    publisher: { "@id": ORG_ID, "@type": "Organization", name: siteConfig.legalName },
    mainEntityOfPage: url,
    articleSection: a.category,
    keywords: a.tags.join(", "),
    inLanguage: "en",
  });
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return ld({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  });
}
