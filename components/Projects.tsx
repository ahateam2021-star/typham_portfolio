import Image from "next/image";
import { webProjects } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="section-shell">
      <SectionHeading
        eyebrow="Systems"
        title="Systems and workflow projects."
        description="These project patterns show how I approach order tracking, reporting, spreadsheet databases, low-code apps, ecommerce operations, and AI-assisted prototypes."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {webProjects.map((project, index) => (
          <article key={project.title} className="surface-card overflow-hidden">
            <div
              className={`relative overflow-hidden bg-[#1c1c1c] ${
                project.image.includes("n8n-workflow-illustration") ? "aspect-[2/1]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={project.image}
                alt={`${project.title} system preview`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={`transition duration-500 hover:scale-[1.03] ${
                  project.image.includes("n8n-workflow-illustration") ? "object-contain" : "object-cover"
                }`}
                priority={index < 2}
              />
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-[#999999]">
                <span>{project.category}</span>
                <span className="text-[#262626]">/</span>
                <span>{project.date}</span>
              </div>
              <h3 className="mt-3 text-3xl font-semibold leading-tight">{project.title}</h3>
              <p className="mt-4 text-[15px] leading-6 text-[#cfcfcf]">{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
