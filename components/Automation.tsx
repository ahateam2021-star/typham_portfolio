import { SectionHeader } from "@/components/SectionHeader";
import { WorkflowExplorer } from "@/components/WorkflowExplorer";
import { workflowServices } from "@/data/site-content";

export function Automation() {
  return (
    <section id="automation" className="shell section">
      <SectionHeader
        label="Automation"
        count={String(workflowServices.length)}
        title="The routine runs itself. You stay in control."
      />
      <WorkflowExplorer />
    </section>
  );
}
