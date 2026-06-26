import { operationFocus, operationProcess, operationProjects } from "@/data/site-content";
import { OperationProjectStack } from "@/components/OperationProjectStack";
import { SectionHeading } from "@/components/SectionHeading";

const focusLabels = ["Automation focus", "Sheets focus", "Store support"];

export function OperationsSystems() {
  return (
    <section id="systems" className="section-shell">
      <SectionHeading
        eyebrow="Systems"
        title="Automation systems for ecommerce operations."
        description="I build N8N automations, Google Sheets and Apps Script systems, AI-integrated workflows, and ecommerce operations tools that reduce manual work."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {operationFocus.map((focus, index) => (
          <article key={focus.title} className="stage-card flex min-h-[340px] flex-col justify-between p-5 md:p-7">
            <div className="mb-8 flex items-center justify-between text-xs font-black uppercase text-[#babcd9]">
              <span>{focusLabels[index] ?? "Focus"}</span>
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div>
              <h3 className="max-w-xl text-2xl font-black uppercase leading-none md:text-[32px]">{focus.title}</h3>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-[#f6f6f6] md:text-base md:leading-7">
                {focus.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {focus.tags.map((tag) => (
                  <span key={tag} className="meta-pill normal-case">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="app-panel mt-5 grid gap-3 p-4 md:grid-cols-4 md:p-5">
        {operationProcess.map((step, index) => (
          <article key={step.title} className="rounded-[18px] border border-white/10 bg-[#050612]/50 p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-xs font-black text-black">
                {index + 1}
              </span>
              <h3 className="text-base font-black uppercase leading-tight">{step.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#babcd9]">{step.description}</p>
          </article>
        ))}
      </div>

      <OperationProjectStack projects={operationProjects} />
    </section>
  );
}
