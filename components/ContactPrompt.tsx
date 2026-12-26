import Link from "next/link";

type ContactPromptProps = {
  title?: string;
  description?: string;
};

export function ContactPrompt({
  title = "Planning a website or online store?",
  description = "Share your goals and current process. I can support both the storefront and the operations behind it.",
}: ContactPromptProps) {
  return (
    <section className="section-shell pt-0 md:pt-0">
      <div className="reveal flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-10 md:flex-row md:items-center">
        <div>
          <h2 className="card-title">{title}</h2>
          <p className="mt-3 max-w-[52ch] leading-7 text-[#babcd9]">
            {description}
          </p>
        </div>
        <Link href="/#contact" className="pill-primary shrink-0">
          Discuss a project
        </Link>
      </div>
    </section>
  );
}
