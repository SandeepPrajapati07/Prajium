import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Mark({ className = "mark" }: { className?: string }) {
  // Three peaks — Create · Sustain · Transform
  return (
    <svg className={className} viewBox="0 0 48 32" aria-hidden="true">
      <path d="M2 30 L14 12 L20 20 L28 4 L36 18 L40 13 L46 30" />
    </svg>
  );
}

export default function Logo({ onClick }: { onClick?: React.MouseEventHandler<HTMLAnchorElement> }) {
  return (
    // Always goes to the homepage (from any page), not just the top of the current one.
    <Link className="logo" href="/" aria-label={`${siteConfig.legalName} — home`} onClick={onClick}>
      <Mark />
      <span className="logo-sep" />
      <span className="wm">
        <b>{siteConfig.name}</b>
        <small>{siteConfig.sub}</small>
      </span>
    </Link>
  );
}
