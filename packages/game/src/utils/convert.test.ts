import { describe, expect, it } from "vitest";
import { stringPositionToNumeric } from "./convert";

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
  })
})
