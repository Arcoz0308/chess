import { describe, expect, it } from "vitest";
import { valideNumericPosition } from "./valide";

describe.concurrent("valideNumericPosition", () => {
  it("should valide correct position without throw", () => {
    expect(valideNumericPosition(1)).toBeUndefined();
    expect(valideNumericPosition(64)).toBeUndefined();
    expect(valideNumericPosition(32)).toBeUndefined();
    expect(valideNumericPosition(4)).toBeUndefined();
    expect(valideNumericPosition(59)).toBeUndefined();
  });
  it("should throw if invalid position", () => {
    expect(() => valideNumericPosition(0)).toThrow();
    expect(() => valideNumericPosition(65)).toThrow();
    expect(() => valideNumericPosition(Number.MAX_SAFE_INTEGER)).toThrow();
    expect(() => valideNumericPosition(1.1)).toThrow();
    expect(() => valideNumericPosition(3.00003)).toThrow();
    expect(() => valideNumericPosition(-1)).toThrow();
    expect(() => valideNumericPosition(0.8)).toThrow();
  });
});
