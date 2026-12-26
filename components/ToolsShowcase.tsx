import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { ToolGallery } from "@/components/ToolGallery";
import { featuredTools } from "@/data/tools";

export function ToolsShowcase() {
  return (
    <section id="tools" className="section-shell">
      <SectionHeading
        title="Custom tools and applications"
        description="A selection of desktop applications, browser extensions, and store plugins, each built to remove a specific manual task. Screens show sample data."
      />
      <ToolGallery tools={featuredTools} />
      <div className="mt-10">
        <Link href="/tools" className="pill-primary">
          Browse all tools
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
