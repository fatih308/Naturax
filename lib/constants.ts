export const PRODUCT_CATEGORIES = [
  "Tenda",
  "Carrier",
  "Sleeping Bag",
  "Peralatan Masak",
  "Aksesoris",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  created_at: string;
}

export interface CategoryMeta {
  id: ProductCategory;
  title: string;
  subtitle: string;
  tag: string;
  specHighlight: string;
}

export const CATEGORY_SHOWCASE: CategoryMeta[] = [
  {
    id: "Tenda",
    title: "Tenda & Shelter",
    subtitle: "Perlindungan double-layer tahan badai & hujan tropis.",
    tag: "Waterproof PU3000+",
    specHighlight: "Frame Alloy 7001",
  },
  {
    id: "Carrier",
    title: "Carrier & Backpack",
    subtitle: "Distribusi beban ergonomis untuk ekspedisi lintas hari.",
    tag: "Air-Mesh Backsystem",
    specHighlight: "Kapasitas 45L–80L",
  },
  {
    id: "Sleeping Bag",
    title: "Sleeping System",
    subtitle: "Isolasi termal ringan menjaga kehangatan di puncak dingin.",
    tag: "Thermal Polar",
    specHighlight: "Kompresi Ultralight",
  },
  {
    id: "Peralatan Masak",
    title: "Alat Masak Gunung",
    subtitle: "Kompor windproof & nesting ringkas siap seduh di camp.",
    tag: "Windproof 3500W",
    specHighlight: "Stainless & Titanium",
  },
  {
    id: "Aksesoris",
    title: "Aksesoris",
    subtitle: "Trekking pole carbon, headlamp, hingga perlengkapan navigasi.",
    tag: "Trail Essential",
    specHighlight: "Ringan & Tangguh",
  },
];
