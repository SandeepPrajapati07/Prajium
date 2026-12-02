/*
 * Hand-drawn style ink sketches that illustrate what each person does.
 * A turbulence filter gives strokes a pencil wobble; lines "draw themselves"
 * when the card is revealed (pathLength=1 + dash offset, see globals.css).
 */

export type SketchKind = "founder" | "frontend" | "backend" | "design" | "qa" | "python";

type P = { d?: string; delay?: number; accent?: boolean };

/** One drawable stroke. */
function L({ d, delay = 0, accent = false }: P) {
  return (
    <path d={d} pathLength={1} className={`sk-line${accent ? " sk-acc" : ""}`} style={{ "--d": `${delay}s` } as React.CSSProperties} />
  );
}

function Hatch({ x, y, w, h, gap = 7, delay = 0 }: { x: number; y: number; w: number; h: number; gap?: number; delay?: number }) {
  const lines = [];
  for (let i = 0; i < w + h; i += gap) {
    const x1 = x + Math.max(0, i - h);
    const y1 = y + Math.min(h, i);
    const x2 = x + Math.min(w, i);
    const y2 = y + Math.max(0, i - w);
    lines.push(<L key={i} d={`M${x1} ${y1} L${x2} ${y2}`} delay={delay + i * 0.006} />);
  }
  return <g className="sk-hatch">{lines}</g>;
}

