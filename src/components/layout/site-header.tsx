"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "@/components/shared/logo";
import Scene from "@/components/shared/scene";
import { activeSocials, siteConfig } from "@/config/site";
import { isActive, mainNav } from "@/config/navigation";
import type { ThemeMode } from "@/config/theme";
import { readTheme, setTheme } from "@/lib/theme-client";
import { sortedArticles } from "@/data/blog";
import { featuredProjects } from "@/data/projects";

/* ---------------- theme store (single source of truth = <html data-theme>) ---------------- */
function subscribeTheme(cb: () => void) {
  window.addEventListener("themechange", cb);
  return () => window.removeEventListener("themechange", cb);
}

/* ---------------- command palette ---------------- */
const COMMANDS = [
  ...mainNav.map((n) => ({ id: `go:${n.href}`, label: n.label, hint: "Page" })),
  ...featuredProjects.map((p) => ({ id: `go:/work/${p.slug}`, label: p.title, hint: "Work" })),
  ...sortedArticles.map((a) => ({ id: `go:/blog/${a.slug}`, label: a.title, hint: "Blog" })),
  { id: "theme:light", label: "Light theme", hint: "Theme" },
  { id: "theme:dark", label: "Dark theme", hint: "Theme" },
  { id: "copy", label: "Copy email address", hint: "Action" },
];

