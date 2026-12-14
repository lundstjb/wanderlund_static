import { describe, expect, it } from "vitest";
import { properties } from "../data/properties";
import { cardImage } from "./cardImages";

describe("cardImage", () => {
  it("has a card image for every property", () => {
    for (const p of properties) {
      expect(cardImage(p.slug), p.slug).toBeTruthy();
    }
  });

  it("throws for an unknown slug", () => {
    expect(() => cardImage("no-such-property")).toThrow(/no-such-property/);
  });
});
