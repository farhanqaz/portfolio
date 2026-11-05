"use client";

import { useRef, useState } from "react";

/** Email as a copy button, with a "Copied" confirmation. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<number | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timeout.current) window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex items-baseline gap-3 text-left"
      aria-label={`Copy email address ${email}`}
    >
      <span className="link-line text-[18px] tracking-[-0.01em] text-fg sm:text-[22px]">
        {email}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim transition-colors group-hover:text-accent">
        {copied ? "Copied" : "Copy"}
      </span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </button>
  );
}
