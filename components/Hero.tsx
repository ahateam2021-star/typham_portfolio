import Image from "next/image";
import { stats } from "@/data/site-content";

export function Hero() {
  return (
    <section id="top" className="hero-bg min-h-screen pt-16">
      <div className="section-shell flex min-h-[calc(100vh-64px)] items-center">
        <div className="w-full min-w-0 max-w-4xl py-16">
          <p className="eyebrow mb-6">WordPress developer and automation specialist</p>
          <h1 className="display-title max-w-[12ch] sm:max-w-4xl">
            I create WordPress websites and automate business workflows.
          </h1>
          <p className="body-lead mt-7 max-w-[36ch]">
            I help ecommerce teams and small businesses launch practical websites, design campaign visuals, and connect
            their daily operations with Make.com, Google Sheets, and AppSheet.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="pill-primary">
              View Work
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
              Nice to meet you. I build with a designer&apos;s eye and an operator&apos;s mindset.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
