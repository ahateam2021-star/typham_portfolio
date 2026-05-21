import Image from "next/image";
import { stats } from "@/data/site-content";

export function Hero() {
  return (
    <section id="top" className="hero-bg min-h-screen pt-16">
      <div className="section-shell flex min-h-[calc(100vh-64px)] items-center">
        <div className="w-full min-w-0 max-w-4xl py-16">
          <p className="eyebrow mb-6">Automation engineer / internal tools builder</p>
          <h1 className="display-title max-w-[12ch] sm:max-w-4xl">
            I turn messy operations into automated systems.
          </h1>
          <p className="body-lead mt-7 max-w-[36ch]">
            I build practical workflows, data pipelines, dashboards, and low-code internal tools that reduce manual work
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

          <div className="mt-12 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="surface-card p-5">
                <p className="text-3xl font-semibold">{stat.value}</p>
                <p className="mt-2 text-sm leading-5 text-[#999999]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm text-[#999999]">
            <Image
              src="/assets/portraits/me-thumb.png"
              alt="Typhm avatar"
              width={54}
              height={54}
              className="size-[54px] rounded-full border border-white/10 bg-white object-cover"
            />
            <p className="max-w-[28ch] sm:max-w-md">
              I work across operations, data, automation, low-code platforms, and AI-assisted development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
