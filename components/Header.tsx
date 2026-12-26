"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui";
import { Wordmark } from "@/components/Wordmark";
import { navItems } from "@/data/site-content";

const homeSectionIds = ["services", "tools", "automation", "systems", "wordpress-websites", "process", "contact"];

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
      return !href.startsWith("/#") && pathname.startsWith(href);
    }

    return href === `/${activeSection}` || href === `/#${activeSection}`;
  };

  const closeMenu = () => setIsMenuOpen(false);

  // The contact section has its own orange button, so the header steps back there.
  const isAtContact = pathname === "/" && activeSection === "contact";

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 bg-canvas">
      <div className="shell flex h-[72px] items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={closeMenu} className="inline-flex min-h-11 items-center justify-self-start" aria-label="Typhm home">
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "true" : undefined}
              className={`inline-flex min-h-11 items-center border-b-2 transition-colors hover:border-ink ${
                isActive(item.href) ? "border-ink" : "border-transparent"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <Link
            href="/#contact"
            onClick={closeMenu}
            className={`cta transition-opacity ${isAtContact ? "pointer-events-none invisible opacity-0" : ""}`}
          >
            Start a project
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((current) => !current)}
            className="-mr-2 grid size-11 place-items-center rounded-full lg:hidden"
          >
            <svg viewBox="0 0 20 20" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              {isMenuOpen ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 7h14M3 13h14" />}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <nav id="mobile-menu" aria-label="Mobile" className="shell h-[calc(100dvh-72px)] overflow-y-auto bg-canvas pb-6 pt-4 lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="flex min-h-18 items-center justify-between border-b border-mist text-[32px] font-medium tracking-[-0.02em]"
            >
              {item.label}
              <Arrow className="size-5" />
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
