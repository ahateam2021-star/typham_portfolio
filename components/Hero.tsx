import Image from "next/image";
import { stats } from "@/data/site-content";

const workflowSteps = [
  {
    label: "01",
    title: "Map",
    description: "Inputs, owners, rules",
  },
  {
    label: "02",
    title: "Structure",
    description: "Clean fields and logic",
  },
  {
    label: "03",
    title: "Automate",
    description: "Handoff and reporting",
  },
];

export function Hero() {
  return (
    <section id="top" className="hero-bg min-h-screen pt-[72px]">
      <div className="section-shell hero-shell relative z-10 grid min-h-[calc(100vh-72px)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_520px] xl:gap-16">
        <div className="w-full min-w-0 max-w-5xl py-10 md:py-16">
          <div className="meta-pill">
            <span className="size-2 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.55)]" />
            Available for workflow builds
          </div>
          <p className="mt-7 text-xs font-black uppercase leading-tight text-[#babcd9]">
            Automation engineer / internal tools builder
          </p>
          <h1 className="display-title mt-5 max-w-[12ch]">Automated systems for ecommerce teams.</h1>
          <p className="body-lead mt-7 max-w-[42ch] text-white">
            I turn messy spreadsheets, WordPress stores, reports, APIs, and daily handoffs into clearer workflows,
            dashboards, and internal tools.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#systems" className="pill-primary">
              View Systems
            </a>
            <a href="#contact" className="pill-secondary">
              Contact Me
            </a>
          </div>

          <div className="mt-8 grid max-w-2xl grid-cols-2 gap-3 text-sm text-[#babcd9] sm:grid-cols-4">
            {["N8N", "Sheets", "Apps Script", "Next.js"].map((item) => (
              <span key={item} className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-2 text-center font-bold">
                {item}
              </span>
            ))}
          </div>
        </div>

        <aside className="hero-console stage-card is-visible w-full max-w-[520px] p-3 lg:justify-self-end" aria-label="Portfolio highlights">
          <div className="browser-bar rounded-t-[24px]">
            <span className="browser-dot bg-[#de2761]" />
            <span className="browser-dot bg-[#fda220]" />
            <span className="browser-dot bg-[#57f287]" />
            <span className="ml-auto text-xs font-black uppercase text-[#99aab5]">Operations command</span>
          </div>

          <div className="p-3">
            <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs font-black uppercase text-[#babcd9]">Operations OS</p>
              <h2 className="mt-2 text-[24px] font-black uppercase leading-none">Workflow command layer</h2>
            </div>
            <span className="rounded-full border border-white bg-white px-3.5 py-1.5 text-xs font-black uppercase text-black">
              Active
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[16px] border border-white/10 bg-[#050612]/70 p-3">
                <p className="text-xl font-black leading-tight">{stat.value}</p>
                <p className="mt-1.5 text-xs leading-5 text-[#babcd9]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-[20px] border border-white/10 bg-[#050612]/70 p-3">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-black uppercase">Automation blueprint</p>
              <p className="rounded-full border border-white/10 px-2.5 py-1 text-xs font-bold text-[#babcd9]">
                3-part system
              </p>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {workflowSteps.map((step, index) => (
                <div key={step.title} className="relative rounded-[16px] border border-white/10 bg-white/[0.045] p-2.5">
                  {index < workflowSteps.length - 1 ? (
                    <span className="absolute right-[-11px] top-1/2 z-10 h-px w-5 bg-white/20" />
                  ) : null}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black uppercase text-[#99aab5]">{step.label}</span>
                    <span className="size-2 rounded-full bg-[#5865f2]" />
                  </div>
                  <p className="mt-3 text-base font-black leading-tight">{step.title}</p>
                  <p className="mt-1.5 min-h-10 text-xs leading-5 text-[#babcd9]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-4 rounded-[20px] border border-white/10 bg-[#050612]/70 p-3 text-sm leading-6 text-[#babcd9]">
            <Image
              src="/assets/portraits/me-thumb.png"
              alt="Typhm avatar"
              width={54}
              height={54}
              className="size-[50px] rounded-full border border-white/10 bg-white object-cover"
            />
            <p className="max-w-[28ch] sm:max-w-md">
              I work across operations, data, automation, APIs, and AI-assisted development.
            </p>
          </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
