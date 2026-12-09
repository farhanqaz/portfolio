import { heroMeta, projects, site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Scene3D } from "@/components/ui/Scene3D";
import { Spotlight } from "@/components/ui/Spotlight";
import { Magnetic } from "@/components/ui/Magnetic";

function SocialIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    GitHub:
      "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.88 1.52 2.34 1.08 2.9.82.09-.64.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.4 9.4 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
    LinkedIn:
      "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.5 8.65 22 11 22 14.1V21h-4v-6.1c0-1.45-.03-3.3-2-3.3-2 0-2.3 1.57-2.3 3.2V21h-4V9Z",
    Email: "M3 5h18v14H3V5Zm2 2v.5l7 5 7-5V7H5Z",
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
      <path d={paths[name] ?? paths.GitHub} />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden pt-14">
      <Spotlight />
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_530px] lg:gap-[84px]">
          {/* Left */}
          <div className="pt-4">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                <span className="h-1 w-1 rounded-full bg-fg" />
                {heroMeta.kicker}
              </p>
            </Reveal>

            <Reveal delay={60}>
              <p className="mt-9 text-[16px] text-muted">{heroMeta.intro}</p>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="display mt-2 text-[10vw] tracking-[-0.06em] sm:text-[8vw] lg:text-[64px]">
                <span className="block">{heroMeta.firstName}</span>
                <span className="outline-fg block">{heroMeta.lastName}.</span>
              </h1>
            </Reveal>

            <Reveal delay={130}>
              <ul className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-fg/90">
                {heroMeta.roles.map((role, i) => (
                  <li key={role} className="flex items-center gap-2">
                    {i > 0 ? (
                      <span aria-hidden="true" className="text-dim">
                        &middot;
                      </span>
                    ) : null}
                    {role}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-fg/80">
                {heroMeta.tagline}
              </p>
            </Reveal>

            <Reveal delay={190}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic strength={5}>
                  <a
                    href="#work"
                    className="group inline-flex items-center gap-3 rounded-[4px] bg-fg px-6 py-3 text-[13px] font-medium text-ink transition-opacity hover:opacity-90"
                  >
                    Explore my work
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-y-0.5"
                    >
                      &#8595;
                    </span>
                  </a>
                </Magnetic>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 rounded-[4px] border border-line-2 px-6 py-3 text-[13px] text-fg transition-colors hover:border-fg/40"
                >
                  Get in touch
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    &#8599;
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <ul className="mt-9 flex flex-wrap items-center gap-6 text-[13px] text-muted">
                <li>
                  <a
                    href={site.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-colors hover:text-fg"
                  >
                    <SocialIcon name="GitHub" /> GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={site.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-colors hover:text-fg"
                  >
                    <SocialIcon name="LinkedIn" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2 transition-colors hover:text-fg"
                  >
                    <SocialIcon name="Email" /> Email
                  </a>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={250}>
              <div className="mt-12 flex items-center gap-3 border-t border-line pt-5 lg:mt-16">
                <span className="dot-live h-1.5 w-1.5 rounded-full bg-signal" />
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {heroMeta.target}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: layered portrait card */}
          <Reveal delay={120} className="relative mx-auto w-full max-w-[530px]">
            <div className="float-card relative">
              <div
                aria-hidden="true"
                className="absolute left-2 top-2 h-full w-full border border-[#3a3b3f]"
              />
              <span className="absolute -left-3 -top-3 z-20 bg-fg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
                Persona / 01
              </span>

              <div className="relative border border-line-2 bg-surface">
                <div className="relative aspect-[530/560] w-full overflow-hidden">
                  <Scene3D className="absolute inset-0" />
                </div>
                <div className="border-t border-line-2 px-5 py-4">
                  <p className="text-[18px] font-semibold tracking-[-0.02em] text-fg">
                    {site.name}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                    Web3 / Security / On-chain
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Project index */}
        <Reveal>
          <div className="mt-14 border border-line-2 p-6">
            <div className="flex items-baseline justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Project index
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                {String(projects.length).padStart(2, "0")} selected
              </p>
            </div>
            <p className="mt-2 text-[16px] text-fg/85">A look inside the work.</p>

            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {projects.map((project, i) => (
                <li key={project.slug}>
                  <a
                    href={project.live ?? project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 border-t border-line py-4"
                  >
                    <span className="w-5 font-mono text-[11px] text-dim">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center border border-line-2 bg-surface font-mono text-[9px] uppercase text-dim">
                      {project.name.slice(0, 2)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                        {project.tags[0]}
                      </span>
                      <span className="mt-0.5 block truncate text-[15px] font-semibold tracking-[-0.01em] text-fg">
                        {project.name}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[14px] text-dim transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                    >
                      &#8599;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Bottom rail */}
        <div className="mt-12 flex items-center justify-between border-l-2 border-line-2 py-1 pl-4">
          <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Step into the work <span aria-hidden="true">&#8595;</span>
          </p>
          <p className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-dim sm:block">
            Web3 &amp; Security / Portfolio
          </p>
        </div>
      </div>
    </section>
  );
}
