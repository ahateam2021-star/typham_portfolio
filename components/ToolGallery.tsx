"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toolGroups } from "@/data/tools";
import type { Tool, ToolGroup } from "@/data/tools";

type ToolGalleryProps = {
  headingLevel?: "h2" | "h3";
  showFilters?: boolean;
  tools: Tool[];
};

type Filter = ToolGroup | "All";

const filters: Filter[] = ["All", ...toolGroups];

export function ToolGallery({ headingLevel: Heading = "h3", showFilters = false, tools }: ToolGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const visibleTools = activeFilter === "All" ? tools : tools.filter((tool) => tool.group === activeFilter);

  return (
    <>
      {showFilters ? (
        <>
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter tools by purpose">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={filter === activeFilter}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors ${
                  filter === activeFilter
                    ? "border-white bg-white text-black"
                    : "border-white/20 text-[#babcd9] hover:border-white hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">
            Showing {visibleTools.length} tools
          </p>
        </>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleTools.map((tool) => (
          <article key={tool.id} className="surface-card group flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#2c2f33]">
              <Image
                src={tool.image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
              />
            </div>
            <div className="flex flex-1 flex-col p-5 md:p-6">
              <Heading className="text-xl font-extrabold leading-tight">
                {/* The link covers the whole card, so the picture is clickable too. */}
                <Link
                  href={`/tools/${tool.id}`}
                  className="after:absolute after:inset-0 after:rounded-[24px] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[#00b0f4]"
                >
                  {tool.title}
                </Link>
              </Heading>
              <p className="mt-1 text-sm text-[#babcd9]">{tool.type}</p>
              <p className="mt-3 text-sm leading-6 text-[#f6f6f6]">{tool.summary}</p>
              <span
                aria-hidden="true"
                className="mt-auto pt-5 text-sm font-semibold underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-[#00b0f4]"
              >
                View screens and features
              </span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
