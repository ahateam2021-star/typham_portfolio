"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { collections } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";
import type { Collection } from "@/data/site-content";

const collectionLayouts = [
  "md:col-span-6 lg:col-span-7 lg:row-span-2",
  "md:col-span-3 lg:col-span-5",
  "md:col-span-3 lg:col-span-5",
  "md:col-span-6 lg:col-span-12",
];

function getCollectionLayout(index: number) {
  return collectionLayouts[index] ?? "md:col-span-3 lg:col-span-4";
}

export function DesignWork() {
  const [activeCollection, setActiveCollection] = useState<Collection | null>(null);
  const [activePosterIndex, setActivePosterIndex] = useState(0);
  const modalContentRef = useRef<HTMLDivElement>(null);
  const posterFrameRef = useRef<HTMLDivElement>(null);

  const posters = activeCollection?.posters ?? [];
  const activePoster = posters[activePosterIndex];

  const openCollection = (collection: Collection) => {
    if (!collection.posters?.length) {
      return;
    }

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

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCollection, posters.length]);

  useEffect(() => {
    if (!activeCollection || !activePoster) {
      return;
    }

    const animationFrame = window.requestAnimationFrame(() => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      modalContentRef.current?.focus({ preventScroll: true });
      posterFrameRef.current?.scrollIntoView({
        block: isMobile ? "start" : "center",
        inline: "nearest",
      });
    });

    return () => window.cancelAnimationFrame(animationFrame);
  }, [activeCollection, activePoster]);

  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="Design work"
        title="Poster and banner systems made to support the sites."
        description="Creative work stays as supporting proof: campaign visuals, poster systems, and web assets that can support ecommerce and internal-tool launches."
      />

      <div className="grid gap-5 md:grid-cols-6 lg:auto-rows-[250px] lg:grid-cols-12">
        {collections.map((collection, index) => {
          const isFeature = index === 0;
          const isWide = index === 3;
          const canOpen = Boolean(collection.posters?.length);

          if (isFeature) {
            return (
              <button
                key={collection.title}
                type="button"
                onClick={() => openCollection(collection)}
                className={`surface-card group relative flex min-h-[520px] w-full overflow-hidden text-left focus:outline-none focus-visible:border-[#0099ff] focus-visible:ring-2 focus-visible:ring-[#0099ff]/45 ${getCollectionLayout(index)} ${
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/76 via-[#090909]/18 to-transparent" />
                <div className="relative z-10 mt-auto max-w-2xl p-5 sm:p-7">
                  <p className="text-xs font-semibold uppercase text-[#cfcfcf]">{collection.date}</p>
                  <h3 className="mt-3 max-w-[13ch] text-4xl font-semibold leading-none sm:text-5xl">
                    {collection.title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-[#e5e5e5] sm:text-base">{collection.description}</p>
                  {canOpen ? (
                    <span className="mt-6 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black">
                      View posters
                    </span>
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
              className={`surface-card group grid w-full overflow-hidden text-left focus:outline-none focus-visible:border-[#0099ff] focus-visible:ring-2 focus-visible:ring-[#0099ff]/45 ${
                isWide ? "lg:grid-cols-[0.9fr_1.1fr]" : "lg:min-h-0 lg:grid-cols-[0.92fr_1.08fr]"
              } ${canOpen ? "cursor-pointer" : "cursor-default"} ${getCollectionLayout(index)}`}
              aria-haspopup={canOpen ? "dialog" : undefined}
            >
              <div
                className={`relative overflow-hidden bg-[#1c1c1c] ${
                  isWide ? "min-h-[260px]" : "min-h-[220px] lg:min-h-0"
                }`}
              >
                <Image
                  src={collection.image}
                  alt={`${collection.title} design collection`}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 45vw"
                      : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 22vw"
                  }
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase text-[#999999]">{collection.date}</p>
                <h3 className={`${isWide ? "max-w-[18ch] text-3xl" : "text-xl"} mt-3 font-semibold leading-tight`}>
                  {collection.title}
                </h3>
                <p
                  className={`mt-3 overflow-hidden text-sm leading-6 text-[#cfcfcf] [display:-webkit-box] [-webkit-box-orient:vertical] ${
                    isWide ? "max-w-2xl [-webkit-line-clamp:3]" : "[-webkit-line-clamp:2]"
                  }`}
                >
                  {collection.description}
                </p>
                {canOpen ? (
                  <span className="mt-4 inline-flex w-fit rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">
                    View posters
                  </span>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      {activeCollection && activePoster ? (
        <div
          className="fixed inset-0 z-[100] grid cursor-pointer items-start justify-items-center bg-black/86 px-4 pb-6 pt-3 md:place-items-center md:py-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCollection.title} poster carousel`}
        >
          <div
            ref={modalContentRef}
            tabIndex={-1}
            className="max-h-[calc(100vh-3rem)] w-full max-w-6xl cursor-default overflow-hidden rounded-[24px] border border-[#262626] bg-[#101010] shadow-2xl shadow-black/60"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#262626] px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase text-[#999999]">{activeCollection.title}</p>
                <h3 className="mt-1 text-lg font-semibold">{activePoster.title}</h3>
              </div>
              <button
                type="button"
                onClick={closeCollection}
                className="grid size-10 place-items-center rounded-full border border-[#262626] bg-[#141414] text-xl text-white transition hover:border-[#0099ff]"
                aria-label="Close poster carousel"
              >
                ×
              </button>
            </div>

            <div className="grid max-h-[calc(100vh-8rem)] gap-0 overflow-y-auto lg:grid-cols-[minmax(0,0.92fr)_minmax(320px,0.48fr)]">
              <div
                ref={posterFrameRef}
                className="relative grid h-[calc(100vh-12rem)] min-h-[420px] max-h-[720px] place-items-center bg-[#080808] p-4 sm:p-6"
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
                      className="h-auto max-h-full w-auto max-w-full rounded-[14px] object-contain shadow-2xl shadow-black/50"
                      priority={index === 0}
                    />
                  </div>
                ))}

                {posters.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={showPreviousPoster}
                      className="absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/72 text-3xl leading-none text-white transition hover:border-[#0099ff] hover:bg-black/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff]"
                      aria-label="Show previous poster"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={showNextPoster}
                      className="absolute right-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/72 text-3xl leading-none text-white transition hover:border-[#0099ff] hover:bg-black/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff]"
                      aria-label="Show next poster"
                    >
                      ›
                    </button>
                  </>
                ) : null}
              </div>

              <div className="flex flex-col justify-between gap-8 border-t border-[#262626] p-5 lg:border-l lg:border-t-0">
                <div>
                  <p className="eyebrow mb-4">Poster {String(activePosterIndex + 1).padStart(2, "0")}</p>
                  <h4 className="text-xl font-semibold leading-tight">{activePoster.title}</h4>
                  <p className="mt-4 text-sm leading-6 text-[#cfcfcf]">{activePoster.description}</p>
                </div>

                <div>
                  <div className="mb-5 flex items-center justify-between text-sm font-semibold text-[#999999]">
                    <span>
                      {activePosterIndex + 1} of {posters.length}
                    </span>
                    <span>Use arrows to browse</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {posters.map((poster, index) => (
                      <button
                        key={poster.title}
                        type="button"
                        onClick={() => setActivePosterIndex(index)}
                        aria-label={`Show ${poster.title}`}
                        aria-current={index === activePosterIndex ? "true" : undefined}
                        className={`h-2.5 rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff] ${
                          index === activePosterIndex ? "w-10 bg-white" : "w-2.5 bg-[#555555] hover:bg-[#999999]"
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
