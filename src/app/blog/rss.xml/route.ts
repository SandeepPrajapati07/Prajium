import { siteConfig } from "@/config/site";
import { sortedArticles } from "@/data/blog";

const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);

export function GET() {
  const items = sortedArticles
    .map(
      (a) =>
        `<item><title>${esc(a.title)}</title><link>${siteConfig.url}/blog/${a.slug}</link><guid>${siteConfig.url}/blog/${a.slug}</guid><pubDate>${new Date(`${a.date}T00:00:00Z`).toUTCString()}</pubDate><category>${esc(a.category)}</category><description>${esc(a.excerpt)}</description></item>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(siteConfig.legalName)} — Blog</title><link>${siteConfig.url}/blog</link><description>Practical notes on shipping AI to production.</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
