import { projects, type Project } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRightIcon, GitHubIcon, StarIcon } from "@/components/ui/Icons";

const languageColors = ["#34d399", "#22d3ee", "#818cf8", "#f59e0b"];

function LanguageBar({ languages }: { languages: Project["languages"] }) {
  if (!languages || languages.length === 0) return null;
  const total = languages.reduce((sum, l) => sum + l.bytes, 0);
  if (total <= 0) return null;

  return (
    <div className="mt-5">
      <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        {languages.map((lang, i) => (
          <span
            key={lang.name}
            style={{
              width: `${(lang.bytes / total) * 100}%`,
              backgroundColor: languageColors[i % languageColors.length],
            }}
            title={`${lang.name} — ${lang.bytes.toLocaleString("en-US")} bytes`}
          />
        ))}
      </div>
      <p className="mt-2 font-mono text-[11px] text-muted">
        {languages.map((l) => l.name).join(" · ")}
      </p>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal
      as="article"
      delay={index * 70}
      className={project.featured ? "sm:col-span-2" : ""}
    >
      <a
        href={project.live ?? project.repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.name} — open ${
          project.live ? "live site" : "repository"
        } in a new tab`}
        className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_60px_-30px_rgba(52,211,153,0.55)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold tracking-tight text-fg">
              {project.name}
            </h3>
            {project.stars ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                <StarIcon className="h-3 w-3 text-accent" />
                {project.stars}
              </span>
            ) : null}
          </div>
          <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-muted transition-all duration-300 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-line bg-ink/60 px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <ul className="mt-5 space-y-2">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5 text-sm text-fg/90">
              <span
                aria-hidden="true"
                className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent-2"
              />
              <span className="text-pretty leading-snug">{highlight}</span>
            </li>
          ))}
        </ul>

        {project.context ? (
          <p className="mt-5 rounded-lg border border-line/80 bg-ink/40 p-3 font-mono text-[11px] leading-relaxed text-muted">
            {project.context}
          </p>
        ) : null}

        <LanguageBar languages={project.languages} />

        <div className="mt-auto flex items-center gap-4 pt-6 font-mono text-xs">
          {project.live ? (
            <span className="inline-flex items-center gap-1.5 text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Live
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1.5 text-muted transition-colors group-hover:text-fg">
            <GitHubIcon className="h-3.5 w-3.5" />
            Repo
          </span>
        </div>
      </a>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Projects"
            title="Shipped, not just studied"
            description="Real products on Stellar Soroban and Solana — from trustless savings circles to reclaiming locked rent SOL."
            id="projects-title"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
