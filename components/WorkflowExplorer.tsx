"use client";

import { useEffect, useRef, useState } from "react";
import { workflowServices } from "@/data/site-content";

export function WorkflowExplorer() {
  const [activeArea, setActiveArea] = useState(workflowServices[0].area);
  const [hasBeenSeen, setHasBeenSeen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const active = workflowServices.find((workflow) => workflow.area === activeArea) ?? workflowServices[0];

  // The dot starts its first run when the diagram comes into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasBeenSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    if (panelRef.current) {
      observer.observe(panelRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={panelRef} className="rounded-card border border-mist p-5 md:p-8">
      <div className="flex flex-wrap gap-2 md:justify-center" role="group" aria-label="Choose a business area">
        {workflowServices.map((workflow) => (
          <button
            key={workflow.area}
            type="button"
            aria-pressed={workflow.area === active.area}
            onClick={() => setActiveArea(workflow.area)}
            className="choice"
          >
            {workflow.area}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        <p key={active.tasks} className="title swap-in mt-10 md:mt-14 md:text-center">
          {active.tasks}
        </p>
        <div key={active.area} className={`flow -mb-8 mt-8 md:mb-0 md:mt-12 ${hasBeenSeen ? "flow-run" : ""}`}>
          <span aria-hidden="true" className="flow-line bottom-[100px] left-[9.25px] top-2 w-[1.5px] md:bottom-auto md:left-2 md:right-1/4 md:top-[9.25px] md:h-[1.5px] md:w-auto" />
          <ol className="grid md:grid-cols-4">
            {active.steps.map((step) => (
              <li key={step.label} className="grid h-28 grid-cols-[20px_1fr] gap-x-5 md:block md:h-auto md:min-h-32 md:pr-6">
                <span aria-hidden="true" className="flow-node block" />
                <div className="swap-in -mt-0.5 md:mt-6">
                  <h3 className="text-[18px] font-medium">{step.label}</h3>
                  <p className="mt-1 max-w-[30ch] text-smoke">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <span aria-hidden="true" className="flow-dot" />
        </div>
      </div>
    </div>
  );
}
