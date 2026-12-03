// Layered, theme-aware landscape (three peaks = Create · Sustain · Transform).
// Colours come from CSS variables, so the same scene renders as dawn, day, dusk or night.

type SceneProps = {
  id: string;
  sunX?: number;
  sunY?: number;
  trees?: boolean;
  className?: string;
  /** Purely decorative copies (menu previews) are hidden from screen readers. */
  decorative?: boolean;
  /** Extra atmosphere for the home hero: back range, mist, sun rays, lake reflection, motes, shooting star. */
  rich?: boolean;
};

function rng(seedStr: string) {
  let h = 1779033703 ^ seedStr.length;
  for (let i = 0; i < seedStr.length; i++) {
    h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** A single, solid three-tier pine silhouette (no gaps between tiers). */
function pine(x: number, base: number, h: number) {
  const w = h * 0.36;
  const top = base - h;
  const y1 = base - h * 0.62;
  const y2 = base - h * 0.32;
  const pts: [number, number][] = [
    [x, top],
    [x + w * 0.42, y1],
    [x + w * 0.2, y1],
    [x + w * 0.62, y2],
    [x + w * 0.34, y2],
    [x + w * 0.85, base - h * 0.04],
    [x + 3, base - h * 0.04],
    [x + 3, base + 10],
    [x - 3, base + 10],
    [x - 3, base - h * 0.04],
    [x - w * 0.85, base - h * 0.04],
    [x - w * 0.34, y2],
    [x - w * 0.62, y2],
    [x - w * 0.2, y1],
    [x - w * 0.42, y1],
  ];
  return "M" + pts.map(([a, b]) => `${r1(a)},${r1(b)}`).join(" L") + " Z";
}

export default function Scene({ id, sunX = 1060, sunY = 330, trees = true, className = "", decorative = false, rich = false }: SceneProps) {
  const rand = rng(id);
  const stars = Array.from({ length: 70 }, () => ({
    x: r1(rand() * 1600),
    y: r1(rand() * 460),
    r: r1(0.6 + rand() * 1.4),
    d: r1(rand() * 4),
  }));
  const glints = Array.from({ length: 34 }, () => ({
    x: r1(rand() * 1560),
    y: r1(738 + rand() * 150),
    w: r1(18 + rand() * 110),
    d: r1(rand() * 5),
  }));
  const rightTrees = Array.from({ length: 14 }, (_, i) => ({
    x: r1(1230 + i * 27 + rand() * 18),
    base: r1(812 - i * 3 + rand() * 20),
    h: r1(110 + rand() * 170),
  }));
  const leftTrees = Array.from({ length: 5 }, (_, i) => ({
    x: r1(40 + i * 46 + rand() * 20),
    base: r1(840 + rand() * 10),
    h: r1(70 + rand() * 90),
  }));
  const motes = Array.from({ length: 28 }, () => ({
    x: r1(rand() * 1600),
    y: r1(320 + rand() * 520),
    r: r1(1.1 + rand() * 1.8),
    d: r1(rand() * 9),
    t: r1(7 + rand() * 7),
  }));
  const refl = Array.from({ length: 9 }, (_, k) => ({
    y: 742 + k * 15,
    w: Math.max(14, 150 - k * 15 + rand() * 20),
  }));

  return (
    <svg
      className={`scene ${className}`}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      {...(decorative
        ? { "aria-hidden": true, focusable: false }
        : { role: "img", "aria-label": "Illustrated landscape with three mountain peaks, a lake and pine trees" })}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--sky1)" }} />
          <stop offset="1" style={{ stopColor: "var(--sky2)" }} />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" style={{ stopColor: "var(--sun)", stopOpacity: 0.55 }} />
          <stop offset="1" style={{ stopColor: "var(--sun)", stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id={`${id}-ray`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--sun)", stopOpacity: 0.55 }} />
          <stop offset="1" style={{ stopColor: "var(--sun)", stopOpacity: 0 }} />
        </linearGradient>
        <linearGradient id={`${id}-shoot`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "#fff", stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: "#fff", stopOpacity: 0.95 }} />
        </linearGradient>
        {/* Soft mist drawn with a gradient — a blur filter on a drifting group re-filters every frame. */}
        <radialGradient id={`${id}-mist`}>
          <stop offset="0" style={{ stopColor: "var(--cloud)", stopOpacity: 0.9 }} />
          <stop offset="0.55" style={{ stopColor: "var(--cloud)", stopOpacity: 0.45 }} />
          <stop offset="1" style={{ stopColor: "var(--cloud)", stopOpacity: 0 }} />
        </radialGradient>
        <filter id={`${id}-ray-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id={`${id}-puff`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id={`${id}-soft`}>
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <clipPath id={`${id}-lake`}>
          <rect y="728" width="1600" height="172" />
        </clipPath>
        <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--water)" }} />
          <stop offset="1" style={{ stopColor: "var(--water2)" }} />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill={`url(#${id}-sky)`} />

      <g className="ly sc-stars" data-d="0.04">
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} style={{ animationDelay: `${s.d}s` }} />
        ))}
      </g>

      {rich && (
        <g className="sc-shooting" aria-hidden="true">
          <rect x="0" y="0" width="150" height="2.2" rx="1.1" fill={`url(#${id}-shoot)`} />
        </g>
      )}

      {rich && (
        <g className="ly" data-d="0.14">
          <path
            className="sc-back"
            d="M0,604 C140,566 230,530 300,504 L382,446 L470,500 C560,470 612,408 662,384 L722,352 L792,414 C860,446 922,384 982,362 L1052,330 L1132,412 C1202,452 1302,432 1362,402 L1432,372 L1502,432 C1542,470 1580,500 1600,520 V900 H0 Z"
          />
          <g className="sc-mist m1" style={{ fill: `url(#${id}-mist)` }}>
            <ellipse cx="420" cy="540" rx="560" ry="56" />
            <ellipse cx="1280" cy="520" rx="500" ry="50" />
          </g>
        </g>
      )}

      <g className="ly" data-d="0.08">
        <g className="sc-sunpos">
          {rich && (
            <g className="sc-rays" style={{ transformOrigin: `${sunX}px ${sunY}px` }} filter={`url(#${id}-ray-blur)`}>
              {Array.from({ length: 12 }, (_, i) => (
                <path
                  key={i}
                  d={`M${sunX},${sunY} L${sunX + 620},${sunY - (i % 2 ? 10 : 18)} L${sunX + 620},${sunY + (i % 2 ? 10 : 18)} Z`}
                  fill={`url(#${id}-ray)`}
                  transform={`rotate(${i * 30} ${sunX} ${sunY})`}
                />
              ))}
            </g>
          )}
          <circle cx={sunX} cy={sunY} r="190" fill={`url(#${id}-glow)`} className="sc-glow" />
          <circle cx={sunX} cy={sunY} r="58" className="sc-sun" />
        </g>
      </g>

      <g className="ly sc-clouds" data-d="0.12">
        <g className="cloud c1">
          <ellipse cx="300" cy="250" rx="120" ry="14" />
          <ellipse cx="360" cy="238" rx="60" ry="12" />
        </g>
        <g className="cloud c2">
          <ellipse cx="1250" cy="300" rx="150" ry="12" />
          <ellipse cx="1190" cy="290" rx="70" ry="11" />
        </g>
        <g className="cloud c3">
          <ellipse cx="760" cy="180" rx="90" ry="9" />
        </g>
      </g>

      <g className="ly" data-d="0.18">
        <path
          className="sc-far"
          d="M0,640 C120,612 220,565 330,478 L420,402 L512,470 C600,524 650,504 718,432 L800,296 L884,432 C952,504 1004,522 1086,470 L1180,402 L1270,474 C1380,560 1480,612 1600,640 V900 H0 Z"
        />
        <path className="sc-snow" d="M770,348 L800,296 L832,348 L816,340 L800,356 L786,341 Z" />
        <path className="sc-snow" d="M398,424 L420,402 L444,424 L430,420 L420,430 L410,421 Z" />
        <path className="sc-snow" d="M1158,424 L1180,402 L1204,424 L1190,420 L1180,430 L1170,421 Z" />
      </g>

      {rich && (
        <g className="ly" data-d="0.24">
          <g className="sc-mist m2" style={{ fill: `url(#${id}-mist)` }}>
            <ellipse cx="800" cy="640" rx="740" ry="62" />
            <ellipse cx="200" cy="670" rx="460" ry="50" />
          </g>
        </g>
      )}

      <g className="ly" data-d="0.3">
        <path className="sc-mid" d="M0,708 C200,646 380,668 560,628 C760,586 900,656 1100,634 C1300,612 1450,652 1600,644 V900 H0 Z" />
      </g>

      <g className="ly" data-d="0.42">
        <rect y="728" width="1600" height="172" fill={`url(#${id}-water)`} />
        {rich && (
          <g clipPath={`url(#${id}-lake)`} className="sc-mirror">
            <g transform="translate(0 1456) scale(1 -1)" filter={`url(#${id}-soft)`}>
              <path
                className="sc-far"
                d="M0,640 C120,612 220,565 330,478 L420,402 L512,470 C600,524 650,504 718,432 L800,296 L884,432 C952,504 1004,522 1086,470 L1180,402 L1270,474 C1380,560 1480,612 1600,640 V900 H0 Z"
              />
            </g>
          </g>
        )}
        <path
          className="sc-mid sc-refl-hills"
          d="M0,728 C200,756 380,748 560,764 C760,780 900,752 1100,760 C1300,768 1450,752 1600,754 V728 Z"
        />
        {refl.map((r, k) => (
          <rect
            key={k}
            className="sc-sunrefl"
            x={r1(sunX - r.w / 2)}
            y={r.y}
            width={r1(r.w)}
            height="3"
            rx="1.5"
            style={{ animationDelay: `${k * 0.2}s` }}
          />
        ))}
        {glints.map((g, i) => (
          <rect key={i} className="sc-glint" x={g.x} y={g.y} width={g.w} height="1.6" rx="1" style={{ animationDelay: `${g.d}s` }} />
        ))}
      </g>

      <g className="ly sc-birds" data-d="0.26">
        <path d="M560,360 q8,-8 16,0 q8,-8 16,0" />
        <path d="M600,340 q6,-6 12,0 q6,-6 12,0" />
        <path d="M530,330 q5,-5 10,0 q5,-5 10,0" />
      </g>

      {rich && (
        <>
          <g className="ly sc-puffs" data-d="0.1" filter={`url(#${id}-puff)`}>
            {[
              [220, 170, 1],
              [1320, 210, 0.85],
            ].map(([x, y, k], i) => (
              <g key={i} className={`puff p${i}`}>
                <ellipse cx={x} cy={y} rx={110 * k} ry={22 * k} />
                <circle cx={x - 40 * k} cy={y - 14 * k} r={28 * k} />
                <circle cx={x + 10 * k} cy={y - 24 * k} r={36 * k} />
                <circle cx={x + 56 * k} cy={y - 10 * k} r={24 * k} />
              </g>
            ))}
          </g>
          <g className="ly sc-flock" data-d="0.22">
            {[
              [0, 0, 1],
              [-26, 14, 0.85],
              [-26, -14, 0.85],
              [-50, 26, 0.7],
              [-50, -26, 0.7],
            ].map(([dx, dy, k], i) => (
              <g key={i} transform={`translate(${dx} ${dy}) scale(${k})`}>
                <path className="wing" d="M0,0 q8,-9 16,0 q8,-9 16,0" style={{ animationDelay: `${i * 0.12}s` }} />
              </g>
            ))}
          </g>
        </>
      )}

      {rich && (
        <g className="ly sc-motes" data-d="0.5">
          {motes.map((m, i) => (
            <circle key={i} cx={m.x} cy={m.y} r={m.r} style={{ animationDelay: `-${m.d}s`, animationDuration: `${m.t}s` }} />
          ))}
        </g>
      )}

      <g className="ly" data-d="0.7">
        <path className="sc-fg" d="M1120,900 C1180,830 1290,790 1600,760 V900 Z" />
        <path className="sc-fg" d="M0,834 C120,806 260,812 400,866 L420,900 H0 Z" />
        {trees && (
          <>
            {rightTrees.map((t, i) => (
              <path key={i} className="sc-fg sc-tree" style={{ animationDelay: `${-(i % 5) * 0.7}s` }} d={pine(t.x, t.base, t.h)} />
            ))}
            {leftTrees.map((t, i) => (
              <path key={`l${i}`} className="sc-fg sc-tree" style={{ animationDelay: `${-(i % 4) * 0.9}s` }} d={pine(t.x, t.base, t.h)} />
            ))}
          </>
        )}
      </g>
    </svg>
  );
}
