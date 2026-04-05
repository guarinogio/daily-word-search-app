import { PreviousDaysList } from "@/components/history/previous-days-list";
import { getArchiveDays } from "@/features/daily-puzzles/lib/archive";

export default function PreviousPage() {
  const items = getArchiveDays();

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <section className="rounded-[32px] border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/10 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">
          Previous days
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-white">
          Historical puzzle archive
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
          Every daily puzzle file in the archive folder is indexed automatically
          and exposed here.
        </p>

        <div className="mt-8">
          <PreviousDaysList items={items} />
        </div>
      </section>
    </main>
  );
}