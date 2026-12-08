export type WhitePiecesNames
  = | "p" // pawn
    | "n" // knight
    | "b" // Bishop
    | "r" // Rook
    | "q" // Queen
    | "k"; // king

export type BlackPiecesNames = Uppercase<WhitePiecesNames>;

export type PiecesNames = WhitePiecesNames | BlackPiecesNames;

export enum Color {
  White,
  Black,
}
