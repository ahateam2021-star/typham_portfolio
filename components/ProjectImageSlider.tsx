"use client";

import Image from "next/image";
import { useState } from "react";
import type { DetailImage } from "@/data/wordpress-details";

type ProjectImageSliderProps = {
  images: DetailImage[];
};

export function ProjectImageSlider({ images }: ProjectImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  if (!activeImage) {
    return null;
  }

  const frameAspectRatio = Math.max(...images.map((image) => image.width / image.height));

  const showPrevious = () => {
    setActiveIndex((current) => (current === 0 ? images.length - 1 : current - 1));
  };

  const showNext = () => {
    setActiveIndex((current) => (current === images.length - 1 ? 0 : current + 1));
  };

  return (
    <div className="project-slider surface-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] bg-[#101010] px-5 py-4">
        <p className="text-sm font-semibold text-white">{activeImage.alt}</p>
        <p className="rounded-full border border-[#262626] px-3 py-1 text-xs font-semibold uppercase text-[#999999]">
          {String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </p>
      </div>
      <div
        className="relative grid place-items-center bg-[#0f0f0f]"
        style={{
          aspectRatio: `${frameAspectRatio}`,
          maxHeight: "760px",
        }}
      >
        {images.map((image, index) => (
          <div
            key={image.src}
            aria-hidden={index === activeIndex ? undefined : true}
            className={`absolute inset-0 flex items-center justify-center p-0 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              index === activeIndex
                ? "translate-x-0 scale-100 blur-0 opacity-100"
                : "pointer-events-none translate-x-6 scale-[0.985] blur-md opacity-0"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(max-width: 1540px) 100vw, 1492px"
              className="h-auto max-h-full w-auto max-w-full object-contain"
              priority={index === 0}
            />
          </div>
        ))}

        {images.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Show previous slide"
              onClick={showPrevious}
              className="absolute left-4 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/55 text-3xl leading-none text-white backdrop-blur transition hover:border-[#0099ff] hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff]"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              type="button"
              aria-label="Show next slide"
              onClick={showNext}
              className="absolute right-4 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/55 text-3xl leading-none text-white backdrop-blur transition hover:border-[#0099ff] hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff]"
            >
              <span aria-hidden="true">›</span>
            </button>
          </>
        ) : null}
      </div>

      {images.length > 1 ? (
        <div className="flex items-center justify-center gap-2 border-t border-[#262626] bg-[#101010] px-5 py-4">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff] ${
                index === activeIndex ? "w-9 bg-white" : "w-2.5 bg-[#555555] hover:bg-[#999999]"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
