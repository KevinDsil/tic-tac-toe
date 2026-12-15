import { describe, expect, it } from "vitest";
import { Board, isDraw, makeMove, newBoard, otherPlayer, winningLine } from "../src/game";

const board = (s: string): Board =>
  [...s].map((c) => (c === "X" || c === "O" ? c : null));

describe("winningLine", () => {
  it("finds nothing on an empty board", () => {
    expect(winningLine(newBoard())).toBeUndefined();
  });

  it("detects a row", () => {
    expect(winningLine(board("XXX......"))).toEqual([0, 1, 2]);
  });

  it("detects a column", () => {
    expect(winningLine(board("O..O..O.."))).toEqual([0, 3, 6]);
  });

  it("detects both diagonals", () => {
    expect(winningLine(board("X...X...X"))).toEqual([0, 4, 8]);
    expect(winningLine(board("..O.O.O.."))).toEqual([2, 4, 6]);
  });

  it("ignores three different marks in a line", () => {
    expect(winningLine(board("XOX......"))).toBeUndefined();
  });
});

describe("isDraw", () => {
  it("is true for a full board with no winner", () => {
    expect(isDraw(board("XOXXOOOXX"))).toBe(true);
  });

  it("is false when a player has won on a full board", () => {
    expect(isDraw(board("XXXOOXOXO"))).toBe(false);
  });

  it("is false while squares remain", () => {
    expect(isDraw(board("XO......."))).toBe(false);
  });
});

describe("makeMove", () => {
  it("places a mark without changing the original board", () => {
    const start = newBoard();
    const next = makeMove(start, 4, "X");
    expect(next?.[4]).toBe("X");
    expect(start[4]).toBeNull();
  });

  it("rejects a taken square", () => {
    expect(makeMove(board("X........"), 0, "O")).toBeNull();
  });

  it("rejects moves after the game is won", () => {
    expect(makeMove(board("XXXOO...."), 8, "O")).toBeNull();
  });

  it("rejects out-of-range squares", () => {
    expect(makeMove(newBoard(), 9, "X")).toBeNull();
    expect(makeMove(newBoard(), -1, "X")).toBeNull();
  });
});

describe("otherPlayer", () => {
  it("alternates", () => {
    expect(otherPlayer("X")).toBe("O");
    expect(otherPlayer("O")).toBe("X");
  });
});