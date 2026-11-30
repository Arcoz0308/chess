import { PiecesNames } from "./type";

export function isValidePiece(piece: string): piece is PiecesNames {
  return ["p", "n", "b", "r", "q", "k"].includes(piece.toLowerCase())
}
