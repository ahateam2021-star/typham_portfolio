import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { contactInfo } from "@/data/site-content";

export function Contact() {
  return (
    <section id="contact" className="section-shell">
      <div className="stage-card grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
        <div className="order-last flex flex-col border-t border-white/10 bg-[#050612]/50 lg:order-none lg:border-r lg:border-t-0">
          <div className="relative min-h-[300px] flex-1 overflow-hidden sm:min-h-[380px]">
            <Image
              src="/assets/portraits/about-me-poster.webp"
              alt="Ty Pham in a blue jersey in front of a typhm. backdrop"
              fill
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-xl font-extrabold">Ty Pham</p>
            <p className="mt-2 leading-7 text-[#babcd9]">
              I combine operations knowledge, automation, and AI-assisted development to build practical tools for
              businesses.
            </p>
            <div className="mt-5 grid justify-items-start gap-1 text-sm font-semibold">
              <a href={`mailto:${contactInfo.email}`} className="inline-flex min-h-11 items-center break-all underline decoration-white/30 underline-offset-4 hover:decoration-[#00b0f4]">
                {contactInfo.email}
              </a>
              <a href={contactInfo.phoneHref} className="inline-flex min-h-11 items-center underline decoration-white/30 underline-offset-4 hover:decoration-[#00b0f4]">
                {contactInfo.phoneLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:p-12">
          <h2 className="section-title">Discuss your project</h2>
          <p className="body-lead mt-5 max-w-[56ch]">
            Select the services you need and describe your current process. A detailed brief is not required.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
