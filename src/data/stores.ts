export interface SampleStore {
  readonly id: string;
  readonly name: string;
  readonly area: string;
  readonly sampleBadge: "Sample entry";
  readonly summary: string;
  readonly addressStatus: string;
  readonly hoursStatus: string;
  readonly contactStatus: string;
  readonly facilitiesStatus: string;
  readonly directionsStatus: string;
  readonly featuredDepartments: readonly string[];
}

export const STORE_AREAS: readonly string[] = ["All areas", "North Area (Sample)", "South Area (Sample)"];

export const SAMPLE_STORES: readonly SampleStore[] = [
  {
    id: "demo-market-a",
    name: "Demo Market A",
    area: "North Area (Sample)",
    sampleBadge: "Sample entry",
    summary:
      "Fictional sample store entry demonstrating how an Ashritha Supermarket location card appears inside the informational directory.",
    addressStatus: "Verified street address pending client supply",
    hoursStatus: "Verified opening hours pending client supply",
    contactStatus: "Verified contact details pending client supply",
    facilitiesStatus: "In-store facilities list pending client supply",
    directionsStatus: "Map link will appear here once verified",
    featuredDepartments: [
      "Produce",
      "Rice and pulses",
      "Dairy",
      "Cooking essentials",
      "Snacks",
      "Home care",
    ],
  },
  {
    id: "demo-market-b",
    name: "Demo Market B",
    area: "South Area (Sample)",
    sampleBadge: "Sample entry",
    summary:
      "Fictional sample store entry demonstrating search, area filtering, and store detail presentation prior to final client publication.",
    addressStatus: "Verified street address pending client supply",
    hoursStatus: "Verified opening hours pending client supply",
    contactStatus: "Verified contact details pending client supply",
    facilitiesStatus: "In-store facilities list pending client supply",
    directionsStatus: "Map link will appear here once verified",
    featuredDepartments: [
      "Produce",
      "Rice and pulses",
      "Dairy",
      "Cooking essentials",
      "Snacks",
      "Home care",
    ],
  },
] as const;

export const STORE_DIRECTORY_META = {
  eyebrow: "Store directory",
  heading: "Find an Ashritha Supermarket store",
  description:
    "Explore our informational store directory. Entries shown below are clearly marked fictional samples (Demo Market A and Demo Market B) for layout and search demonstration only.",
  sampleNotice:
    "Sample directory notice: No real street addresses, phone numbers, opening hours, or map coordinates are published in this preview. Verified store details will be added once supplied by the client.",
  imageSrc: "/images/hero-supermarket.jpg",
  imageAlt:
    "Concept photograph of a modern, welcoming neighbourhood supermarket exterior with warm timber framing, large glass windows, and potted greenery.",
} as const;
