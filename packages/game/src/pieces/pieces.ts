import { pieceType } from "./enum";

export function pieceNum(piece: keyof typeof pieceType): number {
  return pieceType[piece]
}

/**
 * get number for white piece
 * wp = white piece
 * @param piece
 */
export function wp(piece: keyof typeof pieceType): number {
  return pieceNum(piece)
}

/**
 * get number for black piece
 * bp = black piece
 * @param piece
 */
export function bp(piece: keyof typeof pieceType): number {
  return pieceNum(piece) + 1;
}
