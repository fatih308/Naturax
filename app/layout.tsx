import type { Metadata } from "next";
import { Oswald, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NaturaX Adventure — Katalog Perlengkapan Outdoor & Pendakian Gunung",
  description:
    "Katalog produk resmi UMKM NaturaX Adventure. Temukan tenda alpine, carrier gunung, sleeping bag ultralight, kompor windproof, dan aksesoris pendakian tangguh.",
  icons: {
    icon: "/Logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${oswald.variable}`}
    >
      <body className="min-h-screen bg-[#F6F5F0] font-sans text-[#1C241D] antialiased selection:bg-[#C86D3B] selection:text-white">
        {children}
      </body>
    </html>
  );
}
