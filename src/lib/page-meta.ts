import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type Input = {
  title: string;
  description: string;
  /** Path starting with "/". Used for the canonical and the share URL. */
  path: string;
  /** Extra Open Graph fields for articles. */
  article?: { publishedTime: string; modifiedTime: string; tags: string[]; author: string };
  types?: Record<string, string>;
};

const MAX_TITLE = 65;

/** The brand is appended only when the whole title still fits in a search result. */
export const fullTitle = (title: string) => {
  const branded = `${title} · ${siteConfig.legalName}`;
  return branded.length <= MAX_TITLE ? branded : title;
};

/**
 * Metadata for inner pages. Every page needs its own Open Graph block:
 * without one it inherits the home page's title and URL when shared.
 */
export function pageMeta({ title, description, path, article, types }: Input): Metadata {
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: `${siteConfig.legalName} — ${siteConfig.tagline}` };
  const base = { url: path, siteName: siteConfig.legalName, title, description, locale: "en_US", images: [image] };
  return {
    title: { absolute: fullTitle(title) },
    description,
    alternates: { canonical: path, types: { "text/plain": "/llms.txt", ...types } },
    openGraph: article
      ? {
          ...base,
          type: "article",
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime,
          tags: article.tags,
          authors: [article.author],
        }
      : { ...base, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
