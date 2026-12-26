import { SectionHeader } from "@/components/SectionHeader";
import { ToolCard } from "@/components/ToolCard";
import { ArrowPill } from "@/components/ui";
import { featuredTools } from "@/data/tools";

// Wide and narrow cards take turns, so the rows do not read as a plain grid.
const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7", "md:col-span-7", "md:col-span-5"];

export function ToolsShowcase() {
  return (
    <section id="tools" className="shell section">
      <SectionHeader label="Tools" count="16+" title="Each tool removes one slow, manual step" />
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-16">
        {featuredTools.map((tool, index) => (
          <ToolCard key={tool.id} tool={tool} className={spans[index]} coverClassName="aspect-[4/3] md:aspect-auto md:h-[300px] lg:h-[440px]" />
        ))}
      </div>
      <div className="mt-14 flex justify-center">
        <ArrowPill href="/tools">All tools</ArrowPill>
      </div>
    </section>
  );
}
