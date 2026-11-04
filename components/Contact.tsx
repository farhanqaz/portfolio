import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/ui/Icons";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div className="absolute left-1/2 top-0 h-[320px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[120px]" />
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(30,30,38,0.4)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,30,38,0.4)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_50%_60%_at_50%_40%,black,transparent)]" />
            </div>

            <div className="relative">
              <p className="eyebrow">07 — Contact</p>
              <h2
                id="contact-title"
                className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-fg sm:text-5xl"
              >
                Let&apos;s build something{" "}
                <span className="text-gradient">trustworthy</span>.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted">
                {site.availability}. Whether it&apos;s an internship, a
                hackathon team, or an on-chain product — reach out.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="group inline-flex items-center gap-2 rounded-xl border border-line bg-ink/60 px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent/50"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <a
                href={`mailto:${site.email}`}
                className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
              >
                <MailIcon className="h-4 w-4" />
                {site.email}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
