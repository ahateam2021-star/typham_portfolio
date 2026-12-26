"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      return;
    }

    // Only animate what starts below the fold, so nothing on screen flashes after load.
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".surface-card, .stage-card, .reveal"),
    ).filter((element) => element.getBoundingClientRect().top > window.innerHeight * 0.92);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -8%",
        threshold: 0.04,
      },
    );

    elements.forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${(index % 3) * 60}ms`);
      element.classList.add("scroll-reveal");
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.add("is-visible"));
    };
  }, [pathname]);

  return null;
}
