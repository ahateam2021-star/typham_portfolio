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
        className="relative min-h-[430px] select-none outline-none sm:min-h-[390px] md:min-h-[340px]"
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
              className={`absolute inset-x-0 top-0 grid origin-top overflow-hidden rounded-[18px] border bg-[#101010] transition-[transform,opacity,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none md:grid-cols-[minmax(0,1fr)_280px] ${
                isActive
                  ? "z-30 border-[#2f2f2f] opacity-100 shadow-2xl shadow-black/45"
                  : "pointer-events-none border-[#262626]"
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
              <div className="grid min-h-[236px] content-between gap-5 p-5 sm:p-6 md:min-h-[300px]">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-semibold uppercase leading-5 text-[#999999]">{project.category}</p>
                    <p className="text-sm font-semibold text-[#777777]">
                      {String(index + 1).padStart(2, "0")} / {String(projectCount).padStart(2, "0")}
                    </p>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold leading-tight sm:text-[30px]">{project.title}</h3>
                  <p className="mt-3 max-w-2xl overflow-hidden text-sm leading-6 text-[#cfcfcf] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] sm:text-base sm:leading-7">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#262626] bg-[#1c1c1c] px-3 py-1 text-xs font-semibold text-[#cfcfcf]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative min-h-[180px] overflow-hidden bg-[#1c1c1c] md:min-h-full">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                  priority={index < 2}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/20 to-transparent md:bg-gradient-to-r" />
              </div>
            </article>
          );
        })}

        {projectCount > 1 ? (
          <div className="absolute inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 px-4 pb-4 sm:px-5">
            <div className="flex items-center gap-2">
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  aria-label={`Show ${project.title}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => showProject(index)}
                  className={`h-2.5 rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff] ${
                    index === activeIndex ? "w-9 bg-white" : "w-2.5 bg-[#555555] hover:bg-[#999999]"
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Show previous project"
                className="grid size-10 place-items-center rounded-full border border-white/15 bg-black/45 text-2xl leading-none text-white backdrop-blur transition hover:border-[#0099ff] hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff]"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Show next project"
                className="grid size-10 place-items-center rounded-full border border-white/15 bg-black/45 text-2xl leading-none text-white backdrop-blur transition hover:border-[#0099ff] hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff]"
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
