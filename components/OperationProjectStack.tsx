"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
  const tabListRef = useRef<HTMLDivElement>(null);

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

  // Links such as /#system-dashboard open the matching project.
  useEffect(() => {
    const openFromHash = () => {
      const index = projects.findIndex((project) => `#${project.id}` === window.location.hash);

      if (index >= 0) {
        setDepartingIndex(null);
        setActiveIndex(index);
      }
    };

    const animationFrame = window.requestAnimationFrame(openFromHash);
    window.addEventListener("hashchange", openFromHash);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, [projects]);

  // Keep the current tab in view when the tab row scrolls sideways on small screens.
  useEffect(() => {
    const tabList = tabListRef.current;
    const tab = tabList?.children[activeIndex];

    if (tabList && tab instanceof HTMLElement) {
      tabList.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
    }
  }, [activeIndex]);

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
    <div className="reveal" role="group" aria-label="Featured systems">
      <div className="mb-5 flex items-center gap-3">
        <div
          ref={tabListRef}
          className="relative -mx-5 flex flex-1 gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:px-1"
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              aria-pressed={index === activeIndex}
              onClick={() => showProject(index)}
              className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition-colors ${
                index === activeIndex
                  ? "border-white bg-white text-black"
                  : "border-white/20 text-[#babcd9] hover:border-white hover:text-white"
              }`}
            >
              {project.shortTitle}
            </button>
          ))}
        </div>

        {projectCount > 1 ? (
          <div className="hidden gap-2 sm:flex">
            {[
              { label: "Show previous system", onClick: showPrevious, path: "M12 4l-6 6 6 6" },
              { label: "Show next system", onClick: showNext, path: "M8 4l6 6-6 6" },
            ].map((control) => (
              <button
                key={control.label}
                type="button"
                onClick={control.onClick}
                aria-label={control.label}
                className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-white"
              >
                <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={control.path} />
                </svg>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Every card shares one grid cell, so the stack is always as tall as its longest card. */}
      <div
        className="grid select-none rounded-[28px] pb-10"
        role="group"
        aria-label={`${activeProject.title}, ${activeIndex + 1} of ${projectCount}. Use the arrow keys to switch.`}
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
              key={project.id}
              id={project.id}
              aria-hidden={!isActive}
              className={`col-start-1 row-start-1 grid scroll-mt-40 origin-top overflow-hidden rounded-[28px] border bg-[#171924] transition-[transform,opacity,border-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] ${
                isActive ? "border-white/20" : "pointer-events-none border-white/10"
              } ${isActive && projectCount > 1 ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""}`}
              style={{
                opacity: cardState.opacity,
                transform: cardState.transform,
                zIndex: cardState.zIndex,
                visibility: isVisible ? "visible" : "hidden",
              }}
              {...(isActive ? swipeHandlers : {})}
            >
              <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                <h3 className="card-title">{project.title}</h3>

                <dl className="mt-7 grid gap-5">
                  <div>
                    <dt className="text-sm font-semibold text-[#babcd9]">Challenge</dt>
                    <dd className="mt-1 leading-7 text-[#f6f6f6]">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-[#babcd9]">Solution</dt>
                    <dd className="mt-1 leading-7 text-[#f6f6f6]">{project.built}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-[#57f287]">Outcome</dt>
                    <dd className="mt-1 text-lg font-semibold leading-7 text-white">{project.result}</dd>
                  </div>
                </dl>

                <p className="mt-auto pt-7 text-sm text-[#babcd9]">Built with {project.tags.join(", ")}</p>
              </div>

              <div className="relative order-first min-h-[220px] overflow-hidden bg-[#2c2f33] sm:min-h-[320px] lg:order-none lg:min-h-[500px]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="pointer-events-none object-cover"
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
