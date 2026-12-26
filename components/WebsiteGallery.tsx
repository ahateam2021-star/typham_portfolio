"use client";

import { useState } from "react";
import { FilterBar } from "@/components/FilterBar";
import { WebsiteCard } from "@/components/WebsiteCard";
import { websiteGroups, wordpressProjects } from "@/data/site-content";
import type { WebsiteGroup } from "@/data/site-content";

type Filter = WebsiteGroup | "All";

const filters: Filter[] = ["All", ...websiteGroups];

export function WebsiteGallery() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const visibleProjects =
    activeFilter === "All" ? wordpressProjects : wordpressProjects.filter((project) => project.group === activeFilter);

  return (
    <>
      <FilterBar active={activeFilter} label="Filter websites by type" onChange={setActiveFilter} options={filters} />
      <p className="sr-only" role="status">
        Showing {visibleProjects.length} websites
      </p>
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <WebsiteCard key={project.title} project={project} headingLevel="h2" showDescription />
        ))}
      </div>
    </>
  );
}
