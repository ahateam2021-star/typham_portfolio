import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/data/site-content";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#090909]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1199px] items-center justify-between px-5 md:px-[30px]">
        <Link href="/" className="flex items-center gap-3" aria-label="Typhm home">
          <span className="grid size-9 place-items-center rounded-full bg-white">
            <Image
              src="/assets/brand/typhm-icon-black.png"
              alt=""
              width={22}
              height={22}
              className="size-5 object-contain"
              priority
            />
          </span>
          <span className="text-[15px] font-semibold">typhm.</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#999999] md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/#contact" className="pill-primary hidden md:inline-flex">
          Contact Me
        </Link>

        <details className="group relative md:hidden">
          <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-full bg-[#141414] text-sm font-semibold [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 mt-3 w-56 rounded-[20px] border border-[#262626] bg-[#141414] p-3 shadow-2xl">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="block rounded-full px-4 py-3 text-sm text-[#d6d6d6]">
                {item.label}
              </Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
