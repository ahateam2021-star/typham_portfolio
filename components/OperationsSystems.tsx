import { SectionHeader } from "@/components/SectionHeader";
import { SystemList } from "@/components/SystemList";
import { operationProjects } from "@/data/site-content";

export function OperationsSystems() {
  return (
    <section id="systems" className="shell section">
      <SectionHeader label="Systems" count="5+" title="Systems built for daily operations" />
      <SystemList systems={operationProjects} />
    </section>
  );
}
