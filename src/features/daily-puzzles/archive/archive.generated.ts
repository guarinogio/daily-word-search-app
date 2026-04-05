/* eslint-disable */
// AUTO-GENERATED FILE. DO NOT EDIT MANUALLY.
// Run: pnpm archive:build

import type { DailyPuzzlesData } from "../types";

export type ArchiveIndexItem = {
  id: string;
  date: string;
  topic: string;
  hash: string;
  puzzleCount: number;
};

export const archiveIndex = [
  {
    "id": "2026-04-05",
    "date": "2026-04-05",
    "topic": "Coffee Shop",
    "hash": "2dcae9c2dfe4130f5e64e98e48681c7d82d1fae67c2ed39d3828b151cc9054f0",
    "puzzleCount": 5
  }
] as const satisfies readonly ArchiveIndexItem[];

export const archiveLoaders: Record<string, () => Promise<DailyPuzzlesData>> = {
  "2026-04-05": async () => (await import("./daily-puzzles-2026-04-05")).default,
};

export const archiveDates = archiveIndex.map((item) => item.date);
