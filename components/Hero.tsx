import { site } from "@/data/site";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MapPinIcon,
} from "@/components/ui/Icons";

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden"
    >
      {/* Animated background: radial glows + grid, no images */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px] animate-drift" />
        <div className="absolute -right-24 top-24 h-[380px] w-[380px] rounded-full bg-accent-2/15 blur-[130px] animate-pulse-glow" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(30,30,38,0.55)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,30,38,0.55)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_35%,black,transparent)]" />
      </div>

      <div className="relative mx-auto flex max-w-[1120px] flex-col items-start px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <div className="animate-float">
          <div className="rounded-full bg-gradient-to-br from-accent to-accent-2 p-[2px] shadow-[0_0_50px_-14px_rgba(34,211,238,0.8)]">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-ink">
              <span className="font-mono text-2xl font-bold tracking-tight text-gradient">
                {site.monogram}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-xs tracking-wide text-accent">
            {site.availability}
          </span>
        </div>

        <h1 className="mt-6 max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
          {site.name}
        </h1>

        <p className="mt-4 font-mono text-sm text-muted sm:text-base">
          <span className="text-gradient">{site.role}</span>
          <span className="mx-3 text-muted/60" aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPinIcon className="h-4 w-4 text-muted" />
            {site.location}
          </span>
        </p>

        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
          {site.pitch}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            View Projects
            <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent/50"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent/50"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
