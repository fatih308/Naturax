import { ArrowDownRight, Mountain, PlusCircle, ShieldCheck, Sparkles, Wind } from "lucide-react";

interface HeroSectionProps {
  totalProducts: number;
}

export default function HeroSection({ totalProducts }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#1E2B20] text-[#F6F5F0]"
    >
      {/* Atmospheric Mountain & Camp Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        {/* Warm dawn glow */}
        <div
          className="absolute -top-24 right-1/4 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #D97736 0%, rgba(200,109,59,0) 70%)",
          }}
        />
        <div
          className="absolute -bottom-24 left-1/4 h-80 w-80 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #4A6B4C 0%, rgba(44,62,45,0) 70%)",
          }}
        />
        {/* Layered Mountain Silhouette SVG */}
        <svg
          viewBox="0 0 1440 480"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-full opacity-35"
          aria-hidden="true"
        >
          <path
            d="M0 360 L190 210 L350 295 L560 135 L770 280 L980 120 L1210 265 L1440 165 L1440 480 L0 480 Z"
            fill="#2C3E2D"
          />
          <path
            d="M0 410 L230 275 L410 340 L650 205 L890 330 L1130 215 L1440 315 L1440 480 L0 480 Z"
            fill="#162018"
          />
          {/* Subtle glowing alpine tent silhouette on ridge */}
          <polygon points="635,295 668,252 701,295" fill="#D97736" opacity="0.85" />
          <polygon points="658,295 668,266 678,295" fill="#F6F5F0" opacity="0.9" />
        </svg>
        <div className="topo-pattern absolute inset-0 opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E2B20]/80 via-[#1E2B20]/60 to-[#1E2B20]/95" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#4A6B4C] bg-[#2C3E2D]/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#F6F5F0]">
              <Sparkles className="h-3.5 w-3.5 text-[#D97736]" />
              <span>Katalog UMKM Outdoor Nusantara</span>
            </div>

            <h1 className="font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight text-[#F6F5F0] sm:text-6xl lg:text-7xl">
              GEAR UP. <span className="text-[#D97736]">GET OUT.</span>
            </h1>

            <p className="mt-4 text-lg font-semibold text-[#F6F5F0]/95 sm:text-2xl">
              Perlengkapan Pendakian Tangguh untuk Setiap Medan
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F6F5F0]/80 sm:text-base">
              Dirancang khusus untuk iklim tropis dan jalur pegunungan Indonesia.
              NaturaX Adventure menghadirkan tenda alpine tahan badai, carrier
              ergonomis, hingga peralatan camp ultralight yang siap menemani
              ekspedisi Anda.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#katalog-gear"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C86D3B] px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-[#162018]/40 transition hover:-translate-y-0.5 hover:bg-[#D97736]"
              >
                <span>Jelajahi Gear</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#tambah-produk"
                className="inline-flex items-center gap-2 rounded-xl border border-[#4A6B4C] bg-[#2C3E2D]/75 px-6 py-3.5 text-sm font-semibold text-[#F6F5F0] transition hover:border-[#D97736] hover:bg-[#2C3E2D]"
              >
                <PlusCircle className="h-4 w-4 text-[#D97736]" />
                <span>Tambah Produk</span>
              </a>
            </div>
          </div>

          {/* Right Expedition Highlights Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#4A6B4C]/60 bg-[#2C3E2D]/85 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-[#4A6B4C]/40 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#D97736]">
                    Standar Ekspedisi
                  </p>
                  <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F6F5F0]">
                    NaturaX Field-Tested
                  </h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#4A6B4C] bg-[#1E2B20]">
                  <Mountain className="h-6 w-6 text-[#D97736]" />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-[#4A6B4C]/40 bg-[#1E2B20]/80 p-3.5">
                  <p className="text-xs text-[#F6F5F0]/70">Katalog Aktif</p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#F6F5F0]">
                    {totalProducts}{" "}
                    <span className="text-sm font-medium text-[#D97736]">
                      Gear
                    </span>
                  </p>
                </div>
                <div className="rounded-xl border border-[#4A6B4C]/40 bg-[#1E2B20]/80 p-3.5">
                  <p className="text-xs text-[#F6F5F0]/70">Ketahanan Air</p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#F6F5F0]">
                    PU3000<span className="text-sm text-[#D97736]">mm+</span>
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-3 text-sm text-[#F6F5F0]/90">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D97736]" />
                  <span>
                    Material alloy, serat karbon, dan ripstop pilihan untuk
                    medan ekstrem.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Wind className="mt-0.5 h-4 w-4 shrink-0 text-[#D97736]" />
                  <span>
                    Terhubung real-time ke PostgreSQL Cloud untuk pengelolaan
                    stok UMKM yang cepat.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
