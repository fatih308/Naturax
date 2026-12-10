"use client";

import {
  Backpack,
  Compass,
  Flame,
  MoonStar,
  Mountain,
  Shirt,
  Tent,
} from "lucide-react";
import { CATEGORY_SHOWCASE, type ProductCategory } from "@/lib/constants";

interface CategoryShowcaseProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

function getCategoryDisplay(category: ProductCategory) {
  switch (category) {
    case "Tenda":
      return {
        photo: "/tenda.jpg",
        Icon: Tent,
      };
    case "Carrier":
      return {
        photo: "/carrier.jpg",
        Icon: Backpack,
      };
    case "Sleeping Bag":
      return {
        photo: "/sleeping bag.jpg",
        Icon: MoonStar,
      };
    case "Jaket":
      return {
        photo: "/jaket hitam1.jpg",
        Icon: Shirt,
      };
    case "Peralatan Masak":
      return {
        photo: "/kompor.jpg",
        Icon: Flame,
      };
    case "Aksesoris":
    default:
      return {
        photo: "/topi camping.jpg",
        Icon: Compass,
      };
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
      const topPosition =
        target.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top: topPosition, behavior: "smooth" });
    }
  };

  return (
    <section id="kategori" className="bg-[#EFECE4] pb-10 pt-2 sm:pb-14 sm:pt-3">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 sm:gap-5">
          <span className="h-[1px] flex-1 bg-[#2C3E2D]/30" />
          <div className="flex shrink-0 items-center gap-2">
            <Mountain className="h-4 w-4 text-[#C86D3B] sm:h-5 sm:w-5" />
            <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.12em] text-[#1C241D] sm:text-2xl sm:tracking-[0.14em]">
              SHOP BY CATEGORY
            </h2>
          </div>
          <span className="h-[1px] flex-1 bg-[#2C3E2D]/30" />
        </div>

        {/* 2 kolom rapi di HP, 3 kolom di tablet, 6 kolom di desktop */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-6">
          {CATEGORY_SHOWCASE.map((item) => {
            const { photo, Icon } = getCategoryDisplay(item.id);
            const isActive = selectedCategory === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCardClick(item.id)}
                className={`group overflow-hidden rounded-[4px] border text-left transition-all duration-200 ${
                  isActive
                    ? "-translate-y-1 border-[#C86D3B] ring-2 ring-[#C86D3B] shadow-lg"
                    : "border-[#1E2B20]/20 bg-white shadow-sm hover:-translate-y-1 hover:shadow-md"
                }`}
              >
                <div
                  className={`flex items-center gap-2 px-2.5 py-2.5 transition-colors sm:gap-2.5 sm:px-3 sm:py-3 ${
                    isActive
                      ? "bg-[#C86D3B] text-white"
                      : "bg-[#1E2B20] text-[#F6F5F0]"
                  }`}
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] border sm:h-8 sm:w-8 ${
                      isActive
                        ? "border-white/40 bg-white/15 text-white"
                        : "border-[#4A6B4C] text-[#F6F5F0]/85"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 stroke-[1.75] sm:h-4 sm:w-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-[11px] font-bold uppercase tracking-wider sm:text-sm">
                      {item.title}
                    </h3>
                    <p
                      className={`truncate text-[8px] font-semibold uppercase tracking-widest sm:text-[9px] ${
                        isActive ? "text-white/90" : "text-[#F6F5F0]/60"
                      }`}
                    >
                      {item.tag}
                    </p>
                  </div>
                </div>

                <div className="relative flex h-32 w-full items-center justify-center overflow-hidden bg-white p-2.5 sm:h-44 sm:p-3.5">
                  <img
                    src={photo}
                    alt={item.title}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}