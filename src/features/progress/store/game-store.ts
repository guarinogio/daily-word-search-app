"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { DailyPuzzlesData } from "@/features/daily-puzzles/types";
import type {
  DayProgress,
  HistoryEntry,
  PersistedGameState,
  PlayerProfile,
  PuzzleProgress,
} from "@/features/progress/types/progress";

type GameStore = PersistedGameState & {
  ensureDay: (data: DailyPuzzlesData) => void;
  selectPuzzle: (date: string, puzzleIndex: number) => void;
};

const STORAGE_KEY = "daily-word-search:v1";

const emptyProfile = (): PlayerProfile => ({
  totalScore: 0,
  totalGoldStars: 0,
  totalSilverStars: 0,
  daysPlayed: 0,
  daysCompleted: 0,
});

function createPuzzleProgress(puzzleId: number): PuzzleProgress {
  return {
    puzzleId,
    foundWordValues: [],
    revealedWords: false,
    completed: false,
    medal: "none",
    score: 0,
    elapsedMs: 0,
  };
}

function buildDayProgress(data: DailyPuzzlesData): DayProgress {
  const puzzles = Object.fromEntries(
    data.puzzles.map((puzzle) => [puzzle.id, createPuzzleProgress(puzzle.id)]),
  );

  return {
    date: data.date,
    topic: data.topic,
    hash: data.hash,
    currentPuzzleIndex: 0,
    completed: false,
    totalScore: 0,
    goldStars: 0,
    silverStars: 0,
    puzzles,
    lastPlayedAt: new Date().toISOString(),
  };
}

function mergeExistingDay(
  existing: DayProgress,
  data: DailyPuzzlesData,
): DayProgress {
  const nextPuzzles: Record<number, PuzzleProgress> = {};

  for (const puzzle of data.puzzles) {
    nextPuzzles[puzzle.id] =
      existing.puzzles[puzzle.id] ?? createPuzzleProgress(puzzle.id);
  }

  return {
    ...existing,
    topic: data.topic,
    hash: data.hash,
    puzzles: nextPuzzles,
    lastPlayedAt: new Date().toISOString(),
    currentPuzzleIndex: Math.min(
      existing.currentPuzzleIndex,
      Math.max(0, data.puzzles.length - 1),
    ),
  };
}

function buildHistoryEntry(
  day: DayProgress,
  totalPuzzles: number,
): HistoryEntry {
  const completedPuzzles = Object.values(day.puzzles).filter(
    (item) => item.completed,
  ).length;

  return {
    date: day.date,
    topic: day.topic,
    hash: day.hash,
    completed: day.completed,
    completedPuzzles,
    totalPuzzles,
    goldStars: day.goldStars,
    silverStars: day.silverStars,
    totalScore: day.totalScore,
    lastPlayedAt: day.lastPlayedAt,
  };
}

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      version: 1,
      profile: emptyProfile(),
      days: {},
      history: [],

      ensureDay: (data) => {
        const current = get().days[data.date];
        const nextDay =
          !current || current.hash !== data.hash
            ? buildDayProgress(data)
            : mergeExistingDay(current, data);

        const nextDays = {
          ...get().days,
          [data.date]: nextDay,
        };

        const nextHistoryMap = new Map<string, HistoryEntry>();
        for (const item of get().history) {
          nextHistoryMap.set(item.date, item);
        }
        nextHistoryMap.set(data.date, buildHistoryEntry(nextDay, data.puzzles.length));

        set({
          days: nextDays,
          history: Array.from(nextHistoryMap.values()).sort((a, b) =>
            b.date.localeCompare(a.date),
          ),
          profile: {
            ...get().profile,
            daysPlayed: Object.keys(nextDays).length,
          },
        });
      },

      selectPuzzle: (date, puzzleIndex) => {
        const day = get().days[date];
        if (!day) {
          return;
        }

        set({
          days: {
            ...get().days,
            [date]: {
              ...day,
              currentPuzzleIndex: puzzleIndex,
              lastPlayedAt: new Date().toISOString(),
            },
          },
        });
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        version: state.version,
        profile: state.profile,
        days: state.days,
        history: state.history,
      }),
    },
  ),
);