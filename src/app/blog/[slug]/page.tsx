import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleArt from "@/components/shared/article-art";
import ArticleBody from "@/features/blog/article-body";
import ArticleToc from "@/features/blog/article-toc";
import PostCard from "@/features/blog/post-card";
import { articles, getArticle, readingTime, sortedArticles } from "@/data/blog";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/format";
import { breadcrumbJsonLd } from "@/lib/seo";
import MotionRuntime from "@/components/animations/motion-runtime";

// Every slug is prerendered via generateStaticParams; unknown slugs 404.
export const instant = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/blog/${a.slug}` },
    authors: [{ name: a.author.name }],
    openGraph: {
      type: "article",
      title: a.title,
      description: a.excerpt,
      publishedTime: a.date,
      modifiedTime: a.updated ?? a.date,
      tags: a.tags,
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const toc = a.body.filter((b) => b.type === "h2").map((b) => ("text" in b ? b.text : ""));
  const idx = sortedArticles.findIndex((x) => x.slug === a.slug);
  const newer = sortedArticles[idx - 1];
  const older = sortedArticles[idx + 1];
  const related = sortedArticles
    .filter((x) => x.slug !== a.slug && x.category === a.category)
    .concat(sortedArticles.filter((x) => x.slug !== a.slug && x.category !== a.category))
    .slice(0, 2);
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    author: { "@type": "Person", name: a.author.name },
    publisher: { "@type": "Organization", name: siteConfig.legalName },
    mainEntityOfPage: `${siteConfig.url}/blog/${a.slug}`,
    keywords: a.tags.join(", "),
  };

  return (
    <article className="article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd([{ label: "Blog", href: "/blog" }, { label: a.title }]) }}
      />
      <header className="page-header article-head">
        <div className="ph-grid">
          <div className="ph-copy">
            <nav aria-label="Breadcrumb" className="crumbs ph-in">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/blog">Blog</Link>
                </li>
                <li>
                  <span aria-current="page">{a.category}</span>
                </li>
              </ol>
            </nav>
            <p className="post-cat ph-in">{a.category}</p>
            <h1 className="ph-in">{a.title}</h1>
            <p className="article-dek ph-in">{a.excerpt}</p>
            <div className="article-meta ph-in">
              <span className="author-dot" aria-hidden="true">
                {a.author.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <span>
                <b>{a.author.name}</b>
                <small>{a.author.role}</small>
              </span>
              <span className="sep" aria-hidden="true" />
              <span>
                <time dateTime={a.date}>{formatDate(a.date)}</time>
                <small>{readingTime(a)} min read</small>
              </span>
            </div>
          </div>
          <div className="ph-aside ph-in">
            <div className="article-art-frame">
              <ArticleArt art={a.art} category={a.category} />
            </div>
          </div>
        </div>
      </header>

      <section className="takeaways reveal" aria-labelledby="tk-title">
        <h2 id="tk-title" className="eyebrow">
          Key takeaways
        </h2>
        <ol>
          {a.takeaways.map((t, i) => (
            <li key={t}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {t}
            </li>
          ))}
        </ol>
        <ul className="tags">
          {a.tags.map((t) => (
            <li key={t}>#{t}</li>
          ))}
        </ul>
      </section>

      <div className="article-layout">
        <ArticleToc headings={toc} title={a.title} path={`/blog/${a.slug}`} />
        <ArticleBody blocks={a.body} />
      </div>

      <aside className="article-cta reveal" aria-label="Work with us">
        <div>
          <p className="eyebrow">Building something like this?</p>
          <p className="article-cta-title">
            Our AI team ships <em>{a.category.toLowerCase()}</em> features to production.
          </p>
        </div>
        <Link href="/contact" className="btn btn-solid" data-magnetic>
          Talk to us <span aria-hidden="true">→</span>
        </Link>
      </aside>

      <footer className="article-foot">
        <div className="author-box reveal">
          <span className="author-dot big" aria-hidden="true">
            {a.author.name
              .split(" ")
              .map((w) => w[0])
              .join("")}
          </span>
          <div>
            <b>{a.author.name}</b>
            <p>
              {a.author.role} at {siteConfig.legalName}. Builds AI voice agents, LLM backends and the products they power, including
              ClinicTurn.
            </p>
            <Link href="/contact" className="link-arrow">
              Work with our AI team →
            </Link>
          </div>
        </div>
        <nav className="post-nav" aria-label="More articles">
          {older ? (
            <Link href={`/blog/${older.slug}`} className="pn prev">
              <small>← Previous</small>
              <span>{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link href={`/blog/${newer.slug}`} className="pn next">
              <small>Next →</small>
              <span>{newer.title}</span>
            </Link>
          )}
        </nav>
        <section className="related-posts" aria-labelledby="rp-title">
          <h2 id="rp-title" className="eyebrow">
            Keep reading
          </h2>
          <div className="post-grid two">
            {related.map((r) => (
              <PostCard key={r.slug} a={r} />
            ))}
          </div>
        </section>
      </footer>
      <MotionRuntime />
    </article>
  );
}
