import { PiecesNames } from "../pieces/type";

export class board {

  private cases: (PiecesNames | undefined)[] = new Array(64);

  constructor() {
  }
  // position 1 = A1, position 2 = A2, position 64 = H8
  setAtCase(position: number, piece: PiecesNames | undefined) {
    if (position < 1 || position > 64) {
      throw new Error("Position of piece must be between 1 and 64");
    }
    this.cases[position - 1] = piece;
  }

  getAtCase(position: number): PiecesNames | undefined {
    if (position < 1 || position > 64) {
      throw new Error("Position of piece must be between 1 and 64");
    }
    return this.cases[position - 1];
  }
}
