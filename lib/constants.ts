export const PRODUCT_CATEGORIES = [
  "Tenda",
  "Carrier",
  "Sleeping Bag",
  "Jaket",
  "Peralatan Masak",
  "Aksesoris",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image_url?: string | null;
  created_at?: string | Date | null;
}

export interface CategoryShowcaseItem {
  id: ProductCategory;
  title: string;
  tag: string;
  subtitle: string;
  specHighlight: string;
}

export const CATEGORY_SHOWCASE: CategoryShowcaseItem[] = [
  {
    id: "Tenda",
    title: "Tenda & Shelter",
    tag: "Waterproof PU3000+",
    subtitle: "Tenda dome & ultralight tahan angin kencang pegunungan.",
    specHighlight: "Double Layer • Alloy Frame",
  },
  {
    id: "Carrier",
    title: "Carrier & Tas",
    tag: "Air-Mesh Backsystem",
    subtitle: "Carrier ekspedisi & daypack ergonomis untuk beban berat.",
    specHighlight: "25L – 65L • Raincover",
  },
  {
    id: "Sleeping Bag",
    title: "Sleeping Bag",
    tag: "Thermal Polar",
    subtitle: "Kantong tidur hangat & ringkas untuk suhu dingin puncak.",
    specHighlight: "Comfort 5°C • Ultralight",
  },
  {
    id: "Jaket",
    title: "Jaket & Apparel",
    tag: "Windproof & Baselayer",
    subtitle: "Jaket gunung, kemeja lapangan, dan baselayer cepat kering.",
    specHighlight: "Breathable • Quick-Dry",
  },
  {
    id: "Peralatan Masak",
    title: "Peralatan Masak",
    tag: "Windproof Camp Stove",
    subtitle: "Kompor portable & nesting cooking set anti lengket.",
    specHighlight: "Kompor • Nesting Set",
  },
  {
    id: "Aksesoris",
    title: "Aksesoris & Gear",
    tag: "Trail Essential",
    subtitle: "Topi rimba, jam GPS outdoor, tracking pole, dan sepatu.",
    specHighlight: "GPS Watch • Topi • Sepatu",
  },
];