import { slugify } from "@/data/blog";

type Props = {
  id: string;
  label: string;
  categories: readonly string[]; // first entry is "All"
  /** Optional item count per category label (shown inside each chip). */
  counts?: Record<string, number>;
  children: React.ReactNode; // items carrying data-cat={slugify(category)}
};

/**
 * Zero-JS filter: native radio buttons (keyboard + screen-reader friendly)
 * styled as chips, and a generated :has() rule per category hides the rest.
 * Without :has() support every item simply stays visible.
 */
export default function CategoryFilter({ id, label, categories, counts, children }: Props) {
  const css = categories
    .slice(1)
    .map((c) => `#${id}:has(#${id}-${slugify(c)}:checked) [data-cat]:not([data-cat="${slugify(c)}"]){display:none}`)
    .join("");
  return (
    <div id={id} className="filter">
      <style>{css}</style>
      <fieldset className="chips">
        <legend className="sr-only">{label}</legend>
        {categories.map((c, i) => (
          <label key={c}>
            <input type="radio" name={id} id={`${id}-${slugify(c)}`} defaultChecked={i === 0} />
            <span>
              {c}
              {counts?.[c] !== undefined && <small>{counts[c]}</small>}
            </span>
          </label>
        ))}
      </fieldset>
      {children}
    </div>
  );
}
