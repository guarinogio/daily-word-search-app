"use client";

import { useEffect, useMemo } from "react";

import { PuzzleStage } from "@/components/game/puzzle-stage";
import type { DailyPuzzlesData } from "@/features/daily-puzzles/types";
import { useGameStore } from "@/features/progress/store/game-store";
import { cn } from "@/lib/utils";

type GameScreenProps = {
  data: DailyPuzzlesData;
};

export function GameScreen({ data }: GameScreenProps) {
  const ensureDay = useGameStore((state) => state.ensureDay);
  const selectPuzzle = useGameStore((state) => state.selectPuzzle);
  const dayProgress = useGameStore((state) => state.days[data.date]);

  useEffect(() => {
    ensureDay(data);
  }, [data, ensureDay]);

  const currentPuzzleIndex = dayProgress?.currentPuzzleIndex ?? 0;
  const currentPuzzle = data.puzzles[currentPuzzleIndex] ?? data.puzzles[0];

  const completedCount = useMemo(() => {
    if (!dayProgress) {
      return 0;
    }

    return Object.values(dayProgress.puzzles).filter((item) => item.completed).length;
  }, [dayProgress]);

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6">
      <section className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-black/10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">
              Daily archive
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
              {data.topic}
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Day <span className="font-semibold text-slate-200">{data.date}</span> ·{" "}
              {data.puzzles.length} puzzles available
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard label="Progress" value={`${completedCount}/${data.puzzles.length}`} />
            <StatCard label="Gold" value={`${dayProgress?.goldStars ?? 0}`} />
            <StatCard label="Silver" value={`${dayProgress?.silverStars ?? 0}`} />
            <StatCard label="Score" value={`${dayProgress?.totalScore ?? 0}`} />
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <PuzzleStage size={currentPuzzle.size} />

        <aside className="space-y-4">
          <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300/90">
              Current puzzle
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Puzzle {currentPuzzleIndex + 1}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Words stay hidden by default. In Phase 2 the board will validate
              selections directly against placements.
            </p>

            <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Grid</span>
                <span className="font-semibold text-slate-200">
                  {currentPuzzle.size} × {currentPuzzle.size}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-slate-400">Words</span>
                <span className="font-semibold text-slate-200">
                  {currentPuzzle.words.length}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-slate-400">Placements</span>
                <span className="font-semibold text-slate-200">
                  {currentPuzzle.placements.length}
                </span>
              </div>
            </div>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300/90">
              Puzzle sequence
            </p>

            <div className="mt-4 space-y-3">
              {data.puzzles.map((puzzle, index) => {
                const puzzleProgress = dayProgress?.puzzles[puzzle.id];
                const isActive = index === currentPuzzleIndex;

                return (
                  <button
                    key={puzzle.id}
                    type="button"
                    onClick={() => selectPuzzle(data.date, index)}
                    className={cn(
                      "w-full rounded-2xl border p-4 text-left transition",
                      isActive
                        ? "border-cyan-400/40 bg-cyan-400/10"
                        : "border-white/10 bg-slate-950/50 hover:border-white/20 hover:bg-white/[0.03]",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-white">
                          Puzzle {index + 1}
                        </div>
                        <div className="mt-1 text-xs text-slate-400">
                          {puzzle.words.length} hidden words
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-xs uppercase tracking-[0.2em] text-slate-500">
                          medal
                        </div>
                        <div className="mt-1 text-sm font-semibold text-slate-200">
                          {puzzleProgress?.medal ?? "none"}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}

function StatCard(props: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3">
      <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
        {props.label}
      </div>
      <div className="mt-1 text-xl font-bold text-white">{props.value}</div>
    </div>
  );
}