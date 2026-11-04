import { skillGroups } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16">
          <Reveal>
            <div className="border-t border-line pt-6">
              <h2 id="skills-title" className="eyebrow text-fg">
                Skills
              </h2>
              <p className="mt-6 max-w-xs text-[22px] font-normal leading-[1.3] tracking-[-0.02em] text-fg sm:text-[26px]">
                The stack behind the work — studied, shipped, or both.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.label} className="border-t border-line pt-5">
                  <dt className="eyebrow">{group.label}</dt>
                  <dd className="mt-4">
                    <ul className="space-y-2">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="text-[15px] leading-relaxed text-fg/90"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
