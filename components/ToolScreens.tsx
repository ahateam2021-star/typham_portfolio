"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import type { ToolScreen } from "@/data/tool-details";

type ToolScreensProps = {
  screens: ToolScreen[];
};

const isPortrait = (screen: ToolScreen) => screen.height > screen.width;

function DialogButton({ label, onClick, path }: { label: string; onClick: () => void; path: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full border border-mist transition-colors hover:border-ink"
    >
      <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  );
}

export function ToolScreens({ screens }: ToolScreensProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeScreen = screens[activeIndex];

  if (!activeScreen) {
    return null;
  }

  // Side panels are tall and narrow, so they need a taller stage on small screens.
  const stageClass = screens.every(isPortrait) ? "aspect-[4/5] sm:aspect-[16/12]" : "aspect-[16/11]";

  const step = (offset: number) => (activeIndex + offset + screens.length) % screens.length;

  const handleTabKey = (event: KeyboardEvent) => {
    const targets: Record<string, number> = {
      ArrowDown: step(1),
      ArrowRight: step(1),
      ArrowUp: step(-1),
      ArrowLeft: step(-1),
      Home: 0,
      End: screens.length - 1,
    };
    const target = targets[event.key];

    if (target === undefined) {
      return;
    }

    event.preventDefault();
    setActiveIndex(target);
    tabRefs.current[target]?.focus();
  };

  const handleDialogKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex(step(event.key === "ArrowRight" ? 1 : -1));
    }
  };

  const openDialog = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };

  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
    }
  };

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-10">
        <div
          role="tablist"
          aria-label="Screens"
          onKeyDown={handleTabKey}
          className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:p-0"
        >
          {screens.map((screen, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={screen.src}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`screen-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="screen-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={(event) => {
                  setActiveIndex(index);
                  event.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
                }}
                className={`min-h-11 shrink-0 snap-center rounded-pill border px-5 text-left font-medium transition-colors lg:rounded-none lg:border-0 lg:border-t lg:border-mist lg:px-0 lg:py-4 lg:text-[18px] lg:last:border-b ${
                  isActive
                    ? "border-ink bg-ink text-canvas lg:bg-transparent lg:text-ink"
                    : "border-mist hover:border-ink lg:hover:underline lg:hover:underline-offset-4"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span aria-hidden="true" className={`hidden size-2 shrink-0 rounded-full lg:block ${isActive ? "bg-ember" : "bg-mist"}`} />
                  {screen.title}
                </span>
                {isActive ? (
                  <span className="mt-1 hidden pl-5 text-[16px] font-normal leading-normal text-smoke lg:block">
                    {screen.description}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <div id="screen-panel" role="tabpanel" aria-labelledby={`screen-tab-${activeIndex}`}>
          <button
            type="button"
            onClick={openDialog}
            aria-label={`Enlarge screen: ${activeScreen.title}`}
            className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-card bg-ash ${stageClass}`}
          >
            <Image
              key={activeScreen.src}
              src={activeScreen.src}
              alt={activeScreen.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 1000px"
              className={`swap-in object-contain ${isPortrait(activeScreen) ? "p-4 sm:p-6" : "p-3 sm:p-6"}`}
            />
            <span
              aria-hidden="true"
              className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-ink text-canvas sm:bottom-5 sm:right-5"
            >
              <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3h5v5M8 17H3v-5M17 3l-6 6M3 17l6-6" />
              </svg>
            </span>
          </button>
          <p className="mt-4 text-smoke lg:hidden">{activeScreen.description}</p>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Enlarged screen"
        onClick={closeOnBackdrop}
        onKeyDown={handleDialogKey}
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-[1500px] overflow-hidden rounded-card bg-canvas text-ink backdrop:bg-ink/80"
      >
        <div className="flex h-[calc(100dvh-1.5rem)] flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-mist px-4 py-3 sm:px-6">
            <p className="min-w-0 font-medium" aria-live="polite">
              {activeScreen.title}
              <span className="block font-normal tabular-nums text-smoke sm:ml-3 sm:inline">
                {activeIndex + 1} of {screens.length}
              </span>
            </p>
            <div className="flex shrink-0 gap-2">
              <DialogButton label="Previous screen" path="M12 4l-6 6 6 6" onClick={() => setActiveIndex(step(-1))} />
              <DialogButton label="Next screen" path="M8 4l6 6-6 6" onClick={() => setActiveIndex(step(1))} />
              <DialogButton label="Close" path="M5 5l10 10M15 5L5 15" onClick={() => dialogRef.current?.close()} />
            </div>
          </div>
          {/* On phones, wide screens keep a readable size and scroll sideways. */}
          <div key={activeScreen.src} className="flex min-h-0 flex-1 overflow-auto overscroll-contain bg-ash p-2 sm:p-4">
            <Image
              src={activeScreen.src}
              alt={activeScreen.alt}
              width={activeScreen.width}
              height={activeScreen.height}
              className={`m-auto h-auto shrink-0 sm:max-h-full sm:w-auto sm:max-w-full ${
                isPortrait(activeScreen) ? "w-full" : "w-[820px] max-w-none"
              }`}
            />
          </div>
          <p className="border-t border-mist px-4 py-3 text-smoke sm:px-6">
            {activeScreen.description}
            {isPortrait(activeScreen) ? null : <span className="sm:hidden"> Swipe the image to see all of it.</span>}
          </p>
        </div>
      </dialog>
    </>
  );
}
