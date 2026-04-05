import { notFound } from "next/navigation";

import { GameScreen } from "@/components/game/game-screen";
import {
  getArchiveDays,
  loadArchiveDay,
} from "@/features/daily-puzzles/lib/archive";

type DayPageProps = {
  params: Promise<{
    date: string;
  }>;
};

export async function generateStaticParams() {
  return getArchiveDays().map((item) => ({
    date: item.date,
  }));
}

export default async function DayPage({ params }: DayPageProps) {
  const { date } = await params;
  const data = await loadArchiveDay(date);

  if (!data) {
    notFound();
  }

  return <GameScreen data={data} />;
}