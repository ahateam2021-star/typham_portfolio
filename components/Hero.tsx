import Image from "next/image";
import { HeroTools } from "@/components/HeroTools";
import { proofLinks } from "@/data/site-content";
import { tools } from "@/data/tools";

const heroTools = [
  { id: "productops-studio", label: "Desktop app" },
  { id: "promptdeck", label: "Browser extension" },
  { id: "custom-product-fields", label: "Store plugin" },
  { id: "speech-api", label: "API service" },
].flatMap(({ id, label }) => {
  const tool = tools.find((item) => item.id === id);

  return tool
    ? [{ id, label, image: tool.image, imageAlt: tool.imageAlt, summary: tool.summary, title: tool.title }]
    : [];
});

export function Hero() {
  return (
    <section id="top" className="hero-bg pt-[72px]">
      <div className="section-shell hero-shell grid items-center gap-12 lg:min-h-[min(calc(100vh-72px),860px)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] xl:gap-16">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/assets/portraits/me-thumb.png"
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-full border border-white/15 bg-white object-cover"
              priority
            />
            <p className="text-sm leading-5 text-[#babcd9]">
              <span className="block font-bold text-white">Ty Pham, automation and internal tools developer</span>
              Available for new projects
            </p>
          </div>

          <h1 className="display-title mt-7">Business tools and automation, built with AI.</h1>
          <p className="body-lead mt-6 max-w-[48ch] text-[#f6f6f6]">
            I use AI tools such as Claude and Codex to create internal and external tools and automate business
            workflows. The result is less manual work and clearer information for your team.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="pill-primary">
              Discuss a project
            </a>
            <a href="#tools" className="pill-secondary">
              View selected work
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-3 gap-x-4 border-t sm:flex sm:gap-x-8 border-white/15 pt-6">
            {proofLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="group inline-flex min-h-11 flex-col gap-x-2.5 text-sm sm:flex-row sm:items-center text-[#babcd9]">
                  <span className="text-2xl font-extrabold tabular-nums text-white">{item.value}</span>
                  <span className="underline decoration-white/25 underline-offset-4 transition-colors group-hover:text-white group-hover:decoration-[#00b0f4]">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <HeroTools items={heroTools} />
      </div>
    </section>
  );
}
