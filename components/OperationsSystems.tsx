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

      <div className="grid gap-4 lg:grid-cols-3">
        {operationFocus.map((focus, index) => (
          <article key={focus.title} className="surface-card p-5 md:p-6">
            <div className="mb-7 flex items-center justify-between text-xs font-semibold uppercase text-[#777777]">
              <span>{focusLabels[index] ?? "Focus"}</span>
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="max-w-xl text-2xl font-semibold leading-tight md:text-[30px]">{focus.title}</h3>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#d8d8d8] md:text-base md:leading-7">
              {focus.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {focus.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#262626] bg-[#1c1c1c] px-3 py-1 text-xs font-semibold text-[#cfcfcf]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-4 grid gap-3 rounded-[18px] border border-[#262626] bg-[#101010] p-4 md:grid-cols-4 md:p-5">
        {operationProcess.map((step, index) => (
          <article key={step.title} className="rounded-[14px] border border-[#262626] bg-[#141414] p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-xs font-semibold text-black">
                {index + 1}
              </span>
              <h3 className="text-base font-semibold leading-tight">{step.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#b8b8b8]">{step.description}</p>
          </article>
        ))}
      </div>

      <OperationProjectStack projects={operationProjects} />
    </section>
  );
}
