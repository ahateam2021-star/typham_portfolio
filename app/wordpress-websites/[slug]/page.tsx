import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProjectImageSlider } from "@/components/ProjectImageSlider";
import { wordpressProjects } from "@/data/site-content";
import { getWordPressProjectDetail, wordpressProjectDetails } from "@/data/wordpress-details";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return wordpressProjectDetails.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const detail = getWordPressProjectDetail(slug);

  if (!detail) {
    return {
      title: "WordPress Project | Typhm Portfolio",
    };
  }

  return {
    title: `${detail.title} | WordPress Website Project`,
    description: `WordPress website project detail for ${detail.title}.`,
  };
}

export default async function WordPressProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const detail = getWordPressProjectDetail(slug);

  if (!detail) {
    notFound();
  }

  const project = wordpressProjects.find((item) => item.title === detail.title);
  const useSliderShowcase = Boolean(detail.showcaseTitle);
  const heroImage = detail.galleryImages[0] ?? detail.showcaseSections?.[0]?.image ?? detail.screenshots[0];
  const currentIndex = wordpressProjectDetails.findIndex((item) => item.slug === detail.slug);
  const previousProject = currentIndex > 0 ? wordpressProjectDetails[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < wordpressProjectDetails.length - 1
      ? wordpressProjectDetails[currentIndex + 1]
      : undefined;
  const showcaseCount =
    detail.galleryImages.length + (detail.showcaseSections?.length ?? 0) + detail.screenshots.length;
  const projectDescription =
    detail.description ??
    project?.description ??
    "A WordPress website project recreated from the original portfolio detail page with local imagery and project context.";

  return (
    <>
      <Header />
      <main>
        <section className="section-shell pb-16 pt-32">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-sm font-bold text-[#babcd9]">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span className="text-white/30">/</span>
            <Link href="/wordpress-websites" className="transition hover:text-white">
              WordPress Websites
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-white">{detail.title}</span>
          </div>

          <div className="stage-card grid gap-0 overflow-hidden lg:grid-cols-[0.92fr_1.08fr]">
            <div className="flex flex-col justify-between gap-10 p-6 sm:p-8 lg:p-10">
              <div>
                <p className="eyebrow mb-5">WordPress website detail</p>
                <h1 className="display-title max-w-4xl break-words">{detail.title}</h1>
                <p className="body-lead mt-6 max-w-3xl text-[#f6f6f6]">{projectDescription}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="meta-pill">{project?.category ?? "WordPress website"}</span>
                {detail.theme ? <span className="meta-pill">{detail.theme} theme</span> : null}
                <span className="meta-pill">
                  {showcaseCount} showcase {showcaseCount === 1 ? "asset" : "assets"}
                </span>
              </div>
            </div>

            {heroImage ? (
              <div className="overflow-hidden border-t border-white/10 bg-[#050612]/55 lg:border-l lg:border-t-0">
                <div className="browser-bar">
                  <span className="browser-dot bg-[#de2761]" />
                  <span className="browser-dot bg-[#fda220]" />
                  <span className="browser-dot bg-[#57f287]" />
                  <span className="ml-auto text-xs font-black uppercase text-[#99aab5]">Preview</span>
                </div>
                <div className="relative grid min-h-[340px] place-items-center p-4 sm:min-h-[460px]">
                  <Image
                    src={heroImage.src}
                    alt={heroImage.alt}
                    width={heroImage.width}
                    height={heroImage.height}
                    className="max-h-[500px] w-auto max-w-full rounded-[18px] object-contain"
                    priority
                  />
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="app-panel p-5">
              <p className="text-xs font-black uppercase text-[#babcd9]">Created</p>
              <p className="mt-2 text-lg font-black">{detail.createdDate}</p>
            </div>
            <div className="app-panel p-5">
              <p className="text-xs font-black uppercase text-[#babcd9]">Theme</p>
              <p className="mt-2 text-lg font-black">{detail.theme ?? "WordPress"}</p>
            </div>
            <div className="app-panel p-5 lg:col-span-2">
              <p className="text-xs font-black uppercase text-[#babcd9]">Tools</p>
              <p className="mt-2 text-lg font-black">{detail.tools?.join(", ") ?? "WordPress"}</p>
            </div>
          </div>
        </section>

        {useSliderShowcase && detail.galleryImages.length ? (
          <section className="section-shell py-14">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-4">Homepage showcase</p>
                <h2 className="section-title">{detail.showcaseTitle}</h2>
              </div>
              <p className="meta-pill">{detail.galleryImages.length} slides</p>
            </div>

            <ProjectImageSlider images={detail.galleryImages} />
          </section>
        ) : null}

        {!useSliderShowcase && detail.galleryImages.length > 1 ? (
          <section className="section-shell py-14">
            <div className="mb-8">
              <p className="eyebrow mb-4">Visual system</p>
              <h2 className="section-title">Key screens from the original build.</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {detail.galleryImages.slice(1).map((image) => (
                <div key={image.src} className="surface-card overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {detail.showcaseSections?.length ? (
          <section className="section-shell py-14">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-4">Homepage showcase</p>
                <h2 className="section-title">Separated homepage sections.</h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-[#babcd9]">
                Each capture is kept in its own frame so the homepage structure stays easy to scan.
              </p>
            </div>

            <div className="grid gap-6">
              {detail.showcaseSections.map((section, index) => (
                <article key={section.title} className="grid gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-l-4 border-[#5865f2] pl-4">
                    <h3 className="text-xl font-black uppercase leading-tight">{section.title}</h3>
                    <span className="text-sm font-black text-[#99aab5]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="surface-card overflow-hidden">
                    <Image
                      src={section.image.src}
                      alt={section.image.alt}
                      width={section.image.width}
                      height={section.image.height}
                      className="h-auto w-full"
                    />
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {detail.screenshots.length ? (
          <section className="section-shell py-14">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-4">Full page capture</p>
                <h2 className="section-title">Website page detail.</h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-[#babcd9]">
                Long screenshots are presented as browser captures to make the page flow clearer.
              </p>
            </div>

            <div className="grid gap-6">
              {detail.screenshots.map((image) => (
                <div key={image.src} className="surface-card overflow-hidden">
                  <div className="browser-bar">
                    <span className="browser-dot bg-[#de2761]" />
                    <span className="browser-dot bg-[#fda220]" />
                    <span className="browser-dot bg-[#57f287]" />
                    <span className="ml-3 truncate text-xs font-black uppercase text-[#99aab5]">{image.alt}</span>
                  </div>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {(previousProject || nextProject) && (
          <section className="section-shell pt-10">
            <div className="grid gap-3 border-y border-white/10 py-5 sm:grid-cols-2">
              {previousProject ? (
                <Link
                  href={`/wordpress-websites/${previousProject.slug}`}
                  className="group flex min-h-28 items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-[#171924]/82 p-5 transition hover:border-[#00b0f4]"
                >
                  <div>
                    <p className="text-xs font-black uppercase text-[#99aab5]">Previous</p>
                    <p className="mt-2 text-lg font-black uppercase leading-tight transition group-hover:text-white">
                      {previousProject.title}
                    </p>
                  </div>
                  <span className="text-2xl" aria-hidden="true">
                    ‹
                  </span>
                </Link>
              ) : (
                <div />
              )}
              {nextProject ? (
                <Link
                  href={`/wordpress-websites/${nextProject.slug}`}
                  className="group flex min-h-28 items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-[#171924]/82 p-5 text-right transition hover:border-[#00b0f4]"
                >
                  <span className="text-2xl" aria-hidden="true">
                    ›
                  </span>
                  <div>
                    <p className="text-xs font-black uppercase text-[#99aab5]">Next</p>
                    <p className="mt-2 text-lg font-black uppercase leading-tight transition group-hover:text-white">
                      {nextProject.title}
                    </p>
                  </div>
                </Link>
              ) : null}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
