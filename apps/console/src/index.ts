import { Board, setClassicChess } from "@arcoz0308/chess-game";

const board = new Board();
setClassicChess(board);

console.info(board.toAscii());
