import { describe, expect, it } from "vitest";
import { getPieceColor, isValidePiece } from "./function";
import { Color } from "./type";

describe.concurrent("valide piece char", () => {
  it("should return true if valid piece", () => {
    expect(isValidePiece("p")).toBe(true);
    expect(isValidePiece("P")).toBe(true);
    expect(isValidePiece("n")).toBe(true);
    expect(isValidePiece("N")).toBe(true);
    expect(isValidePiece("b")).toBe(true);
    expect(isValidePiece("B")).toBe(true);
    expect(isValidePiece("r")).toBe(true);
    expect(isValidePiece("R")).toBe(true);
    expect(isValidePiece("q")).toBe(true);
    expect(isValidePiece("Q")).toBe(true);
    expect(isValidePiece("k")).toBe(true);
    expect(isValidePiece("K")).toBe(true);
  });
  it("should return false if invalid piece", () => {
    expect(isValidePiece("c")).toBe(false);
    expect(isValidePiece("pp")).toBe(false);
    expect(isValidePiece("pP")).toBe(false);
    expect(isValidePiece("s")).toBe(false);
    expect(isValidePiece("ñ")).toBe(false);
    expect(isValidePiece("ń")).toBe(false);
  });
});
describe.concurrent("getPieceColor", () => {
  it("should return wright color", () => {
    // White
    expect(getPieceColor("p")).toBe(Color.White);
    expect(getPieceColor("n")).toBe(Color.White);
    expect(getPieceColor("b")).toBe(Color.White);
    expect(getPieceColor("r")).toBe(Color.White);
    expect(getPieceColor("q")).toBe(Color.White);
    expect(getPieceColor("r")).toBe(Color.White);
    // Black
    expect(getPieceColor("P")).toBe(Color.Black);
    expect(getPieceColor("N")).toBe(Color.Black);
    expect(getPieceColor("B")).toBe(Color.Black);
    expect(getPieceColor("R")).toBe(Color.Black);
    expect(getPieceColor("Q")).toBe(Color.Black);
    expect(getPieceColor("R")).toBe(Color.Black);
  });
});
