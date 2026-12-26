"use client";

import { useEffect, useRef, useState } from "react";

/** Loose dots pass through five rings and leave in order: messy work in, a clean process out. */
export function HeroVisual() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isPausedByVisitor = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      isPausedByVisitor.current = true;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        video.pause();
      } else if (!isPausedByVisitor.current) {
        // Some browsers block autoplay to save power. The still image stays in place then.
        video.play().catch(() => setIsPlaying(false));
      }
    });

    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    isPausedByVisitor.current = !video.paused;

    if (video.paused) {
      video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <div className="relative mx-auto mt-6 max-w-[1920px]">
      {/* The film has a white background. Multiply blends it into the page color. */}
      <video
        ref={videoRef}
        className="h-[300px] w-full object-cover object-[46%_50%] mix-blend-multiply sm:aspect-[12/5] sm:h-auto"
        poster="/assets/visuals/sorting.webp"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Loose orange dots pass through five chrome rings and leave in an even pattern"
        role="img"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/assets/visuals/sorting.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "Pause animation" : "Play animation"}
        className="absolute bottom-0 right-5 grid size-11 place-items-center rounded-full border border-mist bg-canvas transition-colors hover:border-ink sm:bottom-6 sm:right-6"
      >
        <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden="true">
          {isPlaying ? <path d="M4 3h2.5v10H4zM9.5 3H12v10H9.5z" /> : <path d="M5 2.8v10.4L13 8z" />}
        </svg>
      </button>
    </div>
  );
}
