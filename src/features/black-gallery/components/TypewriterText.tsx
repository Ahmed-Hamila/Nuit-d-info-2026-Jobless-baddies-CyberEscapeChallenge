"use client";

import React, { useEffect, useState } from "react";
import { useBlackGallery } from "../BlackGalleryContext";

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  className?: string;
  as?: "p" | "span" | "div";
}

export function TypewriterText({
  text,
  speedMs = 16,
  className,
  as: Tag = "p",
}: TypewriterTextProps) {
  const { state } = useBlackGallery();
  const [visibleCount, setVisibleCount] = useState(
    state.reducedMotion ? text.length : 0
  );

  useEffect(() => {
    if (state.reducedMotion) {
      setVisibleCount(text.length);
      return;
    }
    setVisibleCount(0);
    const interval = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= text.length) {
          window.clearInterval(interval);
          return text.length;
        }
        return prev + 1;
      });
    }, speedMs);

    return () => window.clearInterval(interval);
  }, [text, speedMs, state.reducedMotion]);

  const displayed = state.reducedMotion ? text : text.slice(0, visibleCount);
  const done = displayed.length >= text.length;

  return (
    <Tag className={className}>
      {displayed}
      {!done && (
        <span
          aria-hidden="true"
          className="inline-block w-1.5 h-4 ml-0.5 align-middle bg-[#d4af37] animate-pulse"
        />
      )}
    </Tag>
  );
}
