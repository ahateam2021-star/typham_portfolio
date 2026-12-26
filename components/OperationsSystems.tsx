import { operationProjects } from "@/data/site-content";
import { OperationProjectStack } from "@/components/OperationProjectStack";
import { SectionHeading } from "@/components/SectionHeading";

export function OperationsSystems() {
  return (
    <section id="systems" className="section-shell">
      <SectionHeading
        title="Selected business systems"
        description="Each system addresses a specific operational need. Review the challenge, the solution, and the outcome."
      />
      <OperationProjectStack projects={operationProjects} />
    </section>
  );
}
