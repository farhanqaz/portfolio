import { site } from "@/data/site";
import { Clock } from "@/components/ui/Clock";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-2 py-6 sm:grid-cols-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
            &copy; 2026 {site.name}
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim sm:text-center">
            {site.location}
          </p>
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-dim sm:justify-end">
            <Clock />
            <span className="text-line-2">/</span>
            built with next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
