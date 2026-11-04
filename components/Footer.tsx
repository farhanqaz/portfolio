import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
          &copy; 2026 {site.name}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
          Built with Next.js · {site.location}
        </p>
      </div>
    </footer>
  );
}
