"use client";

import { useState } from "react";
import { WebsiteCard } from "@/components/WebsiteCard";
import { websiteGroups, wordpressProjects } from "@/data/site-content";
import type { WebsiteGroup } from "@/data/site-content";

type Filter = WebsiteGroup | "All";

const filters: Filter[] = ["All", ...websiteGroups];

function getProjects(filter: Filter) {
  return filter === "All" ? wordpressProjects : wordpressProjects.filter((project) => project.group === filter);
}

export function WebsiteGallery() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const visibleProjects = getProjects(activeFilter);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter websites by type">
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
            {filter} <span className="tabular-nums opacity-70">{getProjects(filter).length}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" role="status">
        Showing {visibleProjects.length} websites
      </p>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <WebsiteCard key={project.title} project={project} headingLevel="h2" />
        ))}
      </div>
    </>
  );
}
