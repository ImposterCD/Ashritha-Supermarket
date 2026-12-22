export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export const SITE_METADATA = {
  brandName: "Ashritha Supermarket",
  groupIdentity: "Part of Ashritha Group",
  baseUrl: "https://ashritha-supermarket.example",
  language: "en",
  defaultTitle: "Ashritha Supermarket — Fresh everyday essentials, close to home",
  defaultDescription:
    "Discover Ashritha Supermarket — welcoming neighbourhood stores, part of Ashritha Group. Explore core grocery departments, our in-store experience, and store locations.",
  draftNotice:
    "Draft preview notice: Sample store entries, illustrative photography, and placeholder editorial statements are used for presentation until verified client content is supplied.",
} as const;

export const HERO_CONTENT = {
  headline: "Fresh everyday essentials, close to home.",
  supportingText:
    "Discover Ashritha Supermarket — welcoming neighbourhood stores, part of Ashritha Group.",
  primaryCta: {
    label: "Find a store",
    href: "/stores/",
  },
  secondaryCta: {
    label: "Explore departments",
    href: "/departments/",
  },
  imageSrc: "/images/hero-supermarket.jpg",
  imageAlt:
    "A sunlit Ashritha Supermarket fresh produce section featuring neatly arranged crates of ripe vegetables, greens, and seasonal fruits on warm wooden shelving.",
} as const;

export const PRIMARY_NAV_LINKS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Departments", href: "/departments/" },
  { label: "Experience", href: "/experience/" },
  { label: "Stores", href: "/stores/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const FOOTER_NAV_LINKS: readonly NavItem[] = [
  { label: "About", href: "/about/" },
  { label: "Departments", href: "/departments/" },
  { label: "Experience", href: "/experience/" },
  { label: "Stores", href: "/stores/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy", href: "/privacy/" },
] as const;

export const BRAND_INTRO = {
  eyebrow: "Ashritha Group",
  heading: "Built around everyday neighbourhood shopping",
  body: "As part of Ashritha Group, Ashritha Supermarket brings core grocery departments together under one calm, well-organized roof. This website is an informational guide to the brand, our departments, and how to find a physical store.",
  highlights: [
    {
      title: "Six core departments",
      description:
        "From daily produce and rice to dairy, cooking essentials, snacks, and home care.",
    },
    {
      title: "Welcoming store atmosphere",
      description:
        "Clear aisles and calm presentation designed to make routine errands straightforward.",
    },
    {
      title: "In-person discovery",
      description:
        "An editorial website focused on helping households explore the brand and plan store visits.",
    },
  ],
} as const;

export const ASSISTANCE_CALLOUT = {
  eyebrow: "Plan your visit",
  heading: "Looking for a neighbourhood store or visit guidance?",
  description:
    "Browse our informational store directory to see sample locations, or visit the Contact page for general in-store assistance topics.",
  primaryCta: { label: "Browse store directory", href: "/stores/" },
  secondaryCta: { label: "Customer assistance", href: "/contact/" },
} as const;

export const CONTACT_HELP_TOPICS = [
  {
    id: "topic-locations",
    title: "Finding a store near you",
    description:
      "Use the store directory to search by sample store name or area. Verified addresses, opening hours, and directions links will be published once supplied by the client.",
    actionLabel: "Go to Store Directory",
    actionHref: "/stores/",
  },
  {
    id: "topic-departments",
    title: "Exploring store departments",
    description:
      "Learn about our six core everyday grocery departments — Produce, Rice and pulses, Dairy, Cooking essentials, Snacks, and Home care.",
    actionLabel: "View Departments",
    actionHref: "/departments/",
  },
  {
    id: "topic-experience",
    title: "In-store experience & visits",
    description:
      "Read about our welcoming store environment approach and everyday kitchen inspiration stories ahead of your next in-person visit.",
    actionLabel: "Explore Experience",
    actionHref: "/experience/",
  },
  {
    id: "topic-corporate",
    title: "About Ashritha Supermarket",
    description:
      "Find corporate background information and learn how Ashritha Supermarket sits within the Ashritha Group identity.",
    actionLabel: "About the Brand",
    actionHref: "/about/",
  },
] as const;

export const CLIENT_INPUTS_CHECKLIST = [
  "Verified store names, street addresses, and map links",
  "Confirmed store opening hours and in-store facilities",
  "Verified customer assistance phone number and email address",
  "Official brand logo, approved copy, and usage-licensed photography",
  "Approved corporate privacy policy",
] as const;
