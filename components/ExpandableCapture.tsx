"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Arrow } from "@/components/ui";
import type { DetailImage } from "@/data/wordpress-details";

type ExpandableCaptureProps = {
  image: DetailImage;
};

export function ExpandableCapture({ image }: ExpandableCaptureProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    if (isExpanded) {
      frameRef.current?.scrollIntoView({ block: "start" });
    }

    setIsExpanded((current) => !current);
  };

  return (
    <div ref={frameRef} className="scroll-mt-24">
      <div className={`stage overflow-clip border border-mist ${isExpanded ? "" : "max-h-[560px] md:max-h-[760px]"}`}>
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} className="h-auto w-full" />
        <div className={`flex justify-center ${isExpanded ? "sticky bottom-6 -mt-[68px] pb-6" : "absolute inset-x-0 bottom-6"}`}>
          <button type="button" onClick={toggle} aria-expanded={isExpanded} className="arrow-pill border border-canvas/40">
            <span className="icon-circle bg-canvas text-ink">
              <Arrow direction="down" className={isExpanded ? "rotate-180" : ""} />
            </span>
            {isExpanded ? "Collapse page" : "Show full page"}
          </button>
        </div>
      </div>
    </div>
  );
}
