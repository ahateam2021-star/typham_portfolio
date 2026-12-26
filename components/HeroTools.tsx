"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type HeroTool = {
  id: string;
  image: string;
  imageAlt: string;
  label: string;
  summary: string;
  title: string;
};

export function HeroTools({ items }: { items: HeroTool[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const active = items.find((item) => item.id === activeId);

  if (!active) {
    return null;
  }

  return (
    <div className="stage-card">
      <div className="flex flex-wrap gap-2 p-4 sm:p-5" role="group" aria-label="Choose a type of tool">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === activeId}
            onClick={() => setActiveId(item.id)}
            className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${
              item.id === activeId
                ? "border-white bg-white text-black"
                : "border-white/20 text-[#babcd9] hover:border-white hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="relative aspect-[16/10] overflow-hidden border-y border-white/12 bg-[#2c2f33]">
        <Image
          key={active.id}
          src={active.image}
          alt={active.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 620px"
          className="flow-in object-cover object-top"
          priority
        />
      </div>
      <div className="p-5 sm:p-6" aria-live="polite">
        <p className="text-xl font-extrabold leading-tight">{active.title}</p>
        {/* Reserved height keeps the page still when the summary length changes. */}
        <p className="mt-2 min-h-[4.5rem] leading-6 text-[#babcd9] sm:min-h-12">{active.summary}</p>
        <Link
          href={`/tools/${active.id}`}
          className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-[#00b0f4]"
        >
          View {active.title}
        </Link>
      </div>
    </div>
  );
}
