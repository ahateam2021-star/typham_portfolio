import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/site-content";

type WebsiteCardProps = {
  headingLevel?: "h2" | "h3";
  project: Project;
  showDescription?: boolean;
};

export function WebsiteCard({ headingLevel: Heading = "h3", project, showDescription = false }: WebsiteCardProps) {
  const href = project.href ?? "/wordpress-websites";
  const slug = href.split("/").pop();

  return (
    <Link href={href} className="group block rounded-card">
      <div className="stage page-preview aspect-[4/3] border border-mist">
        {/* The full page is loaded, so it can scroll inside the card on hover. */}
        <Image src={`/assets/websites/${slug}.webp`} alt="" width={800} height={2400} sizes="(max-width: 768px) 100vw, 400px" />
      </div>
      <div className="px-1 pt-4">
        <Heading className="text-[18px] font-medium group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
          {project.title}
        </Heading>
        <p className="mt-0.5 text-smoke">
          {project.category}, {project.date.slice(-4)}
        </p>
        {showDescription ? <p className="mt-2 text-smoke">{project.description}</p> : null}
      </div>
    </Link>
  );
}
