import { describe, expect, it } from "vitest";
import { numericPositionToString, stringPositionToNumeric } from "./convert";

describe.concurrent("stringPositionToNumeric", () => {
  it("should convert correctly valid values", () => {
    expect(stringPositionToNumeric("A1")).toBe(1);
    expect(stringPositionToNumeric("A2")).toBe(2);
    expect(stringPositionToNumeric("B3")).toBe(11);
    expect(stringPositionToNumeric("H8")).toBe(64);
  });
  it("shloud throw if invalid values", () => {
    // @ts-expect-error check if throw
    expect(() => stringPositionToNumeric("A9")).toThrow("Invalid Colown");
    // @ts-expect-error check if throw
    expect(() => stringPositionToNumeric("J2")).toThrow("Invalid Row");
    // @ts-expect-error check if throw
    expect(() => stringPositionToNumeric("A0")).toThrow("Invalid Colown");
    // @ts-expect-error check if throw
    expect(() => stringPositionToNumeric("AA")).toThrow("Invalid Colown");
    // @ts-expect-error check if throw
    expect(() => stringPositionToNumeric("8A")).toThrow("Invalid Row");
    // @ts-expect-error check if throw
    expect(() => stringPositionToNumeric("0A")).toThrow("Invalid Row");
  });
});

describe.concurrent("numericPositionToString", () => {
  it("should convert correctly valid values", () => {
    expect(numericPositionToString(64)).toBe("H8");
    expect(numericPositionToString(1)).toBe("A1");
    expect(numericPositionToString(2)).toBe("A2");
    expect(numericPositionToString(11)).toBe("B3");
  });
  it("shloud throw if invalid values", () => {
    expect(() => numericPositionToString(0)).toThrow();
    expect(() => numericPositionToString(65)).toThrow();
  });
});
