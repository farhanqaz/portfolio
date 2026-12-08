import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Clock } from "@/components/ui/Clock";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-28">
      <div className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-8 sm:pb-24">
        <Reveal>
          <div className="flex items-baseline justify-between gap-4 border-t border-line pt-5">
            <p className="eyebrow flex items-center gap-2 text-fg">
              <span className="text-dim">07</span>
              <span className="text-line-2">/</span>
              <span>Contact</span>
            </p>
            <Clock className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim" />
          </div>
        </Reveal>

        <Reveal delay={60}>
          <h2
            id="contact-title"
            className="display mt-10 text-[13vw] uppercase leading-[0.85] sm:text-[9vw] lg:text-[7.4rem]"
          >
            Let&rsquo;s build
            <br />
            <span className="outline-fg">something.</span>
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 grid gap-10 border-t border-line pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="max-w-sm text-[13px] leading-relaxed text-muted">
                Open to internships, hackathon teams and on-chain product work.
                Fastest way to reach me is email.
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
                  className="inline-flex items-center gap-1.5 border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-fg/40 hover:text-fg"
                >
                  GitHub <span aria-hidden="true">&#8599;</span>
                </a>
              </li>
              <li>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-fg/40 hover:text-fg"
                >
                  LinkedIn <span aria-hidden="true">&#8599;</span>
                </a>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
