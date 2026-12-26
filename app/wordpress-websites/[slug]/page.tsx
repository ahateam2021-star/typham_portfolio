import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactPrompt } from "@/components/ContactPrompt";
import { ExpandableCapture } from "@/components/ExpandableCapture";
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
    "A WordPress website project recreated from the original portfolio detail page with local imagery and project context.";

  const facts = [
    { label: "Type", value: project?.category ?? "WordPress website" },
    { label: "Created", value: detail.createdDate },
    { label: "Theme", value: detail.theme ?? "WordPress" },
    { label: "Tools", value: detail.tools?.join(", ") ?? "WordPress" },
  ];

  return (
    <>
      <Header />
      <main id="main">
        <section className="section-shell pb-10 pt-28 md:pb-12 md:pt-32">
          <Link
            href="/wordpress-websites"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#babcd9] transition-colors hover:text-white"
          >
            <span aria-hidden="true">←</span>
            All websites
          </Link>

          <div className="mt-4 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              {/* Smaller than other page titles, so long store names stay on one line. */}
              <h1 className="section-title !text-[clamp(22px,7vw,44px)] lg:!text-[clamp(32px,3.2vw,44px)]">{detail.title}</h1>
              <p className="mt-5 max-w-[60ch] leading-7 text-[#f6f6f6]">{projectDescription}</p>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-sm text-[#babcd9]">{fact.label}</dt>
                    <dd className="mt-1 font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {project ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-white/12 bg-[#2c2f33]">
                <Image
                  src={project.image}
                  alt={`${detail.title} website screens`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                  priority
                />
              </div>
            ) : null}
          </div>
        </section>

        {detail.galleryImages.length ? (
          <section className="section-shell py-10 md:py-12">
            <h2 className="card-title mb-6">{detail.galleryTitle ?? "Homepage slider"}</h2>
            <ProjectImageSlider images={detail.galleryImages} />
          </section>
        ) : null}

        {detail.showcaseSections?.map((section) => (
          <section key={section.title} className="section-shell py-10 md:py-12">
            <h2 className="card-title mb-6">{section.title.replace(" (Homepage)", "")}</h2>
            <ExpandableCapture image={section.image} />
          </section>
        ))}

        {detail.screenshots.length ? (
          <section className="section-shell py-10 md:py-12">
            <h2 className="card-title mb-6">Full page design</h2>
            <div className="grid gap-8">
              {detail.screenshots.map((image) => (
                <ExpandableCapture key={image.src} image={image} />
              ))}
            </div>
          </section>
        ) : null}

        {previousProject || nextProject ? (
          <nav className="section-shell py-10 md:py-12" aria-label="More websites">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Previous", item: previousProject },
                { label: "Next", item: nextProject },
              ].map(({ label, item }) => {
                const image = wordpressProjects.find((entry) => entry.title === item?.title)?.image;

                return item ? (
                  <Link
                    key={label}
                    href={`/wordpress-websites/${item.slug}`}
                    className={`flex items-center gap-4 rounded-[24px] border border-white/12 bg-[#171924] p-4 transition-colors hover:border-[#00b0f4] ${
                      label === "Next" ? "sm:col-start-2" : ""
                    }`}
                  >
                    {image ? (
                      <span className="relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl bg-[#2c2f33]">
                        <Image src={image} alt="" fill sizes="112px" className="object-cover" />
                      </span>
                    ) : null}
                    <span>
                      <span className="block text-sm text-[#babcd9]">{label}</span>
                      <span className="mt-1 block text-lg font-extrabold leading-tight">{item.title}</span>
                    </span>
                  </Link>
                ) : null;
              })}
            </div>
          </nav>
        ) : null}
        <ContactPrompt />
      </main>
      <Footer />
    </>
  );
}
