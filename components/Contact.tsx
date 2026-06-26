import Image from "next/image";

export function Contact() {
  return (
    <section id="contact" className="section-shell">
      <div className="stage-card overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden border-b border-white/10 bg-[#050612]/46 p-6 lg:min-h-full lg:border-b-0 lg:border-r">
            <div className="absolute inset-6 rounded-[28px] border border-white/10" />
            <div className="relative z-10 aspect-square w-full max-w-[360px] overflow-hidden rounded-full border border-white/15 bg-[#23272a]">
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

          <div className="p-6 md:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Contact ID</p>
                <h2 className="mt-4 max-w-2xl text-4xl font-black uppercase leading-none md:text-[54px]">
                  Work with me to clean up your daily operations.
                </h2>
              </div>
              <span className="meta-pill">
                Available
              </span>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-7 text-[#f6f6f6]">
              If your business depends on spreadsheets, WordPress stores, manual order work, or repeated reporting
              tasks, contact me and I can help turn that process into a clearer system.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a
                href="tel:+84942192416"
                className="rounded-[20px] border border-white/10 bg-[#050612]/58 p-4 transition hover:border-[#00b0f4]"
              >
                <span className="block text-xs font-black uppercase text-[#babcd9]">Phone</span>
                <span className="mt-2 block text-lg font-black text-white">(+84) 942192416</span>
              </a>
              <a
                href="mailto:thanhy0208@gmail.com?subject=Service%20inquiry%20from%20portfolio"
                className="rounded-[20px] border border-white/10 bg-[#050612]/58 p-4 transition hover:border-[#00b0f4]"
              >
                <span className="block text-xs font-black uppercase text-[#babcd9]">Gmail</span>
                <span className="mt-2 block break-all text-lg font-black text-white">thanhy0208@gmail.com</span>
              </a>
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
