import type { PiecesNames } from "../pieces/type";
import { getPieceColor, isValidePiece } from "../pieces/function";
import { Color } from "../pieces/type";
import { valideNumericPosition } from "../utils/valide";

export class Board {
  private cases: (PiecesNames | undefined)[] = Array.from({ length: 64 });
  private _turn: Color = Color.White;

  constructor() {
  }

  // position 1 = A1, position 2 = A2, position 64 = H8
  setAtCase(position: number, piece: PiecesNames | undefined): this {
    if (position < 1 || position > 64) {
      throw new Error("Position of piece must be between 1 and 64");
    }
    this.cases[position - 1] = piece;
    return this;
  }

  /**
   *  format, a PieceName or a number of free case in row (max 8);
   *  example : rnbqkbnrpppppppp8888PPPPPPPPRNBQKBNR
   */
  bulkUpdateCases(pieces: string): this {
    this.resetCases();
    let n = 1;
    const piecesValues = pieces.split("");
    for (const piece of piecesValues) {
      if (isValidePiece(piece)) {
        this.setAtCase(n, piece);
        n++;
        continue;
      }
      const parsed = parseInt(piece, 10);
      if (Number.isNaN(parsed) || parsed < 1 || parsed > 8) {
        throw new Error(`Get unknow value ${piece} for bulk update`);
      }
      n += parsed;
    }
    return this;
  }

  getAtCase(position: number): PiecesNames | undefined {
    valideNumericPosition(position);
    return this.cases[position - 1];
  }

  resetCases(): this {
    this.cases = Array.from({ length: 64 });
    return this;
  }

  toAscii(): string {
    let baseString = "- ".repeat(16);

    for (let row = 7; row >= 0; row--) {
      baseString += "\n- - - - ";
      for (let colown = 1; colown <= 8; colown++) {
        const piece = this.getAtCase((row * 8) + colown);
        baseString += piece ?? "x";
        baseString += " ";
      }
      baseString += "- - - -";
    }
    baseString += "\n";
    baseString += "- ".repeat(16);
    return baseString;
  }

  get turn(): Color {
    return this._turn;
  }

  move(oldPosition: number, newPosition: number, _promotion?: PiecesNames) {
    valideNumericPosition(oldPosition, "oldPosition of piece must be between 1 and 64");
    valideNumericPosition(newPosition, "newPosition of piece must be between 1 and 64");

    const piece = this.getAtCase(oldPosition);
    if (!piece) {
      throw new Error(`No piece at position ${oldPosition}`);
    }

    if (getPieceColor(piece) !== this._turn) {
      throw new Error(`Invalid move, is ${this._turn === 0
        ? "White"
        : "Black"} turn`);
    }
  }
}
