import { site, tools, heroTags, stats } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Scene3D } from "@/components/ui/Scene3D";
import { Magnetic } from "@/components/ui/Magnetic";

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden pt-28 sm:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(99,240,192,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,240,192,0.055)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,black,transparent_78%)]"
      />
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
                I build savings and wallet tools on Stellar and Solana, where{" "}
                <span className="text-fg">the rules sit on-chain</span> and keys stay
                with you.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Magnetic strength={7}>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-ink transition-opacity hover:opacity-85"
                  >
                    See the work
                    <span aria-hidden="true">&#8595;</span>
                  </a>
                </Magnetic>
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

            <Reveal delay={260}>
              <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-5">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dd className="text-[24px] leading-none tracking-[-0.02em] text-accent">
                      {stat.value}
                    </dd>
                    <dt className="mt-2 font-mono text-[9px] uppercase leading-tight tracking-[0.14em] text-dim">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Right: arched panel with monogram + floating discipline pills */}
          <Reveal delay={120} className="relative mx-auto w-full max-w-[400px]">
            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[28px] border border-accent/15 bg-[radial-gradient(120%_85%_at_50%_0%,#0e2429_0%,#081114_55%,#04070a_100%)]">
                {/* Interactive 3D core */}
                <Scene3D className="absolute inset-x-3 bottom-14 top-12 z-10" />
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
              <span className="absolute z-20 -left-2 top-[18%] rounded-full border border-line bg-ink/90 px-3.5 py-1.5 text-[11px] tracking-tight text-accent backdrop-blur-sm sm:-left-6">
                {heroTags[0]}
              </span>
              <span className="absolute z-20 -right-1 top-[45%] rounded-full border border-line bg-ink/90 px-3.5 py-1.5 text-[11px] tracking-tight text-accent backdrop-blur-sm sm:-right-5">
                {heroTags[1]}
              </span>
              <span className="absolute z-20 -left-1 bottom-[22%] rounded-full border border-line bg-ink/90 px-3.5 py-1.5 text-[11px] tracking-tight text-accent backdrop-blur-sm sm:-left-4">
                {heroTags[2]}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-full border border-line px-4 py-2.5">
              <span className="flex items-center gap-2 text-[12px] text-muted">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                />
                {site.availability}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
                drag to rotate
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
