export type ProductCategory = "tea" | "herbal" | "set";
export type ShelfFilter = "all" | "tea" | "herbal";

export interface TeaProduct {
  slug: string;
  name: string;
  category: ProductCategory;
  /** Used in the tasting guide and product detail header */
  styleLabel: string;
  /** Single-line tasting note shared across the shelf, tasting guide, and detail page */
  tastingNote: string;
  /** Concise description for the product detail page */
  summary: string;
  /** Key character bullets grounded in the product concept */
  highlights: string[];
  /** Transparent packshot under /re-cha/products/ */
  image: string;
  imageAlt: string;
  /** Pack orientation for natural shelf proportions */
  packShape: "pouch" | "box";
  /** Lighter-than-pack background color so pouch edges stay crisp */
  tileBg: string;
  /** Accent color aligned with the packaging */
  accentColor: string;
  /** Optional lifestyle photo for detail page context */
  contextImage?: string;
  contextImageAlt?: string;
  /** Whether this product appears in the three-tea tasting comparison table */
  inTastingGuide: boolean;
  /** Slugs included if this is a set */
  includesSlugs?: string[];
}

export const PRODUCTS: TeaProduct[] = [
  {
    slug: "jasmine-green",
    name: "Jasmine Green",
    category: "tea",
    styleLabel: "Green tea",
    tastingNote: "Soft jasmine and fresh green tea.",
    summary:
      "Whole green tea leaves scented with jasmine blossoms for a clean, floral cup that stays light and bright from first pour to finish.",
    highlights: [
      "Whole loose-leaf green tea base",
      "Aromatic jasmine floral lift",
      "Crisp, clean finish for morning or afternoon cups",
    ],
    image: "/re-cha/products/jasmine-green.webp",
    imageAlt: "Rè chá Jasmine Green loose-leaf tea pouch in matte sage-lime",
    packShape: "pouch",
    tileBg: "#E6F0BF",
    accentColor: "#BEDB69",
    contextImage: "/re-cha/home/ingredient-jasmine.webp",
    contextImageAlt: "Fresh white jasmine blossoms and green leaves",
    inTastingGuide: true,
  },
  {
    slug: "roasted-oolong",
    name: "Roasted Oolong",
    category: "tea",
    styleLabel: "Roasted oolong",
    tastingNote: "Toasted and rounded.",
    summary:
      "Tightly rolled oolong leaves finished with a warm roast. Unfurls smoothly in hot water for a rich, toasted cup without sharp bitterness.",
    highlights: [
      "Rolled loose-leaf oolong",
      "Warm toasted character with a rounded mouthfeel",
      "Steady, comforting cup for unhurried pours",
    ],
    image: "/re-cha/products/roasted-oolong.webp",
    imageAlt: "Rè chá Roasted Oolong loose-leaf tea pouch in matte apricot",
    packShape: "pouch",
    tileBg: "#FCE2CC",
    accentColor: "#F2AA74",
    contextImage: "/re-cha/home/ingredient-oolong.webp",
    contextImageAlt: "Tightly rolled dark roasted oolong tea leaves",
    inTastingGuide: true,
  },
  {
    slug: "ginger-lemongrass",
    name: "Ginger Lemongrass",
    category: "herbal",
    styleLabel: "Herbal infusion",
    tastingNote: "Bright citrus and a warm ginger finish.",
    summary:
      "A botanical infusion pairing brisk lemongrass stalks with warming ginger root for a vibrant, caffeine-free herbal cup any time of day.",
    highlights: [
      "Loose-leaf herbal infusion",
      "Crisp lemongrass citrus up front",
      "Warming ginger finish",
    ],
    image: "/re-cha/products/ginger-lemongrass.webp",
    imageAlt: "Rè chá Ginger Lemongrass herbal infusion pouch in matte lemon yellow",
    packShape: "pouch",
    tileBg: "#FCF1BC",
    accentColor: "#F5D967",
    contextImage: "/re-cha/home/ingredient-ginger-lemongrass.webp",
    contextImageAlt: "Sliced fresh ginger root next to cut lemongrass stalks",
    inTastingGuide: true,
  },
  {
    slug: "discovery-set",
    name: "Discovery Set",
    category: "set",
    styleLabel: "Three-blend sampler",
    tastingNote: "One way to try all three.",
    summary:
      "Our complete loose-leaf lineup in one box. Taste Jasmine Green, Roasted Oolong, and Ginger Lemongrass side by side to find your daily pour.",
    highlights: [
      "Includes Jasmine Green, Roasted Oolong, and Ginger Lemongrass",
      "Covers floral green tea, roasted oolong, and herbal infusion",
      "Designed for tasting across the full Rè chá range",
    ],
    image: "/re-cha/products/discovery-set.webp",
    imageAlt: "Rè chá Discovery Set warm ivory sampler box",
    packShape: "box",
    tileBg: "#F3EDE0",
    accentColor: "#F8F4E9",
    contextImage: "/re-cha/home/discovery-lifestyle.webp",
    contextImageAlt: "Opened Rè chá Discovery Set showing all three pouches beside a glass cup of brewed tea",
    inTastingGuide: false,
    includesSlugs: ["jasmine-green", "roasted-oolong", "ginger-lemongrass"],
  },
];

