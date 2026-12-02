const icons = {
  create: (
    <>
      <path d="M6 54 L24 26 L32 38 L44 14 L58 54 Z" />
      <path d="M44 4 v5 M37 8 l3 3 M51 8 l-3 3" />
    </>
  ),
  sustain: (
    <>
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="8" />
      <circle cx="54" cy="32" r="3" />
    </>
  ),
  transform: (
    <>
      <path d="M12 40 a20 20 0 0 1 36 -18" />
      <path d="M48 12 v10 h-10" />
      <path d="M52 24 a20 20 0 0 1 -36 18" />
      <path d="M16 52 v-10 h10" />
    </>
  ),
};

export function PillarIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="pillar-icon">
      {icons[name]}
    </svg>
  );
}
