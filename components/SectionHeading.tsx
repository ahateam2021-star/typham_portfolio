type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
      <div>
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
      </div>
      {description ? <p className="body-lead md:max-w-3xl md:justify-self-end">{description}</p> : null}
    </div>
  );
}
