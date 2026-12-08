"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-line bg-ink"
          : "border-line bg-ink"
      }`}
    >
      {/* Row 1 */}
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-3"
          aria-label={`${site.name}, back to top`}
        >
          <span className="grid h-8 w-8 place-items-center rounded-full border border-fg/25 font-mono text-[10px] tracking-[0.04em] text-fg">
            fq
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-fg">
            farhan.
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={`mailto:${site.email}`}
            className="group hidden items-center gap-2 text-[12px] text-fg sm:inline-flex"
          >
            <span className="border-b border-fg/30 pb-0.5 transition-colors group-hover:border-fg">
              Let&rsquo;s talk
            </span>
            <span
              aria-hidden="true"
              className="text-[13px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              &#8599;
            </span>
          </a>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-line sm:block"
          />

          <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-dim sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            available
          </span>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-9 items-center gap-2 border border-line px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg md:hidden"
          >
            {open ? "close" : "menu"}
          </button>
        </div>
      </div>

      {/* Row 2: section index */}
      <nav aria-label="Primary" className="hidden border-t border-line md:block">
        <ul className="mx-auto grid max-w-[1240px] grid-cols-4 px-5 sm:px-8">
          {navLinks.map((link, i) => (
            <li
              key={link.href}
              className={i > 0 ? "border-l border-line" : undefined}
            >
              <a
                href={link.href}
                className="group flex items-center gap-3 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:bg-surface hover:text-fg first:pl-0"
              >
                <span className="text-dim transition-colors group-hover:text-fg">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-ink px-5 pb-6 pt-2 md:hidden"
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
          className="mt-5 flex items-center justify-between border border-fg/20 px-4 py-3 text-[13px] text-fg"
        >
          {site.email}
          <span aria-hidden="true">&#8599;</span>
        </a>
      </div>
    </header>
  );
}
