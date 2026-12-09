import { certifications, education, experience } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

export function Background() {
  return (
    <section id="background" aria-labelledby="background-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-0 sm:py-28">
        <Reveal>
          <SectionHead
            index="04"
            label="Background"
            note="experience / education / certs"
            title="Where the work and the study meet."
            id="background-title"
          />
        </Reveal>

        {/* Experience */}
        <Reveal delay={40}>
          <div className="mt-14">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
              Experience
            </h3>
            <ul className="mt-5 border-t border-line-2">
              {experience.map((item) => (
                <li
                  key={`${item.company}-${item.role}`}
                  className="grid gap-4 border-b border-line py-7 sm:grid-cols-[180px_1fr] sm:gap-10"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                      {item.kind ?? "Role"}
                    </p>
                    {item.period ? (
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                        {item.period}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <p className="text-[20px] font-[650] tracking-[-0.02em] text-fg">
                      {item.role}
                    </p>
                    <p className="mt-1 text-[14px] text-fg/75">
                      {item.company}
                      {item.location ? (
                        <span className="text-dim"> &middot; {item.location}</span>
                      ) : null}
                    </p>
                    {item.summary ? (
                      <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-muted">
                        {item.summary}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Education */}
        <Reveal delay={60}>
          <div className="mt-16">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
              Education
            </h3>
            <ul className="mt-5 border-t border-line-2">
              {education.map((item) => (
                <li
                  key={item.institution}
                  className="grid gap-4 border-b border-line py-7 sm:grid-cols-[180px_1fr] sm:gap-10"
                >
                  <div className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-dim">
                    {item.period}
                    {item.current ? (
                      <span className="mt-1 flex items-center gap-1.5 text-signal">
                        <span className="h-1 w-1 rounded-full bg-signal" />
                        current
                      </span>
                    ) : null}
                  </div>
                  <div>
                    <p className="text-[20px] font-[650] tracking-[-0.02em] text-fg">
                      {item.institution}
                    </p>
                    <p className="mt-1 text-[14px] text-fg/75">{item.program}</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                      {[item.degree, item.programEn, item.status]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {item.coursework?.length ? (
                      <p className="mt-3 max-w-lg text-[12.5px] leading-relaxed text-dim">
                        Coursework: {item.coursework.join(", ")}.
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Certifications */}
        <Reveal delay={80}>
          <div className="mt-16">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
              Certifications
            </h3>
            <ul className="mt-5 grid gap-px border border-line-2 bg-line-2 sm:grid-cols-2">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="group flex min-h-[130px] flex-col justify-between gap-6 bg-ink p-5 transition-colors hover:bg-surface"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                    {cert.issuer ?? "Certificate"}
                  </p>
                  <p className="text-[17px] font-[650] leading-snug tracking-[-0.01em] text-fg">
                    {cert.title}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
