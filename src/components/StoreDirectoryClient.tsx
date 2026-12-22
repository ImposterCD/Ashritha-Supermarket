"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Compass, Info, MapPin, Phone, Search, Store, X } from "lucide-react";
import { SAMPLE_STORES } from "@/data/stores";
import { filterStores, formatStoreResultSummary, getAvailableAreas } from "@/lib/stores";

export function StoreDirectoryClient() {
  const [query, setQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState("All areas");

  const areas = useMemo(() => getAvailableAreas(SAMPLE_STORES), []);
  const filteredStores = useMemo(
    () => filterStores(SAMPLE_STORES, { query, area: selectedArea }),
    [query, selectedArea]
  );

  const resultSummary = formatStoreResultSummary(
    filteredStores.length,
    SAMPLE_STORES.length,
    query
  );

  const handleReset = () => {
    setQuery("");
    setSelectedArea("All areas");
  };

  return (
    <div>
      {/* Search & Area Filter Controls */}
      <div className="mb-6 rounded-card border border-line bg-cream-pure p-5 shadow-card">
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <label
              htmlFor="store-search-input"
              className="mb-1.5 block font-heading text-[0.88rem] font-extrabold text-leaf"
            >
              Search by store name or area
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="store-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Demo Market A, North Area"
                className="min-h-[44px] w-full rounded-full border border-line-strong bg-cream py-2.5 pl-10 pr-4 text-[0.95rem] text-ink placeholder:text-ink-muted/75 focus:border-leaf focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-6">
            <p
              id="area-filter-label"
              className="mb-1.5 block font-heading text-[0.88rem] font-extrabold text-leaf"
            >
              Filter by area
            </p>
            <div
              role="group"
              aria-labelledby="area-filter-label"
              className="flex flex-wrap gap-2"
            >
              {areas.map((area) => {
                const isActive = selectedArea === area;
                return (
                  <button
                    key={area}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedArea(area)}
                    className={`inline-flex min-h-[44px] items-center rounded-full px-4 py-2 font-heading text-[0.86rem] font-bold transition-colors ${
                      isActive
                        ? "bg-leaf text-cream"
                        : "border border-line-strong bg-cream text-ink hover:border-leaf hover:bg-leaf-tint hover:text-leaf"
                    }`}
                  >
                    {area}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          <p role="status" aria-live="polite" className="text-[0.88rem] font-medium text-ink-muted">
            {resultSummary}
          </p>
          {(query.trim() !== "" || selectedArea !== "All areas") && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-tomato/35 bg-tomato-soft px-4 py-2 font-heading text-[0.84rem] font-bold text-tomato transition-colors hover:bg-tomato hover:text-cream"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filteredStores.length === 0 ? (
        <div
          role="region"
          aria-label="No stores found"
          className="rounded-card border border-line bg-cream-pure px-6 py-14 text-center shadow-card"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cream-soft text-leaf">
            <Store className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mb-2 font-heading text-[1.25rem] font-extrabold text-leaf">
            No sample stores matched your search
          </h3>
          <p className="mx-auto mb-6 max-w-md text-[0.95rem] text-ink-muted">
            Try searching for &ldquo;Demo Market A&rdquo;, &ldquo;Demo Market B&rdquo;, or reset
            your area filter to view all sample store entries.
          </p>
          <button type="button" onClick={handleReset} className="btn-primary">
            Show all sample stores
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredStores.map((store) => (
            <article
              key={store.id}
              className="flex flex-col rounded-card border border-line bg-cream-pure p-6 shadow-card"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf-tint px-3 py-1 font-heading text-[0.78rem] font-extrabold text-leaf">
                  <Store className="h-3.5 w-3.5" aria-hidden="true" />
                  {store.area}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-mango-soft px-3 py-1 font-heading text-[0.74rem] font-extrabold uppercase tracking-wider text-ink">
                  <Info className="h-3.5 w-3.5 text-mango-deep" aria-hidden="true" />
                  {store.sampleBadge}
                </span>
              </div>

              <h3 className="mb-2 font-heading text-[1.45rem] font-extrabold text-leaf">
                {store.name}
              </h3>
              <p className="mb-5 text-[0.95rem] leading-relaxed text-ink-muted">{store.summary}</p>

              <dl className="mb-6 space-y-2.5 text-[0.9rem]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Address</dt>
                    <dd className="text-ink">{store.addressStatus}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Opening hours</dt>
                    <dd className="text-ink">{store.hoursStatus}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Contact</dt>
                    <dd className="text-ink">{store.contactStatus}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Compass className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Directions</dt>
                    <dd className="text-ink-muted">{store.directionsStatus}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-auto border-t border-line pt-4">
                <p className="mb-2 text-[0.76rem] font-bold uppercase tracking-wider text-ink-muted">
                  Core departments represented
                </p>
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {store.featuredDepartments.map((dept) => (
                    <span
                      key={dept}
                      className="rounded-full bg-cream-soft px-3 py-1 text-[0.78rem] font-semibold text-ink"
                    >
                      {dept}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contact/"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-heading text-[0.9rem] font-extrabold text-leaf hover:underline"
                >
                  Store assistance guidance
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
