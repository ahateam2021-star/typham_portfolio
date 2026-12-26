"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/data/site-content";

const homeSectionIds = ["services", "solutions", "systems", "process", "wordpress-websites", "design", "contact"];

export function Header() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          } else {
            setActiveSection((current) => (current === entry.target.id ? null : current));
          }
        });
      },
      // A thin band near the top third of the screen decides which section is current.
      { rootMargin: "-32% 0px -67% 0px" },
    );

    homeSectionIds.forEach((id) => {
      const section = document.getElementById(id);

      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen]);

  const isActive = (href: string) => {
    if (pathname !== "/") {
      return href.startsWith("/wordpress") && pathname.startsWith(href);
    }

    return href === "/wordpress-websites" ? activeSection === "wordpress-websites" : href === `/#${activeSection}`;
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050612]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-5 md:px-7">
        <Link href="/" onClick={closeMenu} className="flex items-center gap-3" aria-label="Typhm home">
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

        <nav className="hidden items-center gap-1 text-sm font-semibold lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "true" : undefined}
              className={`rounded-full px-4 py-2 transition-colors hover:bg-white/[0.06] hover:text-white ${
                isActive(item.href) ? "bg-white/10 text-white" : "text-[#babcd9]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#contact" onClick={closeMenu} className="pill-primary min-h-11 whitespace-nowrap px-4 sm:px-5">
            Get in touch
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((current) => !current)}
            className="grid size-11 place-items-center rounded-full border border-white/20 bg-white/[0.06] lg:hidden"
          >
            <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {isMenuOpen ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 7h14M3 13h14" />}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-white/10 bg-[#050612] px-5 pb-6 pt-2 lg:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="flex min-h-14 items-center justify-between border-b border-white/10 text-lg font-bold text-white"
            >
              {item.label}
              <span aria-hidden="true" className="text-[#babcd9]">
                →
              </span>
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
