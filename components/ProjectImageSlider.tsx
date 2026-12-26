"use client";

import Image from "next/image";
import { useState } from "react";
import { Arrow } from "@/components/ui";
import type { DetailImage } from "@/data/wordpress-details";

type ProjectImageSliderProps = {
  images: DetailImage[];
};

/** "CraftAura homepage slider featuring hiking bags" reads as "Hiking bags" under the picture. */
function toCaption(alt: string) {
  const caption = alt.replace(/^.*homepage slider featuring (an? )?/, "");
  return caption.charAt(0).toUpperCase() + caption.slice(1);
}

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
    <div>
      <div className="stage grid place-items-center border border-mist" style={{ aspectRatio: `${frameAspectRatio}`, maxHeight: "760px" }}>
        {images.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 1248px) 100vw, 1200px"
            aria-hidden={index === activeIndex ? undefined : true}
            className={`absolute inset-0 size-full object-contain transition-opacity duration-300 ${
              index === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            priority={index === 0}
          />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-smoke" aria-live="polite">
          {toCaption(activeImage.alt)}
        </p>
        {images.length > 1 ? (
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <p className="mr-2 tabular-nums">
              {activeIndex + 1} of {images.length}
            </p>
            {[
              { direction: "left", label: "Previous image", onClick: showPrevious },
              { direction: "right", label: "Next image", onClick: showNext },
            ].map((button) => (
              <button
                key={button.label}
                type="button"
                aria-label={button.label}
                onClick={button.onClick}
                className="grid size-11 place-items-center rounded-full border border-mist transition-colors hover:border-ink"
              >
                <Arrow direction={button.direction === "left" ? "left" : "right"} className="size-4" />
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
