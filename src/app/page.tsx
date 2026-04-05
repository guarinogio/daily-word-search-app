import Link from "next/link";

import { PreviousDaysList } from "@/components/history/previous-days-list";
import {
  getArchiveDays,
  getLatestArchiveDay,
} from "@/features/daily-puzzles/lib/archive";

export default function HomePage() {
  const latest = getLatestArchiveDay();
  const availableDays = getArchiveDays();

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-6 sm:px-6">
      <section className="rounded-[32px] border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/10 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">
          Phase 1 ready
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl">
          Daily word search, structured for mobile, web and historical archives.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
          The app shell, local progress model, archive routing and automatic
          indexing of daily puzzle files are now in place.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {latest ? (
            <Link
              href={`/day/${latest.date}`}
              className="rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              Play latest day
            </Link>
          ) : null}

          <Link
            href="/previous"
            className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/5"
          >
            Browse previous days
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300/90">
            Archive
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">Available days</h2>
        </div>

        <PreviousDaysList items={availableDays.slice(0, 6)} />
      </section>
    </main>
  );
}