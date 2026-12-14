import { describe, expect, it } from "vitest";
import { includeInSitemap } from "./sitemap";

describe("includeInSitemap", () => {
  it("drops the search results page", () => {
    expect(includeInSitemap("https://www.wanderlund.com/search/")).toBe(false);
  });

  it("keeps property pages", () => {
    expect(includeInSitemap("https://www.wanderlund.com/properties/sokno-101/")).toBe(true);
  });

  it("keeps the homepage", () => {
    expect(includeInSitemap("https://www.wanderlund.com/")).toBe(true);
  });
});
