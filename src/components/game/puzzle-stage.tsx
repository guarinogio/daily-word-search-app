"use client";

import { useRef } from "react";

import type { DailyPuzzle } from "@/features/daily-puzzles/types";
import { usePixiBoard } from "@/features/game-renderer/hooks/use-pixi-board";

type PuzzleStageProps = {
  puzzle: DailyPuzzle;
};

export function PuzzleStage({ puzzle }: PuzzleStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  usePixiBoard({
    hostRef,
    puzzle,
  });

  return (
    <section className="rounded-[28px] border border-white/10 bg-slate-900/80 p-4 shadow-2xl shadow-black/20">
      <div className="aspect-square w-full overflow-hidden rounded-[24px] border border-cyan-400/20 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.12),_transparent_40%),linear-gradient(180deg,rgba(15,23,42,0.95),rgba(2,6,23,0.95))]">
        <div
          ref={hostRef}
          className="h-full w-full touch-none bg-red-500/0"
          aria-label={`Word search board ${puzzle.size} by ${puzzle.size}`}
          role="img"
        />
      </div>
    </section>
  );
}