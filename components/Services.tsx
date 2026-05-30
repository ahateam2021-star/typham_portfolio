import { services } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function Services() {
  return (
    <section id="services" className="section-shell">
      <SectionHeading
        eyebrow="Services"
        title="Systems that reduce manual work and improve visibility."
        description="I focus on the operational layer: data structure, automation logic, internal tools, and workflows that make daily business work easier to manage."
      />

      <div className="grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className="surface-card flex h-full flex-col p-6">
            <h3 className="text-[23px] font-semibold leading-tight">{service.title}</h3>
            <p className="mb-5 mt-4 text-base leading-7 text-[#cfcfcf]">{service.description}</p>
            <p className="mt-auto border-t border-[#262626] pt-4 text-sm leading-6 text-[#999999]">
              {service.detail}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
