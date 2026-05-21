import Image from "next/image";
import { collections } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function DesignWork() {
  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="Design work"
        title="Poster and banner systems made to support the sites."
        description="Creative work stays as supporting proof: campaign visuals, poster systems, and web assets that can support ecommerce and internal-tool launches."
      />

      <div className="grid gap-5 lg:grid-cols-4">
        {collections.map((collection, index) => (
          <article
            key={collection.title}
            className={`surface-card overflow-hidden ${index === 0 ? "lg:col-span-2" : ""}`}
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[#1c1c1c]">
              <Image
                src={collection.image}
                alt={`${collection.title} design collection`}
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase text-[#999999]">{collection.date}</p>
              <h3 className="mt-3 text-2xl font-semibold leading-tight">{collection.title}</h3>
              <p className="mt-3 text-sm leading-5 text-[#cfcfcf]">{collection.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
