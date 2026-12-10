"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MapPin,
  MessageSquarePlus,
  Mountain,
  Quote,
  Send,
  Star,
  X,
} from "lucide-react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import CategoryShowcase from "./CategoryShowcase";
import ProductCatalogSection, { type Product } from "./ProductCatalogSection";
import Footer from "./Footer";

interface CatalogClientProps {
  initialProducts: Product[];
  initialDbError?: string | null;
}

interface ReviewItem {
  id?: number;
  name: string;
  role: string;
  rating: number;
  quote: string;
}

const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    name: "Raka Pratama",
    role: "Verified Buyer • Merbabu",
    rating: 5,
    quote:
      "Kualitas tenda dan jahitan seam-seal NaturaX sangat kokoh saat menghadapi hujan angin di Sabana 1. Pengiriman juga cepat!",
  },
  {
    name: "Dimas Saputra",
    role: "Verified Buyer • Semeru",
    rating: 5,
    quote:
      "NaturaX jadi andalan utama sebelum naik gunung. Carrier ergonomis di punggung dan perlengkapannya benar-benar awet.",
  },
  {
    name: "Nadia Putri",
    role: "Verified Buyer • Rinjani",
    rating: 5,
    quote:
      "Pelayanan ramah dan produk ultralight-nya sangat membantu memangkas beban tas tanpa mengorbankan kenyamanan camp.",
  },
];

