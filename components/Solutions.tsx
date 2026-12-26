"use client";

import { Fragment, useState } from "react";
import { solutions } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function Solutions() {
  const [activeId, setActiveId] = useState(solutions[0].id);

  return (
    <section id="solutions" className="section-shell">
      <SectionHeading
        title="Practical solutions to operational challenges"
        description="Select a challenge to see the recommended solution, the tools involved, and the expected result."
      />

      {/* One column on mobile, where each answer opens under its question. Side by side on desktop. */}
      <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-6 lg:gap-x-8">
        {solutions.map((solution) => {
          const isActive = solution.id === activeId;
          const panelId = `solution-${solution.id}`;

          return (
            <Fragment key={solution.id}>
              <h3 className="border-t border-white/15 last-of-type:border-b lg:col-start-1">
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={() => setActiveId(solution.id)}
                  className={`group flex h-full min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-lg font-bold leading-snug transition-colors sm:text-xl ${
                    isActive ? "text-white" : "text-[#babcd9] hover:text-white"
                  }`}
                >
                  {solution.problem}
                  <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-full border transition ${
                      isActive
                        ? "rotate-90 border-white bg-white text-black lg:rotate-0"
                        : "border-white/20 group-hover:border-white"
                    }`}
                  >
                    →
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                hidden={!isActive}
                className="mb-6 rounded-[28px] border border-white/12 bg-[#171924] p-6 sm:p-8 lg:col-start-2 lg:row-span-6 lg:row-start-1 lg:mb-0 lg:p-10"
              >
                <div className="flow-in flex h-full flex-col gap-8">
                  <div>
                    <p className="card-title max-w-[22ch]">{solution.answer}</p>
                    <ul className="mt-6 grid gap-3 text-[#f6f6f6]">
                      {solution.build.map((item) => (
                        <li key={item} className="flex gap-3">
                          <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-[#57f287]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 10.5l4 4 8-9" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <dl className="grid gap-px overflow-hidden rounded-2xl bg-white/12 sm:grid-cols-2">
                    <div className="bg-[#0e0f2d] p-5">
                      <dt className="text-sm font-semibold text-[#babcd9]">Current process</dt>
                      <dd className="mt-1.5 leading-6 text-[#babcd9]">{solution.before}</dd>
                    </div>
                    <div className="bg-[#0e0f2d] p-5">
                      <dt className="text-sm font-semibold text-[#57f287]">Improved process</dt>
                      <dd className="mt-1.5 font-semibold leading-6 text-white">{solution.after}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                    <p className="text-sm text-[#babcd9]">Built with {solution.tools.join(", ")}</p>
                    <a href={solution.link.href} className="pill-secondary">
                      {solution.link.label}
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
