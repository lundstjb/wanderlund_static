import { describe, expect, it } from "vitest";
import { findPlaceholders } from "./check-placeholders.mjs";

describe("findPlaceholders", () => {
  it("returns nothing for finished text", () => {
    expect(findPlaceholders("Jackson Flat is a short walk from Market Square.")).toEqual([]);
  });

  it("finds each placeholder with its line and note", () => {
    const text = "Intro\nWalk to Neyland: {{FILL: walk time from Jackson Flat}}.\nPark at {{FILL:game-day parking}}";
    expect(findPlaceholders(text)).toEqual([
      { line: 2, note: "walk time from Jackson Flat" },
      { line: 3, note: "game-day parking" },
    ]);
  });

  it("finds two placeholders on one line", () => {
    expect(findPlaceholders("{{FILL: a}} and {{FILL: b}}")).toHaveLength(2);
  });
});
