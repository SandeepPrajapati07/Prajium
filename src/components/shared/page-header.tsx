import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/seo";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  crumbs?: Crumb[];
  /** Call-to-action buttons or extra content under the lead. */
  children?: React.ReactNode;
  /** Page-specific visual on the right. Falls back to the animated horizon mark. */
  aside?: React.ReactNode;
};

function Horizon() {
  return (
    <svg className="horizon" viewBox="0 0 240 140" aria-hidden="true">
      <g className="hz-rays">
        {Array.from({ length: 9 }, (_, i) => {
          const a = Math.PI + (i * Math.PI) / 8;
          return (
            <line key={i} x1={120 + Math.cos(a) * 58} y1={112 + Math.sin(a) * 58} x2={120 + Math.cos(a) * 78} y2={112 + Math.sin(a) * 78} />
          );
        })}
      </g>
      <path className="hz-sun" d="M78 112 A42 42 0 0 1 162 112 Z" />
      <line className="hz-line" x1="0" y1="112" x2="240" y2="112" />
      <line className="hz-line thin" x1="40" y1="124" x2="200" y2="124" />
      <line className="hz-line thin" x1="80" y1="134" x2="160" y2="134" />
    </svg>
  );
}

/**
 * Full-viewport hero for inner pages: breadcrumb, oversized editorial title,
 * actions, and a page-specific visual — lighter than the illustrated home
 * hero, but it always fills the first screen on desktop and mobile.
 */
export default function PageHeader({ eyebrow, title, lead, crumbs = [], children, aside }: Props) {
  return (
    <header className="page-header">
      {crumbs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(crumbs) }} />}
      <div className="ph-grid">
        <div className="ph-copy">
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="crumbs ph-in">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
                ))}
              </ol>
            </nav>
          )}
          <p className="eyebrow ph-in">{eyebrow}</p>
          <h1 className="ph-title ph-in">{title}</h1>
          {lead && <p className="lead ph-in">{lead}</p>}
          {children && <div className="ph-extra ph-in">{children}</div>}
        </div>
        <div className="ph-aside ph-in">{aside ?? <Horizon />}</div>
      </div>
      <a href="#page-content" className="ph-cue">
        <span aria-hidden="true" />
        Scroll
      </a>
      <div id="page-content" />
    </header>
  );
}
