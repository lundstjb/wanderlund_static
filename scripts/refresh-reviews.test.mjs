import { describe, expect, it } from "vitest";
import { monthLabel, summarize, updateReviewStats } from "./refresh-reviews.mjs";

const source = `export const properties = [
  {
    slug: "a-flat",
    reviews: {
      count: 10,
      average: 4.9,
      asOf: "November 2026",
      excerpts: [],
    },
  },
  {
    slug: "b-flat",
    reviews: {
      count: 3,
      average: 5.0,
      asOf: "November 2026",
      excerpts: [],
    },
  },
  {
    slug: "c-flat",
  },
];`;

describe("summarize", () => {
  it("averages star ratings to two decimals and skips unrated reviews", () => {
    const reviews = [{ public: { rating: 5 } }, { public: { rating: 4 } }, { public: { rating: 5 } }, { public: { rating: null } }];
    expect(summarize(reviews)).toEqual({ count: 3, average: 4.67 });
  });

  it("returns null when nothing is rated", () => {
    expect(summarize([{ public: { rating: 0 } }])).toBeNull();
  });
});

describe("updateReviewStats", () => {
  it("changes only the named property", () => {
    const out = updateReviewStats(source, "b-flat", { count: 4, average: 5, asOf: "December 2026" });
    expect(out).toContain('count: 4,\n      average: 5.0,\n      asOf: "December 2026"');
    expect(out).toContain('count: 10,\n      average: 4.9,\n      asOf: "November 2026"');
  });

  it("leaves properties without a reviews block alone", () => {
    expect(updateReviewStats(source, "c-flat", { count: 1, average: 5, asOf: "x" })).toBe(source);
  });

  it("leaves the source alone for an unknown slug", () => {
    expect(updateReviewStats(source, "nope", { count: 1, average: 5, asOf: "x" })).toBe(source);
  });
});

describe("monthLabel", () => {
  it("formats month and year", () => {
    expect(monthLabel(new Date("2026-12-01T12:00:00Z"))).toBe("December 2026");
  });
});
