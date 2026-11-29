import { describe, expect, it } from "vitest";
import { formatInt, formatPercent, formatUsd } from "./format";

describe("formatInt", () => {
  it("rounds and groups thousands", () => {
    expect(formatInt(12345.6)).toBe("12,346");
    expect(formatInt(0)).toBe("0");
  });
});

describe("formatPercent", () => {
  it("formats a ratio as a percentage", () => {
    expect(formatPercent(0.4567)).toBe("45.7%");
    expect(formatPercent(1, 0)).toBe("100%");
  });

  it("returns a dash for NaN (e.g. 0/0)", () => {
    expect(formatPercent(Number.NaN)).toBe("–");
  });
});

describe("formatUsd", () => {
  it("uses k and M suffixes", () => {
    expect(formatUsd(1_234_567)).toBe("$1.2M");
    expect(formatUsd(4_321)).toBe("$4.3k");
    expect(formatUsd(12.4)).toBe("$12");
    expect(formatUsd(-2_500)).toBe("-$2.5k");
  });
});
