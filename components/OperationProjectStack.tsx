"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { KeyboardEvent } from "react";
import type { OperationProject } from "@/data/site-content";
import { useSwipeNavigation } from "@/components/useSwipeNavigation";

type OperationProjectStackProps = {
  projects: OperationProject[];
};

function wrapIndex(index: number, length: number) {
  return ((index % length) + length) % length;
}

export function OperationProjectStack({ projects }: OperationProjectStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [departingIndex, setDepartingIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<"next" | "previous">("next");
  const projectCount = projects.length;
  const activeProject = projects[activeIndex];

  const showPrevious = () => {
    setDepartingIndex(activeIndex);
    setSlideDirection("previous");
    setActiveIndex((current) => wrapIndex(current - 1, projectCount));
  };

  const showNext = () => {
    setDepartingIndex(activeIndex);
    setSlideDirection("next");
    setActiveIndex((current) => wrapIndex(current + 1, projectCount));
  };

  const { dragOffset, dragProgress, isDragging, swipeHandlers } = useSwipeNavigation({
    enabled: projectCount > 1,
    onNext: showNext,
    onPrevious: showPrevious,
  });

  useEffect(() => {
    if (departingIndex === null) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setDepartingIndex(null);
    }, 760);

    return () => window.clearTimeout(timeout);
  }, [departingIndex]);

  if (!activeProject) {
    return null;
  }

  const showProject = (index: number) => {
    if (index === activeIndex) {
      return;
    }

    const forwardDistance = wrapIndex(index - activeIndex, projectCount);
    const backwardDistance = wrapIndex(activeIndex - index, projectCount);
    setDepartingIndex(activeIndex);
    setSlideDirection(forwardDistance <= backwardDistance ? "next" : "previous");
    setActiveIndex(index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  };

  return (
    <section className="mt-4" aria-label="Featured systems projects">
      <div
        className="relative min-h-[570px] select-none outline-none sm:min-h-[510px] md:min-h-[400px]"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {projects.map((project, index) => {
          const stackPosition = wrapIndex(index - activeIndex, projectCount);
          const isActive = stackPosition === 0;
          const isFirstPeek = stackPosition === 1;
          const isSecondPeek = stackPosition === 2;
          const isStagedPrevious = stackPosition === projectCount - 1;
          const isDeparting = departingIndex === index && !isActive;
          const isVisible = isActive || isFirstPeek || isSecondPeek || isStagedPrevious || isDeparting;
          const activeDragX = isDragging ? dragOffset * 0.24 : 0;
          const activeScale = isDragging ? 1 - dragProgress * 0.012 : 1;
          const activeRotate = isDragging ? dragOffset * 0.004 : 0;
          const cardState = (() => {
            if (isActive) {
              return {
                opacity: 1,
                transform: `translate3d(${activeDragX}px, 0, 0) scale(${activeScale}) rotate(${activeRotate}deg)`,
                zIndex: 40,
              };
            }

            if (isDeparting) {
              return {
                opacity: slideDirection === "next" ? 0 : 0.52,
                transform:
                  slideDirection === "next"
                    ? "translate3d(-72px, -8px, 0) scale(0.982) rotate(-1.8deg)"
                    : "translate3d(0, 18px, 0) scale(0.976) rotate(0deg)",
                zIndex: slideDirection === "next" ? 45 : 30,
              };
            }

            if (isFirstPeek) {
              return {
                opacity: 0.6,
                transform: "translate3d(0, 18px, 0) scale(0.976) rotate(0deg)",
                zIndex: 30,
              };
            }

            if (isSecondPeek) {
              return {
                opacity: 0.34,
                transform: "translate3d(0, 36px, 0) scale(0.952) rotate(0deg)",
                zIndex: 20,
              };
            }

            if (isStagedPrevious) {
              return {
                opacity: slideDirection === "previous" ? 0.18 : 0,
                transform:
                  slideDirection === "previous"
                    ? "translate3d(-22px, 14px, 0) scale(0.966) rotate(-0.8deg)"
                    : "translate3d(-54px, 4px, 0) scale(0.982) rotate(-1.6deg)",
                zIndex: 15,
              };
            }

            return {
              opacity: 0,
              transform:
                slideDirection === "next"
                  ? "translate3d(0, 52px, 0) scale(0.94) rotate(0deg)"
                  : "translate3d(-44px, -2px, 0) scale(0.985) rotate(-1.2deg)",
              zIndex: 0,
            };
          })();

          return (
            <article
              key={project.title}
              aria-hidden={!isActive}
              className={`absolute inset-x-0 top-0 grid origin-top overflow-hidden rounded-[28px] border bg-[#171924] transition-[transform,opacity,border-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none md:grid-cols-[minmax(0,1fr)_320px] ${
                isActive
                  ? "z-30 border-white/20 opacity-100"
                  : "pointer-events-none border-white/10"
              } ${
                isActive && projectCount > 1 ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""
              }`}
              style={{
                opacity: cardState.opacity,
                transform: cardState.transform,
                zIndex: cardState.zIndex,
                visibility: isVisible ? "visible" : "hidden",
              }}
              {...(isActive ? swipeHandlers : {})}
            >
              <div className="grid min-h-[260px] content-between gap-5 p-5 sm:p-7 md:min-h-[320px]">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 flex-col items-start gap-2">
                      <span className="meta-pill">
                        <span className="size-1.5 rounded-full bg-[#5865f2]" aria-hidden="true" />
                        Working project sample
                      </span>
                      <p className="text-xs font-black uppercase leading-5 text-[#babcd9]">{project.category}</p>
                    </div>
                    <p className="text-sm font-black text-[#99aab5]">
                      {String(index + 1).padStart(2, "0")} / {String(projectCount).padStart(2, "0")}
                    </p>
                  </div>

                  <h3 className="mt-5 text-2xl font-black uppercase leading-none sm:text-[34px]">{project.title}</h3>
                  <p className="mt-4 max-w-2xl overflow-hidden text-sm leading-6 text-[#babcd9] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] sm:text-base sm:leading-7">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="meta-pill normal-case">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative min-h-[200px] overflow-hidden bg-[#2c2f33] md:min-h-full">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover"
                  priority={index < 2}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171924]/28 to-transparent md:bg-gradient-to-r" />
              </div>
            </article>
          );
        })}

        {projectCount > 1 ? (
          <div className="absolute inset-x-4 top-[502px] z-40 flex items-center justify-between gap-3 rounded-full border border-white/15 bg-[#050612]/82 px-2.5 py-2 backdrop-blur-md sm:inset-x-5 sm:top-[442px] sm:w-auto sm:max-w-[380px] md:top-[338px]">
            <div className="flex items-center gap-1.5 pl-1.5">
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  aria-label={`Show ${project.title}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => showProject(index)}
                  className={`h-2 rounded-full border transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00b0f4] ${
                    index === activeIndex
                      ? "w-9 border-[#5865f2] bg-[#5865f2]"
                      : "w-2 border-white/20 bg-white/20 hover:border-[#00b0f4]/70 hover:bg-white/55"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Show previous project"
                className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-xl leading-none text-white transition duration-300 hover:border-[#00b0f4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00b0f4]"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Show next project"
                className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-xl leading-none text-white transition duration-300 hover:border-[#00b0f4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00b0f4]"
              >
                ›
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
