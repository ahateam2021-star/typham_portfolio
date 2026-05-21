import Image from "next/image";
import { automationSteps } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function AutomationWorkflow() {
  return (
    <section id="automation" className="section-shell">
      <SectionHeading
        eyebrow="Automation"
        title="From ecommerce API to a searchable internal app."
        description="The workflow connects daily business data, keeps it structured, and turns it into a useful interface for real operations."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {automationSteps.map((step, index) => (
          <article key={step.title} className="surface-card overflow-hidden">
            <div className="relative aspect-square overflow-hidden bg-[#1c1c1c]">
              <Image
                src={step.image}
                alt={`${step.tool} workflow preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="grid size-10 place-items-center rounded-full bg-white text-sm font-semibold text-black">
                  {index + 1}
                </span>
                <span className="rounded-full bg-[#1c1c1c] px-3 py-2 text-xs font-semibold text-[#999999]">
                  {step.tool}
                </span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-6 text-[#cfcfcf]">{step.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 rounded-[30px] border border-[#262626] bg-[#141414] p-6 text-center text-lg font-semibold text-white md:text-2xl">
        API source -&gt; Make.com scenario -&gt; Google Sheets database -&gt; AppSheet interface
      </div>
    </section>
  );
}
