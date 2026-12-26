import Link from "next/link";
import Logo from "@/components/shared/logo";
import SeaScene from "@/components/shared/sea-scene";
import { activeSocials, siteConfig } from "@/config/site";
import { footerNav } from "@/config/navigation";
import { solutions } from "@/data/solutions";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-cta">
        <p className="eyebrow">Ready when you are</p>
        <p className="footer-big">
          Let&apos;s build something <em>that lasts.</em>
        </p>
        <Link href="/contact" className="btn btn-solid" data-magnetic data-cursor="Let's talk">
          Start a project <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="footer-top">
        <div className="f-brand">
          <Logo />
          <p>Building our own products while creating dependable software for businesses worldwide.</p>
          <a className="f-mail" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
        <nav className="f-col" aria-label="Products">
          <h2 className="f-h">Products</h2>
          {footerNav.products.map((l) => (
            <Link key={l.label} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <nav className="f-col" aria-label="Services">
          <h2 className="f-h">Services</h2>
          {solutions.map((s) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`}>
              {s.name}
            </Link>
          ))}
        </nav>
        <nav className="f-col" aria-label="Company">
          <h2 className="f-h">Company</h2>
          {footerNav.company.map((l) => (
            <Link key={l.label} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="f-col">
          <h2 className="f-h">Studio</h2>
          <span className="f-muted">Working worldwide</span>
          <span className="f-muted">Remote-first · India, USA, UK, EU, UAE</span>
          {activeSocials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="footer-sea">
        <SeaScene />
        <div className="footer-word" aria-hidden="true">
          {siteConfig.name}
        </div>
        <div className="footer-bottom">
          <span>
            © <span data-year>2026</span> {siteConfig.legalName} · {siteConfig.tagline}
          </span>
          <a href="#top" className="f-cta">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
