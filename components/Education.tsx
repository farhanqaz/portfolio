import { education, coursework } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="scroll-mt-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Education"
            title="Studying security, formally"
            id="education-title"
          />
        </Reveal>

        <Reveal>
          <ol className="relative border-l border-line pl-6 sm:pl-8">
            <li className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 ring-4 ring-ink sm:-left-[39px]"
              />
              <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-xl font-semibold tracking-tight text-fg">
                    {education.program}
                  </h3>
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                    {education.degree}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-muted">
                  {education.programEn}
                </p>

                <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Semester
                    </dt>
                    <dd className="mt-0.5 text-fg">{education.semester}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      NIM
                    </dt>
                    <dd className="mt-0.5 font-mono text-fg">{education.nim}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-fg">{education.location}</dd>
                  </div>
                </dl>

                <div className="mt-6 border-t border-line pt-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Relevant coursework
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {coursework.map((course) => (
                      <li
                        key={course}
                        className="rounded-lg border border-line bg-ink/60 px-3 py-1.5 text-sm text-fg/90"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
