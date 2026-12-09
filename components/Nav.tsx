"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-line-2 transition-colors duration-300 ${
        scrolled ? "bg-ink/95 backdrop-blur-sm" : "bg-ink"
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-[1280px] items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label={`${site.name}, back to top`}>
          <span className="grid h-8 w-8 place-items-center rounded-full border border-line-2 bg-surface font-mono text-[10px] text-fg">
            fq
          </span>
          <span className="text-[20px] font-bold tracking-[-0.04em] text-fg">
            farhan.
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[13px] text-muted transition-colors hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#work"
                className="flex items-center gap-1 text-[13px] text-muted transition-colors hover:text-fg"
              >
                Projects <span aria-hidden="true" className="text-[11px]">&#8599;</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a href="#contact" className="hidden items-center gap-2 text-[13px] text-fg sm:flex">
            Let&rsquo;s talk
            <span aria-hidden="true" className="text-[13px]">&#8599;</span>
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="hidden h-9 w-9 place-items-center rounded-full border border-line-2 text-muted transition-colors hover:border-fg/40 hover:text-fg sm:grid"
          >
            <span aria-hidden="true" className="text-[13px]">@</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-9 items-center gap-2 border border-line-2 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg lg:hidden"
          >
            {open ? "close" : "menu"}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line-2 bg-ink px-5 pb-6 pt-2 lg:hidden"
      >
        <ul>
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-line py-4 text-[22px] font-semibold tracking-[-0.02em] text-fg"
              >
                {link.label}
                <span className="font-mono text-[10px] tracking-[0.16em] text-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${site.email}`}
          className="mt-5 flex items-center justify-between border border-line-2 px-4 py-3 text-[13px] text-fg"
        >
          {site.email}
          <span aria-hidden="true">&#8599;</span>
        </a>
      </div>
    </header>
  );
}
