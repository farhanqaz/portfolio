import { projects, type Project } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Scramble } from "@/components/ui/Scramble";

function Card({ project, index }: { project: Project; index: number }) {
  const href = project.live ?? project.repo;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name}, open ${project.live ? "live site" : "repository"} in a new tab`}
      className="lift group flex h-full flex-col border border-line-2 bg-ink hover:border-[#3f4247] hover:bg-surface"
    >
      <div className="relative flex h-[150px] items-end justify-between border-b border-line-2 bg-[linear-gradient(135deg,#17191c_0%,#101113_60%)] p-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
          {String(index + 1).padStart(2, "0")} / {project.tags[0]}
        </span>
        <span className="font-mono text-[42px] font-medium leading-none tracking-[-0.06em] text-line-2 transition-colors group-hover:text-fg/20">
          {project.name.slice(0, 2).toUpperCase()}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[19px] font-[650] tracking-[-0.02em] text-fg">
            <Scramble text={project.name} />
          </h3>
          <span
            aria-hidden="true"
            className="text-[13px] text-dim transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
          >
            &#8599;
          </span>
        </div>

        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
          {project.tagline}
        </p>

        <ul className="mt-4 space-y-1.5">
          {project.highlights.slice(0, 2).map((line) => (
            <li key={line} className="flex gap-2.5 text-[12px] leading-relaxed text-dim">
              <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-line-2" />
              <span className="line-clamp-2">{line}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-dim"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-0 sm:py-28">
        <Reveal>
          <SectionHead
            index="03"
            label="Selected work"
            note={`${String(projects.length).padStart(2, "0")} projects`}
            title="Contracts in production, interfaces people actually sign."
            id="work-title"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 50}>
              <Card project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
