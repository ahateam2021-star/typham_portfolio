"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { collections } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";
import type { Collection } from "@/data/site-content";

export function DesignWork() {
  const [activeCollection, setActiveCollection] = useState<Collection | null>(null);
  const [activePosterIndex, setActivePosterIndex] = useState(0);
  const modalContentRef = useRef<HTMLDivElement>(null);
  const posterFrameRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const posters = activeCollection?.posters ?? [];
  const activePoster = posters[activePosterIndex];

  const openCollection = (collection: Collection) => {
    if (!collection.posters?.length) {
      return;
    }

    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActiveCollection(collection);
    setActivePosterIndex(0);
  };

  const closeCollection = () => {
    setActiveCollection(null);
    setActivePosterIndex(0);
  };

  const showPreviousPoster = () => {
    setActivePosterIndex((current) => (current === 0 ? posters.length - 1 : current - 1));
  };

  const showNextPoster = () => {
    setActivePosterIndex((current) => (current === posters.length - 1 ? 0 : current + 1));
  };

  useEffect(() => {
    if (!activeCollection || !posters.length) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCollection(null);
        setActivePosterIndex(0);
      }

      if (event.key === "ArrowLeft") {
        setActivePosterIndex((current) => (current === 0 ? posters.length - 1 : current - 1));
      }

      if (event.key === "ArrowRight") {
        setActivePosterIndex((current) => (current === posters.length - 1 ? 0 : current + 1));
      }
    };

    const keepFocusInside = (event: KeyboardEvent) => {
      const controls = modalContentRef.current?.querySelectorAll<HTMLElement>("button");

      if (event.key !== "Tab" || !controls?.length) {
        return;
      }

      const first = controls[0];
      const last = controls[controls.length - 1];
      const isOutside = !Array.from(controls).includes(document.activeElement as HTMLElement);

      if (isOutside || document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Node) || modalContentRef.current?.contains(target)) {
        return;
      }

      setActiveCollection(null);
      setActivePosterIndex(0);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("pointerdown", handlePointerDown, true);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keydown", keepFocusInside);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keydown", keepFocusInside);
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [activeCollection, posters.length]);

  useEffect(() => {
    if (!activeCollection || !activePoster) {
      return;
    }

    const animationFrame = window.requestAnimationFrame(() => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      if (!modalContentRef.current?.contains(document.activeElement)) {
        modalContentRef.current?.focus({ preventScroll: true });
      }

      posterFrameRef.current?.scrollIntoView({
        block: isMobile ? "start" : "center",
        inline: "nearest",
      });
    });

    return () => window.cancelAnimationFrame(animationFrame);
  }, [activeCollection, activePoster]);

  return (
    <section id="design" className="section-shell">
      <SectionHeading
        title="Poster and visual design"
        description="Original poster collections covering sports, typography, and landscape concepts. Open a collection to view each design."
      />

      <div className="grid gap-5 lg:grid-cols-12 lg:grid-rows-3">
        {collections.map((collection, index) => {
          const isFeature = index === 0;
          const canOpen = Boolean(collection.posters?.length);

          if (isFeature) {
            return (
              <button
                key={collection.title}
                type="button"
                onClick={() => openCollection(collection)}
                className={`stage-card group relative flex min-h-[460px] w-full overflow-hidden text-left lg:col-span-7 lg:row-span-3 lg:min-h-[680px] ${
                  canOpen ? "cursor-pointer" : "cursor-default"
                }`}
                aria-haspopup={canOpen ? "dialog" : undefined}
              >
                <Image
                  src={collection.image}
                  alt={`${collection.title} design collection`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050612] from-15% via-[#050612]/70 via-45% to-transparent to-80%" />
                <div className="relative z-10 mt-auto max-w-2xl p-6 sm:p-8">
                  <h3 className="section-title">{collection.title}</h3>
                  <p className="mt-4 max-w-[46ch] text-sm leading-6 text-[#f6f6f6] sm:text-base">{collection.description}</p>
                  {canOpen ? (
                    <span className="pill-primary mt-6">View {collection.posters?.length} posters</span>
                  ) : null}
                </div>
              </button>
            );
          }

          return (
            <button
              key={collection.title}
              type="button"
              onClick={() => openCollection(collection)}
              className={`surface-card group grid w-full overflow-hidden grid-cols-[0.8fr_1.2fr] text-left lg:col-span-5 ${
                canOpen ? "cursor-pointer" : "cursor-default"
              }`}
              aria-haspopup={canOpen ? "dialog" : undefined}
            >
              <div className="relative min-h-[190px] overflow-hidden bg-[#2c2f33]">
                <Image
                  src={collection.image}
                  alt={`${collection.title} design collection`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 24vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-6">
                <h3 className="text-lg font-extrabold leading-tight sm:text-xl">{collection.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-[#babcd9]">{collection.description}</p>
                {canOpen ? (
                  <span className="mt-4 text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-[#00b0f4]">
                    View {collection.posters?.length} posters
                  </span>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      {activeCollection && activePoster ? (
        <div
          className="fixed inset-0 z-[100] grid cursor-pointer items-start justify-items-center bg-[#050612]/92 px-4 pb-6 pt-3 backdrop-blur-md md:place-items-center md:py-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCollection.title} poster carousel`}
        >
          <div
            ref={modalContentRef}
            tabIndex={-1}
            className="max-h-[calc(100vh-3rem)] w-full max-w-6xl cursor-default overflow-hidden rounded-[28px] border border-white/15 bg-[#171924]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-xs font-black uppercase text-[#babcd9]">{activeCollection.title}</p>
                <h3 className="mt-1 text-lg font-black uppercase leading-tight">{activePoster.title}</h3>
              </div>
              <button
                type="button"
                onClick={closeCollection}
                className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-xl text-white transition hover:border-[#00b0f4]"
                aria-label="Close poster carousel"
              >
                ×
              </button>
            </div>

            <div className="grid max-h-[calc(100vh-8rem)] gap-0 overflow-y-auto lg:grid-cols-[minmax(0,0.92fr)_minmax(320px,0.48fr)]">
              <div
                ref={posterFrameRef}
                className="relative grid h-[calc(100vh-12rem)] min-h-[420px] max-h-[720px] place-items-center bg-[#050612] p-4 sm:p-6"
              >
                {posters.map((poster, index) => (
                  <div
                    key={poster.title}
                    aria-hidden={index === activePosterIndex ? undefined : true}
                    className={`absolute inset-0 flex items-center justify-center p-4 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-6 ${
                      index === activePosterIndex
                        ? "translate-y-0 scale-100 blur-0 opacity-100"
                        : "pointer-events-none translate-y-5 scale-[0.985] blur-md opacity-0"
                    }`}
                  >
                    <Image
                      src={poster.image}
                      alt={`${poster.title} poster`}
                      width={poster.width}
                      height={poster.height}
                      className="h-auto max-h-full w-auto max-w-full rounded-[18px] object-contain"
                      priority={index === 0}
                    />
                  </div>
                ))}

                {posters.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={showPreviousPoster}
                      className="absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/72 text-3xl leading-none text-white transition hover:border-[#00b0f4] hover:bg-black/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00b0f4]"
                      aria-label="Show previous poster"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={showNextPoster}
                      className="absolute right-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/72 text-3xl leading-none text-white transition hover:border-[#00b0f4] hover:bg-black/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00b0f4]"
                      aria-label="Show next poster"
                    >
                      ›
                    </button>
                  </>
                ) : null}
              </div>

              <div className="flex flex-col justify-between gap-8 border-t border-white/10 p-5 lg:border-l lg:border-t-0">
                <div>
                  <p className="eyebrow mb-4">Poster {String(activePosterIndex + 1).padStart(2, "0")}</p>
                  <h4 className="text-xl font-black uppercase leading-tight">{activePoster.title}</h4>
                  <p className="mt-4 text-sm leading-6 text-[#babcd9]">{activePoster.description}</p>
                </div>

                <div>
                  <div className="mb-5 flex items-center justify-between text-sm font-black text-[#babcd9]">
                    <span>
                      {activePosterIndex + 1} of {posters.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {posters.map((poster, index) => (
                      <button
                        key={poster.title}
                        type="button"
                        onClick={() => setActivePosterIndex(index)}
                        aria-label={`Show ${poster.title}`}
                        aria-current={index === activePosterIndex ? "true" : undefined}
                        className={`h-2.5 rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00b0f4] ${
                          index === activePosterIndex ? "w-10 bg-[#5865f2]" : "w-2.5 bg-white/25 hover:bg-white/55"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
