import { services } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function Services() {
  const primaryService = services[0];
  const supportingServices = services.slice(1);
  const tileClasses = [
    "md:col-span-1 lg:col-span-3",
    "md:col-span-1 lg:col-span-3",
    "md:col-span-1 lg:col-span-2",
    "md:col-span-1 lg:col-span-2",
    "md:col-span-1 lg:col-span-2",
  ];

  return (
    <section id="services" className="section-shell">
      <SectionHeading
        eyebrow="Services"
        title="Systems that reduce manual work and improve visibility."
        description="I focus on the operational layer: data structure, automation logic, internal tools, and workflows that make daily business work easier to manage."
      />

      <div className="grid auto-rows-[minmax(180px,auto)] gap-4 md:grid-cols-2 lg:grid-cols-6">
        {primaryService ? (
          <article className="surface-card relative flex min-h-[360px] flex-col justify-between overflow-hidden p-5 md:col-span-2 md:p-6 lg:col-span-3 lg:row-span-2">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#0099ff] via-[#ffffff55] to-transparent" />
            <div>
              <div className="mb-8 flex items-center justify-between text-xs font-semibold uppercase text-[#777777]">
                <span>Core capability</span>
                <span>01</span>
              </div>
              <h3 className="max-w-xl text-2xl font-semibold leading-tight md:text-[32px]">{primaryService.title}</h3>
              <p className="mt-5 max-w-lg text-base leading-7 text-[#d8d8d8]">{primaryService.description}</p>
            </div>

            <div className="mt-10 border-t border-[#262626] pt-5">
              <p className="text-xs font-semibold uppercase text-[#777777]">Implementation focus</p>
              <p className="mt-3 text-sm leading-6 text-[#999999]">{primaryService.detail}</p>
            </div>
          </article>
        ) : null}

        {supportingServices.map((service, index) => (
          <article
            key={service.title}
            className={`surface-card flex min-h-[180px] flex-col p-5 transition hover:-translate-y-0.5 hover:bg-[#1c1c1c] ${tileClasses[index] ?? "lg:col-span-2"}`}
          >
            <div className="mb-5 flex items-center justify-between text-xs font-semibold uppercase text-[#777777]">
              <span>{String(index + 2).padStart(2, "0")}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#0099ff]" />
            </div>
            <h3 className="text-lg font-semibold leading-tight">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-[#d8d8d8]">{service.description}</p>
            <p className="mt-auto pt-5 text-sm leading-6 text-[#999999]">{service.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
