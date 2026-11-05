"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

type Props = {
  text: string;
  className?: string;
};

/**
 * Scrambles the label on hover, then settles back. Width is reserved with a
 * grid overlay so layout never shifts.
 */
export function Scramble({ text, className = "" }: Props) {
  const [display, setDisplay] = useState(text);
  const timer = useRef<number | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, []);

  const run = () => {
    if (reduced.current) return;
    if (timer.current) window.clearInterval(timer.current);

    let frame = 0;
    const total = text.length;

    timer.current = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor(frame / 2);
      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < revealed) return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );

      if (revealed >= total && timer.current) {
        window.clearInterval(timer.current);
        timer.current = null;
        setDisplay(text);
      }
    }, 28);
  };

  return (
    <span
      className={`relative inline-block ${className}`}
      onMouseEnter={run}
      onFocus={run}
      tabIndex={-1}
    >
      <span className="invisible" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0 whitespace-nowrap" aria-hidden="true">
        {display}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
