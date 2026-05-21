import Image from "next/image";
import { wordpressProjects } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function WordPressWebsites() {
  return (
    <section id="wordpress-websites" className="section-shell">
      <SectionHeading
        eyebrow="WordPress websites"
        title="Website builds that support ecommerce and business operations."
        description="WordPress is part of the broader operations picture: stores, product catalogs, service pages, and the backend workflows that keep them useful."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {wordpressProjects.map((project, index) => (
          <article key={project.title} className="surface-card overflow-hidden">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#1c1c1c]">
              <Image
                src={project.image}
                alt={`${project.title} WordPress website preview`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 hover:scale-[1.03]"
                priority={index < 2}
              />
            </div>
            <div className="p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-[#999999]">
                <span>{project.category}</span>
                <span className="text-[#262626]">/</span>
                <span>{project.date}</span>
              </div>
              <h3 className="mt-3 text-2xl font-semibold leading-tight">{project.title}</h3>
              <p className="mt-3 text-sm leading-5 text-[#cfcfcf]">{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
