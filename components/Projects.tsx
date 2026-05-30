import Image from "next/image";
import { webProjects } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="section-shell">
      <SectionHeading
        eyebrow="Systems"
        title="Systems and workflow projects."
        description="These project patterns show how I approach order tracking, reporting, spreadsheet databases, internal dashboards, ecommerce operations, and AI-assisted prototypes."
      />

      <div className="surface-card divide-y divide-[#262626] overflow-hidden">
        {webProjects.map((project, index) => (
          <article
            key={project.title}
            className="grid gap-4 p-4 transition hover:bg-[#1c1c1c] md:grid-cols-[44px_minmax(0,1fr)_220px] md:items-center md:p-5"
          >
            <div className="text-sm font-semibold text-[#777777]">{String(index + 1).padStart(2, "0")}</div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase leading-5 text-[#999999]">
                <span>{project.category}</span>
                <span className="text-[#262626]">/</span>
                <span>{project.date}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold leading-tight">{project.title}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[#cfcfcf]">{project.description}</p>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[#1c1c1c] md:order-last">
              <Image
                src={project.image}
                alt={`${project.title} system preview`}
                fill
                sizes="(max-width: 768px) 100vw, 220px"
                className="object-cover"
                priority={index < 2}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
