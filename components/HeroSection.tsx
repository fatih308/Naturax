import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  totalProducts?: number;
  onOpenAddModal?: () => void;
}

export default function HeroSection({}: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative flex min-h-[74vh] items-center overflow-hidden bg-[#18221A] text-[#F6F5F0] sm:min-h-[82vh] sm:max-h-[700px]"
    >
      {/* Full Mountain Background Image */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/hero-camp.jpeg"
          alt="Perkemahan Gunung NaturaX Adventure"
          className="h-full w-full object-cover object-[center_45%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D140F]/90 via-[#141D16]/60 to-[#0D140F]/25 sm:via-[#141D16]/50 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D140F]/80 via-transparent to-[#0D140F]/55" />
      </div>

      {/* Hero Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)] sm:text-7xl lg:text-[80px]">
            GEAR UP.
            <br />
            GET OUT.
          </h1>

          <p className="mt-3.5 max-w-md text-sm font-medium leading-relaxed text-[#F6F5F0]/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:mt-4 sm:text-lg">
            Perlengkapan tangguh untuk jiwa petualang. Siap menemani setiap
            ekspedisi gunung Nusantara.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7">
            <a
              href="#katalog-gear"
              className="inline-flex items-center gap-2.5 rounded-[3px] bg-[#C86D3B] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-black/40 transition hover:-translate-y-0.5 hover:bg-[#D97736] sm:gap-3 sm:px-6 sm:py-3.5"
            >
              <span>SHOP GEAR</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Torn Paper Edge Divider */}
      <div className="pointer-events-none absolute -bottom-[1px] left-0 right-0 z-20 w-full leading-none">
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="block h-8 w-full sm:h-12 lg:h-14"
          aria-hidden="true"
        >
          <defs>
            <filter
              id="torn-paper-roughness"
              x="-5%"
              y="-20%"
              width="110%"
              height="140%"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.038"
                numOctaves="4"
                seed="14"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="13"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>

            <pattern
              id="topo-paper-lines"
              width="240"
              height="84"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0,25 Q60,5 120,25 T240,25 M0,50 Q60,30 120,50 T240,50 M0,75 Q60,55 120,75 T240,75"
                fill="none"
                stroke="#DFD9CC"
                strokeWidth="1.2"
              />
            </pattern>
          </defs>

          <path
            d="M-20,16 C110,46 235,66 365,64 C510,62 640,40 785,46 C930,52 1075,64 1220,56 C1325,50 1395,40 1460,36 L1460,100 L-20,100 Z"
            fill="#CEC7B8"
            filter="url(#torn-paper-roughness)"
          />
          <path
            d="M-20,20 C110,50 235,70 365,68 C510,66 640,44 785,50 C930,56 1075,68 1220,60 C1325,54 1395,44 1460,40 L1460,100 L-20,100 Z"
            fill="#EFECE4"
            filter="url(#torn-paper-roughness)"
          />
          <path
            d="M-20,20 C110,50 235,70 365,68 C510,66 640,44 785,50 C930,56 1075,68 1220,60 C1325,54 1395,44 1460,40 L1460,100 L-20,100 Z"
            fill="url(#topo-paper-lines)"
            filter="url(#torn-paper-roughness)"
          />
        </svg>
      </div>
    </section>
  );
}