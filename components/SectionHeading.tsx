type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-end">
      <div>
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
      </div>
      {description ? <p className="body-lead md:max-w-xl">{description}</p> : null}
    </div>
  );
}
