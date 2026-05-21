import { services } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function Services() {
  return (
    <section id="services" className="section-shell">
      <SectionHeading
        eyebrow="Services"
        title="Websites, visuals, and workflows in one build process."
        description="The portfolio is built around a simple offer: launch the website, support it with strong graphics, and automate the work behind it."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className="surface-card p-6">
            <h3 className="text-2xl font-semibold leading-tight">{service.title}</h3>
            <p className="mt-4 text-[15px] leading-6 text-[#cfcfcf]">{service.description}</p>
            <p className="mt-5 border-t border-[#262626] pt-4 text-sm leading-5 text-[#999999]">{service.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
