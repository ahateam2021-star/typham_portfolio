import Image from "next/image";
import { navItems } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a]">
      <div className="mx-auto flex max-w-[1199px] flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-[30px]">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-white">
            <Image src="/assets/brand/typhm-icon-black.png" alt="" width={22} height={22} className="size-5" />
          </span>
          <div>
            <p className="font-semibold">typhm.</p>
            <p className="text-sm text-[#999999]">Automation, internal systems, and AI-assisted workflow tools.</p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-5 text-sm text-[#999999]" aria-label="Footer">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
