"use client";

import { useEffect, useRef } from "react";

import type { DailyPuzzle } from "@/features/daily-puzzles/types";
import {
  createBoardApp,
  type BoardAppController,
} from "@/features/game-renderer/pixi/create-board-app";

type UsePixiBoardArgs = {
  hostRef: React.RefObject<HTMLDivElement | null>;
  puzzle: DailyPuzzle;
};

export function usePixiBoard({ hostRef, puzzle }: UsePixiBoardArgs) {
  const controllerRef = useRef<BoardAppController | null>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  useEffect(() => {
    const host = hostRef.current;

    if (!host || controllerRef.current) {
      return;
    }

    let cancelled = false;

    const mount = async () => {
      for (let attempt = 0; attempt < 30; attempt += 1) {
        if (cancelled) {
          return;
        }

        if (host.clientWidth > 0 && host.clientHeight > 0) {
          break;
        }

        await new Promise<void>((resolve) => {
          requestAnimationFrame(() => resolve());
        });
      }

      if (cancelled || host.clientWidth <= 0 || host.clientHeight <= 0) {
        return;
      }

      const controller = await createBoardApp({
        host,
        puzzle,
      });

      if (cancelled) {
        controller.destroy();
        return;
      }

      controllerRef.current = controller;

      const resizeObserver = new ResizeObserver(() => {
        controllerRef.current?.resize();
      });

      resizeObserver.observe(host);
      resizeObserverRef.current = resizeObserver;
    };

    void mount();

    return () => {
      cancelled = true;
      resizeObserverRef.current?.disconnect();
      resizeObserverRef.current = null;
      controllerRef.current?.destroy();
      controllerRef.current = null;
    };
  }, [hostRef]);

  useEffect(() => {
    controllerRef.current?.updatePuzzle(puzzle);
  }, [puzzle]);
}