export default function CatalogClient({
  initialProducts,
  initialDbError = null,
}: CatalogClientProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // State Ulasan
  const [reviews, setReviews] = useState<ReviewItem[]>(DEFAULT_REVIEWS);
  const [reviewStartIndex, setReviewStartIndex] = useState(0);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewQuote, setReviewQuote] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  useEffect(() => {
    async function loadReviews() {
      try {
        const res = await fetch("/api/reviews", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && data.success && Array.isArray(data.reviews)) {
          const dbReviews: ReviewItem[] = data.reviews.map(
            (r: {
              id: number;
              name: string;
              rating: number;
              quote: string;
            }) => ({
              id: r.id,
              name: r.name,
              role: "Verified Buyer",
              rating: r.rating || 5,
              quote: r.quote,
            })
          );
          setReviews([...dbReviews, ...DEFAULT_REVIEWS]);
          return;
        }
      } catch {
        // Fallback ke localStorage jika offline
      }

      const savedLocal = localStorage.getItem("naturax_custom_reviews");
      if (savedLocal) {
        try {
          const parsed: ReviewItem[] = JSON.parse(savedLocal);
          setReviews([...parsed, ...DEFAULT_REVIEWS]);
        } catch {
          // Abaikan jika JSON rusak
        }
      }
    }

    loadReviews();
  }, []);

  async function handleReviewSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setReviewError(null);

    const trimmedName = reviewName.trim();
    const trimmedQuote = reviewQuote.trim();

    if (trimmedName.length < 2) {
      setReviewError("Nama wajib diisi minimal 2 karakter.");
      return;
    }
    if (trimmedQuote.length < 10) {
      setReviewError("Tulis ulasan minimal 10 karakter.");
      return;
    }

    setIsSubmittingReview(true);
    const newItem: ReviewItem = {
      name: trimmedName,
      role: "Verified Buyer",
      rating: reviewRating,
      quote: trimmedQuote,
    };

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          rating: reviewRating,
          quote: trimmedQuote,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success && data.review) {
        newItem.id = data.review.id;
      } else {
        const existingLocal = JSON.parse(
          localStorage.getItem("naturax_custom_reviews") || "[]"
        );
        localStorage.setItem(
          "naturax_custom_reviews",
          JSON.stringify([newItem, ...existingLocal])
        );
      }

      setReviews((prev) => [newItem, ...prev]);
      setReviewStartIndex(0);
      setReviewName("");
      setReviewRating(5);
      setReviewQuote("");
      setIsReviewModalOpen(false);
    } catch {
      const existingLocal = JSON.parse(
        localStorage.getItem("naturax_custom_reviews") || "[]"
      );
      localStorage.setItem(
        "naturax_custom_reviews",
        JSON.stringify([newItem, ...existingLocal])
      );
      setReviews((prev) => [newItem, ...prev]);
      setReviewStartIndex(0);
      setReviewName("");
      setReviewRating(5);
      setReviewQuote("");
      setIsReviewModalOpen(false);
    } finally {
      setIsSubmittingReview(false);
    }
  }

  const visibleReviews = reviews.slice(reviewStartIndex, reviewStartIndex + 3);
  const canPrevReview = reviewStartIndex > 0;
  const canNextReview = reviewStartIndex + 3 < reviews.length;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        totalProducts={products.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenAddModal={() => setIsAddModalOpen(true)}
      />
      <main className="flex-1">
        <HeroSection
          totalProducts={products.length}
          onOpenAddModal={() => setIsAddModalOpen(true)}
        />
        <CategoryShowcase
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <ProductCatalogSection
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onProductsChange={setProducts}
          initialDbError={initialDbError}
          isAddModalOpen={isAddModalOpen}
          onCloseAddModal={() => setIsAddModalOpen(false)}
          onOpenAddModal={() => setIsAddModalOpen(true)}
        />

        {/* BEYOND THE MAP Banner */}
        <section
          id="beyond-the-map"
          className="relative overflow-hidden bg-[#18221A] py-12 text-[#F6F5F0] sm:py-16"
        >
          <img
            src="/sindoro.jpg"
            alt="Pemandangan Gunung Sindoro Jawa Tengah"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141D16]/90 via-[#18221A]/75 to-[#141D16]/90" />

          <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
              <div className="flex justify-center lg:col-span-2 lg:justify-start">
                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-[#F6F5F0]/40 bg-[#18221A]/85 p-3.5 shadow-lg backdrop-blur-sm sm:h-28 sm:w-28 sm:p-4">
                  <img
                    src="/Logo.png"
                    alt="Logo NaturaX Adventure"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="text-center lg:col-span-6 lg:text-left">
                <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#F6F5F0] sm:text-4xl">
                  BEYOND THE MAP
                </h2>
                <p className="mx-auto mt-2.5 max-w-lg text-xs leading-relaxed text-[#F6F5F0]/85 sm:text-sm lg:mx-0">
                  Jelajahi keindahan alam Nusantara, temukan pengalaman baru, dan
                  persiapkan setiap langkah perjalanan bersama NaturaX.
                </p>
                <a
                  href="#katalog-gear"
                  className="mt-5 inline-flex items-center gap-2 rounded-[3px] bg-[#C86D3B] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#D97736]"
                >
                  <span>EXPLORE STORIES</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-[4px] border border-[#4A6B4C]/60 bg-[#141D16]/85 p-5 shadow-xl backdrop-blur-md">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D97736]">
                    FEATURED DESTINATION
                  </p>
                  <h3 className="mt-1 font-display text-lg font-extrabold uppercase tracking-wide text-[#F6F5F0] sm:text-xl">
                    GUNUNG SINDORO
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#F6F5F0]/75">
                    <MapPin className="h-3.5 w-3.5 text-[#D97736]" />
                    <span>JAWA TENGAH, INDONESIA</span>
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#F6F5F0]/80">
                    Jalur bebatuan terjal, edelweiss pegunungan, dan suhu
                    puncak dingin 3.153 mdpl yang menguji ketangguhan peralatan
                    NaturaX.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUSTED BY ADVENTURERS Section */}
        <section id="ulasan" className="bg-[#EFECE4] py-12 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center gap-1 text-[#C86D3B]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#C86D3B] text-[#C86D3B]"
                  />
                ))}
              </div>
              <div className="mt-2 flex w-full items-center gap-3 sm:gap-5">
                <span className="h-[1px] flex-1 bg-[#2C3E2D]/30" />
                <div className="flex shrink-0 items-center gap-2">
                  <Mountain className="h-4 w-4 text-[#2C3E2D] sm:h-5 sm:w-5" />
                  <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.1em] text-[#1C241D] sm:text-[26px] sm:tracking-[0.14em]">
                    TRUSTED BY ADVENTURERS
                  </h2>
                </div>
                <span className="h-[1px] flex-1 bg-[#2C3E2D]/30" />
              </div>

              <button
                type="button"
                onClick={() => {
                  setReviewError(null);
                  setIsReviewModalOpen(true);
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-[3px] bg-[#1E2B20] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#F6F5F0] shadow-sm transition hover:bg-[#C86D3B]"
              >
                <MessageSquarePlus className="h-4 w-4" />
                <span>Tulis Ulasan Kamu</span>
              </button>
            </div>

            <div className="mt-7 flex items-center gap-2 sm:mt-8 sm:gap-3">
              <button
                type="button"
                onClick={() =>
                  setReviewStartIndex((prev) => Math.max(0, prev - 1))
                }
                disabled={!canPrevReview}
                aria-label="Ulasan sebelumnya"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#2C3E2D]/25 bg-white text-[#1C241D] transition hover:bg-[#1E2B20] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="grid flex-1 grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
                {visibleReviews.map((review, idx) => (
                  <div
                    key={`${review.name}-${idx}`}
                    className="flex flex-col justify-between rounded-[4px] border border-[#4A6B4C]/20 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div>
                      <div className="mb-3 flex items-center gap-0.5">
                        {[...Array(5)].map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`h-3.5 w-3.5 ${
                              starIdx < review.rating
                                ? "fill-[#C86D3B] text-[#C86D3B]"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#C86D3B]" />
                        <p className="text-xs font-medium leading-relaxed text-[#1C241D]/85 sm:text-sm">
                          {review.quote}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-3 pt-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2C3E2D] font-display text-sm font-bold text-[#F6F5F0]">
                        {review.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#1C241D]">
                          {review.name}
                        </p>
                        <p className="text-[11px] font-medium text-[#526054]">
                          {review.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setReviewStartIndex((prev) =>
                    prev + 3 < reviews.length ? prev + 1 : prev
                  )
                }
                disabled={!canNextReview}
                aria-label="Ulasan berikutnya"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#2C3E2D]/25 bg-white text-[#1C241D] transition hover:bg-[#1E2B20] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Modal Tulis Ulasan */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md overflow-hidden rounded-lg border border-[#4A6B4C] bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#1E2B20] px-5 py-4 text-[#F6F5F0]">
              <div className="flex items-center gap-2.5">
                <MessageSquarePlus className="h-5 w-5 text-[#D97736]" />
                <h3 className="font-display text-base font-bold uppercase tracking-wider">
                  TULIS ULASAN PETUALANG
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsReviewModalOpen(false)}
                aria-label="Tutup modal ulasan"
                className="rounded p-1 text-[#F6F5F0]/75 hover:bg-[#2C3E2D] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4 p-5 sm:p-6">
              {reviewError && (
                <div className="rounded border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800">
                  {reviewError}
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C241D]">
                  Rating Kepuasan
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((starValue) => (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setReviewRating(starValue)}
                      className="rounded p-1 transition hover:scale-110"
                      aria-label={`Beri ${starValue} bintang`}
                    >
                      <Star
                        className={`h-6 w-6 ${
                          starValue <= reviewRating
                            ? "fill-[#C86D3B] text-[#C86D3B]"
                            : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-bold text-[#526054]">
                    ({reviewRating}/5)
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-name"
                  className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                >
                  Nama Kamu <span className="text-[#C86D3B]">*</span>
                </label>
                <input
                  id="review-name"
                  type="text"
                  required
                  maxLength={80}
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="Masukkan nama kamu..."
                  className="w-full rounded border border-[#4A6B4C]/35 bg-[#F9FAF8] px-3.5 py-2 text-sm text-[#1C241D] focus:border-[#2C3E2D] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="review-quote"
                  className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                >
                  Pengalaman Gear NaturaX{" "}
                  <span className="text-[#C86D3B]">*</span>
                </label>
                <textarea
                  id="review-quote"
                  required
                  rows={3}
                  maxLength={350}
                  value={reviewQuote}
                  onChange={(e) => setReviewQuote(e.target.value)}
                  placeholder="Ceritakan pengalamanmu memakai perlengkapan NaturaX..."
                  className="w-full resize-none rounded border border-[#4A6B4C]/35 bg-[#F9FAF8] px-3.5 py-2 text-sm text-[#1C241D] focus:border-[#2C3E2D] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="rounded border border-[#4A6B4C]/35 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#526054] hover:bg-[#EFECE4]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingReview}
                  className="inline-flex items-center gap-2 rounded bg-[#C86D3B] px-5 py-2 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#D97736] disabled:opacity-60"
                >
                  {isSubmittingReview ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                  <span>Kirim Ulasan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}