import { experience } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MapPinIcon } from "@/components/ui/Icons";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title="Work alongside the build"
            description="Hospitality and service roles — guest-facing work that trained the discipline the engineering side runs on."
            id="experience-title"
          />
        </Reveal>

        <Reveal>
          <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
            {experience.map((entry) => (
              <li key={`${entry.company}-${entry.role}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 ring-4 ring-ink sm:-left-[39px]"
                />
                <div className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/30 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold tracking-tight text-fg">
                      {entry.role}
                      <span className="text-muted"> · </span>
                      <span className="text-gradient">{entry.company}</span>
                    </h3>
                    <p className="font-mono text-xs text-muted">
                      {entry.period} · {entry.duration}
                    </p>
                  </div>

                  {entry.location ? (
                    <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                      <MapPinIcon className="h-3.5 w-3.5" />
                      {entry.location}
                    </p>
                  ) : null}

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {entry.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
