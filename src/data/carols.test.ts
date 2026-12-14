import { describe, expect, it } from "vitest";
import { CAROLS, STARTER, buildSections, type Carol } from "./carols";

describe("CAROLS", () => {
  it("has unique ids", () => {
    const ids = CAROLS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every carol a title, a kid job, and non-empty verses", () => {
    for (const c of CAROLS) {
      expect(c.title.trim(), c.id).not.toBe("");
      expect(c.job.trim(), c.id).not.toBe("");
      expect(c.verses.length, c.id).toBeGreaterThan(0);
      for (const v of c.verses) expect(v.trim(), c.id).not.toBe("");
    }
  });

  it("starts new phones with songs that exist", () => {
    const ids = new Set(CAROLS.map((c) => c.id));
    for (const id of STARTER) expect(ids.has(id), id).toBe(true);
  });

  it("builds all twelve days, ending on the full gift list", () => {
    const days = CAROLS.find((c) => c.id === "twelve-days")!.verses;
    expect(days).toHaveLength(12);
    expect(days[11]).toContain("Twelve drummers drumming");
    expect(days[11].trim().endsWith("And a partridge in a pear tree.")).toBe(true);
  });
});

describe("buildSections", () => {
  const base: Carol = { id: "t", title: "T", credit: "", mood: "lively", kid: true, job: "j", verses: ["a", "b"] };

  it("puts the chorus after every verse", () => {
    const kinds = buildSections({ ...base, chorus: "c" }).map((s) => s.kind);
    expect(kinds).toEqual(["v", "c", "v", "c"]);
  });

  it("leads with the chorus when chorusFirst is set", () => {
    const kinds = buildSections({ ...base, chorus: "c", chorusFirst: true }).map((s) => s.kind);
    expect(kinds).toEqual(["c", "v", "c", "v", "c"]);
  });

  it("labels a single verse without a count", () => {
    expect(buildSections({ ...base, verses: ["only"] })[0].label).toBe("Verse");
    expect(buildSections(base)[1].label).toBe("Verse 2 of 2");
  });
});
