"use client";

import { useState } from "react";
import { Menu, X, Compass, Activity } from "lucide-react";

const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Kategori", href: "#kategori" },
  { label: "Tambah Produk", href: "#tambah-produk" },
  { label: "Katalog Gear", href: "#katalog-gear" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* Top Bar Announcement */}
      <div className="border-b border-[#4A6B4C]/30 bg-[#162018] px-4 py-2 text-[#F6F5F0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-[11px] font-medium tracking-wider sm:text-xs">
          <div className="flex items-center gap-2">
            <Compass className="h-3.5 w-3.5 text-[#D97736]" />
            <span className="uppercase">
              GEAR OUTDOOR PREMIUM • SIAP MENJELAJAHI NUSANTARA
            </span>
          </div>
          <a
            href="/health"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-[#4A6B4C]/50 bg-[#2C3E2D]/80 px-2.5 py-0.5 text-[11px] text-[#F6F5F0] transition hover:border-[#D97736] hover:text-[#D97736] sm:inline-flex"
          >
            <Activity className="h-3 w-3 text-[#68D391]" />
            <span>Status DB</span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="border-b border-[#4A6B4C]/40 bg-[#1E2B20]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Logo + Name */}
          <a
            href="#beranda"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#4A6B4C] bg-[#F6F5F0] p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105">
              <img
                src="/Logo.png"
                alt="Logo NaturaX Adventure"
                className="h-full w-full rounded-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold uppercase tracking-wide text-[#F6F5F0] sm:text-2xl">
                NaturaX <span className="text-[#D97736]">Adventure</span>
              </span>
              <span className="text-[11px] font-medium tracking-wider text-[#F6F5F0]/70">
                OUTDOOR &amp; MOUNTAIN GEAR
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-[#F6F5F0]/90 transition hover:bg-[#2C3E2D] hover:text-[#D97736]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#tambah-produk"
              className="ml-3 rounded-lg bg-[#C86D3B] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#D97736]"
            >
              + Input Gear
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigasi"
            className="inline-flex items-center justify-center rounded-lg border border-[#4A6B4C]/60 bg-[#2C3E2D] p-2 text-[#F6F5F0] transition hover:border-[#D97736] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#4A6B4C]/40 bg-[#1E2B20] px-4 pb-4 pt-2 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#F6F5F0] transition hover:bg-[#2C3E2D] hover:text-[#D97736]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/health"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center gap-2 rounded-lg border border-[#4A6B4C]/50 bg-[#2C3E2D]/60 px-3 py-2 text-xs font-medium text-[#F6F5F0]"
              >
                <Activity className="h-3.5 w-3.5 text-[#68D391]" />
                Cek Koneksi Database (/health)
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
