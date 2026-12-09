import { describe, expect, it } from "vitest";
import { stringPositionToNumeric } from "../../utils/convert";
import { getKnightMoves } from "../directions";

describe.concurrent("getKnightMoves", () => {
  it("should find 8 move if in center", () => {
    const moves = getKnightMoves(stringPositionToNumeric("E5"));

    expect(moves).toHaveLength(8);

    expect(moves).toContain(stringPositionToNumeric("C6"));
    expect(moves).toContain(stringPositionToNumeric("D7"));
    expect(moves).toContain(stringPositionToNumeric("F7"));
    expect(moves).toContain(stringPositionToNumeric("G6"));
    expect(moves).toContain(stringPositionToNumeric("G4"));
    expect(moves).toContain(stringPositionToNumeric("F3"));
    expect(moves).toContain(stringPositionToNumeric("D3"));
    expect(moves).toContain(stringPositionToNumeric("C4"));
  });

  it("should find 3 move from initial position", () => {
    const moves = getKnightMoves(stringPositionToNumeric("B1"));

    expect(moves).toHaveLength(3);
    expect(moves).toContain(stringPositionToNumeric("A3"));
    expect(moves).toContain(stringPositionToNumeric("C3"));
    expect(moves).toContain(stringPositionToNumeric("D2"));
  });

  it("should find 3 move from initial black position", () => {
    const moves = getKnightMoves(stringPositionToNumeric("B8"));

    expect(moves).toHaveLength(3);
    expect(moves).toContain(stringPositionToNumeric("A6"));
    expect(moves).toContain(stringPositionToNumeric("C6"));
    expect(moves).toContain(stringPositionToNumeric("D7"));
  });

  it("should find 2 move from corner", () => {
    const moves = getKnightMoves(stringPositionToNumeric("A1"));

    expect(moves).toHaveLength(2);
    expect(moves).toContain(stringPositionToNumeric("B3"));
    expect(moves).toContain(stringPositionToNumeric("C2"));
  });
});
