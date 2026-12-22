import { describe, expect, it } from "vitest";
import { SAMPLE_STORES } from "@/data/stores";
import {
  filterStores,
  formatStoreResultSummary,
  getAvailableAreas,
  normalizeSearchQuery,
} from "@/lib/stores";

describe("store directory helpers", () => {
  it("normalizes whitespace and casing in search queries", () => {
    expect(normalizeSearchQuery("  Demo   Market   A  ")).toBe("demo market a");
    expect(normalizeSearchQuery("")).toBe("");
  });

  it("returns sorted unique area options starting with All areas", () => {
    expect(getAvailableAreas(SAMPLE_STORES)).toEqual([
      "All areas",
      "North Area (Sample)",
      "South Area (Sample)",
    ]);
  });

  it("returns all sample stores when query is blank and area is All areas", () => {
    const result = filterStores(SAMPLE_STORES, { query: "", area: "All areas" });
    expect(result).toHaveLength(2);
  });

  it("filters sample stores by store name", () => {
    const result = filterStores(SAMPLE_STORES, { query: "market a", area: "All areas" });
    expect(result.map((s) => s.id)).toEqual(["demo-market-a"]);
  });

  it("filters sample stores by selected area", () => {
    const result = filterStores(SAMPLE_STORES, {
      query: "",
      area: "South Area (Sample)",
    });
    expect(result.map((s) => s.id)).toEqual(["demo-market-b"]);
  });

  it("returns empty array when query and area do not match", () => {
    const result = filterStores(SAMPLE_STORES, {
      query: "nonexistent store",
      area: "All areas",
    });
    expect(result).toEqual([]);
  });

  it("formats accessible result summaries for singular, plural, and empty states", () => {
    expect(formatStoreResultSummary(2, 2, "")).toBe("Showing 2 of 2 sample stores.");
    expect(formatStoreResultSummary(1, 2, "Demo Market A")).toBe(
      "Showing 1 of 2 sample store."
    );
    expect(formatStoreResultSummary(0, 2, "xyz")).toBe('No sample stores matched "xyz".');
    expect(formatStoreResultSummary(0, 2, "")).toBe("No sample stores match the selected filter.");
  });
});
