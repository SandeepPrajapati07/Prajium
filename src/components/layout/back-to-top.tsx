"use client";

import { useEffect, useRef, useState } from "react";

const RING = 119.4;

/** Floating "back to top" button with a ring that fills as you scroll. */
export default function BackToTop() {
  const ring = useRef<SVGCircleElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // The ring is written straight to the DOM once per frame, so scrolling never re-renders React.
    let raf = 0;
    let max = 0;
    const measure = () => (max = document.documentElement.scrollHeight - innerHeight);
    const update = () => {
      raf = 0;
      const y = scrollY;
      const p = max > 0 ? Math.min(1, y / max) : 0;
      if (ring.current) ring.current.style.strokeDashoffset = String(RING * (1 - p));
      setShow(y > 700);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <button
      type="button"
      className={`to-top${show ? " show" : ""}`}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      onClick={() =>
        window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
      }
    >
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="19" className="bg" />
        <circle ref={ring} cx="22" cy="22" r="19" className="fg" style={{ strokeDashoffset: RING }} />
      </svg>
      <span aria-hidden="true">↑</span>
    </button>
  );
}