export const TASTING_GUIDE_TEAS = PRODUCTS.filter((p) => p.inTastingGuide);

export function getProductBySlug(slug: string): TeaProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function filterProducts(filter: ShelfFilter): TeaProduct[] {
  if (filter === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === filter);
}

export const INGREDIENTS = [
  {
    id: "green-tea",
    name: "Green tea leaves",
    note: "Whole leaves unfurl cleanly for a crisp, fresh base.",
    image: "/re-cha/home/ingredient-green-tea.webp",
    alt: "Close-up of whole dried green tea leaves",
  },
  {
    id: "jasmine",
    name: "Jasmine blossoms",
    note: "Delicate petals layer soft floral aroma into every pour.",
    image: "/re-cha/home/ingredient-jasmine.webp",
    alt: "Close-up of white jasmine blossoms and buds",
  },
  {
    id: "oolong",
    name: "Rolled oolong",
    note: "Roasted, tightly rolled leaves open into a toasted, rounded cup.",
    image: "/re-cha/home/ingredient-oolong.webp",
    alt: "Close-up of tightly rolled roasted oolong tea leaves",
  },
  {
    id: "ginger-lemongrass",
    name: "Ginger root & lemongrass",
    note: "Zesty stalks meet sliced root for bright citrus and warm heat.",
    image: "/re-cha/home/ingredient-ginger-lemongrass.webp",
    alt: "Close-up of sliced yellow ginger root beside fresh lemongrass stalks",
  },
] as const;

export const BREW_STEPS = [
  {
    step: "01",
    title: "Scoop",
    caption: "Measure loose leaves into a strainer, teapot, or infuser.",
    image: "/re-cha/home/brew-scoop.webp",
    alt: "Ceramic scoop filled with loose green tea leaves on woven linen",
  },
  {
    step: "02",
    title: "Steep",
    caption: "Pour hot water over the leaves and give them space to open.",
    image: "/re-cha/home/brew-steep.webp",
    alt: "Clay teapot pouring hot water into a glass pitcher of unfurling tea leaves",
  },
  {
    step: "03",
    title: "Sip",
    caption: "Pour clear into your cup and enjoy the full aroma while warm.",
    image: "/re-cha/home/brew-sip.webp",
    alt: "Hand lifting a clear glass cup of golden brewed tea from a wooden saucer",
  },
] as const;

export const FAQ_ITEMS = [
  {
    id: "loose-leaf",
    question: "Why does Rè chá focus on loose-leaf tea?",
    answer:
      "Loose-leaf tea keeps whole leaves and botanicals intact rather than finely broken dust. Giving the leaves room to open in water produces a cleaner aroma, fuller body, and a more balanced cup across every pour.",
  },
  {
    id: "discovery-set",
    question: "What is inside the Discovery Set?",
    answer:
      "The Discovery Set brings together all three blends in the Rè chá range: Jasmine Green, Roasted Oolong, and Ginger Lemongrass. It is built so you can compare floral green tea, toasted oolong, and warming herbal infusion side by side.",
  },
  {
    id: "storage",
    question: "How should I store my tea between cups?",
    answer:
      "Press out excess air, seal each pouch tightly after scooping, and keep it in a cool, dry cupboard away from direct sunlight, moisture, and strong kitchen odors.",
  },
] as const;
