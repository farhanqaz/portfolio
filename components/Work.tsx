import { projects, type Project } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Scramble } from "@/components/ui/Scramble";

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function Row({ project, index }: { project: Project; index: number }) {
  const href = project.live ?? project.repo;

  return (
    <li className="border-b border-line">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.name}, open ${
          project.live ? "live site" : "repository"
        } in a new tab`}
        className="group grid gap-5 py-7 transition-colors sm:grid-cols-[46px_1fr_auto] sm:gap-8 sm:py-8"
      >
        <span className="font-mono text-[10px] tracking-[0.16em] text-dim transition-colors group-hover:text-signal">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-[24px] font-semibold tracking-[-0.03em] text-fg transition-transform duration-500 group-hover:translate-x-1 sm:text-[30px]">
              <Scramble text={project.name} />
            </h3>

          </div>

          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted">
            {project.tagline}
          </p>

          <ul className="mt-4 hidden max-w-2xl space-y-1.5 sm:block">
            {project.highlights.map((line) => (
              <li
                key={line}
                className="flex gap-3 text-[12.5px] leading-relaxed text-dim"
              >
                <span
                  aria-hidden="true"
                  className="mt-[9px] h-1 w-1 shrink-0 bg-line-2"
                />
                {line}
              </li>
            ))}
          </ul>

          {project.context ? (
            <p className="mt-3 break-all font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-dim/80">
              {project.context}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-3 sm:pt-1">
          <ul className="flex flex-wrap gap-x-3 gap-y-1 sm:justify-end">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-dim"
              >
                {tag}
              </li>
            ))}
          </ul>
          <span className="ml-auto flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-fg sm:ml-0">
            {project.live ? "Live" : "Repo"}
            <Arrow />
          </span>
        </div>
      </a>
    </li>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-28">
      <div className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-8 sm:pb-24">
        <Reveal>
          <SectionHead
            index="02"
            label="Selected work"
            note={`${String(projects.length).padStart(2, "0")} projects`}
            title="Shipped contracts, live interfaces, one rule: the chain holds the rules."
            id="work-title"
          />
        </Reveal>

        <Reveal delay={60}>
          <ul className="mt-10 border-t border-line">
            {projects.map((project, i) => (
              <Row key={project.slug} project={project} index={i} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
