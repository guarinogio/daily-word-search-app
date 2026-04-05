type BoardLayoutInput = {
  width: number;
  height: number;
  size: number;
};

export type BoardLayout = {
  boardX: number;
  boardY: number;
  boardSizePx: number;
  cellSize: number;
  gridLineWidth: number;
  cornerRadius: number;
  fontSize: number;
  letterOffsetY: number;
};

export function getBoardLayout(input: BoardLayoutInput): BoardLayout {
  const padding = Math.max(16, Math.min(input.width, input.height) * 0.045);
  const boardSizePx = Math.min(input.width, input.height) - padding * 2;
  const cellSize = boardSizePx / input.size;

  return {
    boardX: (input.width - boardSizePx) / 2,
    boardY: (input.height - boardSizePx) / 2,
    boardSizePx,
    cellSize,
    gridLineWidth: Math.max(1, cellSize * 0.045),
    cornerRadius: Math.max(8, cellSize * 0.22),
    fontSize: Math.max(14, Math.floor(cellSize * 0.42)),
    letterOffsetY: Math.max(1, cellSize * 0.01),
  };
}