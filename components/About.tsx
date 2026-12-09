import { aboutParagraphs, aboutStatement, focusPoints, stats } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-0 sm:py-28">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            01 / About
          </p>
        </Reveal>

        <div className="mt-5 grid gap-10 lg:grid-cols-[1fr_520px] lg:gap-[84px]">
          <Reveal delay={40}>
            <h2
              id="about-title"
              className="max-w-[560px] text-balance text-[34px] font-[650] leading-[1.1] tracking-[-0.03em] text-fg sm:text-[44px] lg:text-[52px]"
            >
              {aboutStatement.lead}
            </h2>
            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.6] text-muted">
              {aboutStatement.tail}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="space-y-5 text-[14px] leading-[1.75] text-muted">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Stats row, reference-style 01/06 numbers */}
        <Reveal delay={60}>
          <dl className="mt-16 grid grid-cols-3 gap-6 border-t border-line-2 pt-8">
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex gap-4">
                <span className="font-mono text-[10px] text-dim">
                  0{i + 1}
                </span>
                <div>
                  <dd className="text-[34px] font-[650] leading-none tracking-[-0.03em] text-fg">
                    <CountUp value={Number(stat.value)} />
                  </dd>
                  <dt className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                    {stat.label}
                  </dt>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={100}>
          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2">
            {focusPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-[13px] text-muted"
              >
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-dim" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
