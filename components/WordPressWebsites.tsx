import Image from "next/image";
import Link from "next/link";
import { wordpressProjects } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

type WordPressWebsitesProps = {
  showAllButton?: boolean;
};

const bentoLayouts = [
  "md:col-span-6 lg:col-span-7 lg:row-span-2",
  "md:col-span-3 lg:col-span-5",
  "md:col-span-3 lg:col-span-5",
  "md:col-span-3 lg:col-span-4 lg:row-span-2",
  "md:col-span-3 lg:col-span-4 lg:row-span-2",
  "md:col-span-6 lg:col-span-4 lg:row-span-2",
  "md:col-span-3 lg:col-span-6 lg:row-span-2",
  "md:col-span-3 lg:col-span-3 lg:row-span-2",
  "md:col-span-3 lg:col-span-3 lg:row-span-2",
  "md:col-span-3 lg:col-span-6 lg:row-span-2",
];

function getBentoLayout(index: number) {
  return bentoLayouts[index] ?? "md:col-span-3 lg:col-span-4 lg:row-span-2";
}

function ViewAllWordPressButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/wordpress-websites"
      className={`group inline-flex items-center justify-center gap-3 rounded-full border border-[#0099ff] bg-white px-5 py-3 text-sm font-semibold !text-[#090909] shadow-[0_0_0_1px_rgba(0,153,255,0.32),0_18px_50px_rgba(0,153,255,0.18)] transition duration-300 hover:-translate-y-0.5 hover:border-[#0099ff] hover:bg-white hover:!text-[#090909] hover:shadow-[0_0_0_2px_rgba(0,153,255,0.42),0_22px_60px_rgba(0,153,255,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909] ${className}`}
    >
      <span>View All WordPress Websites</span>
      <span
        aria-hidden="true"
        className="grid size-7 place-items-center rounded-full bg-black text-base leading-none text-white transition duration-300 group-hover:translate-x-0.5 group-hover:bg-[#0099ff] group-hover:text-white"
      >
        &rarr;
      </span>
    </Link>
  );
}

export function WordPressWebsites({ showAllButton = true }: WordPressWebsitesProps) {
  const visibleProjects = showAllButton ? wordpressProjects.slice(0, 6) : wordpressProjects;

  return (
    <section id="wordpress-websites" className="section-shell">
      <SectionHeading
        eyebrow="WordPress websites"
        title="Website builds that support ecommerce and business operations."
        description="WordPress is part of the broader operations picture: stores, product catalogs, service pages, and the backend workflows that keep them useful."
      />

      {showAllButton ? (
        <div className="-mt-4 mb-8 hidden justify-end md:flex">
          <ViewAllWordPressButton />
        </div>
      ) : null}

      <div className="grid gap-5 md:grid-cols-6 lg:auto-rows-[220px] lg:grid-cols-12">
        {visibleProjects.map((project, index) => {
          const isFeature = index === 0;
          const isCompact = index === 1 || index === 2;
          const hideAfterMobilePreview = showAllButton && index > 2;
          const cardVisibilityClass = hideAfterMobilePreview ? "hidden md:grid" : "grid";

          if (isFeature) {
            return (
              <Link
                key={project.title}
                href={project.href ?? "/wordpress-websites"}
                className={`surface-card group relative flex min-h-[460px] overflow-hidden focus:outline-none focus-visible:border-[#0099ff] focus-visible:ring-2 focus-visible:ring-[#0099ff]/45 ${getBentoLayout(index)}`}
                aria-label={`View ${project.title} WordPress website project`}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} WordPress website preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/48 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/82 via-[#090909]/24 to-transparent" />
                <div className="relative z-10 mt-auto p-5 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-[#cfcfcf]">
                    <span>{project.category}</span>
                    <span className="text-white/30">/</span>
                    <span>{project.date}</span>
                  </div>
                  <h3 className="mt-3 max-w-[11ch] text-4xl font-semibold leading-none sm:text-5xl">{project.title}</h3>
                  <p className="mt-4 max-w-[56ch] text-sm leading-6 text-[#e5e5e5] sm:text-base">
                    {project.description}
                  </p>
                </div>
              </Link>
            );
          }

          return (
            <Link
              key={project.title}
              href={project.href ?? "/wordpress-websites"}
              className={`surface-card group ${cardVisibilityClass} h-full min-h-[340px] overflow-hidden focus:outline-none focus-visible:border-[#0099ff] focus-visible:ring-2 focus-visible:ring-[#0099ff]/45 ${
                isCompact ? "lg:grid-cols-[0.95fr_1.05fr] lg:min-h-0" : "content-start"
              } ${getBentoLayout(index)}`}
              aria-label={`View ${project.title} WordPress website project`}
            >
              <div
                className={`relative overflow-hidden bg-[#1c1c1c] ${
                  isCompact ? "min-h-[190px] lg:min-h-0" : "aspect-[16/9]"
                }`}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} WordPress website preview`}
                  fill
                  sizes={
                    isCompact
                      ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 22vw"
                      : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  priority={index < 3}
                />
              </div>
              <div className={`flex flex-col p-5 ${isCompact ? "lg:justify-center" : ""}`}>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-[#999999]">
                  <span>{project.category}</span>
                  <span className="text-[#262626]">/</span>
                  <span>{project.date}</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold leading-tight">{project.title}</h3>
                <p
                  className={`mt-3 overflow-hidden text-sm leading-6 text-[#cfcfcf] [display:-webkit-box] [-webkit-box-orient:vertical] ${
                    isCompact ? "[-webkit-line-clamp:2]" : "[-webkit-line-clamp:4]"
                  }`}
                >
                  {project.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {showAllButton ? (
        <div className="mt-6 flex md:hidden">
          <ViewAllWordPressButton className="w-full" />
        </div>
      ) : null}
    </section>
  );
}
