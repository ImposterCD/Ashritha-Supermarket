export interface Department {
  readonly id: string;
  readonly number: string;
  readonly name: string;
  readonly shortSummary: string;
  readonly editorialDescription: string;
  readonly highlights: readonly string[];
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export const CORE_DEPARTMENTS: readonly Department[] = [
  {
    id: "produce",
    number: "01",
    name: "Produce",
    shortSummary: "Colourful everyday vegetables, greens, and seasonal fruits.",
    editorialDescription:
      "Our produce section centres on the fresh ingredients that anchor daily home cooking — vibrant tomatoes, leafy greens, aromatic herbs, crisp vegetables, and familiar fruits arranged for calm, unhurried browsing.",
    highlights: ["Everyday vegetables & roots", "Leafy greens & fresh herbs", "Seasonal fruits & citrus"],
    imageSrc: "/images/dept-produce.jpg",
    imageAlt:
      "Wooden crates displaying ripe red tomatoes, leafy spinach, fresh coriander, capsicum, onions, carrots, lemons, and bananas in natural morning light.",
  },
  {
    id: "rice-and-pulses",
    number: "02",
    name: "Rice and pulses",
    shortSummary: "Everyday grains, lentils, and pantry staples for the family kitchen.",
    editorialDescription:
      "A cornerstone of household meals, our rice and pulses aisle brings together familiar grains and lentils presented with clarity and care so households can easily explore staples for daily cooking.",
    highlights: ["Daily cooking rice varieties", "Whole & split lentils", "Classic pantry grains"],
    imageSrc: "/images/dept-rice-pulses.jpg",
    imageAlt:
      "Close-up of vibrant dried red lentils representing everyday rice and pulses pantry staples.",
  },
  {
    id: "dairy",
    number: "03",
    name: "Dairy",
    shortSummary: "Everyday milk, curd, paneer, and chilled breakfast favourites.",
    editorialDescription:
      "Thoughtfully arranged for morning routines and everyday recipes, the dairy department features chilled essentials suited to tea, breakfast tables, and traditional home cooking.",
    highlights: ["Everyday milk & curd", "Fresh paneer & butter", "Chilled kitchen staples"],
    imageSrc: "/images/dept-dairy.jpg",
    imageAlt:
      "A bright, neatly organized supermarket dairy aisle stocked with chilled milk, curd, and everyday breakfast essentials.",
  },
  {
    id: "cooking-essentials",
    number: "04",
    name: "Cooking essentials",
    shortSummary: "Oils, spices, tempering staples, and foundational flavour builders.",
    editorialDescription:
      "From the warmth of turmeric and mustard seeds to everyday cooking oils and salt, this department brings together the core building blocks that give home-cooked dishes their familiar aroma.",
    highlights: ["Cooking oils & pantry bases", "Whole & ground spices", "Daily seasoning & tempering"],
    imageSrc: "/images/dept-cooking-essentials.jpg",
    imageAlt:
      "An assortment of whole and ground culinary spices, herbs, and foundational cooking ingredients.",
  },
  {
    id: "snacks",
    number: "05",
    name: "Snacks",
    shortSummary: "Light bites, savoury favourites, and tea-time companions.",
    editorialDescription:
      "Curated for afternoon tea breaks, family evenings, and lunchbox moments, our snacks aisle highlights crisp savoury favourites, roasted bites, and classic baked accompaniments.",
    highlights: ["Crisp savoury bites", "Roasted nuts & pulses", "Everyday tea-time classics"],
    imageSrc: "/images/dept-snacks.jpg",
    imageAlt:
      "A ceramic bowl filled with mixed roasted nuts and everyday savoury snack favourites.",
  },
  {
    id: "home-care",
    number: "06",
    name: "Home care",
    shortSummary: "Practical essentials to keep kitchens and living spaces tidy.",
    editorialDescription:
      "Rounding out a convenient neighbourhood visit, the home care section gathers practical household upkeep essentials so everyday kitchen and home routines remain simple and organized.",
    highlights: ["Kitchen & dish care", "Surface & floor upkeep", "Everyday cleaning basics"],
    imageSrc: "/images/dept-home-care.jpg",
    imageAlt:
      "Minimalist home care essentials including unlabelled refill bottles, folded natural cotton kitchen towels, a wooden dish brush, and a mild soap bar on a sunlit cream shelf.",
  },
] as const;
