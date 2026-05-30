import Image from "next/image";
import { stats } from "@/data/site-content";

export function Hero() {
  return (
    <section id="top" className="hero-bg min-h-[92vh] pt-16">
      <div className="section-shell grid min-h-[calc(92vh-64px)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="w-full min-w-0 max-w-5xl py-14">
          <p className="eyebrow mb-6">Automation engineer / internal tools builder</p>
          <h1 className="display-title max-w-[13ch]">I turn messy operations into automated systems.</h1>
          <p className="body-lead mt-7 max-w-[38ch]">
            I build practical workflows, data pipelines, dashboards, and internal tools that reduce manual work
            and make business operations easier to manage.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="pill-primary">
              View Systems
            </a>
            <a href="#contact" className="pill-secondary">
              Contact Me
            </a>
          </div>
        </div>

        <aside className="grid gap-3 lg:justify-self-end" aria-label="Portfolio highlights">
          {stats.map((stat) => (
            <div key={stat.label} className="surface-card p-5">
              <p className="text-4xl font-semibold">{stat.value}</p>
              <p className="mt-2 text-base leading-6 text-[#999999]">{stat.label}</p>
            </div>
          ))}

          <div className="surface-card flex items-center gap-4 p-5 text-base leading-6 text-[#999999]">
            <Image
              src="/assets/portraits/me-thumb.png"
              alt="Typhm avatar"
              width={54}
              height={54}
              className="size-[54px] rounded-full border border-white/10 bg-white object-cover"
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
