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

      <div className="grid gap-5 md:grid-cols-2">
        {webProjects.map((project, index) => (
          <article
            key={project.title}
            className={`surface-card overflow-hidden ${index === 0 ? "md:col-span-2 md:grid md:grid-cols-[1.12fr_0.88fr]" : ""}`}
          >
            <div className={`relative overflow-hidden bg-[#1c1c1c] ${index === 0 ? "aspect-[16/9] md:aspect-auto" : "aspect-[4/3]"}`}>
              <Image
                src={project.image}
                alt={`${project.title} system preview`}
                fill
                sizes={index === 0 ? "(max-width: 768px) 100vw, 55vw" : "(max-width: 768px) 100vw, 50vw"}
                className="object-cover"
                priority={index < 2}
              />
            </div>
            <div className={index === 0 ? "flex flex-col justify-end p-7 md:p-9" : "p-6"}>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-[#999999]">
                <span>{project.category}</span>
                <span className="text-[#262626]">/</span>
                <span>{project.date}</span>
              </div>
              <h3 className={index === 0 ? "mt-4 text-4xl font-semibold leading-tight" : "mt-3 text-3xl font-semibold leading-tight"}>
                {project.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-[#cfcfcf]">{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
