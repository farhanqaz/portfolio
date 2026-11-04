import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8 sm:pb-28">
        <Reveal>
          <div className="border-t border-line pt-6">
            <p className="eyebrow">Contact</p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h2
            id="contact-title"
            className="display mt-10 text-[16vw] leading-[0.85] sm:text-[10vw] lg:text-[9rem]"
          >
            Let&rsquo;s talk
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-10 flex flex-col gap-10 border-t border-line pt-10 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="max-w-sm text-[15px] leading-relaxed text-muted">
                Open to internships, hackathon teams and on-chain product work.
                Fastest way to reach me is email.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="link-line mt-5 inline-block text-[18px] tracking-[-0.01em] text-fg sm:text-[22px]"
              >
                {site.email}
              </a>
            </div>

            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              <li>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line text-[13px] text-muted hover:text-fg"
                >
                  GitHub &#8599;
                </a>
              </li>
              <li>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line text-[13px] text-muted hover:text-fg"
                >
                  LinkedIn &#8599;
                </a>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
