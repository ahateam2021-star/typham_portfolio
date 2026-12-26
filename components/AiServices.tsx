import { SectionHeading } from "@/components/SectionHeading";
import { toolServices, workflowServices } from "@/data/site-content";

export function AiServices() {
  return (
    <section id="services" className="section-shell">
      <SectionHeading
        title="AI-assisted development for business teams"
        description="I use AI tools such as Claude and Codex to build custom business software and automate daily workflows. Each solution is designed around your process, your data, and the people who use it."
      />

      <div className="stage-card">
        <div className="grid lg:grid-cols-2">
          {toolServices.map((service, index) => (
            <div
              key={service.title}
              className={`p-6 sm:p-8 lg:p-10 ${index > 0 ? "border-t border-white/12 lg:border-l lg:border-t-0" : ""}`}
            >
              <h3 className="card-title">{service.title}</h3>
              <p className="mt-4 max-w-[52ch] leading-7 text-[#babcd9]">{service.description}</p>
              <ul className="mt-6 grid gap-3 text-[#f6f6f6]">
                {service.examples.map((example) => (
                  <li key={example} className="flex gap-3">
                    <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-[#57f287]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 10.5l4 4 8-9" />
                    </svg>
                    {example}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-8 border-t border-white/12 bg-[#050612]/50 p-6 sm:p-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14 lg:p-10">
          <div>
            <h3 className="card-title">Business workflow automation</h3>
            <p className="mt-4 max-w-[46ch] leading-7 text-[#babcd9]">
              I connect the applications you already use, so routine tasks run on a schedule or start when something
              happens. AI steps can read, sort, and summarize text where fixed rules are not enough.
            </p>
          </div>
          <dl className="divide-y divide-white/12 border-y border-white/12">
            {workflowServices.map((workflow) => (
              <div key={workflow.area} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="font-bold text-white">{workflow.area}</dt>
                <dd className="leading-7 text-[#babcd9]">{workflow.tasks}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="mt-6 max-w-[72ch] leading-7 text-[#babcd9]">
        <strong className="font-bold text-white">AI supports the work. I stay responsible for it.</strong> I review the
        code, test it with real cases, and agree access to your business data with you before the build starts.
      </p>
    </section>
  );
}
