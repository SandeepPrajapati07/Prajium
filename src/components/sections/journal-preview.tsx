import Link from "next/link";
import SectionHeading from "@/components/shared/section-heading";
import PostCard from "@/features/blog/post-card";
import { sortedArticles } from "@/data/blog";

export default function JournalPreview() {
  const posts = sortedArticles.slice(0, 3);
  return (
    <section className="journal-preview" aria-labelledby="jp-title">
      <div className="jp-head">
        <SectionHeading
          id="jp-title"
          eyebrow="05 — Blog"
          title={
            <>
              Notes from the <em>AI lab.</em>
            </>
          }
        />
        <Link href="/blog" className="btn btn-ghost reveal" data-magnetic>
          All articles <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ul className="post-grid">
        {posts.map((a) => (
          <li key={a.slug} className="reveal">
            <PostCard a={a} />
          </li>
        ))}
      </ul>
    </section>
  );
}
