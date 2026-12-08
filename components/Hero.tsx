import { heroMeta, site, stats } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Scene3D } from "@/components/ui/Scene3D";
import { Magnetic } from "@/components/ui/Magnetic";

function CornerTicks() {
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute -left-px -top-px h-3 w-3 border-l border-t border-fg/60"
      />
      <span
        aria-hidden="true"
        className="absolute -right-px -top-px h-3 w-3 border-r border-t border-fg/60"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-fg/60"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-fg/60"
      />
    </>
  );
}

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="pt-28 md:pt-[132px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-14 pb-16 pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pb-14">
          {/* Left */}
          <div className="flex flex-col">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <span className="h-1 w-1 rounded-full bg-signal" />
                {heroMeta.kicker}
              </p>
            </Reveal>

            <Reveal delay={60}>
              <p className="mt-10 text-[15px] text-muted">{heroMeta.intro}</p>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="display mt-2 text-[10.2vw] tracking-[-0.05em] sm:text-[8vw] lg:text-[4.3rem]">
                <span className="block leading-[0.88]">{heroMeta.firstName}</span>
                <span className="outline-fg block pb-2 leading-[1.02]">{heroMeta.lastName}.</span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                {heroMeta.roles.map((role) => (
                  <li
                    key={role}
                    className="flex items-center gap-2 text-[13px] text-fg/85"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-dim"
                    />
                    {role}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Magnetic strength={6}>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 border border-fg/25 px-5 py-2.5 text-[12px] font-medium text-fg transition-colors hover:bg-fg hover:text-ink"
                  >
                    See the work
                    <span aria-hidden="true">&#8595;</span>
                  </a>
                </Magnetic>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-line px-5 py-2.5 text-[12px] text-muted transition-colors hover:border-fg/40 hover:text-fg"
                >
                  GitHub
                  <span aria-hidden="true">&#8599;</span>
                </a>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-line px-5 py-2.5 text-[12px] text-muted transition-colors hover:border-fg/40 hover:text-fg"
                >
                  LinkedIn
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={220} className="mt-12 lg:mt-auto">
              <dl className="grid grid-cols-3 border-t border-line">
                {stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`py-4 ${i > 0 ? "border-l border-line pl-5" : ""}`}
                  >
                    <dd className="text-[22px] leading-none tracking-[-0.03em] text-fg">
                      {stat.value}
                    </dd>
                    <dt className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Right: framed 3D card */}
          <Reveal delay={120} className="w-full">
            <div className="relative">
              <span className="absolute -top-3 left-6 z-20 bg-ink px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fg">
                Persona / 01
              </span>

              <div className="relative border border-line bg-surface">
                <CornerTicks />
                <div className="relative aspect-[1/1.02] w-full overflow-hidden">
                  <Scene3D className="absolute inset-0" />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/90 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-3 flex items-end justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                    <span>{site.handle}</span>
                    <span>{site.location}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-line px-4 py-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                    drag to rotate
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                    2026
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border border-line px-4 py-2.5">
                <span className="flex items-center gap-2 text-[11px] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                  {heroMeta.target}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                  gmt+7
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
