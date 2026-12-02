"use client";

import { useEffect } from "react";
import { readTheme, setTheme, skyForHour } from "@/lib/theme-client";

const WORDS = ["build", "design", "ship", "scale", "automate"];

// Syntax-highlighted code that gets typed out in the "kernel" card.
const CODE: [string, string][] = [
  ["k", "const "],
  ["", "studio = "],
  ["k", "new "],
  ["f", "Studio"],
  ["", "({\n"],
  ["", "  team: "],
  ["n", "10"],
  ["", ",\n"],
  ["", "  divisions: ["],
  ["s", "'Products'"],
  ["", ", "],
  ["s", "'AI Labs'"],
  ["", ",\n"],
  ["", "              "],
  ["s", "'Engineering'"],
  ["", ", "],
  ["s", "'Growth'"],
  ["", "],\n"],
  ["", "  stack: ["],
  ["s", "'Next.js'"],
  ["", ", "],
  ["s", "'Python'"],
  ["", ", "],
  ["s", "'AI Agents'"],
  ["", "],\n"],
  ["", "  mode: "],
  ["s", "'PRODUCTION_FROM_DAY_ONE'"],
  ["", ",\n"],
  ["", "  youOwnTheCode: "],
  ["n", "true"],
  ["", ",\n"],
  ["", "});\n\n"],
  ["k", "await "],
  ["", "studio."],
  ["f", "build"],
  ["", "(yourIdea);\n"],
  ["c", "// → scoped in a week. live in weeks. kept running for years."],
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// The preloader plays once per page load, not on every client-side navigation.
let preloaderPlayed = false;

/**
 * One small client island that drives all decorative motion on the page:
 * preloader, reveals, counters, parallax, cursor, magnetic buttons, the
 * horizontal product rail and the typing code card.
 * Content is fully server-rendered and readable without it; everything here
 * respects prefers-reduced-motion and is cleaned up on unmount.
 */
export default function MotionRuntime() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: K, f: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      window.addEventListener(t, f, o);
      cleanups.push(() => window.removeEventListener(t, f));
    };

    /* ---------- toast ---------- */
    const toastEl = document.querySelector<HTMLElement>(".toast");
    let toastT: ReturnType<typeof setTimeout>;
    const toast = (msg: string) => {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      clearTimeout(toastT);
      toastT = setTimeout(() => toastEl.classList.remove("show"), 2200);
    };
    const onToast = (e: Event) => toast((e as CustomEvent<string>).detail);
    window.addEventListener("toast", onToast);
    cleanups.push(() => window.removeEventListener("toast", onToast));

    const onDocClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-copy]");
      if (!b) return;
      navigator.clipboard?.writeText(b.dataset.copy || "").then(
        () => toast("Email copied ✓"),
        () => toast(b.dataset.copy || ""),
      );
    };
    document.addEventListener("click", onDocClick);
    cleanups.push(() => document.removeEventListener("click", onDocClick));

    document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = String(new Date().getFullYear())));

    /* ---------- greeting (visitor's local time) ---------- */
    const h = new Date().getHours();
    const greeting =
      h >= 5 && h < 12 ? "Good morning" : h >= 12 && h < 17 ? "Good afternoon" : h >= 17 && h < 22 ? "Good evening" : "Hello";
    document.querySelectorAll("[data-greeting]").forEach((el) => (el.textContent = greeting));

    /* ---------- preloader / page entrance ---------- */
    const pl = document.querySelector<HTMLElement>(".preloader");
    if (preloaderPlayed) {
      // Client navigation: replay the entrance animation for the new page.
      document.body.classList.remove("ready");
      const raf = requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("ready")));
      cleanups.push(() => cancelAnimationFrame(raf));
    } else {
      // Short on first visit, near-instant afterwards. A timer guarantees it never
      // blocks content even if requestAnimationFrame is throttled (background tab).
      const count = pl?.querySelector("span");
      const start = performance.now();
      const dur = reduce || sessionStorage.getItem("seen") ? 250 : 1300;
      let plRaf = 0;
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        if (count) count.textContent = "100";
        pl?.classList.add("done");
        preloaderPlayed = true;
        sessionStorage.setItem("seen", "1");
        setTimeout(() => document.body.classList.add("ready"), 200);
      };
      const plTick = (now: number) => {
        const p = clamp((now - start) / dur);
        if (count) count.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * 100));
        if (p < 1) plRaf = requestAnimationFrame(plTick);
        else finish();
      };
      plRaf = requestAnimationFrame(plTick);
      const plFallback = setTimeout(finish, dur + 400);
      cleanups.push(() => {
        cancelAnimationFrame(plRaf);
        clearTimeout(plFallback);
      });
    }

    /* ---------- hero word indices ---------- */
    document.querySelectorAll<HTMLElement>(".hero-title .w").forEach((w, i) => w.style.setProperty("--wi", String(i)));

    /* ---------- rotating word ---------- */
    const rot = document.querySelector<HTMLElement>(".rot-word");
    let wi = 0;
    const rotId = setInterval(() => {
      if (!rot || reduce) return;
      rot.classList.add("out");
      setTimeout(() => {
        wi = (wi + 1) % WORDS.length;
        rot.textContent = WORDS[wi];
        rot.classList.remove("out");
        rot.classList.add("pre");
        void rot.offsetWidth;
        rot.classList.remove("pre");
      }, 600);
    }, 2600);
    cleanups.push(() => clearInterval(rotId));

    /* ---------- reveal ---------- */
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains("reveal")) : [];
          el.style.setProperty("--rd", `${Math.max(0, sibs.indexOf(el)) * 0.07}s`);
          el.classList.add("in");
          io.unobserve(el);
        }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    /* ---------- counters ---------- */
    const cio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const to = Number(el.dataset.count);
          const suf = el.dataset.suffix || "";
          const t0 = performance.now();
          const d = reduce ? 1 : 1800;
          const step = (n: number) => {
            const p = clamp((n - t0) / d);
            el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))).toLocaleString("en-IN") + suf;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          cio.unobserve(el);
        }),
      { threshold: 0.6 },
    );
    document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));
    cleanups.push(() => cio.disconnect());

    /* ---------- typing code ---------- */
    const codeEl = document.querySelector<HTMLElement>("[data-type]");
    if (codeEl) {
      const tio = new IntersectionObserver(
        (es) => {
          if (!es[0].isIntersecting) return;
          tio.disconnect();
          let ti = 0;
          let ci = 0;
          let span: HTMLElement | null = null;
          const type = () => {
            if (ti >= CODE.length) return;
            const [cls, txt] = CODE[ti];
            if (!span) {
              span = document.createElement("span");
              if (cls) span.className = cls;
              codeEl.appendChild(span);
            }
            const n = reduce ? txt.length : 1 + Math.floor(Math.random() * 2);
            span.textContent += txt.slice(ci, ci + n);
            ci += n;
            if (ci >= txt.length) {
              ti++;
              ci = 0;
              span = null;
            }
            setTimeout(type, reduce ? 0 : txt[ci - 1] === "\n" ? 140 : 18 + Math.random() * 30);
          };
          type();
        },
        { threshold: 0.4 },
      );
      tio.observe(codeEl);
      cleanups.push(() => tio.disconnect());
    }

    /* ---------- cursor + magnetic ---------- */
    const cursor = document.querySelector<HTMLElement>(".cursor");
    const label = cursor?.querySelector<HTMLElement>(".cursor-label");
    const mouse = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0 };
    const cpos = { x: mouse.x, y: mouse.y };
    on("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.nx = (e.clientX / innerWidth) * 2 - 1;
      mouse.ny = (e.clientY / innerHeight) * 2 - 1;
      cursor?.classList.add("on");
      const t = e.target as HTMLElement;
      const lab = t.closest<HTMLElement>("[data-cursor]");
      const hov = t.closest("a, button, summary, label, input, textarea");
      cursor?.classList.toggle("label", !!lab);
      cursor?.classList.toggle("hover", !lab && !!hov);
      if (label) label.textContent = lab?.dataset.cursor || "";
    });
    on("mouseout", (e) => {
      if (!e.relatedTarget) cursor?.classList.remove("on");
    });

    if (fine && !reduce) {
      const mags = document.querySelectorAll<HTMLElement>("[data-magnetic]");
      mags.forEach((m) => {
        const move = (e: MouseEvent) => {
          const r = m.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * 0.3;
          const y = (e.clientY - r.top - r.height / 2) * 0.4;
          m.style.transform = `translate(${x}px, ${y}px)`;
        };
        const leave = () => (m.style.transform = "");
        m.addEventListener("mousemove", move);
        m.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          m.removeEventListener("mousemove", move);
          m.removeEventListener("mouseleave", leave);
        });
      });
    }

    /* ---------- hero sky follows the visitor's local time (light theme only) ---------- */
    const heroScene = document.querySelector<HTMLElement>(".hero-scene");
    if (heroScene) {
      const syncSky = () => {
        if (readTheme() === "dark") delete heroScene.dataset.time;
        else heroScene.dataset.time = skyForHour(new Date().getHours());
      };
      syncSky();
      const skyTimer = setInterval(syncSky, 5 * 60_000);
      window.addEventListener("themechange", syncSky);
      cleanups.push(() => {
        clearInterval(skyTimer);
        window.removeEventListener("themechange", syncSky);
      });

      // Easter egg: click the sun to bring the night (and the moon to bring the day).
      const sun = heroScene.querySelector<SVGElement>(".sc-sun");
      const flip = () => setTheme(readTheme() === "dark" ? "light" : "dark");
      sun?.addEventListener("click", flip);
      cleanups.push(() => sun?.removeEventListener("click", flip));
    }

    /* ---------- 3D tilt + glare on [data-tilt] cards (fine pointers only) ---------- */
    if (fine && !reduce) {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          el.style.setProperty("--ry", `${(px - 0.5) * 10}deg`);
          el.style.setProperty("--rx", `${(0.5 - py) * 8}deg`);
          el.style.setProperty("--gx", `${px * 100}%`);
          el.style.setProperty("--gy", `${py * 100}%`);
          el.classList.add("tilting");
        };
        const leave = () => {
          el.classList.remove("tilting");
          el.style.removeProperty("--rx");
          el.style.removeProperty("--ry");
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    /* ---------- scroll-driven: parallax, work track, process, progress ---------- */
    const heroLayers = [...document.querySelectorAll<SVGGElement>(".hero-scene .ly")].map((el) => ({ el, d: Number(el.dataset.d || 0) }));
    const footLayers = [...document.querySelectorAll<SVGGElement>(".footer-scene .ly")].map((el) => ({ el, d: Number(el.dataset.d || 0) }));
    const footer = document.querySelector<HTMLElement>(".footer-scene");
    const progress = document.querySelector<HTMLElement>(".progress");
    const work = document.querySelector<HTMLElement>(".work");
    const track = document.querySelector<HTMLElement>(".work-track");
    const workBar = document.querySelector<HTMLElement>(".work-bar span");
    const steps = document.querySelector<HTMLElement>(".steps");
    const stepsLine = document.querySelector<HTMLElement>(".steps-line");

    const sizeWork = () => {
      if (!work || !track) return;
      if (innerWidth <= 760) {
        work.style.height = "";
        track.style.transform = "";
        return;
      }
      const dist = track.scrollWidth - innerWidth;
      work.style.height = `${innerHeight + Math.max(0, dist)}px`;
    };
    sizeWork();
    on("resize", sizeWork);
    // fonts can change widths after load
    document.fonts?.ready.then(sizeWork);

    const lerp = { x: 0, y: 0 };
    let raf = 0;
    const frame = () => {
      const sy = scrollY;
      lerp.x += (mouse.nx - lerp.x) * 0.06;
      lerp.y += (mouse.ny - lerp.y) * 0.06;

      if (cursor) {
        cpos.x += (mouse.x - cpos.x) * 0.22;
        cpos.y += (mouse.y - cpos.y) * 0.22;
        cursor.style.transform = `translate3d(${cpos.x}px, ${cpos.y}px, 0)`;
      }

      if (!reduce) {
        if (sy < innerHeight * 1.2) {
          for (const { el, d } of heroLayers) {
            el.style.transform = `translate(${-lerp.x * d * 70}px, ${-lerp.y * d * 26 + sy * d * 0.55}px)`;
          }
        }
        if (footer) {
          const r = footer.getBoundingClientRect();
          if (r.top < innerHeight) {
            const p = clamp(1 - r.top / innerHeight);
            for (const { el, d } of footLayers) el.style.transform = `translate(${-lerp.x * d * 40}px, ${(1 - p) * d * 260}px)`;
          }
        }
      }

      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? sy / max : 0})`;

      if (work && track && innerWidth > 760) {
        const r = work.getBoundingClientRect();
        const dist = work.offsetHeight - innerHeight;
        const p = dist > 0 ? clamp(-r.top / dist) : 0;
        track.style.transform = `translate3d(${-p * (track.scrollWidth - innerWidth)}px, 0, 0)`;
        if (workBar) workBar.style.transform = `scaleX(${p})`;
      }

      if (steps && stepsLine) {
        const r = steps.getBoundingClientRect();
        const p = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3));
        stepsLine.style.setProperty("--p", String(p));
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    cleanups.push(() => cancelAnimationFrame(raf));

    return () => cleanups.forEach((f) => f());
  }, []);

  return null;
}
