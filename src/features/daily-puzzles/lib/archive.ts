import {
  archiveIndex,
  archiveLoaders,
} from "@/features/daily-puzzles/archive/archive.generated";
import type { DailyPuzzlesData } from "@/features/daily-puzzles/types";

export function getArchiveDays() {
  return [...archiveIndex].sort((a, b) => b.date.localeCompare(a.date));
}

export function getLatestArchiveDay() {
  const items = getArchiveDays();
  return items[0] ?? null;
}

export async function loadArchiveDay(
  date: string,
): Promise<DailyPuzzlesData | null> {
  const loader = archiveLoaders[date];

  if (!loader) {
    return null;
  }

  return loader();
}