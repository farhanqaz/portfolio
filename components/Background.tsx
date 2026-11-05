import { education, experience, certifications } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function Background() {
  return (
    <section
      id="background"
      aria-labelledby="background-title"
      className="scroll-mt-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8 sm:pb-32">
        <Reveal>
          <div className="flex items-baseline justify-between border-t border-line pt-6">
            <h2 id="background-title" className="eyebrow text-fg">
              Background
            </h2>
            <p className="eyebrow">Experience · Education · Certifications</p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Experience */}
          <Reveal>
            <div>
              <h3 className="eyebrow text-dim">Experience</h3>
              <ul className="mt-6 space-y-8">
                {experience.map((item) => (
                  <li key={`${item.company}-${item.role}`}>
                    <p className="text-[19px] tracking-[-0.01em] text-fg">
                      {item.role} · <span className="text-accent">{item.company}</span>
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                      {[item.kind, item.period, item.location]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {item.summary ? (
                      <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
                        {item.summary}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Education */}
          <Reveal delay={100}>
            <div>
              <h3 className="eyebrow text-dim">Education</h3>
              <ul className="mt-6 space-y-8">
                {education.map((item) => (
                  <li key={item.institution}>
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <p className="text-[19px] tracking-[-0.01em] text-fg">
                        {item.institution}
                      </p>
                      {item.current ? (
                        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                          Current
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-[14px] text-muted">
                      {item.program} ({item.programEn})
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                      {[item.degree, item.period, item.status, item.nim ? `NIM ${item.nim}` : null]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {item.coursework?.length ? (
                      <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted/80">
                        Coursework: {item.coursework.join(", ")}.
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Certifications */}
        <Reveal delay={60}>
          <div className="mt-20 border-t border-line pt-6">
            <h3 className="eyebrow text-dim">Certifications</h3>
            <ul className="mt-6 grid gap-x-12 gap-y-4 sm:grid-cols-2">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-line/60 pb-3"
                >
                  <span className="text-[15px] text-fg/90">{cert.title}</span>
                  {cert.issuer ? (
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
                      {cert.issuer}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
