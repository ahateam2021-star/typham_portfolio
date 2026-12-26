import Image from "next/image";
import Link from "next/link";
import { contactInfo, navItems } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050612]/70">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:px-7">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-white">
              <Image src="/assets/brand/typhm-icon-black.png" alt="" width={22} height={22} className="size-5" />
            </span>
            <p className="text-lg font-black uppercase">typhm.</p>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-[#babcd9]">
            AI-assisted internal and external tools, workflow automation, and websites for growing businesses.
          </p>
        </div>

        <nav className="grid gap-3 text-sm text-[#babcd9]" aria-label="Footer">
          <p className="font-bold text-white">Explore</p>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="w-fit hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="grid content-start gap-3 text-sm text-[#babcd9]">
          <p className="font-bold text-white">Contact</p>
          <a href={`mailto:${contactInfo.email}`} className="break-all hover:text-white">
            {contactInfo.email}
          </a>
          <a href={contactInfo.phoneHref} className="hover:text-white">
            {contactInfo.phoneLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
