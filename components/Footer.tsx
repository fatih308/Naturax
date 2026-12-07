import { Activity, Mountain } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t-4 border-[#4A6B4C] bg-[#1E2B20] text-[#F6F5F0]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-6">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#4A6B4C] bg-[#F6F5F0] p-0.5 shadow-sm">
                <img
                  src="/Logo.png"
                  alt="Logo NaturaX Adventure"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F6F5F0]">
                  NaturaX <span className="text-[#D97736]">Adventure</span>
                </h3>
                <p className="text-xs font-medium uppercase tracking-wider text-[#F6F5F0]/70">
                  Peralatan Outdoor &amp; Mendaki Gunung
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F6F5F0]/80">
              UMKM perlengkapan petualangan alam yang menghadirkan gear
              pendakian tangguh, ringan, dan teruji di berbagai gunung
              Nusantara.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-[#D97736]">
              Navigasi Cepat
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#F6F5F0]/80">
              <li>
                <a href="#beranda" className="transition hover:text-[#D97736]">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#kategori" className="transition hover:text-[#D97736]">
                  Kategori Gear
                </a>
              </li>
              <li>
                <a
                  href="#tambah-produk"
                  className="transition hover:text-[#D97736]"
                >
                  Tambah Produk
                </a>
              </li>
              <li>
                <a
                  href="#katalog-gear"
                  className="transition hover:text-[#D97736]"
                >
                  Katalog Gear
                </a>
              </li>
            </ul>
          </div>

          {/* Cloud & Health Info */}
          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-[#D97736]">
              Infrastruktur Cloud
            </h4>
            <div className="mt-3 space-y-2.5 text-sm text-[#F6F5F0]/80">
              <p className="flex items-center gap-2">
                <Mountain className="h-4 w-4 text-[#4A6B4C]" />
                <span>Next.js App Router + PostgreSQL</span>
              </p>
              <a
                href="/health"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#4A6B4C]/60 bg-[#2C3E2D] px-3 py-1.5 text-xs font-semibold text-[#F6F5F0] transition hover:border-[#D97736] hover:text-[#D97736]"
              >
                <Activity className="h-3.5 w-3.5 text-[#68D391]" />
                <span>Endpoint Health Check (/health)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Required Identity Footer */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#4A6B4C]/40 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-semibold text-[#F6F5F0]">
            Dibuat oleh Fatih Khairil Jiyad Al Falah, NIM 241011700661 | Tugas Cloud Computing, di-deploy di Vercel
          </p>
          <p className="text-xs text-[#F6F5F0]/60">
            &copy; {new Date().getFullYear()} NaturaX Adventure. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
