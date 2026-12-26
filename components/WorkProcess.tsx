import { operationProcess } from "@/data/site-content";

export function WorkProcess() {
  return (
    <section id="process" className="section">
      <div className="mx-auto max-w-[1392px] md:px-6">
        <div className="bg-smoke px-5 py-16 text-canvas md:rounded-[36px] md:px-12 md:py-24 lg:px-18">
          <h2 className="display display-md">
            <span className="block">AI speeds up the build.</span>
            <span className="block">I answer for the result.</span>
          </h2>
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-6">
            {operationProcess.map((step, index) => (
              <li key={step.title} className="flex flex-col border-t border-canvas/30 pt-5">
                <h3 className="title flex items-baseline justify-between gap-3">
                  {step.title}
                  <span aria-hidden="true" className="text-[18px] tracking-normal">
                    ({index + 1})
                  </span>
                </h3>
                <p className="mt-4 max-w-[34ch] pb-6 text-canvas/85">{step.description}</p>
                <p className="mt-auto font-medium">
                  <span className="block font-normal text-canvas/85">You get</span>
                  {step.outcome}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
