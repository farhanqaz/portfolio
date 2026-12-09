import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Clock } from "@/components/ui/Clock";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1280px] px-5 py-24 sm:px-0 sm:py-32">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            05 / Contact
          </p>
        </Reveal>

        <Reveal delay={50}>
          <h2
            id="contact-title"
            className="mt-6 max-w-[900px] text-balance text-[42px] font-[650] leading-[1.04] tracking-[-0.035em] text-fg sm:text-[64px] lg:text-[94px]"
          >
            Let&rsquo;s build something that matters.
          </h2>
        </Reveal>

        <Reveal delay={90}>
          <div className="mt-14 grid gap-10 border-t border-line-2 pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="max-w-md text-[15px] leading-relaxed text-muted">
                Open to internships, hackathon teams and on-chain product work.
                Reach me by email or on GitHub.
              </p>
              <div className="mt-6">
                <CopyEmail email={site.email} />
              </div>
            </div>

            <ul className="flex flex-wrap gap-3">
              <li>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-line-2 px-5 py-2.5 text-[12px] text-muted transition-colors hover:border-fg/40 hover:text-fg"
                >
                  GitHub <span aria-hidden="true">&#8599;</span>
                </a>
              </li>
              <li>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-line-2 px-5 py-2.5 text-[12px] text-muted transition-colors hover:border-fg/40 hover:text-fg"
                >
                  LinkedIn <span aria-hidden="true">&#8599;</span>
                </a>
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={110}>
          <div className="mt-16 flex items-center justify-between border-t border-line pt-6">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
              &copy; 2026 {site.name}
            </p>
            <p className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
              <Clock />
              <span className="text-line-2">/</span>
              {site.location}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
