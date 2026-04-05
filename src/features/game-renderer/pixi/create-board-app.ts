import { Application } from "pixi.js";

import type { DailyPuzzle } from "@/features/daily-puzzles/types";
import { BoardScene } from "@/features/game-renderer/pixi/board-scene";

type CreateBoardAppArgs = {
  host: HTMLDivElement;
  puzzle: DailyPuzzle;
};

export type BoardAppController = {
  resize: () => void;
  updatePuzzle: (puzzle: DailyPuzzle) => void;
  destroy: () => void;
};

export async function createBoardApp(
  args: CreateBoardAppArgs,
): Promise<BoardAppController> {
  const { host } = args;

  const initialWidth = Math.max(1, host.clientWidth);
  const initialHeight = Math.max(1, host.clientHeight);

  const app = new Application();

  await app.init({
    width: initialWidth,
    height: initialHeight,
    antialias: true,
    autoDensity: true,
    backgroundAlpha: 0,
  });

  app.canvas.style.width = "100%";
  app.canvas.style.height = "100%";
  app.canvas.style.display = "block";

  host.replaceChildren(app.canvas);

  const scene = new BoardScene();
  app.stage.addChild(scene.container);

  let currentPuzzle = args.puzzle;

  const render = () => {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);

    app.renderer.resize(width, height);

    scene.render({
      width,
      height,
      puzzle: currentPuzzle,
    });

    app.render();
  };

  render();

  return {
    resize() {
      render();
    },

    updatePuzzle(nextPuzzle) {
      currentPuzzle = nextPuzzle;
      render();
    },

    destroy() {
      scene.destroy();
      app.destroy(undefined, {
        children: true,
        texture: false,
      });
      host.replaceChildren();
    },
  };
}