import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { WebsiteCard } from "@/components/WebsiteCard";
import { wordpressProjects } from "@/data/site-content";

const featuredWebsiteTitle = "AHAGroup Agency";
const previewCount = 3;

export function WordPressWebsites() {
  const featuredProject =
    wordpressProjects.find((project) => project.title === featuredWebsiteTitle) ?? wordpressProjects[0];
  const previewProjects = wordpressProjects
    .filter((project) => project.title !== featuredProject.title)
    .slice(0, previewCount);

  return (
    <section id="wordpress-websites" className="section-shell">
      <SectionHeading
        title="Websites for stores and businesses"
        description={`${wordpressProjects.length} WordPress projects across retail, publishing, and professional services, each with a tailored design and product structure.`}
      />

      <Link
        href={featuredProject.href ?? "/wordpress-websites"}
        className="stage-card group grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
      >
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <h3 className="card-title sm:text-4xl">{featuredProject.title}</h3>
          <p className="mt-3 text-sm text-[#babcd9]">
            {featuredProject.category}, {featuredProject.date.slice(-4)}
          </p>
          <p className="mt-5 max-w-[46ch] leading-7 text-[#f6f6f6]">{featuredProject.description}</p>
          <span className="pill-secondary mt-8 w-fit group-hover:border-[#00b0f4]">
            View project
            <span aria-hidden="true">→</span>
          </span>
        </div>

        <div className="relative order-first min-h-[240px] overflow-hidden bg-[#2c2f33] sm:min-h-[360px] lg:order-none lg:min-h-[480px]">
          <Image
            src={featuredProject.image}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover transition duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        </div>
      </Link>

      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {previewProjects.map((project, index) => (
          <WebsiteCard
            key={project.title}
            project={project}
            className={index === previewCount - 1 ? "hidden lg:flex" : ""}
          />
        ))}
      </div>

      <div className="mt-10">
        <Link href="/wordpress-websites" className="pill-primary">
          View all {wordpressProjects.length} websites
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
