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
        <section className="section-shell pb-14 pt-28">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#999999]">
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <span className="text-[#444444]">/</span>
              <Link href="/wordpress-websites" className="transition hover:text-white">
                WordPress Websites
              </Link>
              <span className="text-[#444444]">/</span>
              <span className="text-white">{detail.title}</span>
            </div>
            <a href={detail.sourceHref} target="_blank" rel="noreferrer" className="pill-primary">
              View Original Detail
            </a>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.04fr_0.96fr] lg:items-stretch">
            <div className="surface-card overflow-hidden p-6 sm:p-8 lg:p-10">
              <p className="eyebrow mb-5">WordPress website detail</p>
              <h1 className="display-title max-w-4xl break-words">{detail.title}</h1>
              <p className="body-lead mt-6 max-w-3xl">{projectDescription}</p>

              <div className="mt-8 flex flex-wrap gap-2">
                <span className="rounded-full border border-[#262626] bg-[#101010] px-4 py-2 text-sm font-semibold text-white">
                  {project?.category ?? "WordPress website"}
                </span>
                {detail.theme ? (
                  <span className="rounded-full border border-[#262626] bg-[#101010] px-4 py-2 text-sm font-semibold text-white">
                    {detail.theme} theme
                  </span>
                ) : null}
                <span className="rounded-full border border-[#262626] bg-[#101010] px-4 py-2 text-sm font-semibold text-white">
                  {showcaseCount} showcase {showcaseCount === 1 ? "asset" : "assets"}
                </span>
              </div>
            </div>

            {heroImage ? (
              <div className="surface-card group overflow-hidden">
                <div className="border-b border-[#262626] bg-[#101010] px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-[#ff5577]" />
                    <span className="size-2.5 rounded-full bg-[#ff7a3d]" />
                    <span className="size-2.5 rounded-full bg-[#22c55e]" />
                    <span className="ml-auto text-xs font-semibold uppercase text-[#777777]">Preview</span>
                  </div>
                </div>
                <div className="relative grid min-h-[320px] place-items-center bg-[#111111] p-4 sm:min-h-[420px]">
                  <Image
                    src={heroImage.src}
                    alt={heroImage.alt}
                    width={heroImage.width}
                    height={heroImage.height}
                    className="max-h-[470px] w-auto max-w-full rounded-[12px] object-contain shadow-2xl shadow-black/40"
                    priority
                  />
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[16px] border border-[#262626] bg-[#101010] p-5">
              <p className="text-xs font-semibold uppercase text-[#999999]">Created</p>
              <p className="mt-2 text-xl font-semibold">{detail.createdDate}</p>
            </div>
            <div className="rounded-[16px] border border-[#262626] bg-[#101010] p-5">
              <p className="text-xs font-semibold uppercase text-[#999999]">Theme</p>
              <p className="mt-2 text-xl font-semibold">{detail.theme ?? "WordPress"}</p>
            </div>
            <div className="rounded-[16px] border border-[#262626] bg-[#101010] p-5 lg:col-span-2">
              <p className="text-xs font-semibold uppercase text-[#999999]">Tools</p>
              <p className="mt-2 text-xl font-semibold">{detail.tools?.join(", ") ?? "WordPress"}</p>
            </div>
          </div>
        </section>

        {useSliderShowcase && detail.galleryImages.length ? (
          <section className="section-shell py-14">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-4">Homepage showcase</p>
                <h2 className="section-title">{detail.showcaseTitle}</h2>
              </div>
              <p className="rounded-full border border-[#262626] px-4 py-2 text-sm font-semibold text-[#999999]">
                {detail.galleryImages.length} slides
              </p>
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
              <p className="max-w-sm text-sm leading-relaxed text-[#999999]">
                Each capture is kept in its own frame so the homepage structure stays easy to scan.
              </p>
            </div>

            <div className="grid gap-8">
              {detail.showcaseSections.map((section, index) => (
                <article key={section.title} className="grid gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-l-4 border-[#0099ff] pl-4">
                    <h3 className="text-xl font-semibold leading-tight">{section.title}</h3>
                    <span className="text-sm font-semibold text-[#777777]">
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
              <p className="max-w-sm text-sm leading-relaxed text-[#999999]">
                Long screenshots are presented as browser captures to make the page flow clearer.
              </p>
            </div>

            <div className="grid gap-6">
              {detail.screenshots.map((image) => (
                <div key={image.src} className="surface-card overflow-hidden">
                  <div className="flex items-center gap-2 border-b border-[#262626] bg-[#101010] px-5 py-4">
                    <span className="size-2.5 rounded-full bg-[#ff5577]" />
                    <span className="size-2.5 rounded-full bg-[#ff7a3d]" />
                    <span className="size-2.5 rounded-full bg-[#22c55e]" />
                    <span className="ml-3 truncate text-xs font-semibold uppercase text-[#777777]">{image.alt}</span>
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
            <div className="grid gap-3 border-y border-[#262626] py-5 sm:grid-cols-2">
              {previousProject ? (
                <Link
                  href={`/wordpress-websites/${previousProject.slug}`}
                  className="group flex min-h-24 items-center justify-between gap-4 rounded-[16px] border border-[#262626] bg-[#101010] p-5 transition hover:border-[#0099ff]"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase text-[#777777]">Previous</p>
                    <p className="mt-2 text-xl font-semibold transition group-hover:text-[#0099ff]">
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
                  className="group flex min-h-24 items-center justify-between gap-4 rounded-[16px] border border-[#262626] bg-[#101010] p-5 text-right transition hover:border-[#0099ff]"
                >
                  <span className="text-2xl" aria-hidden="true">
                    ›
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase text-[#777777]">Next</p>
                    <p className="mt-2 text-xl font-semibold transition group-hover:text-[#0099ff]">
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
