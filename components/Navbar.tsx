"use client";

import { useState } from "react";
import {
  Menu,
  PlusCircle,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";

interface NavbarProps {
  totalProducts?: number;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  onOpenAddModal?: () => void;
}

const NAV_LINKS = [
  { label: "BERANDA", href: "#beranda" },
  { label: "CATEGORY", href: "#kategori" },
  { label: "FEATURED GEAR", href: "#katalog-gear" },
  { label: "EKSPEDISI", href: "#beyond-the-map" },
  { label: "ULASAN", href: "#ulasan" },
];

export default function Navbar({
  totalProducts = 0,
  searchQuery = "",
  onSearchChange,
  onOpenAddModal,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const scrollToCatalog = () => {
    const target = document.querySelector("#katalog-gear");
    if (target) {
      const navbarHeight = 68;
      const topPosition =
        target.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top: topPosition, behavior: "smooth" });
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);

    if (href === "#beranda") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      const navbarHeight = 68;
      const topPosition =
        target.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top: topPosition, behavior: "smooth" });
    }
  };

  const handleSearchInput = (value: string) => {
    onSearchChange?.(value);
  };

  const handleCloseSearch = () => {
    onSearchChange?.("");
    setSearchOpen(false);
  };

  return (
    <header className="w-full">
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-[#4A6B4C]/40 bg-[#18221A]/95 shadow-md backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
          {/* Logo Only */}
          <a
            href="#beranda"
            onClick={(e) => handleNavClick(e, "#beranda")}
            className="group flex items-center focus:outline-none"
          >
            <img
              src="/Logo.png"
              alt="Logo NaturaX Adventure"
              className="h-10 w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-12"
            />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs font-bold uppercase tracking-[0.15em] text-[#F6F5F0] transition hover:text-[#D97736]"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop Action Icons */}
          <div className="hidden items-center gap-4 text-[#F6F5F0] lg:flex">
            {searchOpen ? (
              <div className="flex items-center rounded border border-[#4A6B4C] bg-[#2C3E2D]/80 px-2.5 py-1">
                <Search className="h-4 w-4 shrink-0 text-[#D97736]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => {
                    handleSearchInput(e.target.value);
                    if (e.target.value.trim().length === 1) {
                      scrollToCatalog();
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      scrollToCatalog();
                    }
                    if (e.key === "Escape") {
                      handleCloseSearch();
                    }
                  }}
                  placeholder="Cari gear..."
                  className="w-40 bg-transparent px-2 text-xs text-[#F6F5F0] placeholder-[#F6F5F0]/60 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCloseSearch}
                  aria-label="Tutup Pencarian"
                  className="text-[#F6F5F0]/75 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Cari Gear"
                title="Cari Gear"
                className="transition hover:text-[#D97736]"
              >
                <Search className="h-5 w-5" />
              </button>
            )}

            <button
              type="button"
              onClick={onOpenAddModal}
              aria-label="Tambah Produk"
              title="Tambah Produk ke Database"
              className="inline-flex items-center gap-1.5 rounded border border-[#4A6B4C] bg-[#2C3E2D] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F6F5F0] transition hover:border-[#D97736] hover:bg-[#C86D3B]"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Input</span>
            </button>
            <a
              href="#katalog-gear"
              onClick={(e) => handleNavClick(e, "#katalog-gear")}
              aria-label="Total Gear"
              className="relative transition hover:text-[#D97736]"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-2 -top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C86D3B] px-1 text-[10px] font-extrabold text-white">
                {totalProducts}
              </span>
            </a>
          </div>

          {/* Mobile Quick Actions + Hamburger */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="#katalog-gear"
              onClick={(e) => handleNavClick(e, "#katalog-gear")}
              aria-label="Total Gear"
              className="relative p-1.5 text-[#F6F5F0]"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C86D3B] px-1 text-[10px] font-extrabold text-white">
                {totalProducts}
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigasi"
              className="inline-flex items-center justify-center rounded border border-[#4A6B4C]/60 bg-[#2C3E2D] p-2 text-[#F6F5F0]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#4A6B4C]/40 bg-[#18221A] px-4 pb-4 pt-3 shadow-xl lg:hidden">
            {/* Input Pencarian Mobile */}
            <div className="mb-2 flex items-center rounded border border-[#4A6B4C]/60 bg-[#2C3E2D]/70 px-3 py-2">
              <Search className="h-4 w-4 shrink-0 text-[#D97736]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setMobileOpen(false);
                    scrollToCatalog();
                  }
                }}
                placeholder="Cari gear..."
                className="w-full bg-transparent px-2 text-xs text-[#F6F5F0] placeholder-[#F6F5F0]/60 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange?.("")}
                  aria-label="Hapus pencarian"
                  className="text-[#F6F5F0]/75 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="rounded px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F6F5F0] hover:bg-[#2C3E2D]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAddModal?.();
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded bg-[#C86D3B] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
              >
                <PlusCircle className="h-4 w-4" />
                <span>Tambah Produk Baru</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}