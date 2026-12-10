import { describe, expect, it } from "vitest";
import type { Property } from "../data/properties";
import { metaDescriptionFor, pageTitle, SUFFIX } from "./meta";

describe("pageTitle", () => {
  it("adds the brand suffix to a short title", () => {
    expect(pageTitle("Contact Us")).toBe("Contact Us | Wanderlund");
  });

  it("keeps the suffix when the result is exactly 60 chars", () => {
    const t = pageTitle("x".repeat(47));
    expect(t).toHaveLength(60);
    expect(t.endsWith(SUFFIX)).toBe(true);
  });

  it("drops the suffix when it would pass 60 chars", () => {
    expect(pageTitle("x".repeat(48))).toBe("x".repeat(48));
  });

  it("keeps a 58-char guide title within the limit", () => {
    expect(pageTitle("x".repeat(58))).toHaveLength(58);
  });
});

describe("metaDescriptionFor", () => {
  const base = { description: "word ".repeat(100).trim() } as Property;

  it("uses metaDescription when set", () => {
    expect(metaDescriptionFor({ ...base, metaDescription: "Short." })).toBe("Short.");
  });

  it("cuts a long description at a word boundary", () => {
    const d = metaDescriptionFor(base);
    expect(d.length).toBeLessThanOrEqual(156);
    expect(d.endsWith("word…")).toBe(true);
  });

  it("returns a short description unchanged", () => {
    expect(metaDescriptionFor({ description: "A nice place." } as Property)).toBe("A nice place.");
  });
});
