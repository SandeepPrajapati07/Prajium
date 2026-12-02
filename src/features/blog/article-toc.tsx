"use client";

import { useEffect, useState } from "react";
import { slugify } from "@/data/blog";
import { siteConfig } from "@/config/site";

type Props = { headings: string[]; title: string; path: string };

/**
 * Sticky table of contents with scroll-spy, a reading-progress ring and
 * share actions. On small screens it collapses into a <details> panel.
 */
export default function ArticleToc({ headings, title, path }: Props) {
  const ids = headings.map(slugify);
  const key = ids.join("|");
  const [active, setActive] = useState(ids[0]);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const els = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));

    const body = document.querySelector<HTMLElement>(".prose");
    const onScroll = () => {
      if (!body) return;
      const r = body.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.3 - r.top) / r.height));
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [key]);

  // Deterministic on server and client (avoids hydration mismatches).
  const url = `${siteConfig.url}${path}`;
  const share = encodeURIComponent(url);
  const text = encodeURIComponent(title);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href.split("#")[0]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const list = (
    <ol>
      {headings.map((h, i) => (
        <li key={h}>
          <a href={`#${ids[i]}`} className={active === ids[i] ? "on" : ""} aria-current={active === ids[i] ? "true" : undefined}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {h}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <aside className="toc" aria-label="On this page">
      <div className="toc-head">
        <svg viewBox="0 0 36 36" className="toc-ring" aria-hidden="true">
          <circle cx="18" cy="18" r="15" className="bg" />
          <circle cx="18" cy="18" r="15" className="fg" style={{ strokeDashoffset: 94.25 * (1 - progress) }} />
        </svg>
        <p className="eyebrow">On this page</p>
        <span className="toc-pct">{Math.round(progress * 100)}%</span>
      </div>
      <div className="toc-desktop">{list}</div>
      <details className="toc-mobile">
        <summary>Contents · {headings.length} sections</summary>
        {list}
      </details>
      <div className="share">
        <p className="eyebrow">Share</p>
        <div>
          <button type="button" onClick={copy} aria-live="polite">
            {copied ? "Copied ✓" : "Copy link"}
          </button>
          <a href={`https://twitter.com/intent/tweet?url=${share}&text=${text}`} target="_blank" rel="noopener noreferrer">
            X
          </a>
          <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${share}`} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </aside>
  );
}
