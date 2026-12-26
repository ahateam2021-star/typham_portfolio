import { operationProcess } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function WorkProcess() {
  return (
    <section id="process" className="section-shell">
      <SectionHeading
        title="A clear process from discovery to delivery"
        description="Every project follows four stages, with a defined deliverable at the end of each one."
      />

      <ol className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-8">
        {operationProcess.map((step, index) => (
          <li key={step.title} className="reveal grid grid-cols-[44px_1fr] content-start gap-x-5 sm:block">
            <div className="flex items-start gap-4 sm:items-center" aria-hidden="true">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white font-bold text-black">
                {index + 1}
              </span>
              <span className="hidden h-px flex-1 bg-white/20 sm:block" />
            </div>
            <div>
              <h3 className="card-title mt-2 sm:mt-6">{step.title}</h3>
              <p className="mt-3 leading-7 text-[#babcd9]">{step.description}</p>
              <p className="mt-3 text-sm font-semibold leading-6 text-white sm:mt-4">
                <span className="font-normal text-[#babcd9] sm:block">Deliverable: </span>
                {step.outcome}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
