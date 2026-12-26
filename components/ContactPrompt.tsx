import Link from "next/link";

export function ContactPrompt() {
  return (
    <section className="section-shell pt-0 md:pt-0">
      <div className="reveal flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-10 md:flex-row md:items-center">
        <div>
          <h2 className="card-title">Planning a website or online store?</h2>
          <p className="mt-3 max-w-[52ch] leading-7 text-[#babcd9]">
            Share your goals and current process. I can support both the storefront and the operations behind it.
          </p>
        </div>
        <Link href="/#contact" className="pill-primary shrink-0">
          Discuss a project
        </Link>
      </div>
    </section>
  );
}
