import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/shared/page-header";
import AskVisual from "@/components/shared/ask-visual";
import ArticleArt from "@/components/shared/article-art";
import BlogExplorer from "@/features/blog/blog-explorer";
import MotionRuntime from "@/components/animations/motion-runtime";
import { pageMeta } from "@/lib/page-meta";
import { blogCategories, readingTime, sortedArticles } from "@/data/blog";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = pageMeta({
  title: "AI Engineering & AI Search Blog",
  description:
    "Practical guides on AI voice agents, RAG, MCP, GEO and AEO, and testing LLM features, written by a team that ships AI to production.",
  path: "/blog",
  types: { "application/rss+xml": "/blog/rss.xml" },
});

export default function BlogPage() {
  const [featured, ...rest] = sortedArticles;
  const totalMinutes = sortedArticles.reduce((n, a) => n + readingTime(a), 0);
  return (
    <div className="journal">
      <PageHeader
        eyebrow="Blog · Notes from the AI lab"
        crumbs={[{ label: "Blog" }]}
        aside={<AskVisual article={featured} topics={blogCategories.slice(1)} />}
        title={
          <>
            Shipping AI, <em>honestly.</em>
          </>
        }
        lead="Voice agents, retrieval, agents, AI search and evaluation — what we've learned putting AI features in front of real users, every day."
      >
        <ul className="blog-stats">
          <li>
            <b>{sortedArticles.length}</b> articles
          </li>
          <li>
            <b>{blogCategories.length - 1}</b> topics
          </li>
          <li>
            <b>{totalMinutes}</b> min of reading
          </li>
          <li>
            <a href="/blog/rss.xml">RSS ↗</a>
          </li>
        </ul>
      </PageHeader>

      <section className="journal-featured" aria-labelledby="featured-title">
        <h2 id="featured-title" className="eyebrow reveal">
          Latest
        </h2>
        <Link href={`/blog/${featured.slug}`} className="feature-post reveal" data-cursor="Read">
          <div className="fp-media">
            <ArticleArt art={featured.art} category={featured.category} />
            <span className="fp-tag">{featured.category}</span>
          </div>
          <div className="fp-body">
            <span className="post-meta">
              <time dateTime={featured.date}>{formatDate(featured.date)}</time> · {readingTime(featured)} min read
            </span>
            <h3>{featured.title}</h3>
            <p>{featured.excerpt}</p>
            <ul className="fp-takeaways">
              {featured.takeaways.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <span className="link-arrow">Read article →</span>
          </div>
        </Link>
      </section>

      <section className="journal-list" aria-labelledby="all-posts">
        <h2 id="all-posts" className="list-title reveal">
          All <em>articles</em>
        </h2>
        <BlogExplorer articles={rest} topics={[...blogCategories]} />
      </section>
      <MotionRuntime />
    </div>
  );
}
