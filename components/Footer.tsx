import { Activity, Compass, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#4A6B4C]/35 bg-[#18221A] text-[#F6F5F0]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Logo Only */}
          <div className="lg:col-span-3">
            <div className="flex items-center">
              <img
                src="/Logo.png"
                alt="Logo NaturaX Adventure"
                className="h-14 w-auto shrink-0 object-contain"
              />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#F6F5F0]/75">
              Built for adventure.
              <br />
              Made to last.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-widest text-[#F6F5F0]">
              SHOP
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#F6F5F0]/75">
              <li>
                <a href="#katalog-gear" className="hover:text-[#D97736]">
                  All Gear
                </a>
              </li>
              <li>
                <a href="#kategori" className="hover:text-[#D97736]">
                  Kategori Utama
                </a>
              </li>
              <li>
                <a href="#beyond-the-map" className="hover:text-[#D97736]">
                  Ekspedisi Nusantara
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-widest text-[#F6F5F0]">
              TOP CATEGORIES
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#F6F5F0]/75">
              <li>
                <a href="#kategori" className="hover:text-[#D97736]">
                  Tenda &amp; Shelter
                </a>
              </li>
              <li>
                <a href="#kategori" className="hover:text-[#D97736]">
                  Carrier &amp; Tas
                </a>
              </li>
              <li>
                <a href="#kategori" className="hover:text-[#D97736]">
                  Jaket &amp; Apparel
                </a>
              </li>
              <li>
                <a href="#kategori" className="hover:text-[#D97736]">
                  Peralatan Masak
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-widest text-[#F6F5F0]">
              GET IN TOUCH
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#F6F5F0]/75">
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#D97736]" />
                <span>naturaxadventure@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#D97736]" />
                <span>089664871020</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#D97736]" />
                <span>Tangerang Selatan, Banten</span>
              </li>
              <li>
                <a
                  href="/health"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#68D391] hover:text-[#D97736]"
                >
                  <Activity className="h-3.5 w-3.5" />
                  <span>Endpoint Health Check (/health)</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="flex items-center justify-start lg:col-span-2 lg:justify-end">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#4A6B4C]/50 bg-[#141D16] text-[#F6F5F0]/75 shadow-inner">
              <Compass className="h-14 w-14 stroke-[1.25] text-[#D97736]/80" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#C86D3B] px-4 py-3 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 text-center text-xs font-semibold sm:flex-row sm:text-left">
          <p>
            Dibuat oleh Fatih Khairil Jiyad Al Falah, NIM 241011700661 | Tugas
            Cloud Computing, di-deploy di Vercel
          </p>
          <p className="text-white/90">
            &copy; {new Date().getFullYear()} NaturaX Adventure. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}