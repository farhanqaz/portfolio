import { certifications } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="scroll-mt-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Certifications"
            title="Proof of the bootcamp route"
            description="Bootcamps, work trials and community programmes — how a self-taught developer keeps pace with the chain."
            id="certifications-title"
          />
        </Reveal>

        <Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {certifications.map((cert) => (
              <li
                key={cert.title}
                className="group flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M12 3l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.3l6-.8z" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-semibold leading-snug text-fg">
                    {cert.title}
                  </p>
                  {cert.issuer ? (
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                      {cert.issuer}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
