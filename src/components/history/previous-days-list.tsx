"use client";

import Link from "next/link";

import type { ArchiveIndexItem } from "@/features/daily-puzzles/archive/archive.generated";
import { useGameStore } from "@/features/progress/store/game-store";

type PreviousDaysListProps = {
  items: readonly ArchiveIndexItem[];
};

export function PreviousDaysList({ items }: PreviousDaysListProps) {
  const history = useGameStore((state) => state.history);

  return (
    <div className="grid gap-4">
      {items.map((item) => {
        const historyEntry = history.find((entry) => entry.date === item.date);

        return (
          <Link
            key={item.date}
            href={`/day/${item.date}`}
            className="rounded-[24px] border border-white/10 bg-slate-900/70 p-5 transition hover:border-white/20 hover:bg-white/[0.04]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300/80">
                  {item.date}
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">{item.topic}</h3>
                <p className="mt-2 text-sm text-slate-400">
                  {item.puzzleCount} puzzles in archive
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-right">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  local progress
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-200">
                  {historyEntry
                    ? `${historyEntry.completedPuzzles}/${historyEntry.totalPuzzles}`
                    : `0/${item.puzzleCount}`}
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}