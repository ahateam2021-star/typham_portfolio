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

  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="Design work"
        title="Poster and banner systems made to support the sites."
        description="Creative work stays as supporting proof: campaign visuals, poster systems, and web assets that can support ecommerce and internal-tool launches."
      />

      <div className="grid gap-5 lg:grid-cols-4">
        {collections.map((collection, index) => (
          <button
            key={collection.title}
            type="button"
            onClick={() => openCollection(collection)}
            className={`surface-card overflow-hidden text-left ${
              index === 0 ? "lg:col-span-2" : ""
            } ${collection.posters?.length ? "cursor-pointer" : "cursor-default"}`}
            aria-haspopup={collection.posters?.length ? "dialog" : undefined}
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[#1c1c1c]">
              <Image
                src={collection.image}
                alt={`${collection.title} design collection`}
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase text-[#999999]">{collection.date}</p>
              <h3 className="mt-3 text-2xl font-semibold leading-tight">{collection.title}</h3>
              <p className="mt-3 text-base leading-7 text-[#cfcfcf]">{collection.description}</p>
              {collection.posters?.length ? (
                <span className="mt-5 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">
                  View posters
                </span>
              ) : null}
            </div>
          </button>
        ))}
      </div>

      {activeCollection && activePoster ? (
        <div
          className="fixed inset-0 z-[100] grid cursor-pointer place-items-center bg-black/82 px-4 py-6 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCollection.title} poster carousel`}
        >
          <div
            ref={modalContentRef}
            className="max-h-[calc(100vh-3rem)] w-full max-w-6xl cursor-default overflow-hidden rounded-[24px] border border-[#262626] bg-[#101010] shadow-2xl shadow-black/60"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#262626] px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase text-[#999999]">{activeCollection.title}</p>
                <h3 className="mt-1 text-xl font-semibold">{activePoster.title}</h3>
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
              <div className="relative grid min-h-[480px] place-items-center bg-[#080808] p-4 sm:p-6">
                <Image
                  src={activePoster.image}
                  alt={`${activePoster.title} poster`}
                  width={activePoster.width}
                  height={activePoster.height}
                  className="h-auto max-h-[72vh] w-auto max-w-full rounded-[14px] object-contain shadow-2xl shadow-black/50"
                  priority
                />

                {posters.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={showPreviousPoster}
                      className="absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/60 text-3xl leading-none text-white backdrop-blur transition hover:border-[#0099ff] hover:bg-black/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff]"
                      aria-label="Show previous poster"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={showNextPoster}
                      className="absolute right-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/60 text-3xl leading-none text-white backdrop-blur transition hover:border-[#0099ff] hover:bg-black/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff]"
                      aria-label="Show next poster"
                    >
                      ›
                    </button>
                  </>
                ) : null}
              </div>

              <div className="flex flex-col justify-between gap-8 border-t border-[#262626] p-6 lg:border-l lg:border-t-0">
                <div>
                  <p className="eyebrow mb-4">Poster {String(activePosterIndex + 1).padStart(2, "0")}</p>
                  <h4 className="text-3xl font-semibold leading-tight">{activePoster.title}</h4>
                  <p className="mt-4 text-lg leading-8 text-[#cfcfcf]">{activePoster.description}</p>
                </div>

                <div>
                  <div className="mb-5 flex items-center justify-between text-base font-semibold text-[#999999]">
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
