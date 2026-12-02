import type { CoverKind } from "@/data/projects";

/*
 * Illustrative UI mockups — one per project, drawn with HTML/CSS/SVG so they
 * stay crisp, theme-aware and weigh almost nothing. Web apps sit in a browser
 * window, mobile apps in a phone, backends render as live system diagrams.
 * Names and numbers inside are sample data, not real customer data.
 */

type Props = { kind: CoverKind; seed: string; large?: boolean };

const style = (v: Record<string, string | number>) => v as React.CSSProperties;

function Win({ title, children, dark = false }: { title: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`mk-win${dark ? " dark" : ""}`}>
      <div className="mk-bar">
        <i />
        <i />
        <i />
        <span>{title}</span>
      </div>
      <div className="mk-body">{children}</div>
    </div>
  );
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="mk-phone">
      <span className="mk-notch" />
      {children}
    </div>
  );
}

function Bars({ values, className = "" }: { values: number[]; className?: string }) {
  return (
    <div className={`mk-bars ${className}`}>
      {values.map((h, i) => (
        <i key={i} style={style({ "--h": `${h}%`, animationDelay: `${i * 0.12}s` })} />
      ))}
    </div>
  );
}

function Mock({ kind }: { kind: CoverKind }) {
  switch (kind) {
    /* ---------------- flagship & featured ---------------- */
    case "queue":
      return (
        <Win title="clinicturn · Live queue">
          <div className="q-head">
            <b>OPD · Today</b>
            <span>● Live</span>
          </div>
          <div className="q-row now">
            <em>#24</em> In consultation<span>Room 01</span>
          </div>
          <div className="q-row">
            <em>#25</em> Walk-in<span>Waiting</span>
          </div>
          <div className="q-row">
            <em>#26</em> WhatsApp booking<span>Waiting</span>
          </div>
          <div className="q-row">
            <em>#27</em> WhatsApp booking<span>Waiting</span>
          </div>
        </Win>
      );
    case "voice":
      return (
        <Win title="campaign · Live calls" dark>
          <div className="mk-split">
            <div className="wave">
              {Array.from({ length: 18 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
            <div className="mk-stack">
              <div className="mk-kpi">
                <small>Leads</small>
                <b>1,000+</b>
              </div>
              <div className="mk-kpi">
                <small>Live now</small>
                <b className="pos">● 24</b>
              </div>
            </div>
          </div>
          <div className="mk-transcript">
            <span>AI</span> Hi! Is now a good time to talk about your enquiry?
          </div>
        </Win>
      );
    case "phone":
      return (
        <Phone>
          <div className="ph-top">This month</div>
          <div className="ph-amt">₹ 42,380</div>
          <Bars values={[40, 70, 55, 90, 35, 60]} />
          <div className="ph-row">
            Groceries <span>−1,240</span>
          </div>
          <div className="ph-row">
            Salary <span className="pos">+85,000</span>
          </div>
        </Phone>
      );
    case "terminal":
      return (
        <Win title="spiders · job #4821" dark>
          <pre className="mk-term">
            <span className="c">$</span> scrapy crawl listings -O out.csv{"\n"}
            <span className="g">✓</span> proxies rotated <span className="d">48</span>
            {"\n"}
            <span className="g">✓</span> pages fetched <span className="d">12,904</span>
            {"\n"}
            <span className="g">✓</span> retries recovered <span className="d">311</span>
            {"\n"}
            <span className="g">✓</span> rows exported <span className="d">58,220</span>
            {"\n"}
            <span className="c">$</span> <span className="blink">_</span>
          </pre>
        </Win>
      );
    case "health":
      return (
        <Win title="care · Patient record">
          <svg viewBox="0 0 300 70" className="ecg" aria-hidden="true">
            <path d="M0 35 H90 L105 35 L115 8 L128 62 L140 24 L150 35 H300" />
          </svg>
          <div className="mk-grid3">
            <div className="mk-kpi">
              <small>BP</small>
              <b>120/80</b>
            </div>
            <div className="mk-kpi">
              <small>Pulse</small>
              <b>72</b>
            </div>
            <div className="mk-kpi">
              <small>SpO₂</small>
              <b>98%</b>
            </div>
          </div>
        </Win>
      );
    case "dashboard":
      return (
        <Win title="admin · Overview">
          <div className="mk-grid3">
            <div className="mk-kpi">
              <small>Users</small>
              <b>12.4k</b>
            </div>
            <div className="mk-kpi">
              <small>Active</small>
              <b>3,210</b>
            </div>
            <div className="mk-kpi">
              <small>Roles</small>
              <b>6</b>
            </div>
          </div>
          <Bars values={[30, 55, 45, 80, 60, 95, 70, 85]} />
        </Win>
      );
    case "crm":
      return (
        <Win title="crm · Pipeline">
          <div className="mk-cols">
            {[
              ["New", 3],
              ["Visit", 2],
              ["Offer", 2],
              ["Won", 1],
            ].map(([col, n]) => (
              <div className="mk-col" key={col as string}>
                <small>{col}</small>
                {Array.from({ length: n as number }, (_, i) => (
                  <i key={i} style={style({ animationDelay: `${i * 0.6}s` })} />
                ))}
              </div>
            ))}
          </div>
          <div className="mk-score">
            Lead score <b>86</b>
            <span>
              <i style={style({ width: "86%" })} />
            </span>
          </div>
        </Win>
      );
    case "agent":
      return (
        <Win title="agent · Run #192" dark>
          <svg viewBox="0 0 300 130" className="mk-agent" aria-hidden="true">
            <path className="ag-edge" d="M50 65 L150 22 L250 65 L150 108 Z M50 65 L250 65 M150 22 L150 108" />
            {[
              [50, 65, "Plan"],
              [150, 22, "Tool"],
              [250, 65, "LLM"],
              [150, 108, "Act"],
            ].map(([x, y, l]) => (
              <g key={l as string}>
                <circle className="ag-node" cx={x as number} cy={y as number} r="17" />
                <text x={x as number} y={(y as number) + 4} textAnchor="middle">
                  {l}
                </text>
              </g>
            ))}
          </svg>
        </Win>
      );

    /* ---------------- web apps ---------------- */
    case "calendar":
      return (
        <Win title="bookings · This week">
          <div className="mk-cal">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
              <small key={d}>{d}</small>
            ))}
            {Array.from({ length: 15 }, (_, i) => (
              <i key={i} className={[1, 5, 7, 11, 13].includes(i) ? "on" : [3, 9].includes(i) ? "alt" : ""} />
            ))}
          </div>
          <div className="mk-toast">🔔 Reminder sent · Haircut 4:30 pm</div>
        </Win>
      );
    case "match":
      return (
        <Win title="hire · Candidates">
          {[
            ["Ananya R.", "Frontend", 94],
            ["Kabir S.", "Backend", 88],
            ["Meera P.", "Designer", 81],
          ].map(([n, r, m]) => (
            <div className="mk-person" key={n as string}>
              <span className="mk-av">{(n as string)[0]}</span>
              <span>
                <b>{n}</b>
                <small>{r}</small>
              </span>
              <em>{m}% match</em>
            </div>
          ))}
        </Win>
      );
    case "shop":
      return (
        <Win title="store · Catalogue">
          <div className="mk-shop">
            {["#e9b872", "#7fb3a4", "#d98b6e", "#9da3f0"].map((c, i) => (
              <div key={c} className="mk-prod">
                <i style={style({ background: c })} />
                <small>Item {i + 1}</small>
                <b>₹{[799, 1299, 499, 2199][i]}</b>
              </div>
            ))}
          </div>
          <div className="mk-cart">
            🛒 Cart · 3 items <b>Checkout →</b>
          </div>
        </Win>
      );
    case "course":
      return (
        <Win title="learn · Lesson 4 of 12">
          <div className="mk-video">
            <span>▶</span>
            <div className="mk-scrub">
              <i />
            </div>
          </div>
          <div className="mk-score">
            Course progress <b>68%</b>
            <span>
              <i style={style({ width: "68%" })} />
            </span>
          </div>
        </Win>
      );
    case "org":
      return (
        <Win title="people · Org chart">
          <svg viewBox="0 0 300 120" className="mk-org" aria-hidden="true">
            <path d="M150 30 V50 M60 50 H240 M60 50 V70 M150 50 V70 M240 50 V70" />
            <rect x="115" y="8" width="70" height="24" rx="8" className="lead" />
            {[25, 115, 205].map((x) => (
              <rect key={x} x={x} y="70" width="70" height="24" rx="8" />
            ))}
            <text x="150" y="24" textAnchor="middle">
              CEO
            </text>
            {["HR", "Eng", "Ops"].map((t, i) => (
              <text key={t} x={60 + i * 90} y="86" textAnchor="middle">
                {t}
              </text>
            ))}
          </svg>
          <div className="mk-toast">✓ Leave approved · Payroll synced</div>
        </Win>
      );
    case "chat":
      return (
        <Win title="chat · Design team">
          <div className="mk-chat">
            <div className="mk-videos">
              <i />
              <i />
              <span>● 02:14</span>
            </div>
            <p className="msg in">Shared the new mockups 📎</p>
            <p className="msg out">Looks great! ❤️</p>
          </div>
        </Win>
      );
    case "inventory":
      return (
        <Win title="warehouse · Stock">
          <div className="mk-barcode">
            {Array.from({ length: 28 }, (_, i) => (
              <i key={i} style={style({ width: `${((i * 7) % 4) + 1}px` })} />
            ))}
          </div>
          {[
            ["Bolts M8", 82],
            ["Cables", 34],
            ["Panels", 12],
          ].map(([n, v]) => (
            <div className="mk-score" key={n as string}>
              {n} <b className={(v as number) < 20 ? "neg" : ""}>{v}%</b>
              <span>
                <i style={style({ width: `${v}%` })} className={(v as number) < 20 ? "neg" : ""} />
              </span>
            </div>
          ))}
        </Win>
      );
    case "kanban":
      return (
        <Win title="sprint 14 · Board">
          <div className="mk-cols">
            {[
              ["To do", 3],
              ["Doing", 2],
              ["Review", 1],
              ["Done", 3],
            ].map(([col, n], ci) => (
              <div className="mk-col" key={col as string}>
                <small>{col}</small>
                {Array.from({ length: n as number }, (_, i) => (
                  <i key={i} className={ci === 1 && i === 0 ? "drag" : ""} />
                ))}
              </div>
            ))}
          </div>
        </Win>
      );
    case "gantt":
      return (
        <Win title="projects · Timeline">
          <div className="mk-gantt">
            {[
              [0, 40],
              [20, 35],
              [35, 45],
              [55, 30],
              [70, 28],
            ].map(([l, w], i) => (
              <i key={i} style={style({ marginLeft: `${l}%`, width: `${w}%`, animationDelay: `${i * 0.2}s` })} />
            ))}
            <span className="mk-today" />
          </div>
        </Win>
      );
    case "invoice":
      return (
        <Win title="billing · INV-2041">
          <div className="mk-invoice">
            <div className="mk-inv-head">
              <b>Invoice</b>
              <span className="paid">PAID</span>
            </div>
            <div className="ph-row">
              Design sprint <span>₹40,000</span>
            </div>
            <div className="ph-row">
              Development <span>₹85,000</span>
            </div>
            <div className="ph-row">
              GST 18% <span>₹22,500</span>
            </div>
            <div className="ph-row total">
              Total <span>₹1,47,500</span>
            </div>
          </div>
        </Win>
      );
    case "ticket":
      return (
        <div className="mk-ticket">
          <div>
            <small>DevSummit 2026</small>
            <b>General Admission</b>
            <span>12 Mar · Hall B · Seat 42</span>
          </div>
          <div className="mk-qr">
            {Array.from({ length: 49 }, (_, i) => (
              <i key={i} className={(i * 37) % 5 < 2 ? "on" : ""} />
            ))}
          </div>
        </div>
      );
    case "editor":
      return (
        <Win title="cms · Draft">
          <div className="mk-toolbar">
            <b>B</b>
            <i>I</i>
            <u>U</u>
            <span>H2</span>
            <span>🔗</span>
            <span>🖼</span>
          </div>
          <div className="mk-lines">
            <i style={style({ width: "70%" })} className="h" />
            <i />
            <i style={style({ width: "88%" })} />
            <i style={style({ width: "60%" })} />
          </div>
          <div className="mk-toast">⏱ Scheduled · Mon 9:00 · SEO 92/100</div>
        </Win>
      );
    case "files":
      return (
        <Win title="docs · Shared drive">
          {[
            ["Contract_v3.pdf", "PDF", "v3"],
            ["Roadmap.docx", "DOC", "v7"],
            ["Invoice.png", "IMG", "v1"],
          ].map(([f, t, v]) => (
            <div className="mk-file" key={f}>
              <span className={`mk-ft ${t.toLowerCase()}`}>{t}</span>
              <b>{f}</b>
              <em>{v}</em>
            </div>
          ))}
        </Win>
      );
    case "survey":
      return (
        <Win title="survey · Results">
          <p className="mk-q">How likely are you to recommend us?</p>
          {[
            ["Very likely", 64],
            ["Likely", 24],
            ["Not sure", 9],
            ["Unlikely", 3],
          ].map(([a, v]) => (
            <div className="mk-score" key={a as string}>
              {a} <b>{v}%</b>
              <span>
                <i style={style({ width: `${v}%` })} />
              </span>
            </div>
          ))}
        </Win>
      );
    case "parking":
      return (
        <Win title="parking · Level 1">
          <div className="mk-slots">
            {Array.from({ length: 16 }, (_, i) => (
              <i key={i} className={[2, 3, 6, 9, 10, 14].includes(i) ? "free" : ""}>
                {[2, 3, 6, 9, 10, 14].includes(i) ? "P" : ""}
              </i>
            ))}
          </div>
          <div className="mk-toast">6 slots free · QR entry ✓</div>
        </Win>
      );
    case "browser":
      return (
        <Win title="buildbysandeep.dev">
          <div className="mk-port">
            <div className="mk-cube">
              <i />
              <i />
              <i />
            </div>
            <div className="mk-lines">
              <i style={style({ width: "80%" })} className="h" />
              <i style={style({ width: "60%" })} />
              <i style={style({ width: "70%" })} />
            </div>
          </div>
          <div className="mk-toast">👀 128 visitors today</div>
        </Win>
      );
    case "social":
      return (
        <Win title="social · Analytics">
          <svg viewBox="0 0 300 90" className="mk-line" aria-hidden="true">
            <path className="area" d="M0 80 L40 60 L80 66 L120 40 L160 48 L200 24 L240 30 L300 10 V90 H0 Z" />
            <path d="M0 80 L40 60 L80 66 L120 40 L160 48 L200 24 L240 30 L300 10" />
          </svg>
          <div className="mk-grid3">
            <div className="mk-kpi">
              <small>Reach</small>
              <b>48k</b>
            </div>
            <div className="mk-kpi">
              <small>Eng.</small>
              <b>6.2%</b>
            </div>
            <div className="mk-kpi">
              <small>Posts</small>
              <b>12</b>
            </div>
          </div>
        </Win>
      );
    case "crypto":
      return (
        <Win title="portfolio · Live" dark>
          <div className="mk-crypto">
            <b>$24,180</b>
            <em className="pos">▲ 4.2%</em>
          </div>
          <svg viewBox="0 0 300 80" className="mk-line" aria-hidden="true">
            <path d="M0 60 L30 52 L60 58 L90 40 L120 46 L150 30 L180 36 L210 20 L240 28 L270 14 L300 18" />
          </svg>
          <div className="mk-toast">🔔 Price alert · BTC crossed target</div>
        </Win>
      );

    /* ---------------- mobile ---------------- */
    case "rings":
      return (
        <Phone>
          <svg viewBox="0 0 100 100" className="mk-rings" aria-hidden="true">
            {[
              [42, 0.8],
              [32, 0.6],
              [22, 0.9],
            ].map(([r, p], i) => (
              <g key={i} className={`r${i}`}>
                <circle cx="50" cy="50" r={r} className="bg" />
                <circle cx="50" cy="50" r={r} className="fg" strokeDasharray={`${2 * Math.PI * r * p} 999`} />
              </g>
            ))}
          </svg>
          <div className="ph-row">
            Workout <span className="pos">45 min</span>
          </div>
          <div className="ph-row">
            Calories <span>620 kcal</span>
          </div>
        </Phone>
      );
    case "weather":
      return (
        <Phone>
          <div className="mk-weather">
            <span className="sun" />
            <b>31°</b>
            <small>Ahmedabad · Sunny</small>
          </div>
          <div className="mk-news">
            <i />
            <span>Top story · Tech</span>
          </div>
          <div className="mk-news">
            <i />
            <span>For you · Startups</span>
          </div>
        </Phone>
      );
    case "recipe":
      return (
        <Phone>
          <div className="mk-dish" />
          <b className="mk-title">Paneer tikka bowl</b>
          {["Paneer 200g", "Yogurt", "Spice mix"].map((t, i) => (
            <div className="mk-check" key={t}>
              <i className={i < 2 ? "on" : ""} />
              {t}
            </div>
          ))}
        </Phone>
      );

    /* ---------------- backends (system diagrams) ---------------- */
    case "gateway":
      return (
        <div className="mk-diagram" aria-hidden="true">
          <div className="dg-node">Clients</div>
          <div className="dg-pipe">
            <i />
            <i />
            <i />
          </div>
          <div className="dg-node main">
            Gateway<small>auth · rate limit · cache</small>
          </div>
          <div className="dg-pipe">
            <i />
            <i />
            <i />
          </div>
          <div className="dg-stack">
            <span>Users</span>
            <span>Orders</span>
            <span>Payments</span>
          </div>
          <div className="dg-badge">10K+ req/s</div>
        </div>
      );
    case "notify":
      return (
        <div className="mk-notify" aria-hidden="true">
          {[
            ["✉️", "Email", "Your invoice is ready"],
            ["💬", "SMS", "OTP: 4821"],
            ["🔔", "Push", "Order out for delivery"],
          ].map(([icon, ch, t], i) => (
            <div className="nt" key={ch} style={style({ animationDelay: `${i * 0.5}s` })}>
              <span>{icon}</span>
              <b>{ch}</b>
              <small>{t}</small>
              <em>✓ delivered</em>
            </div>
          ))}
        </div>
      );
    case "route":
    case "delivery":
      return (
        <div className="mk-map" aria-hidden="true">
          <svg viewBox="0 0 300 170">
            <path className="road" d="M0 120 L300 90 M80 0 L120 170 M200 0 L230 170 M0 40 L300 60" />
            <path className="trip" d="M40 130 C90 120 110 70 160 72 S240 40 262 30" />
            <circle className="pin a" cx="40" cy="130" r="7" />
            <circle className="pin b" cx="262" cy="30" r="7" />
            <circle className="car" r="6">
              <animateMotion dur="5s" repeatCount="indefinite" path="M40 130 C90 120 110 70 160 72 S240 40 262 30" />
            </circle>
          </svg>
          <div className="mk-toast">{kind === "route" ? "🚗 Driver 2 min away · ₹184" : "🍲 Order picked up · ETA 18 min"}</div>
        </div>
      );

    default:
      return null;
  }
}

export default function ProjectCover({ kind, large = false }: Props) {
  return (
    <div className={`card-art mk-art cover-${kind}${large ? " large" : ""}`} aria-hidden="true">
      <Mock kind={kind} />
    </div>
  );
}
