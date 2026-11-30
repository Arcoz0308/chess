import { describe, expect, it } from "vitest";
import { isValidePiece } from "./function";

describe.concurrent("valide piece char", () => {
  it("Should return true if valid piece", () => {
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
  })
  it("Should return false if invalid piece", () => {
    expect(isValidePiece("c")).toBe(false);
    expect(isValidePiece("pp")).toBe(false);
    expect(isValidePiece("pP")).toBe(false);
    expect(isValidePiece("s")).toBe(false);
    expect(isValidePiece("ñ")).toBe(false);
    expect(isValidePiece("ń")).toBe(false);
  })
})
