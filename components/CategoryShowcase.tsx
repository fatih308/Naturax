"use client";

import {
  Backpack,
  Compass,
  Flame,
  MoonStar,
  Tent,
  ArrowRight,
} from "lucide-react";
import { CATEGORY_SHOWCASE, type ProductCategory } from "@/lib/constants";

interface CategoryShowcaseProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

function getCategoryIcon(category: ProductCategory) {
  switch (category) {
    case "Tenda":
      return Tent;
    case "Carrier":
      return Backpack;
    case "Sleeping Bag":
      return MoonStar;
    case "Peralatan Masak":
      return Flame;
    case "Aksesoris":
    default:
      return Compass;
  }
}

export default function CategoryShowcase({
  selectedCategory,
  onSelectCategory,
}: CategoryShowcaseProps) {
  const handleCardClick = (categoryId: string) => {
    const nextCategory = selectedCategory === categoryId ? "Semua" : categoryId;
    onSelectCategory(nextCategory);
    const target = document.getElementById("katalog-gear");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="kategori"
      className="border-b border-[#4A6B4C]/15 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#C86D3B]">
              Eksplorasi Lini Produk
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-[#1C241D] sm:text-4xl">
              Kategori Gear Utama
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#526054]">
            Klik kartu kategori di bawah untuk memfilter daftar perlengkapan
            NaturaX Adventure secara langsung di katalog.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORY_SHOWCASE.map((item) => {
            const Icon = getCategoryIcon(item.id);
            const isActive = selectedCategory === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCardClick(item.id)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                  isActive
                    ? "border-[#C86D3B] bg-[#2C3E2D] text-[#F6F5F0] shadow-lg shadow-[#2C3E2D]/15"
                    : "border-[#4A6B4C]/25 bg-[#F9FAF8] text-[#1C241D] hover:-translate-y-1 hover:border-[#4A6B4C] hover:bg-white hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                        isActive
                          ? "bg-[#C86D3B] text-white"
                          : "bg-[#2C3E2D]/10 text-[#2C3E2D] group-hover:bg-[#2C3E2D] group-hover:text-[#F6F5F0]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isActive
                          ? "bg-[#1E2B20] text-[#D97736]"
                          : "bg-[#4A6B4C]/10 text-[#4A6B4C]"
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isActive ? "text-[#F6F5F0]/80" : "text-[#526054]"
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>

                <div
                  className={`mt-4 flex items-center justify-between border-t pt-3 text-xs font-semibold ${
                    isActive
                      ? "border-[#4A6B4C]/50 text-[#D97736]"
                      : "border-[#4A6B4C]/15 text-[#2C3E2D]"
                  }`}
                >
                  <span>{item.specHighlight}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
