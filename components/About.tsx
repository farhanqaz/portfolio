import { aboutParagraphs, aboutStatement, focusPoints } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-28">
      <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14">
        <Reveal>
          <SectionHead index="01" label="About" note="who / what" />
        </Reveal>

        <Reveal delay={60}>
          <h2
            id="about-title"
            className="mt-10 max-w-4xl text-balance text-[28px] font-medium leading-[1.2] tracking-[-0.035em] text-fg sm:text-[42px] lg:text-[48px]"
          >
            {aboutStatement.lead}{" "}
            <span className="text-dim">{aboutStatement.tail}</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <div className="space-y-5">
              {aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-xl text-[14px] leading-[1.8] text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="border border-line">
              <p className="border-b border-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                operating principles
              </p>
              <ul className="divide-y divide-line">
                {focusPoints.map((point, i) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 px-4 py-4 text-[13px] leading-relaxed text-fg/90"
                  >
                    <span className="font-mono text-[10px] text-dim">
                      0{i + 1}
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
