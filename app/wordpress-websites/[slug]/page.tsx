import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/BackLink";
import { ContactPrompt } from "@/components/ContactPrompt";
import { ExpandableCapture } from "@/components/ExpandableCapture";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageNeighbors } from "@/components/PageNeighbors";
import { ProjectImageSlider } from "@/components/ProjectImageSlider";
import { Badges } from "@/components/ui";
import { wordpressProjects } from "@/data/site-content";
import { getWordPressProjectDetail, wordpressProjectDetails } from "@/data/wordpress-details";
import type { WordPressProjectDetail } from "@/data/wordpress-details";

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
    description: wordpressProjects.find((item) => item.title === detail.title)?.description ?? detail.description,
  };
}

export default async function WordPressProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const detail = getWordPressProjectDetail(slug);

  if (!detail) {
    notFound();
  }

  const project = wordpressProjects.find((item) => item.title === detail.title);
  const currentIndex = wordpressProjectDetails.findIndex((item) => item.slug === detail.slug);
  const previousProject = currentIndex > 0 ? wordpressProjectDetails[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < wordpressProjectDetails.length - 1
      ? wordpressProjectDetails[currentIndex + 1]
      : undefined;
  const projectDescription =
    detail.description ??
    project?.description ??
    "A WordPress website project.";

  const toNeighbor = (item?: WordPressProjectDetail) =>
    item ? { href: `/wordpress-websites/${item.slug}`, title: item.title } : undefined;
  const facts = [project?.category ?? "WordPress website", detail.createdDate, ...(detail.theme ? [`${detail.theme.replace(" theme", "")} theme`] : [])];

  return (
    <>
      <Header />
      <main id="main">
        <section className="shell pt-24 md:pt-28">
          <BackLink href="/wordpress-websites">All websites</BackLink>
          <div className="mt-8 grid items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <h1 className="display display-md">{detail.title}</h1>
            <div>
              <p className="lead">{projectDescription}</p>
              <Badges items={[...facts, ...(detail.tools ?? ["WordPress"])]} className="mt-6" />
            </div>
          </div>
        </section>

        {detail.galleryImages.length ? (
          <section className="shell pt-14 md:pt-16" aria-label={detail.galleryTitle ?? "Homepage slider"}>
            <ProjectImageSlider images={detail.galleryImages} />
          </section>
        ) : null}

        {detail.showcaseSections?.map((section) => (
          <section key={section.title} className="shell section">
            <h2 className="headline mb-8">{section.title.replace(" (Homepage)", "")}</h2>
            <ExpandableCapture image={section.image} />
          </section>
        ))}

        {detail.screenshots.length ? (
          <section className="shell section">
            <h2 className="headline mb-8">Full page design</h2>
            <div className="grid gap-8">
              {detail.screenshots.map((image) => (
                <ExpandableCapture key={image.src} image={image} />
              ))}
            </div>
          </section>
        ) : null}

        <PageNeighbors label="More websites" previous={toNeighbor(previousProject)} next={toNeighbor(nextProject)} />
        <ContactPrompt />
      </main>
      <Footer />
    </>
  );
}
