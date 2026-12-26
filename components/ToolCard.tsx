import Link from "next/link";
import { ToolCover } from "@/components/ToolCover";
import type { Tool } from "@/data/tools";

type ToolCardProps = {
  className?: string;
  coverClassName?: string;
  headingLevel?: "h2" | "h3";
  tool: Tool;
};

export function ToolCard({ className = "", coverClassName, headingLevel: Heading = "h3", tool }: ToolCardProps) {
  return (
    <article className={className}>
      <Link href={`/tools/${tool.id}`} className="group block rounded-card">
        <ToolCover cover={tool.cover} className={coverClassName} sizes="(max-width: 768px) 100vw, 50vw" />
        <div className="pt-5 md:px-1">
          <div className="flex items-baseline justify-between gap-4">
            <Heading className="title group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{tool.title}</Heading>
          </div>
          <p className="mt-2 max-w-[52ch] text-smoke">{tool.summary}</p>
          <p className="badge mt-4">{tool.type}</p>
        </div>
      </Link>
    </article>
  );
}
