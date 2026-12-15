export type Player = "X" | "O";
export type Cell = Player | null;
export type Board = Cell[];

export const LINES: ReadonlyArray<readonly [number, number, number]> = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function newBoard(): Board {
  return Array<Cell>(9).fill(null);
}

export function winningLine(board: Board): readonly number[] | undefined {
  return LINES.find(([a, b, c]) =>
    board[a] !== null && board[a] === board[b] && board[a] === board[c]);
}

export function isDraw(board: Board): boolean {
  return !winningLine(board) && board.every((c) => c !== null);
}

export function otherPlayer(player: Player): Player {
  return player === "X" ? "O" : "X";
}

export function makeMove(board: Board, index: number, player: Player): Board | null {
  if (index < 0 || index > 8 || board[index] !== null || winningLine(board)) {
    return null;
  }
  const next = [...board];
  next[index] = player;
  return next;
}