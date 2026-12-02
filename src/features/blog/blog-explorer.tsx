"use client";

import { useDeferredValue, useState } from "react";
import PostCard from "./post-card";
import type { Article } from "@/data/blog";

type Props = { articles: Article[]; topics: string[] };

/** Client-side search + topic filter for the blog list. Content is still server-rendered on first paint. */
export default function BlogExplorer({ articles, topics }: Props) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const q = useDeferredValue(query.trim().toLowerCase());

  const counts: Record<string, number> = { All: articles.length };
  for (const a of articles) counts[a.category] = (counts[a.category] ?? 0) + 1;

  const results = articles.filter(
    (a) =>
      (topic === "All" || a.category === topic) && (!q || [a.title, a.excerpt, a.category, ...a.tags].join(" ").toLowerCase().includes(q)),
  );

  return (
    <div className="explorer">
      <div className="explorer-bar">
        <label className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="sr-only">Search articles</span>
          <input type="search" placeholder="Search voice agents, RAG, MCP…" value={query} onChange={(e) => setQuery(e.target.value)} />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
              ×
            </button>
          )}
        </label>
        <div className="topic-chips" role="radiogroup" aria-label="Filter by topic">
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={topic === t}
              className={topic === t ? "on" : ""}
              onClick={() => setTopic(t)}
            >
              {t}
              <small>{counts[t] ?? 0}</small>
            </button>
          ))}
        </div>
      </div>

      <p className="results-count" aria-live="polite">
        {results.length} {results.length === 1 ? "article" : "articles"}
        {topic !== "All" && ` in ${topic}`}
        {q && ` matching “${query.trim()}”`}
      </p>

      {results.length > 0 ? (
        <ul className="post-grid" key={`${topic}|${q}`}>
          {results.map((a, i) => (
            <li key={a.slug} className="pop-in" style={{ animationDelay: `${i * 60}ms` }}>
              <PostCard a={a} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <p className="empty-title">Nothing here yet.</p>
          <p>Try another topic, or tell us what you&apos;d like us to write about.</p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setQuery("");
              setTopic("All");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
