// SAVO Brand System Constants

// ─── Brand Colors ─────────────────────────────────────────────────────────────
export const COLORS = {
  // Core palette
  primaryBlue: "#0957c9",   // Pantone 2728 C
  accentRed: "#ee473a",     // Pantone 2347 C
  brandCream: "#f9f5ed",    // Pantone 7499 C
  dark: "#0a0a12",

  // Spicy Buffalo
  spicyBuffaloPrimary: "#ee473a",
  spicyBuffaloSecondary: "#90191c",

  // Hot Honey Mustard
  hotHoneyMustardPrimary: "#f7a62c",
  hotHoneyMustardSecondary: "#7b5120",

  // Goddess Ranch
  goddessRanchPrimary: "#59934e",
  goddessRanchSecondary: "#215f2f",
} as const;

// ─── Flavor Types ─────────────────────────────────────────────────────────────
export type FlavorStatus = "available" | "coming-soon";

export interface FlavorConfig {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  stats: string;
  status: FlavorStatus;
  tagline: string;
}

// ─── Flavor Showcase Data ─────────────────────────────────────────────────────
export const FLAVOR_SHOWCASE: FlavorConfig[] = [
  {
    id: "spicy-buffalo",
    name: "Spicy Buffalo",
    primary: "#ee473a",
    secondary: "#90191c",
    stats: "7g Protein · 190 Cal · 1oz",
    status: "available",
    tagline: "Heat that hits different.",
  },
  {
    id: "goddess-ranch",
    name: "Goddess Ranch",
    primary: "#59934e",
    secondary: "#215f2f",
    stats: "7g Protein · 170 Cal · 1oz",
    status: "coming-soon",
    tagline: "Cool, creamy, unstoppable.",
  },
  {
    id: "hot-honey-mustard",
    name: "Hot Honey Mustard",
    primary: "#f7a62c",
    secondary: "#7b5120",
    stats: "7g Protein · 180 Cal · 1oz",
    status: "coming-soon",
    tagline: "Sweet fire in every drop.",
  },
];

// ─── Flavor Profiles ──────────────────────────────────────────────────────────
export const FLAVORS = [
  {
    id: "spicy-buffalo",
    name: "Spicy Buffalo",
    primary: COLORS.spicyBuffaloPrimary,
    secondary: COLORS.spicyBuffaloSecondary,
    tagline: "Heat that hits different.",
  },
  {
    id: "hot-honey-mustard",
    name: "Hot Honey Mustard",
    primary: COLORS.hotHoneyMustardPrimary,
    secondary: COLORS.hotHoneyMustardSecondary,
    tagline: "Sweet fire in every drop.",
  },
  {
    id: "goddess-ranch",
    name: "Goddess Ranch",
    primary: COLORS.goddessRanchPrimary,
    secondary: COLORS.goddessRanchSecondary,
    tagline: "Cool, creamy, unstoppable.",
  },
] as const;

// ─── Typography ───────────────────────────────────────────────────────────────
export const FONTS = {
  display: '"Eurostile Extended", "Eurostile", "Arial Black", "Helvetica Neue", sans-serif',
  body: '"Satoshi", system-ui, -apple-system, sans-serif',
  mono: '"Space Mono", "Courier New", monospace',
} as const;

// ─── Brand Copy ───────────────────────────────────────────────────────────────
export const BRAND = {
  name: "SAVO",
  tagline: "Savor Life. Sauce First.",
  fullTagline: "SAVO — Savor Life. Sauce First.",
  description:
    "Premium protein sauces crafted for those who take flavor seriously. High-protein. Zero compromise.",
  instagram: "@savosauces",
  email: "hello@savosauces.com",
} as const;

// ─── Navigation ───────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "The Sauce", href: "/sauces" },
  { label: "Shop", href: "/shop" },
  { label: "Our Story", href: "/story" },
  { label: "Find Us", href: "/find-us" },
] as const;

// ─── Footer Link Columns ──────────────────────────────────────────────────────
export const FOOTER_LINKS = {
  Shop: [
    { label: "All Flavors", href: "/sauces" },
    { label: "Bundles", href: "/shop/bundles" },
    { label: "Gift Sets", href: "/shop/gifts" },
    { label: "Wholesale", href: "/wholesale" },
  ],
  Company: [
    { label: "Our Story", href: "/story" },
    { label: "Press", href: "/press" },
    { label: "Careers", href: "/careers" },
    { label: "Sustainability", href: "/sustainability" },
  ],
  Connect: [
    { label: "Instagram", href: "https://instagram.com/savosauces" },
    { label: "TikTok", href: "https://tiktok.com/@savosauces" },
    { label: "Twitter / X", href: "https://x.com/savosauces" },
    { label: "Find a Stockist", href: "/find-us" },
  ],
} as const;

// ─── Social Links ─────────────────────────────────────────────────────────────
export const SOCIAL = {
  instagram: "https://instagram.com/savosauces",
  tiktok: "https://tiktok.com/@savosauces",
  twitter: "https://x.com/savosauces",
} as const;
