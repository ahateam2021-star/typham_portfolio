import Image from "next/image";
import { services } from "@/data/site-content";

const contactServices = services.map((service) => service.title);

export function Contact() {
  return (
    <section id="contact" className="section-shell">
      <div className="surface-card overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden border-b border-[#262626] bg-[#090909] p-6 lg:min-h-full lg:border-b-0 lg:border-r">
            <div className="absolute inset-6 rounded-[28px] border border-[#1c1c1c]" />
            <div className="relative z-10 aspect-square w-full max-w-[360px] overflow-hidden rounded-full border border-[#262626] bg-[#141414] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
              <Image
                src="/assets/portraits/about-me-poster.webp"
                alt="Ty Pham portrait"
                fill
                sizes="(min-width: 1024px) 360px, 72vw"
                className="object-cover object-center"
                priority={false}
              />
            </div>
          </div>

          <div className="p-5 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Contact ID</p>
                <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight md:text-[42px]">
                  Work with me to clean up your daily operations.
                </h2>
              </div>
              <span className="rounded-full border border-[#262626] px-4 py-2 text-xs font-semibold uppercase text-[#999999]">
                Available
              </span>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-7 text-[#cfcfcf]">
              If your business depends on spreadsheets, WordPress stores, manual order work, or repeated reporting
              tasks, contact me and I can help turn that process into a clearer system.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a
                href="tel:+84942192416"
                className="rounded-[16px] border border-[#262626] bg-[#090909] p-4 transition hover:border-[#0099ff]"
              >
                <span className="block text-xs font-semibold uppercase text-[#777777]">Phone</span>
                <span className="mt-2 block text-lg font-semibold text-white">(+84) 942192416</span>
              </a>
              <a
                href="mailto:thanhy0208@gmail.com?subject=Service%20inquiry%20from%20portfolio"
                className="rounded-[16px] border border-[#262626] bg-[#090909] p-4 transition hover:border-[#0099ff]"
              >
                <span className="block text-xs font-semibold uppercase text-[#777777]">Gmail</span>
                <span className="mt-2 block break-all text-lg font-semibold text-white">thanhy0208@gmail.com</span>
              </a>
            </div>

            <div className="mt-7 border-t border-[#262626] pt-6">
              <p className="text-xs font-semibold uppercase text-[#777777]">Services</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {contactServices.map((service) => (
                  <span
                    key={service}
                    className="inline-flex items-center rounded-full border border-[#2b2b2b] bg-[#090909] px-4 py-2 text-sm font-semibold text-[#d8d8d8]"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="pill-primary" href="mailto:thanhy0208@gmail.com?subject=Service%20inquiry%20from%20portfolio">
                Email Me
              </a>
              <a className="pill-secondary" href="tel:+84942192416">
                Call Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
