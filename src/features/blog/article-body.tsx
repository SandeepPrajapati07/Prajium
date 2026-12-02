import type { Block } from "@/data/blog";
import { slugify } from "@/data/blog";
import CopyCode from "./copy-code";

/** Renders structured article blocks to semantic HTML (no dangerouslySetInnerHTML). */
export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return <p key={i}>{b.text}</p>;
          case "h2":
            return (
              <h2 key={i} id={slugify(b.text)} className="reveal">
                <a href={`#${slugify(b.text)}`} className="anchor" aria-hidden="true" tabIndex={-1}>
                  #
                </a>
                {b.text}
              </h2>
            );
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i}>
                {b.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            );
          case "quote":
            return (
              <blockquote key={i} className="reveal">
                <p>{b.text}</p>
              </blockquote>
            );
          case "callout":
            return (
              <aside key={i} className="callout reveal" aria-label={b.title}>
                <strong>{b.title}</strong>
                <p>{b.text}</p>
              </aside>
            );
          case "code":
            return (
              <div key={i} className="code-wrap reveal">
                <CopyCode code={b.code} />
                <pre className="code-block" data-lang={b.lang}>
                  <code>{b.code}</code>
                </pre>
              </div>
            );
        }
      })}
    </div>
  );
}
