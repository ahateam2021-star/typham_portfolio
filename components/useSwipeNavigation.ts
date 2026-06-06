"use client";

import { useRef, useState } from "react";
import type { PointerEvent } from "react";

type SwipeNavigationOptions = {
  enabled: boolean;
  onNext: () => void;
  onPrevious: () => void;
};

const minimumSwipeDistance = 48;
const maximumPreviewOffset = 150;

export function useSwipeNavigation({ enabled, onNext, onPrevious }: SwipeNavigationOptions) {
  const startPointRef = useRef<{ x: number; y: number } | null>(null);
  const activePointerRef = useRef<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const resetDrag = () => {
    startPointRef.current = null;
    activePointerRef.current = null;
    setDragOffset(0);
    setIsDragging(false);
  };

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (!enabled || activePointerRef.current !== null) {
      return;
    }

    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    if (event.target instanceof Element && event.target.closest("a, button, input, select, textarea")) {
      return;
    }

    activePointerRef.current = event.pointerId;
    startPointRef.current = { x: event.clientX, y: event.clientY };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!enabled || activePointerRef.current !== event.pointerId || !startPointRef.current) {
      return;
    }

    const distanceX = event.clientX - startPointRef.current.x;
    const distanceY = event.clientY - startPointRef.current.y;

    if (Math.abs(distanceX) <= Math.abs(distanceY)) {
      return;
    }

    event.preventDefault();
    setDragOffset(Math.max(Math.min(distanceX, maximumPreviewOffset), -maximumPreviewOffset));
  };

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    if (!enabled || activePointerRef.current !== event.pointerId || !startPointRef.current) {
      resetDrag();
      return;
    }

    const distanceX = event.clientX - startPointRef.current.x;
    const distanceY = event.clientY - startPointRef.current.y;

    if (Math.abs(distanceX) >= minimumSwipeDistance && Math.abs(distanceX) > Math.abs(distanceY)) {
      if (distanceX < 0) {
        onNext();
      } else {
        onPrevious();
      }
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    resetDrag();
  };

  return {
    dragOffset,
    dragProgress: Math.min(Math.abs(dragOffset) / maximumPreviewOffset, 1),
    isDragging,
    swipeHandlers: {
      onPointerCancel: resetDrag,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
    },
  };
}
