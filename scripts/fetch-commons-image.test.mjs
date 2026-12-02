import { describe, expect, it } from "vitest";
import { allowedHost, commonsUrl, extensionMatches, validOutName } from "./fetch-commons-image.mjs";

describe("validOutName", () => {
  it("accepts a plain lowercase image name", () => {
    expect(validOutName("vols-game-day-neyland.jpg")).toBe(true);
  });
  it("rejects paths, uppercase, and non-image extensions", () => {
    for (const bad of ["../x.jpg", "a/b.jpg", "Neyland.jpg", "x.svg", "x.html", ".jpg"]) {
      expect(validOutName(bad)).toBe(false);
    }
  });
});

describe("commonsUrl", () => {
  it("encodes the file name and strips the File: prefix", () => {
    expect(commonsUrl("File:Aerial view, Neyland.jpg", 1200)).toBe(
      "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_view%2C_Neyland.jpg?width=1200",
    );
  });
});

describe("allowedHost", () => {
  it("allows only https Wikimedia hosts", () => {
    expect(allowedHost("https://upload.wikimedia.org/a.jpg")).toBe(true);
    expect(allowedHost("https://commons.wikimedia.org/wiki/x")).toBe(true);
    expect(allowedHost("https://thumb.wikimedia.org/a.jpg")).toBe(true);
    expect(allowedHost("http://upload.wikimedia.org/a.jpg")).toBe(false);
    expect(allowedHost("https://evil.example/a.jpg")).toBe(false);
    expect(allowedHost("https://upload.wikimedia.org.evil.example/a.jpg")).toBe(false);
  });
});

describe("extensionMatches", () => {
  it("compares the extension with the returned content type", () => {
    expect(extensionMatches("a.jpg", "image/jpeg")).toBe(true);
    expect(extensionMatches("a.jpeg", "image/jpeg; charset=x")).toBe(true);
    expect(extensionMatches("a.png", "image/jpeg")).toBe(false);
    expect(extensionMatches("a.jpg", "text/html")).toBe(false);
  });
});
