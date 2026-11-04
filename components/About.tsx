import { aboutParagraphs, site } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MapPinIcon, ShieldIcon } from "@/components/ui/Icons";

const focusPoints = [
  "Verifiable trust — rules enforced in public on-chain",
  "Self-custody — keys stay with the user",
  "Security-first by study and by practice",
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="Security student, on-chain builder"
            id="about-title"
          />
        </Reveal>

        <div className="grid gap-3 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="h-full space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
              {aboutParagraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-pretty leading-relaxed text-muted first:text-fg"
                >
                  {paragraph}
                </p>
              ))}
              <p className="flex items-center gap-2 pt-1 font-mono text-xs text-muted">
                <MapPinIcon className="h-4 w-4" />
                {site.location} — {site.locationNote}
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            <div className="flex h-full flex-col rounded-2xl border border-line bg-gradient-to-b from-surface to-surface-2 p-6 sm:p-8">
              <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                <ShieldIcon className="h-5 w-5" />
              </span>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
                What I optimize for
              </h3>
              <ul className="mt-4 space-y-3">
                {focusPoints.map((point) => (
                  <li key={point} className="flex gap-3 text-sm text-fg">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent to-accent-2"
                    />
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
