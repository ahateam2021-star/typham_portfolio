type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12 grid gap-8 md:grid-cols-[0.95fr_1.05fr] md:items-end">
      <div>
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
      </div>
      {description ? <p className="body-lead md:max-w-3xl">{description}</p> : null}
    </div>
  );
}
