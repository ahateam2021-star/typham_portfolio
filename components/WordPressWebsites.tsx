import Image from "next/image";
import Link from "next/link";
import { wordpressProjects } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

type WordPressWebsitesProps = {
  showAllButton?: boolean;
};

const featuredWebsiteTitle = "AHAGroup Agency";

function ViewAllWordPressButton({ className = "" }: { className?: string }) {
  return (
    <Link href="/wordpress-websites" className={`pill-primary ${className}`}>
      View All WordPress Websites
      <span aria-hidden="true">→</span>
    </Link>
  );
}

export function WordPressWebsites({ showAllButton = true }: WordPressWebsitesProps) {
  const visibleProjects = showAllButton ? wordpressProjects.slice(0, 7) : wordpressProjects;
  const featuredProject =
    visibleProjects.find((project) => project.title === featuredWebsiteTitle) ?? visibleProjects[0];
  const supportingProjects = visibleProjects.filter((project) => project.title !== featuredProject?.title);

  return (
    <section id="wordpress-websites" className={`section-shell ${showAllButton ? "" : "pt-28"}`}>
      <SectionHeading
        eyebrow="WordPress websites"
        title={showAllButton ? "Website builds that support operations." : "WordPress ecommerce and business websites."}
        description="WordPress is part of the broader operations picture: stores, product catalogs, service pages, and backend workflows that keep daily work useful."
      />

      {featuredProject ? (
        <Link
          href={featuredProject.href ?? "/wordpress-websites"}
          className="stage-card group grid min-h-[620px] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00b0f4] lg:grid-cols-[0.9fr_1.1fr]"
          aria-label={`View ${featuredProject.title} WordPress website project`}
        >
          <div className="flex flex-col justify-between gap-10 p-6 md:p-8 lg:p-10">
            <div>
              <p className="eyebrow mb-5">Featured website</p>
              <h3 className="max-w-[11ch] text-4xl font-black uppercase leading-none sm:text-5xl md:text-6xl">
                {featuredProject.title}
              </h3>
              <p className="mt-6 max-w-xl text-base leading-7 text-[#f6f6f6]">{featuredProject.description}</p>
            </div>

            <div>
              <div className="mb-6 flex flex-wrap gap-2">
                <span className="meta-pill">{featuredProject.category}</span>
                <span className="meta-pill">{featuredProject.date}</span>
              </div>
              <span className="pill-secondary w-fit">
                View Project
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>

          <div className="relative min-h-[320px] overflow-hidden bg-[#2c2f33] lg:min-h-full">
            <Image
              src={featuredProject.image}
              alt={`${featuredProject.title} WordPress website preview`}
              fill
              sizes="(max-width: 1024px) 100vw, 54vw"
              className="object-cover transition duration-700 group-hover:scale-[1.04]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f2d]/36 via-transparent to-transparent lg:bg-gradient-to-r" />
          </div>
        </Link>
      ) : null}

      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {supportingProjects.map((project, index) => {
          const hideAfterMobilePreview = showAllButton && index > 1;

          return (
            <Link
              key={project.title}
              href={project.href ?? "/wordpress-websites"}
              className={`surface-card group grid min-h-[430px] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00b0f4] ${
                hideAfterMobilePreview ? "hidden md:grid" : ""
              }`}
              aria-label={`View ${project.title} WordPress website project`}
            >
              <div className="browser-bar">
                <span className="browser-dot bg-[#de2761]" />
                <span className="browser-dot bg-[#fda220]" />
                <span className="browser-dot bg-[#57f287]" />
                <span className="ml-auto truncate text-xs font-black uppercase text-[#99aab5]">
                  {project.category}
                </span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden bg-[#2c2f33]">
                <Image
                  src={project.image}
                  alt={`${project.title} WordPress website preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  priority={index < 2}
                />
              </div>
              <div className="flex flex-col p-5 md:p-6">
                <div className="flex flex-wrap gap-2">
                  <span className="meta-pill">{project.date}</span>
                </div>
                <h3 className="mt-4 text-2xl font-black uppercase leading-none">{project.title}</h3>
                <p className="mt-4 overflow-hidden text-sm leading-6 text-[#babcd9] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3]">
                  {project.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {showAllButton ? (
        <div className="mt-8 flex justify-center">
          <ViewAllWordPressButton />
        </div>
      ) : null}
    </section>
  );
}
