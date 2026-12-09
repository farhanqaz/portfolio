import { skillGroups } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-0 sm:py-28">
        <Reveal>
          <SectionHead
            index="02"
            label="Capabilities"
            note="configure / operate / ship"
            title="From contract logic to the interface someone actually signs."
            id="skills-title"
          />
        </Reveal>

        <div className="mt-12 grid gap-px border border-line-2 bg-line-2 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.label}
              delay={i * 40}
              className={
                i === skillGroups.length - 1 && skillGroups.length % 2 === 1
                  ? "sm:col-span-2"
                  : ""
              }
            >
              <div className="group h-full bg-ink p-7 transition-colors hover:bg-surface sm:p-8">
                <div className="flex items-baseline justify-between">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                    {String(i + 1).padStart(2, "0")} / Configure &amp; operate
                  </p>
                  <span className="font-mono text-[9px] text-dim">
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-6 text-[24px] font-[650] tracking-[-0.02em] text-fg">
                  {group.label}
                </h3>
                <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-muted">
                  {group.blurb}
                </p>

                <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted transition-colors group-hover:border-line-2 group-hover:text-fg/80"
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
