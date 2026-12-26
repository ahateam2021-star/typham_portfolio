type SectionHeadingProps = {
  as?: "h1" | "h2";
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ as: Heading = "h2", eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="reveal mb-10 max-w-4xl md:mb-12">
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <Heading className="section-title">{title}</Heading>
      {description ? <p className="body-lead mt-5 max-w-[62ch]">{description}</p> : null}
    </div>
  );
}
