import { aboutParagraphs, aboutStatement, focusPoints } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-16 sm:px-8 sm:pb-32 sm:pt-24">
        <Reveal>
          <p className="eyebrow text-center">About me</p>
        </Reveal>

        <Reveal delay={80}>
          <h2
            id="about-title"
            className="mx-auto mt-8 max-w-4xl text-balance text-center text-[26px] font-normal leading-[1.25] tracking-[-0.02em] text-fg sm:text-[38px] sm:leading-[1.22] lg:text-[44px]"
          >
            {aboutStatement.split(" — ")[0]}{" "}
            <span className="text-dim">— {aboutStatement.split(" — ")[1]}</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-12 sm:mt-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <Reveal>
            <div className="space-y-6 border-t border-line pt-8">
              {aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-xl text-[15px] leading-[1.75] text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border-t border-line pt-8">
              <p className="eyebrow">What I optimise for</p>
              <ul className="mt-6 space-y-4">
                {focusPoints.map((point, i) => (
                  <li key={point} className="flex gap-4 text-[14px] text-fg">
                    <span className="font-mono text-[11px] text-dim">
                      0{i + 1}
                    </span>
                    <span className="leading-relaxed">{point}</span>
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
