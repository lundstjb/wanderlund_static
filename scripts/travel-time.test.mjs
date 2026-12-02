import { describe, expect, it } from "vitest";
import { haversineMiles, travelEstimate } from "./travel-time.mjs";

describe("haversineMiles", () => {
  it("measures about 1 mile for 0.0145 degrees of latitude", () => {
    expect(haversineMiles(35.0, -83.9, 35.0145, -83.9)).toBeCloseTo(1, 1);
  });
});

describe("travelEstimate", () => {
  it("rounds a roughly 2 mile trip to 5-minute and half-mile steps", () => {
    // Old City (rounded) to Neyland Stadium area
    const t = travelEstimate(35.97, -83.92, 35.955, -83.925);
    expect(t.walkMinutes % 5).toBe(0);
    expect(t.driveMinutes % 5).toBe(0);
    expect((t.miles * 2) % 1).toBe(0);
    expect(t.walkMinutes).toBeGreaterThan(t.driveMinutes);
  });

  it("never reports less than the smallest step for identical points", () => {
    expect(haversineMiles(35.97, -83.92, 35.97, -83.92)).toBe(0);
    expect(travelEstimate(35.97, -83.92, 35.97, -83.92)).toEqual({
      miles: 0.5,
      walkMinutes: 5,
      driveMinutes: 5,
    });
  });
});
