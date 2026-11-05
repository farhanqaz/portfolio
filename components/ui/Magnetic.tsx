"use client";

import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Max offset in px. Keep it small, this should be felt, not seen. */
  strength?: number;
  className?: string;
};

/** Pulls its child slightly toward the cursor. */
export function Magnetic({ children, strength = 6, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);

  const move = (event: React.PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
  };

  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate3d(0,0,0)";
  };

  return (
    <span
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      className={`inline-block transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </span>
  );
}
