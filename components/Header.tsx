import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/data/site-content";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050612]/78 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 md:px-7">
        <Link href="/" className="flex items-center gap-3" aria-label="Typhm home">
          <span className="grid size-10 place-items-center rounded-full bg-white">
            <Image
              src="/assets/brand/typhm-icon-black.png"
              alt=""
              width={22}
              height={22}
              className="size-5 object-contain"
              priority
            />
          </span>
          <span className="text-[15px] font-black uppercase text-white">typhm.</span>
        </Link>

        <nav className="hidden items-center gap-2 text-sm font-bold text-[#babcd9] md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 transition hover:bg-white/[0.06] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/#contact" className="pill-primary hidden md:inline-flex">
          Contact Me
        </Link>

        <details className="group relative md:hidden">
          <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-white/15 bg-white/[0.06] text-xs font-black uppercase text-white [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 mt-3 w-64 rounded-[24px] border border-white/15 bg-[#171924]/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="block rounded-full px-4 py-3 text-sm font-bold text-[#babcd9] hover:bg-white/[0.06] hover:text-white">
                {item.label}
              </Link>
            ))}
            <Link href="/#contact" className="pill-primary mt-3 w-full">
              Contact Me
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
