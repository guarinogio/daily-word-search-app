import { Container, Graphics, Text, TextStyle } from "pixi.js";

import type { DailyPuzzle } from "@/features/daily-puzzles/types";
import { getBoardLayout } from "@/features/game-renderer/pixi/board-layout";
import { boardTheme } from "@/features/game-renderer/pixi/board-theme";

type BoardSceneOptions = {
  width: number;
  height: number;
  puzzle: DailyPuzzle;
};

export class BoardScene {
  private root = new Container();
  private backgroundLayer = new Container();
  private gridLayer = new Container();
  private letterLayer = new Container();

  constructor() {
    this.root.addChild(this.backgroundLayer, this.gridLayer, this.letterLayer);
  }

  get container() {
    return this.root;
  }

  destroy() {
    this.root.destroy({ children: true });
  }

  render(options: BoardSceneOptions) {

    const { width, height, puzzle } = options;

    this.backgroundLayer.removeChildren().forEach((child) => child.destroy());
    this.gridLayer.removeChildren().forEach((child) => child.destroy());
    this.letterLayer.removeChildren().forEach((child) => child.destroy());

    const layout = getBoardLayout({
      width,
      height,
      size: puzzle.size,
    });

    const board = new Graphics();
    board.roundRect(
      layout.boardX,
      layout.boardY,
      layout.boardSizePx,
      layout.boardSizePx,
      layout.cornerRadius * 1.25,
    );
    board.fill({ color: boardTheme.boardFill, alpha: 0.92 });
    board.stroke({
      color: boardTheme.boardStroke,
      width: Math.max(2, layout.gridLineWidth * 1.2),
      alpha: 1,
    });
    this.backgroundLayer.addChild(board);

    for (let row = 0; row < puzzle.size; row += 1) {
      for (let col = 0; col < puzzle.size; col += 1) {
        const x = layout.boardX + col * layout.cellSize;
        const y = layout.boardY + row * layout.cellSize;
        const isAlt = (row + col) % 2 === 0;

        const cell = new Graphics();
        cell.roundRect(
          x + layout.gridLineWidth * 0.5,
          y + layout.gridLineWidth * 0.5,
          layout.cellSize - layout.gridLineWidth,
          layout.cellSize - layout.gridLineWidth,
          Math.max(4, layout.cornerRadius * 0.45),
        );
        cell.fill({
          color: isAlt ? boardTheme.cellFill : boardTheme.cellAltFill,
          alpha: 1,
        });
        cell.stroke({
          color: boardTheme.cellStroke,
          width: layout.gridLineWidth,
          alpha: 0.9,
        });

        this.gridLayer.addChild(cell);

        const value = puzzle.grid[row]?.[col] ?? "";
        const text = new Text({
          text: value,
          style: new TextStyle({
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: layout.fontSize,
            fontWeight: "700",
            fill: boardTheme.letter,
            align: "center",
            dropShadow: {
              alpha: 0.35,
              angle: Math.PI / 4,
              blur: 1,
              color: boardTheme.letterShadow,
              distance: 1,
            },
          }),
        });

        text.anchor.set(0.5);
        text.x = x + layout.cellSize / 2;
        text.y = y + layout.cellSize / 2 + layout.letterOffsetY;

        this.letterLayer.addChild(text);
      }
    }
  }
}