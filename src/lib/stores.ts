import type { SampleStore } from "@/data/stores";

export interface StoreFilterCriteria {
  query: string;
  area: string;
}

/**
 * Normalizes user search text by trimming whitespace and collapsing internal spaces.
 */
export function normalizeSearchQuery(rawQuery: string): string {
  return rawQuery.trim().toLowerCase().replace(/\s+/g, " ");
}

/**
 * Returns unique sorted area filter options with "All areas" first.
 */
export function getAvailableAreas(stores: readonly SampleStore[]): string[] {
  const uniqueAreas = new Set<string>();
  for (const store of stores) {
    uniqueAreas.add(store.area);
  }
  return ["All areas", ...Array.from(uniqueAreas).sort((a, b) => a.localeCompare(b))];
}

/**
 * Filters informational store entries by name/area search text and selected area.
 * Pure helper with no client-side storage or external calls.
 */
export function filterStores(
  stores: readonly SampleStore[],
  criteria: StoreFilterCriteria,
): SampleStore[] {
  const normalizedQuery = normalizeSearchQuery(criteria.query);
  const selectedArea = criteria.area.trim();
  const isAllAreas = selectedArea === "" || selectedArea === "All areas";

  return stores.filter((store) => {
    const matchesArea = isAllAreas || store.area === selectedArea;
    if (!matchesArea) {
      return false;
    }

    if (normalizedQuery === "") {
      return true;
    }

    const haystack = `${store.name} ${store.area} ${store.summary}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

/**
 * Formats an accessible live-region summary of the current directory filter result.
 */
export function formatStoreResultSummary(count: number, total: number, query: string): string {
  const normalizedQuery = query.trim();
  if (count === 0) {
    return normalizedQuery
      ? `No sample stores matched "${normalizedQuery}".`
      : "No sample stores match the selected filter.";
  }

  const label = count === 1 ? "sample store" : "sample stores";
  return `Showing ${count} of ${total} ${label}.`;
}
