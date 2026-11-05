"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  words: string[];
  /** ms per full loop */
  duration?: number;
};

/**
 * Infinite ticker. Duplicated track for a seamless loop, pauses on hover,
 * static for prefers-reduced-motion.
 */
export function Marquee({ words, duration = 42 }: Props) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      host.style.setProperty("--marquee-duration", "0s");
    }
  }, []);

  const track = (
    <ul className="flex shrink-0 items-center">
      {words.map((word) => (
        <li key={word} className="flex items-center">
          <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
            {word}
          </span>
          <span aria-hidden="true" className="mx-6 h-1 w-1 rounded-full bg-line" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={hostRef}
      className="relative overflow-hidden border-y border-line py-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={
        {
          "--marquee-duration": `${duration}s`,
        } as React.CSSProperties
      }
    >
      <div
        className="marquee-track flex w-max"
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
        {track}
        <div aria-hidden="true" className="flex">
          {track}
        </div>
      </div>

      {/* Edge fades so the loop doesn't cut hard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink to-transparent"
      />
    </div>
  );
}
