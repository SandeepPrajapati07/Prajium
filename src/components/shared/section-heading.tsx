type Props = {
  eyebrow: string;
  /** Heading content; wrap emphasised words in <em>. */
  title: React.ReactNode;
  lead?: string;
  id?: string;
};

/** Consistent eyebrow + h2 + lead block used by every content section. */
export default function SectionHeading({ eyebrow, title, lead, id }: Props) {
  return (
    <div className="section-head">
      <p className="eyebrow reveal">{eyebrow}</p>
      <h2 className="reveal" id={id}>
        {title}
      </h2>
      {lead && <p className="lead reveal">{lead}</p>}
    </div>
  );
}
