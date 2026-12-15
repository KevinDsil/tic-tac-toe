import { Board, Player, isDraw, makeMove, newBoard, otherPlayer, winningLine } from "./game.js";

let board: Board = newBoard();
let current: Player = "X";

const boardEl = document.getElementById("board") as HTMLDivElement;
const statusEl = document.getElementById("status") as HTMLParagraphElement;
const resetEl = document.getElementById("reset") as HTMLButtonElement;

const cells: HTMLButtonElement[] = board.map((_, i) => {
  const button = document.createElement("button");
  button.addEventListener("click", () => play(i));
  boardEl.appendChild(button);
  return button;
});

function render(): void {
  const line = winningLine(board);

  cells.forEach((button, i) => {
    const value = board[i];
    button.textContent = value ?? "";
    button.className = [value ?? "", line?.includes(i) ? "win" : ""].join(" ");
    button.disabled = value !== null || line !== undefined;
    button.setAttribute("aria-label", `Square ${i + 1}: ${value ?? "empty"}`);
  });

  if (line) statusEl.textContent = `${board[line[0]]} wins!`;
  else if (isDraw(board)) statusEl.textContent = "It’s a draw.";
  else statusEl.textContent = `${current}’s turn`;
}

function play(index: number): void {
  const next = makeMove(board, index, current);
  if (!next) return;
  board = next;
  current = otherPlayer(current);
  render();
}

resetEl.addEventListener("click", () => {
  board = newBoard();
  current = "X";
  render();
});

render();
