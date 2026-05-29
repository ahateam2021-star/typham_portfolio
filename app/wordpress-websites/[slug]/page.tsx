import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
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
  const heroImage = detail.galleryImages[0] ?? detail.screenshots[0];

  return (
    <>
      <Header />
      <main>
        <section className="section-shell pt-28">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <Link href="/wordpress-websites" className="pill-secondary">
              Back to Websites
            </Link>
            <a href={detail.sourceHref} target="_blank" rel="noreferrer" className="pill-primary">
              View Original Detail
            </a>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <p className="eyebrow mb-4">WordPress website detail</p>
              <h1 className="section-title">{detail.title}</h1>
            </div>
            <div className="grid gap-5">
              <p className="body-lead">
                {project?.description ??
                  "A WordPress website project recreated from the original portfolio detail page with local imagery and project context."}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="surface-card p-5">
                  <p className="text-xs font-semibold uppercase text-[#999999]">Created Date</p>
                  <p className="mt-2 text-xl font-semibold">{detail.createdDate}</p>
                </div>
                <div className="surface-card p-5">
                  <p className="text-xs font-semibold uppercase text-[#999999]">Category</p>
                  <p className="mt-2 text-xl font-semibold">{project?.category ?? "WordPress website"}</p>
                </div>
              </div>
            </div>
          </div>

          {heroImage ? (
            <div className="surface-card mt-10 overflow-hidden">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                width={heroImage.width}
                height={heroImage.height}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          ) : null}
        </section>

        {detail.galleryImages.length > 1 ? (
          <section className="section-shell pt-0">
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

        {detail.screenshots.length ? (
          <section className="section-shell pt-0">
            <div className="mb-8">
              <p className="eyebrow mb-4">Full page capture</p>
              <h2 className="section-title">Website page detail.</h2>
            </div>

            <div className="grid gap-6">
              {detail.screenshots.map((image) => (
                <div key={image.src} className="surface-card overflow-hidden">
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
      </main>
      <Footer />
    </>
  );
}