function Roll({ text }: { text: string }) {
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      {[...text].map((c, i) => (
        <span className="ch" key={i} style={{ "--d": i } as React.CSSProperties} aria-hidden="true">
          <span>{c === " " ? " " : c}</span>
          <span>{c === " " ? " " : c}</span>
        </span>
      ))}
    </span>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

export default function SiteHeader() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light" as ThemeMode);
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [clock, setClock] = useState("");
  const [pal, setPal] = useState(false);
  // The menu's scenery (six animated SVG landscapes) is only mounted once the menu is first opened.
  const [scenery, setScenery] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const palInput = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // Close overlays whenever the route changes (state adjusted during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setPal(false);
  }

  // Header state on scroll.
  useEffect(() => {
    let last = 0;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      // small dead-zone so tiny touch jitters don't flicker the header in and out
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 400);
        last = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Live studio clock in the menu footer.
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: siteConfig.timezone, hour12: true });
    const tick = () => setClock(`${siteConfig.city} · ${fmt.format(new Date())} IST`);
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, []);

  const openMenu = useCallback(() => {
    const r = menuBtn.current?.getBoundingClientRect();
    if (r && menuRef.current) {
      menuRef.current.style.setProperty("--cx", `${r.left + r.width / 2}px`);
      menuRef.current.style.setProperty("--cy", `${r.top + r.height / 2}px`);
    }
    const idx = mainNav.findIndex((n) => isActive(pathname, n.href));
    setActive(idx < 0 ? 0 : idx);
    setScenery(true);
    setOpen(true);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("locked", open || pal);
  }, [open, pal]);

  // Move focus into the menu when it opens.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => menuRef.current?.querySelector<HTMLAnchorElement>(".menu-list a")?.focus({ preventScroll: true }), 260);
    return () => clearTimeout(t);
  }, [open]);

  const openPalette = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement;
    setQ("");
    setSel(0);
    setPal(true);
    setTimeout(() => palInput.current?.focus(), 40);
  }, []);
  const closePalette = useCallback(() => {
    setPal(false);
    lastFocus.current?.focus?.({ preventScroll: true });
  }, []);

  const filtered = COMMANDS.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  const runCommand = (i: number) => {
    const c = filtered[i];
    if (!c) return;
    setPal(false);
    const [kind, arg] = c.id.split(/:(.*)/);
    if (kind === "go") router.push(arg);
    else if (kind === "theme") setTheme(arg as ThemeMode);
    else if (kind === "copy") {
      navigator.clipboard?.writeText(siteConfig.email);
      window.dispatchEvent(new CustomEvent("toast", { detail: "Email copied ✓" }));
    }
  };

  // Global keyboard: ⌘/Ctrl+K palette, Esc closes, arrows inside the menu, focus trap.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(false);
        if (pal) closePalette();
        else openPalette();
        return;
      }
      if (e.key === "Escape") {
        if (pal) closePalette();
        if (open) {
          setOpen(false);
          menuBtn.current?.focus();
        }
        return;
      }
      if (!open) return;
      const links = [...(menuRef.current?.querySelectorAll<HTMLElement>(".menu-list a") ?? [])];
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const i = links.indexOf(document.activeElement as HTMLElement);
        const n = e.key === "ArrowDown" ? (i + 1) % links.length : (i - 1 + links.length) % links.length;
        links[n]?.focus();
        setActive(n);
      }
      if (e.key === "Tab") {
        const focusables = [menuBtn.current, ...(menuRef.current?.querySelectorAll<HTMLElement>("a, button") ?? [])].filter(
          Boolean,
        ) as HTMLElement[];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, pal, openPalette, closePalette]);

  const nextTheme: ThemeMode = theme === "light" ? "dark" : "light";

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}${hidden && !open ? " hide" : ""}${open ? " menu-open" : ""}`}>
        <Logo />
        <nav className="nav-links" aria-label="Primary">
          {mainNav.slice(1).map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(pathname, n.href) ? "page" : undefined}
              className={isActive(pathname, n.href) ? "active" : ""}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn palette-btn" aria-label="Open command palette (Ctrl K)" onClick={openPalette}>
            <kbd>⌘K</kbd>
          </button>
          <button className="icon-btn theme-btn" aria-label={`Switch to ${nextTheme} theme`} onClick={() => setTheme(nextTheme)}>
            <span className="theme-icon">{theme === "light" ? <SunIcon /> : <MoonIcon />}</span>
            <span className="theme-label">{theme === "light" ? "Light" : "Dark"}</span>
          </button>
          <button
            ref={menuBtn}
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu"
            data-magnetic
            onClick={() => (open ? setOpen(false) : openMenu())}
          >
            <span className="menu-txt">{open ? "Close" : "Menu"}</span>
            <span className="burger" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div
        ref={menuRef}
        className={`menu${open ? " open" : ""}`}
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
      >
        {/* Full-bleed scenery: crossfades to the hovered link's time of day (no frame). */}
        <div className="menu-scenery" aria-hidden="true">
          {scenery &&
            mainNav.map((n, i) => (
              <div key={n.href} className={`ms${active === i ? " active" : ""}`} data-time={n.preview.time}>
                <Scene id={`mv${i}`} sunX={n.preview.sunX} sunY={n.preview.sunY} trees={n.preview.trees} decorative />
              </div>
            ))}
        </div>

        <div className="menu-grid">
          <nav aria-label="Menu">
            <ol className="menu-list">
              {mainNav.map((n, i) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    style={{ "--i": i } as React.CSSProperties}
                    className={`${active === i ? "active" : ""}${isActive(pathname, n.href) ? " current" : ""}`}
                    aria-current={isActive(pathname, n.href) ? "page" : undefined}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                  >
                    <span className="num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="menu-label">
                      <Roll text={n.label} />
                      <span className="menu-desc">{n.preview.caption}</span>
                    </span>
                    <span className="menu-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <aside className="menu-info" aria-label="Studio info">
            <div className="mi-block mi-now">
              <p className="mi-h">Studio time · HQ Ahmedabad</p>
              <p className="mi-clock">{clock}</p>
              <p className="mi-status">
                <span className="pulse" aria-hidden="true" /> Open for projects worldwide
              </p>
            </div>
            <Link href="/work/clinicturn" className="mi-block mi-flag">
              <p className="mi-h">★ Flagship product</p>
              <p className="mi-title">ClinicTurn</p>
              <p className="mi-sub">WhatsApp-first clinic management — live OPD queues, no patient app.</p>
              <span className="mi-go" aria-hidden="true">
                →
              </span>
            </Link>
            <div className="mi-block">
              <p className="mi-h">Say hello</p>
              <button className="mi-mail" data-copy={siteConfig.email}>
                {siteConfig.email} <em>Copy</em>
              </button>
              {activeSocials.length > 0 && (
                <div className="mi-social">
                  {activeSocials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>

        <div className="menu-foot">
          <p className="tagline">
            <span aria-hidden="true" />
            {siteConfig.tagline}
          </p>
          <p className="menu-hint" aria-hidden="true">
            <kbd>↑</kbd> <kbd>↓</kbd> navigate · <kbd>Esc</kbd> close · <kbd>⌘K</kbd> search
          </p>
        </div>
      </div>

      <div
        className={`palette${pal ? " open" : ""}`}
        aria-hidden={!pal}
        inert={!pal}
        onClick={(e) => e.target === e.currentTarget && closePalette()}
      >
        <div className="palette-box" role="dialog" aria-modal="true" aria-label="Command palette">
          <input
            ref={palInput}
            className="palette-input"
            placeholder="Search pages, work and articles…"
            aria-label="Search commands"
            role="combobox"
            aria-expanded={pal}
            aria-controls="palette-list"
            aria-activedescendant={filtered[sel] ? `cmd-${sel}` : undefined}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSel((s) => Math.min(s + 1, filtered.length - 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setSel((s) => Math.max(s - 1, 0));
              }
              if (e.key === "Enter") runCommand(sel);
            }}
          />
          <ul className="palette-list" id="palette-list" role="listbox">
            {filtered.map((c, i) => (
              <li
                key={c.id}
                id={`cmd-${i}`}
                role="option"
                aria-selected={i === sel}
                className={i === sel ? "sel" : ""}
                onMouseEnter={() => setSel(i)}
                onClick={() => runCommand(i)}
              >
                {c.label}
                <small>{c.hint}</small>
              </li>
            ))}
            {filtered.length === 0 && <li role="presentation">No results</li>}
          </ul>
          <div className="palette-foot" aria-hidden="true">
            <span>↑↓ navigate</span>
            <span>↵ open</span>
            <span>esc close</span>
          </div>
        </div>
      </div>
    </>
  );
}
