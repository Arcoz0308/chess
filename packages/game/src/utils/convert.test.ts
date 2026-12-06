import { describe, expect, it } from "vitest";
import { numericPositionToString, stringPositionToNumeric } from "./convert";

describe.concurrent("stringPositionToNumeric", () => {
  it("Should convert correctly valid values", () => {
    expect(stringPositionToNumeric("A1")).toBe(1);
    expect(stringPositionToNumeric("A2")).toBe(2);
    expect(stringPositionToNumeric("B3")).toBe(11);
    expect(stringPositionToNumeric("H8")).toBe(64);
  });
  it("Shloud throw if invalid values", () => {
    // @ts-expect-error
    expect(() => stringPositionToNumeric("A9")).toThrow("Invalid Colown");
    // @ts-expect-error
    expect(() => stringPositionToNumeric("J2")).toThrow("Invalid Row");
    // @ts-expect-error
    expect(() => stringPositionToNumeric("A0")).toThrow("Invalid Colown");
    // @ts-expect-error
    expect(() => stringPositionToNumeric("AA")).toThrow("Invalid Colown");
    // @ts-expect-error
    expect(() => stringPositionToNumeric("8A")).toThrow("Invalid Row");
    // @ts-expect-error
    expect(() => stringPositionToNumeric("0A")).toThrow("Invalid Row");
  });
})

describe.concurrent("numericPositionToString", () => {
  it("Should convert correctly valid values", () => {
    expect(numericPositionToString(64)).toBe("H8");
    expect(numericPositionToString(1)).toBe("A1");
    expect(numericPositionToString(2)).toBe("A2");
    expect(numericPositionToString(11)).toBe("B3");
  });
  it("Shloud throw if invalid values", () => {
    expect(() => numericPositionToString(0)).toThrow();
    expect(() => numericPositionToString(65)).toThrow();
  })
})
