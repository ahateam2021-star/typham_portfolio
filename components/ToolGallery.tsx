"use client";

import { useState } from "react";
import { FilterBar } from "@/components/FilterBar";
import { ToolCard } from "@/components/ToolCard";
import { toolGroups } from "@/data/tools";
import type { Tool, ToolGroup } from "@/data/tools";

type Filter = ToolGroup | "All";

const filters: Filter[] = ["All", ...toolGroups];

export function ToolGallery({ tools }: { tools: Tool[] }) {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const visibleTools = activeFilter === "All" ? tools : tools.filter((tool) => tool.group === activeFilter);

  return (
    <>
      <FilterBar active={activeFilter} label="Filter tools by purpose" onChange={setActiveFilter} options={filters} />
      <p className="sr-only" role="status">
        Showing {visibleTools.length} tools
      </p>
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {visibleTools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} headingLevel="h2" />
        ))}
      </div>
    </>
  );
}
