"use client";

import Image from "next/image";
import { useRef, useState } from "react";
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
    <div ref={frameRef} className="scroll-mt-24 rounded-[24px] border border-white/12 bg-[#171924]">
      <div className="browser-bar rounded-t-[24px]">
        <span className="browser-dot bg-[#de2761]" />
        <span className="browser-dot bg-[#fda220]" />
        <span className="browser-dot bg-[#57f287]" />
      </div>
      <div className={`relative overflow-clip rounded-b-[24px] ${isExpanded ? "" : "max-h-[560px] md:max-h-[760px]"}`}>
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} className="h-auto w-full" />
        {isExpanded ? null : (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#050612] to-transparent" />
        )}
        <div className={`flex justify-center ${isExpanded ? "sticky bottom-6 -mt-[72px] pb-6" : "absolute inset-x-0 bottom-6"}`}>
          <button type="button" onClick={toggle} aria-expanded={isExpanded} className="pill-primary shadow-lg shadow-black/40">
            {isExpanded ? "Collapse page" : "Show full page"}
          </button>
        </div>
      </div>
    </div>
  );
}
