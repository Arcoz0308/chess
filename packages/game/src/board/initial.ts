import type { Board } from "./board";

export function setClassicChess(board: Board): Board {
  board.bulkUpdateCases("rnbqkbnrpppppppp8888PPPPPPPPRNBQKBNR");
  return board;
}
