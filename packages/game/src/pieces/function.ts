import type { PiecesNames } from "./type";
import { Color } from "./type";

export function isValidePiece(piece: string): piece is PiecesNames {
  return ["p", "n", "b", "r", "q", "k"].includes(piece.toLowerCase());
}

export function getPieceColor(piece: PiecesNames): Color {
  return piece === piece.toLowerCase()
    ? Color.White
    : Color.Black;
}
