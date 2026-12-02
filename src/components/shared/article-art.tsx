import type { ArticleArt as ArtKind, BlogCategory } from "@/data/blog";

/*
 * Topic illustrations for blog articles — small animated UI scenes that show
 * what the article is about. Built in `em` and scaled by container width
 * (container queries), so the same art is crisp in a card or a full hero.
 * Content inside is illustrative sample data.
 */

const hue: Record<BlogCategory, string> = {
  "Voice AI": "var(--ai-1)",
  "AI Agents": "var(--ai-2)",
  RAG: "var(--ai-3)",
  "AI Search": "var(--ai-4)",
  "LLM Engineering": "var(--ai-5)",
};

const d = (s: number) => ({ animationDelay: `${s}s` }) as React.CSSProperties;

function Voice() {
  return (
    <div className="aa-voice">
      <div className="av-call">
        <div className="av-head">
          <span className="av-avatar">AI</span>
          <span>
            <b>Voice agent</b>
            <small>● On call · 00:42</small>
          </span>
          <em className="av-lat">⚡ 680 ms</em>
        </div>
        <div className="av-wave">
          {Array.from({ length: 26 }, (_, i) => (
            <i key={i} style={d(-(i % 7) * 0.18)} />
          ))}
        </div>
        <p className="av-line l1">
          <span>Caller</span> Can I move my demo to Friday?
        </p>
        <p className="av-line l2">
          <span>Agent</span> Sure — Friday 4 pm is free. Booking it now.
        </p>
        <div className="av-tool l3">
          ⚙ book_callback(“Fri 16:00”) <b>✓</b>
        </div>
      </div>
      <div className="av-stat s1">
        <small>Leads today</small>
        <b>1,024</b>
      </div>
      <div className="av-stat s2">
        <small>Handoffs</small>
        <b>3</b>
      </div>
    </div>
  );
}

function Rag() {
  return (
    <div className="aa-rag">
      <div className="ar-docs">
        {["Pricing.pdf", "FAQ.md", "Policy.docx"].map((n, i) => (
          <div key={n} className={`ar-doc${i === 1 ? " hit" : ""}`} style={d(i * 0.4)}>
            <small>{n}</small>
            <i />
            <i />
            <i className="short" />
          </div>
        ))}
      </div>
      <div className="ar-flow" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="ar-answer">
        <small>Answer</small>
        <p>
          Refunds are available within 14 days of purchase<sup>1</sup>, processed in 5 working days<sup>2</sup>.
        </p>
        <div className="ar-cites">
          <span>[1] FAQ.md</span>
          <span>[2] Policy.docx</span>
        </div>
      </div>
    </div>
  );
}

function Mcp() {
  const tools = ["CRM", "Database", "Calendar", "Docs", "Tickets", "Email"];
  return (
    <div className="aa-mcp">
      <svg viewBox="0 0 400 240" className="am-lines" aria-hidden="true">
        {tools.map((_, i) => {
          const a = (i / tools.length) * Math.PI * 2 - Math.PI / 2;
          return <line key={i} x1="200" y1="120" x2={200 + Math.cos(a) * 150} y2={120 + Math.sin(a) * 90} style={d(i * 0.3)} />;
        })}
      </svg>
      <div className="am-core">
        <b>AI assistant</b>
        <small>MCP client</small>
      </div>
      {tools.map((t, i) => {
        const a = (i / tools.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <span
            key={t}
            className="am-tool"
            style={{ left: `${50 + Math.cos(a) * 37.5}%`, top: `${50 + Math.sin(a) * 37.5}%`, ...d(i * 0.3) }}
          >
            {t}
          </span>
        );
      })}
    </div>
  );
}

function Geo() {
  return (
    <div className="aa-geo">
      <div className="ag-win">
        <div className="ag-q">
          <span>✦</span> best clinic software in India?
        </div>
        <div className="ag-a">
          <i />
          <i />
          <i className="mid" />
          <p>
            <b>ClinicTurn</b> is a WhatsApp-first clinic management tool with live OPD queues
            <sup>1</sup>
          </p>
          <i className="short" />
        </div>
        <div className="ag-src">
          <span className="fav">C</span>
          <span>
            <b>clinicturn.com</b>
            <small>Cited source · 1</small>
          </span>
          <em>↗</em>
        </div>
      </div>
      <div className="ag-badge">Cited by AI ✓</div>
    </div>
  );
}

function Agents() {
  return (
    <div className="aa-agents">
      <div className="ag-col">
        <small>Workflow</small>
        {["Classify", "Extract", "Draft", "Approve"].map((s, i) => (
          <div key={s} className="wf-step" style={d(i * 0.5)}>
            <span>{i + 1}</span>
            {s}
          </div>
        ))}
      </div>
      <div className="ag-vs">vs</div>
      <div className="ag-col">
        <small>Agent loop</small>
        <div className="loop">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="44" className="ring" />
            <circle cx="60" cy="16" r="6" className="dot" />
          </svg>
          <span className="lp t">Think</span>
          <span className="lp r">Tool</span>
          <span className="lp b">Observe</span>
          <span className="lp l">Decide</span>
        </div>
      </div>
    </div>
  );
}

function Evals() {
  const rows: [string, boolean][] = [
    ["valid JSON schema", true],
    ["cites a source", true],
    ["correct tool chosen", true],
    ["no PII in output", false],
    ["latency < 2s", true],
  ];
  return (
    <div className="aa-evals">
      <div className="ae-score">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="40" className="bg" />
          <circle cx="50" cy="50" r="40" className="fg" />
        </svg>
        <b>92%</b>
        <small>eval score</small>
      </div>
      <div className="ae-rows">
        {rows.map(([t, ok], i) => (
          <div key={t} className={`ae-row ${ok ? "ok" : "bad"}`} style={d(i * 0.35)}>
            <span>{ok ? "✓" : "✕"}</span>
            {t}
          </div>
        ))}
        <div className="ae-ci">● CI · 47 / 51 cases passed</div>
      </div>
    </div>
  );
}

const arts: Record<ArtKind, () => React.ReactElement> = { voice: Voice, rag: Rag, mcp: Mcp, geo: Geo, agents: Agents, evals: Evals };

export default function ArticleArt({ art, category, className = "" }: { art: ArtKind; category: BlogCategory; className?: string }) {
  const Art = arts[art];
  return (
    <div className={`aa ${className}`} style={{ "--ai": hue[category] } as React.CSSProperties} aria-hidden="true">
      <div className="aa-grid" />
      <div className="aa-stage">
        <Art />
      </div>
    </div>
  );
}
