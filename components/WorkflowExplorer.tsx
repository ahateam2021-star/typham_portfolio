"use client";

import { useState } from "react";
import { workflowServices } from "@/data/site-content";

export function WorkflowExplorer() {
  const [activeArea, setActiveArea] = useState(workflowServices[0].area);
  const active = workflowServices.find((workflow) => workflow.area === activeArea) ?? workflowServices[0];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a business area">
        {workflowServices.map((workflow) => (
          <button
            key={workflow.area}
            type="button"
            aria-pressed={workflow.area === active.area}
            onClick={() => setActiveArea(workflow.area)}
            className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${
              workflow.area === active.area
                ? "border-white bg-white text-black"
                : "border-white/20 text-[#babcd9] hover:border-white hover:text-white"
            }`}
          >
            {workflow.area}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        <p className="mt-6 text-lg font-bold leading-7">{active.tasks}</p>
        <ol key={active.area} className="flow-in mt-5 grid gap-5 sm:grid-cols-2 sm:gap-x-8">
          {active.steps.map((step) => (
            <li key={step.label} className="border-t border-white/15 pt-4">
              <span className="block text-sm font-semibold text-[#57f287]">{step.label}</span>
              <span className="mt-1 block leading-7 text-[#f6f6f6]">{step.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
