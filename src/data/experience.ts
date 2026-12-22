export interface ExperiencePillar {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly statusNote: string;
}

export interface KitchenStory {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly departmentConnections: readonly string[];
  readonly story: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export const EXPERIENCE_HERO = {
  eyebrow: "In-store experience",
  heading: "Calm aisles, warm welcome, everyday care.",
  description:
    "Explore how Ashritha Supermarket approaches store atmosphere, everyday layout, and the familiar dishes that inspire our core grocery departments.",
  imageSrc: "/images/hero-supermarket.jpg",
  imageAlt:
    "A wide, bright, uncluttered grocery aisle with warm light oak shelving, woven baskets, fresh greenery, and soft natural daylight.",
} as const;

export const EXPERIENCE_PILLARS: readonly ExperiencePillar[] = [
  {
    id: "pillar-atmosphere",
    number: "01",
    title: "Calm, bright layout",
    description:
      "Designed around clear pathways, approachable shelving, and warm lighting so everyday grocery visits feel composed and easy to navigate.",
    statusNote: "Approved directional messaging · Final copy subject to client sign-off",
  },
  {
    id: "pillar-departments",
    number: "02",
    title: "Clear department flow",
    description:
      "Grouping produce, rice and pulses, dairy, cooking essentials, snacks, and home care intuitively helps households orient themselves at a glance.",
    statusNote: "Illustrative brand story · Subject to client review",
  },
  {
    id: "pillar-welcome",
    number: "03",
    title: "Customer-first approach",
    description:
      "A neighbourhood supermarket mindset rooted in approachable service, respectful spaces, and straightforward store assistance.",
    statusNote: "Illustrative brand story · Subject to client review",
  },
] as const;

export const QUALITY_STANDARDS_DRAFT = {
  eyebrow: "Quality & freshness standards",
  heading: "Standards shaped around everyday home kitchens",
  draftLabel: "Placeholder copy pending client verification",
  paragraphs: [
    "Final quality, handling, and freshness standard statements will be published here once reviewed and approved by Ashritha Supermarket.",
    "In alignment with brand guidelines, this draft intentionally avoids unverified claims regarding supplier partnerships, certifications, sustainability metrics, or store statistics.",
  ],
  focusAreas: [
    {
      title: "Produce presentation",
      description:
        "Placeholder description: Visual presentation standards for daily vegetables, leafy greens, and seasonal fruits.",
    },
    {
      title: "Staple & pantry care",
      description:
        "Placeholder description: Tidy shelving and dry-storage practices for rice, pulses, cooking oils, and spices.",
    },
    {
      title: "Chilled department upkeep",
      description:
        "Placeholder description: Consistent display routines for everyday dairy essentials awaiting client-verified wording.",
    },
  ],
} as const;

export const KITCHEN_STORIES: readonly KitchenStory[] = [
  {
    id: "tomato-pappu",
    title: "Tomato pappu",
    subtitle: "Everyday comfort from simple staples",
    departmentConnections: ["Produce", "Rice and pulses", "Cooking essentials"],
    story:
      "A beloved staple in many homes, tomato pappu brings together the gentle warmth of slow-simmered lentils with bright ripe tomatoes and aromatic tempering. It reflects the quiet rhythm of weekday cooking — unhurried, nourishing, and built from familiar pantry essentials.",
    imageSrc: "/images/story-tomato-pappu.jpg",
    imageAlt:
      "Homemade South Indian tomato pappu in a ceramic bowl topped with tempered curry leaves, served alongside steamed white rice and a linen napkin.",
  },
  {
    id: "lemon-rice",
    title: "Lemon rice",
    subtitle: "Bright citrus for busy afternoons",
    departmentConnections: ["Produce", "Rice and pulses", "Cooking essentials"],
    story:
      "Known for its sunny colour and lively aroma, lemon rice celebrates contrast: fluffy grains lifted by fresh citrus, fragrant curry leaves, and crisp crunch. Whether packed for midday or shared casually at home, it captures the freshness of everyday cooking.",
    imageSrc: "/images/story-lemon-rice.jpg",
    imageAlt:
      "Fluffy golden South Indian lemon rice speckled with roasted peanuts, mustard seeds, and curry leaves in a ceramic bowl with a fresh lemon wedge.",
  },
  {
    id: "vegetable-upma",
    title: "Vegetable upma",
    subtitle: "A warm start to the morning table",
    departmentConnections: ["Produce", "Cooking essentials", "Snacks"],
    story:
      "Savory, soft, and lightly spiced, vegetable upma is a comforting morning classic dressed with colourful garden vegetables and fresh herbs. Simple to welcome at any table, it honours the joy of starting the day with something freshly prepared at home.",
    imageSrc: "/images/story-vegetable-upma.jpg",
    imageAlt:
      "Warm homemade South Indian vegetable upma studded with diced carrots, green peas, roasted cashews, and fresh coriander in a matte cream bowl.",
  },
] as const;
