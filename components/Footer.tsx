import Image from "next/image";
import { navItems } from "@/data/site-content";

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
            Automation, internal systems, ecommerce support, and AI-assisted workflow tools for operations-heavy
            businesses.
          </p>
        </div>

        <nav className="grid gap-3 text-sm font-bold text-[#babcd9]" aria-label="Footer">
          <p className="text-xs font-black uppercase text-white">Navigation</p>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="grid content-start gap-3 text-sm font-bold text-[#babcd9]">
          <p className="text-xs font-black uppercase text-white">Contact</p>
          <a href="mailto:thanhy0208@gmail.com?subject=Service%20inquiry%20from%20portfolio" className="break-all hover:text-white">
            thanhy0208@gmail.com
          </a>
          <a href="tel:+84942192416" className="hover:text-white">
            (+84) 942192416
          </a>
        </div>
      </div>
    </footer>
  );
}
