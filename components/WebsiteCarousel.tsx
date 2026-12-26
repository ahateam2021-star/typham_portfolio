"use client";

import { useEffect, useRef, useState } from "react";
import { WebsiteCard } from "@/components/WebsiteCard";
import { Arrow } from "@/components/ui";
import type { Project } from "@/data/site-content";

export function WebsiteCarousel({ projects }: { projects: Project[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ atEnd: false, atStart: true });

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      setEdges({ atEnd: track.scrollLeft >= max - 4, atStart: track.scrollLeft <= 4 });
    };

    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;

    if (track && card) {
      const step = card.getBoundingClientRect().width + 24;
      track.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  };

  const buttons = [
    { direction: -1, icon: "left", isDisabled: edges.atStart, label: "Previous websites", side: "left-0 md:-left-5" },
    { direction: 1, icon: "right", isDisabled: edges.atEnd, label: "Next websites", side: "right-0 md:-right-5" },
  ] as const;

  return (
    <div className="relative">
      <ul
        ref={trackRef}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:-mx-1 md:scroll-px-1 md:px-1 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project) => (
          <li key={project.title} className="w-[82%] shrink-0 snap-start pt-1 sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]">
            <WebsiteCard project={project} />
          </li>
        ))}
      </ul>
      {/* Phones swipe. Larger screens also get arrows, centered on the pictures. */}
      <div className="hidden sm:block">
        {buttons.map((button) => (
          <button
            key={button.label}
            type="button"
            aria-label={button.label}
            aria-disabled={button.isDisabled}
            tabIndex={button.isDisabled ? -1 : undefined}
            onClick={() => move(button.direction)}
            className={`absolute top-[calc(50%-58px)] grid size-11 place-items-center rounded-full border border-mist bg-canvas transition hover:border-ink aria-disabled:pointer-events-none aria-disabled:opacity-0 ${button.side}`}
          >
            <Arrow direction={button.icon} className="size-4" />
          </button>
        ))}
      </div>
    </div>
  );
}
