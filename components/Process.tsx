import { processSteps } from "@/data/site-content";

export function Process() {
  return (
    <section className="section-shell pt-0">
      <div className="spotlight-card overflow-hidden p-6 md:p-8">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase text-white/80">Process</p>
            <h2 className="mt-4 max-w-xl text-2xl font-semibold leading-tight md:text-4xl">
              How I turn operations into systems.
            </h2>
          </div>
          <div className="grid gap-3">
            {processSteps.map((step, index) => (
              <article key={step.title} className="rounded-[16px] border border-white/10 bg-black/24 p-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold text-black">
                    {index + 1}
                  </span>
                  <h3 className="text-base font-semibold">{step.title}</h3>
                </div>
                <ul className="mt-4 grid gap-2 text-sm leading-6 text-white/84 md:grid-cols-3">
                  {step.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
