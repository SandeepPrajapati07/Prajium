import ArticleArt from "@/components/shared/article-art";
import type { Article } from "@/data/blog";

/**
 * Blog hero: an animated "Ask the Blog" assistant. A question types itself,
 * the assistant "thinks", then answers with a takeaway and the article to read.
 * Pure CSS animation (loops); content comes from a real article.
 */
export default function AskVisual({ article, topics }: { article: Article; topics: string[] }) {
  return (
    <div className="ask">
      <div className="ask-win">
        <div className="ask-bar">
          <span className="ask-logo">✦</span>
          <b>Ask the Blog</b>
          <small>AI assistant · demo</small>
        </div>
        <div className="ask-body">
          <p className="ask-q">
            <span className="ask-type">How do I make a voice agent feel fast?</span>
          </p>
          <div className="ask-think">
            <i />
            <i />
            <i />
          </div>
          <div className="ask-a">
            <p>{article.takeaways[0]}</p>
            <div className="ask-card">
              <div className="ask-thumb">
                <ArticleArt art={article.art} category={article.category} />
              </div>
              <div>
                <small>{article.category} · Read next</small>
                <b>{article.title}</b>
              </div>
            </div>
          </div>
        </div>
        <div className="ask-input">
          <span>Ask about RAG, MCP, agents…</span>
          <em>↵</em>
        </div>
      </div>
      {topics.slice(0, 4).map((t, i) => (
        <span key={t} className={`ask-chip c${i}`}>
          {t}
        </span>
      ))}
    </div>
  );
}
