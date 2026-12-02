import { stats } from "@/data/home";

export default function StatsSection() {
  return (
    <section className="stats" aria-label="Studio in numbers">
      {stats.map((s) => (
        <div className="stat reveal" key={s.label}>
          {/* Final value is server-rendered so it is correct without JS; the runtime animates it. */}
          <b data-count={s.value} data-suffix={s.suffix ?? ""}>
            {s.value.toLocaleString("en-IN")}
            {s.suffix}
          </b>
          <span>{s.label}</span>
        </div>
      ))}
    </section>
  );
}
