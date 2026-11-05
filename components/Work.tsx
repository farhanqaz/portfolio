import { projects, type Project } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Scramble } from "@/components/ui/Scramble";

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function WorkRow({ project, index }: { project: Project; index: number }) {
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
        className="group grid gap-4 py-8 transition-colors sm:grid-cols-[auto_1fr_auto] sm:items-start sm:gap-8 sm:py-10"
      >
        <span className="font-mono text-[11px] tracking-[0.14em] text-dim transition-colors group-hover:text-accent sm:pt-2">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-[26px] font-normal tracking-[-0.03em] text-fg transition-transform duration-500 group-hover:translate-x-1 sm:text-[32px]">
              <Scramble text={project.name} />
            </h3>
            {project.stars ? (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent/70">
                ★ {project.stars}
              </span>
            ) : null}
          </div>

          <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted">
            {project.tagline}
          </p>

          <ul className="mt-5 hidden max-w-2xl space-y-1.5 sm:block">
            {project.highlights.map((line) => (
              <li
                key={line}
                className="flex gap-3 text-[13px] leading-relaxed text-muted/80"
              >
                <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-dim" />
                {line}
              </li>
            ))}
          </ul>

          {project.context ? (
            <p className="mt-4 break-all font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-dim">
              {project.context}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-3 sm:pt-2">
          <ul className="flex flex-wrap gap-x-3 gap-y-1 sm:justify-end">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim"
              >
                {tag}
              </li>
            ))}
          </ul>
          <span className="ml-auto flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-accent sm:ml-0">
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
    <section id="work" aria-labelledby="work-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8 sm:pb-32">
        <Reveal>
          <div className="flex items-baseline justify-between border-t border-line pt-6">
            <h2 id="work-title" className="eyebrow text-fg">
              Selected work
            </h2>
            <p className="eyebrow">
              {String(projects.length).padStart(2, "0")} projects
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <ul className="mt-2 border-t border-line">
            {projects.map((project, i) => (
              <WorkRow key={project.slug} project={project} index={i} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
