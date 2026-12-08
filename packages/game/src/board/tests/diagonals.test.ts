import { describe, expect, it } from "vitest";
import { stringPositionToNumeric } from "../../utils/convert";
import { getDiagonals } from "../directions";

describe.concurrent("getDiagonals", () => {
  it("should return correct diagonals from border", () => {
    const basePosition = stringPositionToNumeric("A1");
    const diagonals = getDiagonals(basePosition);

    expect(diagonals[0]).toHaveLength(7);
    expect(diagonals[1]).toHaveLength(0);
    expect(diagonals[2]).toHaveLength(0);
    expect(diagonals[3]).toHaveLength(0);

    expect(diagonals[0][0]).toBe(stringPositionToNumeric("B2"));
    expect(diagonals[0][1]).toBe(stringPositionToNumeric("C3"));
    expect(diagonals[0][2]).toBe(stringPositionToNumeric("D4"));
    expect(diagonals[0][3]).toBe(stringPositionToNumeric("E5"));
    expect(diagonals[0][4]).toBe(stringPositionToNumeric("F6"));
    expect(diagonals[0][5]).toBe(stringPositionToNumeric("G7"));
    expect(diagonals[0][6]).toBe(stringPositionToNumeric("H8"));
  });
  it("should return 4 directions from center", () => {
    const basePosition = stringPositionToNumeric("E4");
    const diagonals = getDiagonals(basePosition);

    expect(diagonals[0]).toHaveLength(3);
    expect(diagonals[1]).toHaveLength(3);
    expect(diagonals[2]).toHaveLength(3);
    expect(diagonals[3]).toHaveLength(4);

    expect(diagonals[0][0]).toBe(stringPositionToNumeric("F5"));
    expect(diagonals[0][1]).toBe(stringPositionToNumeric("G6"));
    expect(diagonals[0][2]).toBe(stringPositionToNumeric("H7"));

    expect(diagonals[1][0]).toBe(stringPositionToNumeric("F3"));
    expect(diagonals[1][1]).toBe(stringPositionToNumeric("G2"));
    expect(diagonals[1][2]).toBe(stringPositionToNumeric("H1"));

    expect(diagonals[2][0]).toBe(stringPositionToNumeric("D3"));
    expect(diagonals[2][1]).toBe(stringPositionToNumeric("C2"));
    expect(diagonals[2][2]).toBe(stringPositionToNumeric("B1"));

    expect(diagonals[3][0]).toBe(stringPositionToNumeric("D5"));
    expect(diagonals[3][1]).toBe(stringPositionToNumeric("C6"));
    expect(diagonals[3][2]).toBe(stringPositionToNumeric("B7"));
    expect(diagonals[3][3]).toBe(stringPositionToNumeric("A8"));
  });
});
