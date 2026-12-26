import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/BackLink";
import { ContactPrompt } from "@/components/ContactPrompt";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageNeighbors } from "@/components/PageNeighbors";
import { ToolScreens } from "@/components/ToolScreens";
import { Badges } from "@/components/ui";
import { toolDetails } from "@/data/tool-details";
import { tools } from "@/data/tools";
import type { Tool } from "@/data/tools";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = tools.find((item) => item.id === slug);

  return {
    title: `${tool?.title ?? "Custom tool"} | Typhm Portfolio`,
    description: tool?.summary,
  };
}

export default async function ToolPage({ params }: PageProps) {
  const { slug } = await params;
  const index = tools.findIndex((item) => item.id === slug);
  const tool = tools[index];
  const detail = toolDetails[slug];

  if (!tool || !detail) {
    notFound();
  }

  const toNeighbor = (item?: Tool) => (item ? { href: `/tools/${item.id}`, title: item.title } : undefined);

  return (
    <>
      <Header />
      <main id="main">
        <section className="shell pt-24 md:pt-28">
          <BackLink href="/tools">All tools</BackLink>
          <div className="mt-8 grid items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <h1 className="display display-md">{tool.title}</h1>
            <div>
              <p className="text-[21px] leading-snug">{tool.summary}</p>
              <Badges items={[tool.type, ...tool.tags.filter((tag) => tag.toLowerCase() !== tool.type.toLowerCase())]} className="mt-6" />
            </div>
          </div>
        </section>

        <section className="shell pt-14 md:pt-16" aria-label="Screens">
          <ToolScreens screens={detail.screens} />
        </section>

        <section className="shell section">
          <dl className="grid gap-6 md:grid-cols-2">
            <div className="rounded-card border border-mist p-6 md:p-8">
              <dt className="title">Before</dt>
              <dd className="lead mt-4 max-w-[46ch]">{tool.problem}</dd>
            </div>
            <div className="rounded-card bg-smoke p-6 text-canvas md:p-8">
              <dt className="title">Now</dt>
              <dd className="lead mt-4 max-w-[46ch] !text-canvas">{detail.outcome}</dd>
            </div>
          </dl>
        </section>

        <section className="shell section">
          <h2 className="headline">How it works</h2>
          <ol className={`mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 ${detail.steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {detail.steps.map((step, stepIndex) => (
              <li key={step.title} className="border-t border-ink pt-5">
                <h3 className="flex items-baseline justify-between gap-3 text-[18px] font-medium">
                  {step.title}
                  <span aria-hidden="true">({stepIndex + 1})</span>
                </h3>
                <p className="mt-2 max-w-[36ch] text-smoke">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="shell section grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="headline">Key features</h2>
          <div>
            <dl className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
              {detail.features.map((feature) => (
                <div key={feature.title}>
                  <dt className="text-[18px] font-medium">{feature.title}</dt>
                  <dd className="mt-1 max-w-[40ch] text-smoke">{feature.description}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12 border-t border-mist pt-6">
              <h3 className="text-[18px] font-medium">Good to know</h3>
              {[...detail.safeguards, ...(tool.credit ? [tool.credit] : [])].map((note) => (
                <p key={note} className="mt-2 max-w-[68ch] text-smoke">
                  {note}
                </p>
              ))}
            </div>
          </div>
        </section>

        <PageNeighbors label="More tools" previous={toNeighbor(tools[index - 1])} next={toNeighbor(tools[index + 1])} />
        <ContactPrompt title="Which task takes your team too long?" />
      </main>
      <Footer />
    </>
  );
}
