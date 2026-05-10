export type ColorOption = {
  name: string;
  swatch: string;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  currency: string;
  colors: ColorOption[];
  features: string[];
  specs: { label: string; value: string }[];
  heroBg: string;
};

export const products: Product[] = [
  {
    slug: "reformer-mat",
    name: "Sol Reformer Mat",
    tagline: "Quiet luxury for your reformer.",
    description:
      "Designed to live on your reformer carriage. Soft underfoot, grippy where it matters, and finished with the embossed Sol mark.",
    price: 89,
    currency: "USD",
    colors: [
      { name: "Blush", swatch: "#F4D4D0" },
      { name: "Taupe", swatch: "#A89B8E" },
      { name: "Cream", swatch: "#EDE4D6" },
      { name: "Sage", swatch: "#A8B89F" },
      { name: "Sand", swatch: "#D9C9B5" },
      { name: "Marble Light", swatch: "#E8DDD0" },
      { name: "Marble Dark", swatch: "#5C544E" },
      { name: "Black Marble", swatch: "#2B2826" },
    ],
    features: [
      "Premium PU top with natural rubber base",
      "Embossed Sol logo, tone-on-tone",
      "Sized for standard reformer carriages",
      "Easy to wipe down between sessions",
    ],
    specs: [
      { label: "Dimensions", value: '24" × 16"' },
      { label: "Thickness", value: "5 mm" },
      { label: "Material", value: "PU + natural rubber" },
      { label: "Care", value: "Wipe with damp cloth" },
    ],
    heroBg: "#F4D4D0",
  },
  {
    slug: "pilates-mat",
    name: "Sol Pilates Mat",
    tagline: "Your daily practice, distilled.",
    description:
      "A full-length mat made for pilates and floor work. Closed-cell so it stays clean, weighty enough to lay flat, soft enough to move on.",
    price: 119,
    currency: "USD",
    colors: [
      { name: "Blush", swatch: "#F4D4D0" },
      { name: "Cream", swatch: "#EDE4D6" },
      { name: "Sage", swatch: "#A8B89F" },
      { name: "Black Marble", swatch: "#2B2826" },
    ],
    features: [
      "Premium PU top with natural rubber base",
      "Embossed Sol logo, tone-on-tone",
      "Full-length, generously sized",
      "Includes carry strap",
    ],
    specs: [
      { label: "Dimensions", value: '72" × 26"' },
      { label: "Thickness", value: "6 mm" },
      { label: "Material", value: "PU + natural rubber" },
      { label: "Care", value: "Wipe with damp cloth" },
    ],
    heroBg: "#EDE4D6",
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);
