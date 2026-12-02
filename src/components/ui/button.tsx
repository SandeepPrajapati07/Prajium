import Link from "next/link";

type Variant = "solid" | "ghost";

type Props = {
  href: string;
  variant?: Variant;
  /** Label shown inside the custom cursor on hover (desktop only). */
  cursorLabel?: string;
  arrow?: boolean;
  children: React.ReactNode;
};

/** Link styled as a button. Internal routes use next/link; magnetic hover comes from the motion runtime. */
export default function ButtonLink({ href, variant = "solid", cursorLabel, arrow = false, children }: Props) {
  const className = `btn btn-${variant}`;
  const content = (
    <>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </>
  );
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className} data-magnetic data-cursor={cursorLabel}>
        {content}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      data-magnetic
      data-cursor={cursorLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}
