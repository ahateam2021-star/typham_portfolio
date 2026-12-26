import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactPrompt } from "@/components/ContactPrompt";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ToolScreens } from "@/components/ToolScreens";
import { toolDetails } from "@/data/tool-details";
import { tools } from "@/data/tools";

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

  const neighbors = [
    { label: "Previous", item: tools[index - 1] },
    { label: "Next", item: tools[index + 1] },
  ];

  return (
    <>
      <Header />
      <main id="main">
        <section className="section-shell pb-10 pt-28 md:pb-12 md:pt-32">
          <Link
            href="/tools"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#babcd9] transition-colors hover:text-white"
          >
            <span aria-hidden="true">←</span>
            All tools
          </Link>

          <div className="mt-4 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              {/* Smaller than other page titles, so long product names do not break. */}
              <h1 className="section-title !text-[clamp(26px,7vw,44px)] lg:!text-[clamp(32px,3.2vw,44px)]">{tool.title}</h1>
              <p className="mt-5 max-w-[56ch] text-lg leading-8 text-[#f6f6f6]">{tool.summary}</p>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6">
                {[
                  { label: "Type", value: tool.type },
                  { label: "Purpose", value: tool.group },
                  { label: "Built with", value: tool.tags.join(", ") },
                ].map((fact) => (
                  <div key={fact.label} className="last:col-span-2">
                    <dt className="text-sm text-[#babcd9]">{fact.label}</dt>
                    <dd className="mt-1 font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-white/12 bg-[#2c2f33]">
              <Image src={tool.image} alt={tool.imageAlt} fill sizes="(max-width: 1024px) 100vw, 620px" className="object-cover" priority />
            </div>
          </div>
        </section>

        <section className="section-shell py-10 md:py-12">
          <div className="grid gap-8 border-t border-white/15 pt-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
            <div>
              <h2 className="card-title">Overview</h2>
              <p className="mt-4 max-w-[64ch] text-lg leading-8 text-[#f6f6f6]">{detail.overview}</p>
            </div>
            <dl className="grid content-start gap-6">
              <div>
                <dt className="text-sm font-semibold text-[#babcd9]">Challenge</dt>
                <dd className="mt-1.5 leading-7 text-[#babcd9]">{tool.problem}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#57f287]">Outcome</dt>
                <dd className="mt-1.5 font-semibold leading-7 text-white">{detail.outcome}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="section-shell py-10 md:py-12">
          <h2 className="card-title">See it in use</h2>
          <p className="mb-8 mt-3 text-[#babcd9]">Select a screen to learn what it does. All screens show sample data.</p>
          <ToolScreens screens={detail.screens} />
        </section>

        <section className="section-shell py-10 md:py-12">
          <h2 className="card-title mb-8">How it works</h2>
          <ol className={`grid gap-8 sm:grid-cols-2 lg:gap-8 ${detail.steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {detail.steps.map((step, stepIndex) => (
              <li key={step.title} className="grid grid-cols-[44px_1fr] gap-x-5 sm:block">
                <div className="flex items-start gap-4 sm:items-center" aria-hidden="true">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white font-bold text-black">
                    {stepIndex + 1}
                  </span>
                  <span className="hidden h-px flex-1 bg-white/20 sm:block" />
                </div>
                <div>
                  <h3 className="mt-2 text-xl font-extrabold leading-tight sm:mt-5">{step.title}</h3>
                  <p className="mt-2 leading-7 text-[#babcd9]">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section-shell py-10 md:py-12">
          <div className="stage-card p-6 sm:p-8 lg:p-10">
            <h2 className="card-title">Key features</h2>
            <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {detail.features.map((feature) => (
                <div key={feature.title} className="border-t border-white/12 pt-5">
                  <dt className="text-lg font-bold">{feature.title}</dt>
                  <dd className="mt-1.5 leading-7 text-[#babcd9]">{feature.description}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-10 text-lg font-bold">Good to know</h3>
            <ul className="mt-3 grid gap-3 text-[#f6f6f6]">
              {detail.safeguards.map((note) => (
                <li key={note} className="flex gap-3">
                  <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-[#57f287]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 10.5l4 4 8-9" />
                  </svg>
                  {note}
                </li>
              ))}
            </ul>
            {tool.credit ? <p className="mt-6 text-sm leading-6 text-[#babcd9]">{tool.credit}</p> : null}
          </div>
        </section>

        <nav className="section-shell py-10 md:py-12" aria-label="More tools">
          <div className="grid gap-4 sm:grid-cols-2">
            {neighbors.map(({ label, item }) =>
              item ? (
                <Link
                  key={label}
                  href={`/tools/${item.id}`}
                  className={`flex items-center gap-4 rounded-[24px] border border-white/12 bg-[#171924] p-4 transition-colors hover:border-[#00b0f4] ${
                    label === "Next" ? "sm:col-start-2" : ""
                  }`}
                >
                  <span className="relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl bg-[#2c2f33]">
                    <Image src={item.image} alt="" fill sizes="112px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block text-sm text-[#babcd9]">{label}</span>
                    <span className="mt-1 block text-lg font-extrabold leading-tight">{item.title}</span>
                  </span>
                </Link>
              ) : null,
            )}
          </div>
        </nav>

        <ContactPrompt
          title="Need a tool for your team?"
          description="Describe the task that takes the most time. I will suggest a practical way to simplify or automate it."
        />
      </main>
      <Footer />
    </>
  );
}
