export type SceneTime = "dawn" | "day" | "dusk" | "night";

export type NavItem = {
  href: string;
  label: string;
  /** Illustration shown in the fullscreen menu when this link is hovered. */
  preview: { time: SceneTime; sunX: number; sunY: number; trees: boolean; caption: string };
};

export const mainNav: NavItem[] = [
  { href: "/", label: "Home", preview: { time: "dawn", sunX: 900, sunY: 520, trees: true, caption: "Dawn — where every idea begins." } },
  { href: "/about", label: "About", preview: { time: "day", sunX: 1150, sunY: 230, trees: true, caption: "Who we are, in daylight." } },
  {
    href: "/services",
    label: "Services",
    preview: { time: "day", sunX: 500, sunY: 260, trees: false, caption: "Four divisions, one team." },
  },
  { href: "/work", label: "Work", preview: { time: "dusk", sunX: 800, sunY: 470, trees: true, caption: "Products we ship and own." } },
  { href: "/blog", label: "Blog", preview: { time: "night", sunX: 420, sunY: 260, trees: false, caption: "Notes from the AI lab." } },
  {
    href: "/contact",
    label: "Contact",
    preview: { time: "dusk", sunX: 1100, sunY: 420, trees: true, caption: "Let's build something together." },
  },
];

export const footerNav = {
  products: [
    { label: "ClinicTurn", href: "/work/clinicturn" },
    { label: "Voice AI Platform", href: "/work/calling-agent" },
    { label: "Xpenly", href: "/work/xpenly" },
    { label: "All work", href: "/work" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
};

export const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
