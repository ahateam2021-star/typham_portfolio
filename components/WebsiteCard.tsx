import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/site-content";

type WebsiteCardProps = {
  className?: string;
  headingLevel?: "h2" | "h3";
  project: Project;
};

export function WebsiteCard({ className = "", headingLevel: Heading = "h3", project }: WebsiteCardProps) {
  return (
    <Link href={project.href ?? "/wordpress-websites"} className={`surface-card group flex flex-col ${className}`}>
      <div className="relative aspect-[16/11] overflow-hidden bg-[#2c2f33]">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <Heading className="text-xl font-extrabold leading-tight">{project.title}</Heading>
        <p className="mt-1 text-sm text-[#babcd9]">
          {project.category}, {project.date.slice(-4)}
        </p>
        <p className="mt-3 text-sm leading-6 text-[#f6f6f6]">{project.description}</p>
        <span className="mt-auto pt-5 text-sm font-semibold underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-[#00b0f4]">
          View project
        </span>
      </div>
    </Link>
  );
}
