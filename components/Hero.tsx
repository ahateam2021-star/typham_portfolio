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
    <section id="top" className="hero-bg min-h-[94vh] pt-16">
      <div className="section-shell hero-shell relative z-10 grid min-h-[calc(94vh-64px)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_500px] xl:gap-16">
        <div className="w-full min-w-0 max-w-5xl py-12 md:py-16">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase text-[#d8d8d8]">
            <span className="size-2 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.45)]" />
            Available for workflow builds
          </div>
          <p className="mt-6 text-xs font-semibold uppercase leading-tight text-[#b8b8b8]">
            Automation engineer / internal tools builder
          </p>
          <h1 className="display-title mt-5 max-w-[13ch]">I turn messy operations into automated systems.</h1>
          <p className="body-lead mt-7 max-w-[40ch]">
            I build practical workflows, data pipelines, dashboards, and internal tools that reduce manual work
            and make business operations easier to manage.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#systems" className="pill-primary">
              View Systems
            </a>
            <a href="#contact" className="pill-secondary">
              Contact Me
            </a>
          </div>
        </div>

        <aside className="hero-console surface-card is-visible w-full max-w-[500px] p-3 shadow-2xl shadow-black/45 lg:justify-self-end" aria-label="Portfolio highlights">
          <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-3">
            <div>
              <p className="text-xs font-semibold uppercase text-[#999999]">Operations OS</p>
              <h2 className="mt-2 text-[22px] font-semibold leading-tight">Workflow command layer</h2>
            </div>
            <span className="rounded-full border border-white/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-black">
              Active
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[14px] border border-white/10 bg-[#0d0d0d]/88 p-2.5">
                <p className="text-lg font-semibold leading-tight">{stat.value}</p>
                <p className="mt-1.5 text-xs leading-5 text-[#999999]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-[18px] border border-white/10 bg-[#0d0d0d]/88 p-3">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold">Automation blueprint</p>
              <p className="rounded-full border border-white/10 px-2.5 py-1 text-xs font-semibold text-[#999999]">
                3-part system
              </p>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {workflowSteps.map((step, index) => (
                <div key={step.title} className="relative rounded-[14px] border border-white/10 bg-white/[0.035] p-2.5">
                  {index < workflowSteps.length - 1 ? (
                    <span className="absolute right-[-11px] top-1/2 z-10 h-px w-5 bg-white/20" />
                  ) : null}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase text-[#777777]">{step.label}</span>
                    <span className="size-2 rounded-full bg-white/70" />
                  </div>
                  <p className="mt-3 text-base font-semibold leading-tight">{step.title}</p>
                  <p className="mt-1.5 min-h-10 text-xs leading-5 text-[#a8a8a8]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-4 rounded-[18px] border border-white/10 bg-[#0d0d0d]/88 p-2.5 text-sm leading-6 text-[#b8b8b8]">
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
        </aside>
      </div>
    </section>
  );
}
