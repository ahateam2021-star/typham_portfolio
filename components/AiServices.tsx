import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { Arrow, Badges } from "@/components/ui";
import { offers } from "@/data/site-content";

export function AiServices() {
  return (
    <section id="services" className="shell section">
      <SectionHeader label="Services" count={String(offers.length)} title="Four ways to cut manual work" />
      <div className="grid gap-6 md:grid-cols-2">
        {offers.map((offer) => (
          <Link
            key={offer.title}
            href={offer.href}
            className="group flex flex-col rounded-card border border-mist p-6 transition-colors hover:border-ink md:p-8"
          >
            <h3 className="title flex items-center gap-3">
              <span className="icon-circle bg-ink text-canvas">
                <Arrow />
              </span>
              {offer.title}
            </h3>
            <p className="lead mt-5 max-w-[44ch]">{offer.description}</p>
            <Badges items={offer.examples} className="mt-auto pt-8" />
          </Link>
        ))}
      </div>
    </section>
  );
}
