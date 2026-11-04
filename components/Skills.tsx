import { skillGroups } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Skills"
            title="The stack I actually use"
            description="Grouped honestly — what I've studied, what I've shipped with, and the tooling in between."
            id="skills-title"
          />
        </Reveal>

        <div className="grid gap-3 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.label}
              delay={i * 60}
              className={
                i === skillGroups.length - 1 ? "md:col-span-2" : undefined
              }
            >
              <div className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/30 sm:p-7">
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-fg">
                    {group.label}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-gradient-to-r from-line to-transparent"
                  />
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-line bg-ink/60 px-3 py-1.5 text-sm text-fg/90 transition-colors hover:border-accent-2/40 hover:text-fg"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