function Founder() {
  return (
    <>
      <circle cx="176" cy="54" r="26" className="sk-wash sun" />
      <L d="M176 30 a24 24 0 1 1 -0.1 0" delay={0.2} accent />
      <L d="M20 172 L70 104 L92 132 L124 62 L156 120 L172 100 L222 172" delay={0} />
      <L d="M110 92 L124 62 L138 92" delay={0.5} />
      <L d="M124 62 L124 30 M124 30 L146 38 L124 46" delay={1} accent />
      <path d="M124 30 L146 38 L124 46 Z" className="sk-wash flag" />
      <L d="M40 176 C70 160 80 150 96 150 C112 150 104 130 116 118 C122 110 120 96 124 84" delay={0.8} accent />
      {[
        [56, 166],
        [86, 152],
        [106, 136],
        [118, 112],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.6" className="sk-dot" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <Hatch x={140} y={130} w={60} h={34} delay={1.2} />
      <L d="M14 180 L226 180" delay={0.1} />
    </>
  );
}

function Frontend() {
  return (
    <>
      <rect x="40" y="52" width="170" height="112" rx="10" className="sk-wash" />
      <L d="M30 40 h172 a10 10 0 0 1 10 10 v104 a10 10 0 0 1 -10 10 h-172 a10 10 0 0 1 -10 -10 v-104 a10 10 0 0 1 10 -10 Z" />
      <L d="M20 62 H212" delay={0.4} />
      {[34, 46, 58].map((x, i) => (
        <L key={x} d={`M${x} 51 a3.5 3.5 0 1 1 -0.1 0`} delay={0.5 + i * 0.1} />
      ))}
      <L d="M72 92 L50 112 L72 132" delay={0.8} accent />
      <L d="M118 86 L100 138" delay={1} accent />
      <L d="M146 92 L168 112 L146 132" delay={1.2} accent />
      <L d="M44 150 H96 M104 150 H138" delay={1.4} />
      <rect x="146" y="143" width="4" height="13" className="sk-cursor" />
      <Hatch x={170} y={140} w={34} h={18} delay={1.6} />
    </>
  );
}

function Backend() {
  return (
    <>
      <rect x="34" y="36" width="78" height="128" rx="6" className="sk-wash" />
      {[40, 82, 124].map((y, i) => (
        <g key={y}>
          <L d={`M28 ${y} h76 v34 h-76 Z`} delay={i * 0.3} />
          <L d={`M38 ${y + 17} h30`} delay={0.4 + i * 0.3} />
          <circle cx="92" cy={y + 17} r="3.4" className={`sk-led l${i}`} />
        </g>
      ))}
      <L
        d="M150 70 C140 70 136 58 146 52 C146 38 166 32 174 44 C184 34 204 42 200 56 C214 58 214 78 200 80 L152 80 C142 80 140 70 150 70 Z"
        delay={0.9}
      />
      <L d="M104 57 C126 57 128 66 146 66" delay={1.2} accent />
      <L d="M104 99 C140 99 150 92 172 82" delay={1.35} accent />
      <L d="M104 141 C150 141 176 120 186 82" delay={1.5} accent />
      {[
        [126, 61],
        [150, 93],
        [176, 112],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" className="sk-dot" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      <Hatch x={150} y={120} w={60} h={40} delay={1.7} />
    </>
  );
}

function Design() {
  return (
    <>
      <circle cx="176" cy="140" r="20" className="sk-wash" />
      <circle cx="146" cy="160" r="14" className="sk-wash w2" />
      <L d="M30 150 C60 60 130 60 150 110 S210 140 214 70" delay={0} accent />
      <L d="M30 150 L66 72 M150 110 L118 150 M150 110 L182 70" delay={0.6} />
      {[
        [30, 150],
        [150, 110],
        [214, 70],
      ].map(([x, y], i) => (
        <L key={i} d={`M${x - 5} ${y - 5} h10 v10 h-10 Z`} delay={0.8 + i * 0.15} />
      ))}
      {[
        [66, 72],
        [118, 150],
        [182, 70],
      ].map(([x, y], i) => (
        <L key={i} d={`M${x + 4} ${y} a4 4 0 1 1 -0.1 0`} delay={1 + i * 0.15} />
      ))}
      <g className="sk-pen">
        <L d="M96 40 L120 34 L112 58 L100 52 Z M104 46 L82 24" delay={1.3} />
      </g>
      <L d="M176 120 a20 20 0 1 1 -0.1 0 M146 146 a14 14 0 1 1 -0.1 0" delay={1.4} />
      <Hatch x={20} y={168} w={80} h={14} delay={1.6} />
    </>
  );
}

function Qa() {
  return (
    <>
      <rect x="34" y="34" width="100" height="136" rx="8" className="sk-wash" />
      <L d="M28 28 h100 v136 h-100 Z" />
      <L d="M60 20 h40 v14 h-40 Z" delay={0.3} />
      {[58, 86, 114, 142].map((y, i) => (
        <g key={y}>
          <L d={`M40 ${y - 8} h14 v14 h-14 Z`} delay={0.5 + i * 0.2} />
          <L d={`M62 ${y} h50`} delay={0.6 + i * 0.2} />
          {i === 2 ? (
            <L d={`M42 ${y - 6} l10 10 M52 ${y - 6} l-10 10`} delay={0.9 + i * 0.2} accent />
          ) : (
            <L d={`M42 ${y} l4 4 l8 -10`} delay={0.9 + i * 0.2} accent />
          )}
        </g>
      ))}
      <g className="sk-mag">
        {/* lens centred on the bug */}
        <L d="M196 92 a30 30 0 1 1 -0.1 0" delay={1.3} />
        <L d="M217 143 L234 166" delay={1.5} />
        {/* bug: body, head, antennae, six legs */}
        <L d="M196 112 C206 112 210 122 208 130 C206 138 186 138 184 130 C182 122 186 112 196 112 Z M196 114 V136" delay={1.7} accent />
        <L d="M196 112 a5 5 0 1 1 0.1 0 M193 104 l-4 -6 M199 104 l4 -6" delay={1.85} accent />
        <L d="M185 118 l-8 -4 M184 125 h-9 M185 132 l-8 4 M207 118 l8 -4 M208 125 h9 M207 132 l8 4" delay={2} accent />
      </g>
    </>
  );
}

function Python() {
  return (
    <>
      <rect x="26" y="36" width="122" height="88" rx="8" className="sk-wash" />
      <L d="M20 30 h122 a8 8 0 0 1 8 8 v80 a8 8 0 0 1 -8 8 h-122 a8 8 0 0 1 -8 -8 v-80 a8 8 0 0 1 8 -8 Z" />
      <L d="M26 56 l8 6 l-8 6 M38 56 l8 6 l-8 6 M50 56 l8 6 l-8 6" delay={0.5} accent />
      <L d="M68 62 h52 M26 82 h76 M26 100 h48" delay={0.8} />
      <L d="M142 92 C176 92 160 140 190 140" delay={1.1} accent />
      <L d="M190 128 a22 8 0 1 1 0 0.1 M168 128 v38 a22 8 0 0 0 44 0 v-38 M168 146 a22 8 0 0 0 44 0" delay={1.3} />
      {[0, 1, 2].map((i) => (
        <circle key={i} r="3" className="sk-packet" style={{ animationDelay: `${i * 0.6}s` }}>
          <animateMotion dur="1.8s" repeatCount="indefinite" begin={`${i * 0.6}s`} path="M142 92 C176 92 160 140 190 140" />
        </circle>
      ))}
      <Hatch x={168} y={150} w={44} h={22} delay={1.6} />
    </>
  );
}

const art: Record<SketchKind, () => React.ReactElement> = {
  founder: Founder,
  frontend: Frontend,
  backend: Backend,
  design: Design,
  qa: Qa,
  python: Python,
};

export default function SketchArt({ kind, id, className = "" }: { kind: SketchKind; id: string; className?: string }) {
  const Art = art[kind];
  const f = `rough-${id}`;
  return (
    <div className={`sketch ${className}`} aria-hidden="true">
      <svg viewBox="0 0 240 200" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id={f} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={id.length * 7} />
            <feDisplacementMap in="SourceGraphic" scale="2.4" />
          </filter>
        </defs>
        <g filter={`url(#${f})`}>
          <Art />
        </g>
      </svg>
    </div>
  );
}
