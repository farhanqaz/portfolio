import { certifications, education, experience } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

export function Background() {
  return (
    <section id="background" aria-labelledby="background-title" className="scroll-mt-28">
      <div className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-8 sm:pb-24">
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
        <Reveal delay={60}>
          <div className="mt-12">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
              04.1 / Experience
            </p>
            <ul className="mt-5 border-t border-line">
              {experience.map((item) => (
                <li
                  key={`${item.company}-${item.role}`}
                  className="grid gap-3 border-b border-line py-6 sm:grid-cols-[160px_1fr] sm:gap-8"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                    {item.kind ?? "Role"}
                  </p>
                  <div>
                    <p className="text-[18px] font-medium tracking-[-0.02em] text-fg">
                      {item.role}{" "}
                      <span className="text-dim">·</span>{" "}
                      <span className="text-fg/80">{item.company}</span>
                    </p>
                    {item.summary ? (
                      <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted">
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
        <Reveal delay={80}>
          <div className="mt-14">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
              05 / Education
            </p>
            <ul className="mt-5 border-t border-line">
              {education.map((item) => (
                <li
                  key={item.institution}
                  className="grid gap-3 border-b border-line py-6 sm:grid-cols-[160px_1fr] sm:gap-8"
                >
                  <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-dim">
                    {item.period}
                    {item.current ? (
                      <span className="mt-2 flex items-center gap-1.5 text-signal">
                        <span className="h-1 w-1 rounded-full bg-signal" />
                        current
                      </span>
                    ) : null}
                  </p>
                  <div>
                    <p className="text-[18px] font-medium tracking-[-0.02em] text-fg">
                      {item.institution}
                    </p>
                    <p className="mt-1 text-[13px] text-muted">
                      {item.program} ({item.programEn})
                    </p>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                      {[item.degree, item.status].filter(Boolean).join(" · ")}
                    </p>
                    {item.coursework?.length ? (
                      <p className="mt-2 max-w-lg text-[12.5px] leading-relaxed text-dim">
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
        <Reveal delay={100}>
          <div className="mt-14">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
              06 / Certifications
            </p>
            <ul className="mt-5 grid border-l border-t border-line sm:grid-cols-2">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="group flex flex-col justify-between gap-6 border-b border-r border-line p-5 transition-colors hover:bg-surface"
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                    {cert.issuer ?? "Certificate"}
                  </span>
                  <span className="text-[16px] font-medium leading-snug tracking-[-0.01em] text-fg">
                    {cert.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
