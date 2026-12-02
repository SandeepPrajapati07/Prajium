// Footer illustration — a coastline with a lighthouse (the "Sustain" idea:
// a light that keeps working through the night). Deliberately different from
// the mountain hero. Colours come from --f-* tokens: golden hour in light
// mode, a moonlit sea with a sweeping beam in dark mode.

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Seamless wave band: period 200, drawn 3200 wide so it can loop by -1600. */
function wave(y: number, amp: number) {
  let d = `M0,${y}`;
  for (let x = 0; x < 3200; x += 200) d += ` q50,${-amp} 100,0 t100,0`;
  return `${d} V700 H0 Z`;
}

function seeded(n: number) {
  let a = n;
  return () => {
    a = (a * 9301 + 49297) % 233280;
    return a / 233280;
  };
}

export default function SeaScene() {
  const rand = seeded(7);
  const stars = Array.from({ length: 60 }, () => ({
    x: r1(rand() * 1600),
    y: r1(rand() * 360),
    r: r1(0.6 + rand() * 1.3),
    d: r1(rand() * 4),
  }));
  const sunX = 560;
  const horizon = 470;
  const refl = Array.from({ length: 10 }, (_, k) => ({ y: horizon + 10 + k * 18, w: Math.max(16, 170 - k * 15) }));

  return (
    <svg className="sea" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sea-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--f-sky1)" }} />
          <stop offset="1" style={{ stopColor: "var(--f-sky2)" }} />
        </linearGradient>
        <radialGradient id="sea-glow">
          <stop offset="0" style={{ stopColor: "var(--f-sun)", stopOpacity: 0.6 }} />
          <stop offset="1" style={{ stopColor: "var(--f-sun)", stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id="sea-beam" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--f-beam)", stopOpacity: 0.75 }} />
          <stop offset="1" style={{ stopColor: "var(--f-beam)", stopOpacity: 0 }} />
        </linearGradient>
        <clipPath id="sea-above">
          <rect width="1600" height={horizon} />
        </clipPath>
      </defs>

      <rect width="1600" height="700" fill="url(#sea-sky)" />

      <g className="sea-stars">
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} style={{ animationDelay: `${s.d}s` }} />
        ))}
      </g>

      {/* sun / moon sinking into the horizon */}
      <g clipPath="url(#sea-above)">
        <circle cx={sunX} cy={horizon} r="260" fill="url(#sea-glow)" className="sea-glow" />
        <circle cx={sunX} cy={horizon - 20} r="84" className="sea-sun" />
      </g>

      {/* long, thin clouds */}
      <g className="sea-clouds">
        <rect x="160" y="300" width="300" height="5" rx="2.5" />
        <rect x="240" y="318" width="180" height="4" rx="2" />
        <rect x="760" y="250" width="260" height="5" rx="2.5" />
        <rect x="900" y="268" width="140" height="4" rx="2" />
      </g>

      {/* distant island with a few houses */}
      <path className="sea-far" d="M120,470 C200,446 260,438 330,444 C380,436 420,440 470,452 L520,470 Z" />
      <path className="sea-far" d="M860,470 C930,456 1000,452 1060,462 L1090,470 Z" />

      {/* sea bands (back → front), each loops horizontally */}
      <g className="sea-band b1">
        <path d={wave(horizon, 3)} />
      </g>
      {refl.map((r, k) => (
        <rect
          key={k}
          className="sea-refl"
          x={r1(sunX - r.w / 2)}
          y={r.y}
          width={r.w}
          height="3"
          rx="1.5"
          style={{ animationDelay: `${k * 0.25}s` }}
        />
      ))}
      <g className="sea-band b2">
        <path d={wave(540, 6)} />
      </g>
      <g className="sea-band b3">
        <path d={wave(600, 9)} />
      </g>

      {/* sailboat drifting */}
      <g className="sea-boat">
        <path className="boat-sail" d="M780,490 L780,430 L812,488 Z" />
        <path className="boat-sail" d="M776,490 L776,446 L756,488 Z" />
        <path className="boat-hull" d="M748,492 L820,492 L808,504 L760,504 Z" />
      </g>

      {/* birds */}
      <g className="sea-birds">
        <path d="M640,330 q7,-7 14,0 q7,-7 14,0" />
        <path d="M676,312 q5,-5 10,0 q5,-5 10,0" />
      </g>

      {/* cliff + lighthouse */}
      <g className="sea-cliff">
        <path d="M1120,700 L1150,560 C1190,520 1250,500 1300,440 L1400,424 C1460,432 1520,470 1600,486 V700 Z" />
        <path className="cliff-shade" d="M1300,440 L1400,424 L1380,470 L1320,500 Z" />
      </g>
      <g className="lighthouse">
        <g className="lh-beam">
          <path d="M1352,256 L860,196 L860,316 Z" fill="url(#sea-beam)" />
        </g>
        <path className="lh-body" d="M1334,430 L1340,276 L1364,276 L1370,430 Z" />
        <path className="lh-stripe" d="M1336,390 L1368,390 L1369,408 L1335,408 Z M1338,330 L1366,330 L1367,348 L1337,348 Z" />
        <rect className="lh-gallery" x="1330" y="268" width="44" height="8" rx="2" />
        <rect className="lh-room" x="1338" y="244" width="28" height="24" rx="3" />
        <circle className="lh-lamp" cx="1352" cy="256" r="8" />
        <path className="lh-roof" d="M1334,246 L1352,226 L1370,246 Z" />
        <rect className="lh-house" x="1386" y="400" width="54" height="30" />
        <path className="lh-roof" d="M1380,402 L1413,382 L1446,402 Z" />
      </g>
    </svg>
  );
}
