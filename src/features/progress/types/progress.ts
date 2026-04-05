export type Medal = "gold" | "silver" | "none";

export type PuzzleProgress = {
  puzzleId: number;
  foundWordValues: string[];
  revealedWords: boolean;
  completed: boolean;
  medal: Medal;
  score: number;
  startedAt?: string;
  completedAt?: string;
  elapsedMs: number;
};

export type DayProgress = {
  date: string;
  topic: string;
  hash: string;
  currentPuzzleIndex: number;
  completed: boolean;
  totalScore: number;
  goldStars: number;
  silverStars: number;
  puzzles: Record<number, PuzzleProgress>;
  lastPlayedAt: string;
};

export type HistoryEntry = {
  date: string;
  topic: string;
  hash: string;
  completed: boolean;
  completedPuzzles: number;
  totalPuzzles: number;
  goldStars: number;
  silverStars: number;
  totalScore: number;
  lastPlayedAt: string;
};

export type PlayerProfile = {
  totalScore: number;
  totalGoldStars: number;
  totalSilverStars: number;
  daysPlayed: number;
  daysCompleted: number;
};

export type PersistedGameState = {
  version: number;
  profile: PlayerProfile;
  days: Record<string, DayProgress>;
  history: HistoryEntry[];
};