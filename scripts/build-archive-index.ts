import fg from "fast-glob";
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

type DailyPuzzlesData = {
  id: string;
  date: string;
  topic: string;
  hash: string;
  puzzles: Array<unknown>;
};

type ArchiveIndexItem = {
  id: string;
  date: string;
  topic: string;
  hash: string;
  puzzleCount: number;
};

const projectRoot = process.cwd();
const archiveDir = path.join(
  projectRoot,
  "src",
  "features",
  "daily-puzzles",
  "archive",
);
const outFile = path.join(
  projectRoot,
  "src",
  "features",
  "daily-puzzles",
  "archive",
  "archive.generated.ts",
);

async function main() {
  const files = await fg("daily-puzzles-*.ts", {
    cwd: archiveDir,
    absolute: true,
  });

  files.sort((a, b) => a.localeCompare(b));

  const indexItems: ArchiveIndexItem[] = [];
  const loaderEntries: string[] = [];

  for (const absoluteFile of files) {
    const fileName = path.basename(absoluteFile);

    if (fileName === "archive.generated.ts") {
      continue;
    }

    const moduleName = fileName.replace(/\.ts$/, "");
    const imported = await import(pathToFileURL(absoluteFile).href);
    const data = (imported.default ?? imported.dailyPuzzles) as DailyPuzzlesData;

    if (!data?.date || !data?.topic || !Array.isArray(data?.puzzles)) {
      throw new Error(`Invalid daily puzzle file: ${fileName}`);
    }

    indexItems.push({
      id: data.id,
      date: data.date,
      topic: data.topic,
      hash: data.hash,
      puzzleCount: data.puzzles.length,
    });

    loaderEntries.push(
      `  "${data.date}": async () => (await import("./${moduleName}")).default,`,
    );
  }

  const fileContents = `/* eslint-disable */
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

export const archiveIndex = ${JSON.stringify(indexItems, null, 2)} as const satisfies readonly ArchiveIndexItem[];

export const archiveLoaders: Record<string, () => Promise<DailyPuzzlesData>> = {
${loaderEntries.join("\n")}
};

export const archiveDates = archiveIndex.map((item) => item.date);
`;

  await fs.writeFile(outFile, fileContents, "utf8");

  console.log(
    `Generated archive index with ${indexItems.length} day(s) -> ${path.relative(projectRoot, outFile)}`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});