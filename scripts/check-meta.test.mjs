import { describe, expect, it } from "vitest";
import { checkPage } from "./check-meta.mjs";

const page = (title, desc, ogImage = true, noindex = false) =>
  `<html><head><title>${title}</title><meta name="description" content="${desc}">` +
  (ogImage ? `<meta property="og:image" content="https://www.wanderlund.com/a.jpg">` : "") +
  (noindex ? `<meta name="robots" content="noindex">` : "") +
  `</head></html>`;

describe("checkPage", () => {
  it("passes a page within limits", () => {
    expect(checkPage(page("Contact Us | Wanderlund", "Short."), "/contact/")).toEqual([]);
  });

  it("flags a 61-char title", () => {
    expect(checkPage(page("x".repeat(61), "Short."), "/a/")).toEqual([
      "/a/: title is 61 chars (max 60)",
    ]);
  });

  it("flags a 161-char description", () => {
    expect(checkPage(page("T", "d".repeat(161)), "/a/")).toEqual([
      "/a/: description is 161 chars (max 160)",
    ]);
  });

  it("flags a missing og:image", () => {
    expect(checkPage(page("T", "D", false), "/a/")).toEqual(["/a/: missing og:image"]);
  });

  it("skips noindex pages", () => {
    expect(checkPage(page("x".repeat(80), "D", false, true), "/search/")).toEqual([]);
  });

  it("decodes entities before counting", () => {
    const title = "Lily&#39;s Landing &amp; ".padEnd(60 + 8, "x"); // 60 chars once decoded
    expect(checkPage(page(title, "D"), "/a/")).toEqual([]);
  });

  it("decodes Astro's numeric entities in the description attribute", () => {
    const desc = "Airbnb &#38; VRBO &#34;care&#34; ".padEnd(160 + 12, "d"); // 160 chars once decoded
    expect(checkPage(page("T", desc), "/a/")).toEqual([]);
  });
});
