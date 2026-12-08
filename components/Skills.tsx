import { skillGroups } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-28">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHead
            index="03"
            label="Capabilities"
            note="configure / operate / ship"
            title="From contract logic to the interface someone actually signs."
            id="skills-title"
          />
        </Reveal>

        <Reveal delay={60}>
          <div className="mt-10 grid border-l border-t border-line sm:grid-cols-2">
            {skillGroups.map((group, i) => (
              <div
                key={group.label}
                className={`border-b border-r border-line p-6 sm:p-8 ${
                  i === skillGroups.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                    {String(i + 1).padStart(2, "0")} / {group.label}
                  </p>
                  <span className="font-mono text-[9px] text-dim">
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.025em] text-fg sm:text-[26px]">
                  {group.blurb}
                </h3>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-fg/40 hover:text-fg"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
