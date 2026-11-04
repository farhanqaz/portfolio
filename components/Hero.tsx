import { site, tools, heroTags } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="pt-28 sm:pt-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Left: oversized greeting, pitch, meta */}
          <div className="lg:pt-6">
            <Reveal>
              <h1 className="display text-[19vw] leading-[0.82] sm:text-[13vw] lg:text-[10.5rem]">
                {site.greeting}
              </h1>
            </Reveal>

            <Reveal delay={80}>
              <p className="mt-8 max-w-sm text-[15px] leading-relaxed text-muted">
                This is Farhan —{" "}
                <span className="text-fg">{site.role}</span>. I turn blockchain
                ideas into products people can actually sign.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-medium text-ink transition-opacity hover:opacity-85"
                >
                  See the work
                  <span aria-hidden="true">&#8595;</span>
                </a>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
                >
                  GitHub
                </a>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
                >
                  LinkedIn
                </a>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-12 sm:mt-20">
                <p className="eyebrow">Tools I build with</p>
                <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {tools.map((tool) => (
                    <li
                      key={tool}
                      className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Right: arched panel with monogram + floating discipline pills */}
          <Reveal delay={120} className="relative mx-auto w-full max-w-[400px]">
            <div className="relative">
              <div className="grain relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[28px] border border-line/80 bg-[radial-gradient(120%_85%_at_50%_0%,#1c1712_0%,#0d0b09_55%,#070606_100%)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-end justify-center"
                >
                  <span className="display select-none pb-10 text-[10rem] leading-none text-cream/[0.14]">
                    {site.monogram}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 pb-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                    {site.handle}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                    {site.location}
                  </span>
                </div>
              </div>

              {/* Floating pills, mirroring the reference composition */}
              <span className="absolute -left-2 top-[18%] rounded-full border border-line bg-ink/90 px-3.5 py-1.5 text-[11px] tracking-tight text-cream backdrop-blur-sm sm:-left-6">
                {heroTags[0]}
              </span>
              <span className="absolute -right-1 top-[45%] rounded-full border border-line bg-ink/90 px-3.5 py-1.5 text-[11px] tracking-tight text-cream backdrop-blur-sm sm:-right-5">
                {heroTags[1]}
              </span>
              <span className="absolute -left-1 bottom-[22%] rounded-full border border-line bg-ink/90 px-3.5 py-1.5 text-[11px] tracking-tight text-cream backdrop-blur-sm sm:-left-4">
                {heroTags[2]}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-full border border-line px-4 py-2.5">
              <span className="flex items-center gap-2 text-[12px] text-muted">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-cream"
                />
                {site.availability}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
                2026
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
