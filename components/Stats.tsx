import { stats } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function Stats() {
  return (
    <section aria-label="At a glance" className="relative">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <Reveal>
          <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-line bg-surface/60 p-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl px-4 py-5 text-center transition-colors hover:bg-white/[0.03]"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-mono text-3xl font-bold text-gradient sm:text-4xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-wider text-muted">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
