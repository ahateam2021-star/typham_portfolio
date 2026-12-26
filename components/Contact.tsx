import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { contactInfo } from "@/data/site-content";

export function Contact() {
  return (
    <section id="contact" className="section">
      <Image
        src="/assets/visuals/ordered.webp"
        alt="Orange dots leaving the last chrome ring in even rows"
        width={1920}
        height={800}
        className="mx-auto h-[260px] w-full max-w-[1920px] object-cover object-[30%_50%] mix-blend-multiply sm:h-auto"
      />
      <div className="shell mt-10 grid gap-12 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div className="flex flex-col">
          <h2 className="display display-md">Tell me what slows your team down</h2>
          <div className="mt-10 flex items-start gap-4 lg:mt-auto lg:pt-16">
            <Image src="/assets/portraits/me-thumb.png" alt="" width={64} height={64} className="size-16 shrink-0 rounded-full bg-ash object-cover p-1" />
            <div>
              <p className="text-[18px] font-medium">Ty Pham</p>
              <p className="text-smoke">Automation and internal tools developer</p>
              <a href={`mailto:${contactInfo.email}`} className="text-link mt-2 flex min-h-11 w-fit items-center break-all">
                {contactInfo.email}
              </a>
              <a href={contactInfo.phoneHref} className="text-link flex min-h-11 w-fit items-center tabular-nums">
                {contactInfo.phoneLabel}
              </a>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
