import { education } from "@/data/site";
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
            index="05"
            eyebrow="Education"
            title="Studying security, formally"
            description="Software engineering first, then cybersecurity — the academic track behind the on-chain work."
            id="education-title"
          />
        </Reveal>

        <Reveal>
          <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
            {education.map((entry) => (
              <li key={entry.institution} className="relative">
                <span
                  aria-hidden="true"
                  className={
                    entry.current
                      ? "absolute -left-[31px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 ring-4 ring-ink sm:-left-[39px]"
                      : "absolute -left-[29px] top-2 h-2 w-2 rounded-full bg-line ring-4 ring-ink sm:-left-[37px]"
                  }
                />
                <div className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/30 sm:p-8">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-lg font-semibold tracking-tight text-fg">
                      {entry.program}
                    </h3>
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                      {entry.degree}
                    </span>
                    {entry.current ? (
                      <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">
                        Current
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-1 text-sm text-fg/80">{entry.institution}</p>
                  <p className="mt-0.5 font-mono text-xs text-muted">
                    {entry.programEn} · {entry.period}
                  </p>

                  {entry.status || entry.nim ? (
                    <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                      {entry.status ? (
                        <div>
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                            Status
                          </dt>
                          <dd className="mt-0.5 text-fg">{entry.status}</dd>
                        </div>
                      ) : null}
                      {entry.nim ? (
                        <div>
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                            NIM
                          </dt>
                          <dd className="mt-0.5 font-mono text-fg">{entry.nim}</dd>
                        </div>
                      ) : null}
                    </dl>
                  ) : null}

                  {entry.coursework?.length ? (
                    <div className="mt-6 border-t border-line pt-5">
                      <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Relevant coursework
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {entry.coursework.map((course) => (
                          <li
                            key={course}
                            className="rounded-lg border border-line bg-ink/60 px-3 py-1.5 text-sm text-fg/90"
                          >
                            {course}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
