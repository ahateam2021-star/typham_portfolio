"use client";

import Image from "next/image";
import { useState } from "react";
import { Badges } from "@/components/ui";
import type { OperationProject } from "@/data/site-content";

export function SystemList({ systems }: { systems: OperationProject[] }) {
  // Rows open on their own. Closing another row would move the page under the visitor.
  const [openIds, setOpenIds] = useState<string[]>(systems.slice(0, 1).map((system) => system.id));

  const toggle = (id: string) => {
    setOpenIds((current) => (current.includes(id) ? current.filter((openId) => openId !== id) : [...current, id]));
  };

  return (
    <div className="border-b border-mist">
      {systems.map((system) => {
        const isOpen = openIds.includes(system.id);
        const panelId = `${system.id}-panel`;

        return (
          <div key={system.id} id={system.id} className="border-t border-mist first:border-t-0">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(system.id)}
                className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 text-left md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto]"
              >
                <span className="title">{system.title}</span>
                <span className="lead col-start-1 md:col-start-2">{system.result}</span>
                <span
                  aria-hidden="true"
                  className={`icon-circle col-start-2 row-span-2 row-start-1 self-center transition-colors md:col-start-3 md:row-span-1 ${
                    isOpen ? "bg-ink text-canvas" : "bg-ash group-hover:bg-ink group-hover:text-canvas"
                  }`}
                >
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="!transform-none">
                    <path d={isOpen ? "M3 8h10" : "M3 8h10M8 3v10"} />
                  </svg>
                </span>
              </button>
            </h3>
            <div id={panelId} hidden={!isOpen}>
              <div className="swap-in grid gap-8 pb-10 pt-2 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_32px] md:gap-6">
                <div className="flex flex-col">
                  <dl className="grid gap-5">
                    <div>
                      <dt className="font-medium">Before</dt>
                      <dd className="mt-1 max-w-[42ch] text-smoke">{system.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-medium">What I built</dt>
                      <dd className="mt-1 max-w-[42ch] text-smoke">{system.built}</dd>
                    </div>
                  </dl>
                  <Badges items={system.tags} className="mt-6 md:mt-auto md:pt-6" />
                </div>
                <div className="stage aspect-[16/10] border border-mist">
                  <Image src={system.image} alt={system.imageAlt} fill sizes="(max-width: 768px) 100vw, 620px" className="object-cover object-left-top" />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
