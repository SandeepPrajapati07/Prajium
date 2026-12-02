import Link from "next/link";
import ArticleArt from "@/components/shared/article-art";
import { readingTime, slugify, type Article } from "@/data/blog";
import { formatDate } from "@/lib/format";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("");

export default function PostCard({ a }: { a: Article }) {
  return (
    <Link href={`/blog/${a.slug}`} className="post-card" data-cat={slugify(a.category)} data-cursor="Read">
      <div className="post-media">
        <ArticleArt art={a.art} category={a.category} />
        <span className="post-pill">{a.category}</span>
      </div>
      <div className="post-body">
        <h3>{a.title}</h3>
        <p>{a.excerpt}</p>
        <div className="post-foot">
          <span className="author-dot sm" aria-hidden="true">
            {initials(a.author.name)}
          </span>
          <span className="post-by">
            <b>{a.author.name}</b>
            <small>
              <time dateTime={a.date}>{formatDate(a.date)}</time> · {readingTime(a)} min read
            </small>
          </span>
          <span className="post-go" aria-hidden="true">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
