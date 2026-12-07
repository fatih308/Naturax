"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Package,
  Plus,
  RefreshCw,
  Search,
  Tag,
  Trash2,
} from "lucide-react";
import { PRODUCT_CATEGORIES, type Product } from "@/lib/constants";
import { formatDateId, formatRupiah } from "@/lib/format";

interface ProductCatalogSectionProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onProductsChange: (products: Product[]) => void;
  initialDbError?: string | null;
}

export default function ProductCatalogSection({
  products,
  selectedCategory,
  onSelectCategory,
  onProductsChange,
  initialDbError = null,
}: ProductCatalogSectionProps) {
  // Form states
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>(PRODUCT_CATEGORIES[0]);
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  // UI states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(
    initialDbError
      ? {
          type: "error",
          message: `Koneksi database belum siap: ${initialDbError}`,
        }
      : null
  );

  const numericPricePreview = Number(price);
  const showPricePreview =
    price.trim() !== "" &&
    Number.isFinite(numericPricePreview) &&
    numericPricePreview > 0;

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const matchSearch =
        query === "" ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchCategory && matchSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  async function refreshProducts() {
    setIsRefreshing(true);
    try {
      const response = await fetch("/api/products", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || "Gagal memuat ulang katalog produk.");
      }
      onProductsChange(data.products ?? []);
      setFeedback(null);
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Gagal terhubung ke API produk.",
      });
    } finally {
      setIsRefreshing(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const trimmedName = name.trim();
    const trimmedDesc = description.trim();
    const parsedPrice = Number(price);

    if (trimmedName.length < 2) {
      setFeedback({
        type: "error",
        message: "Nama produk wajib diisi minimal 2 karakter.",
      });
      return;
    }

    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setFeedback({
        type: "error",
        message: "Harga produk harus berupa angka lebih dari 0.",
      });
      return;
    }

    if (trimmedDesc.length < 5) {
      setFeedback({
        type: "error",
        message: "Deskripsi produk wajib diisi minimal 5 karakter.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          category,
          price: Math.round(parsedPrice),
          description: trimmedDesc,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || "Gagal menyimpan produk ke database.");
      }

      const created: Product = data.product;
      onProductsChange([created, ...products]);
      setName("");
      setPrice("");
      setDescription("");
      setCategory(PRODUCT_CATEGORIES[0]);

      // Pastikan item baru langsung terlihat jika filter kategori berbeda
      if (selectedCategory !== "Semua" && selectedCategory !== created.category) {
        onSelectCategory("Semua");
      }

      setFeedback({
        type: "success",
        message: `Produk "${created.name}" berhasil disimpan ke PostgreSQL.`,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan saat menyimpan produk.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(product: Product) {
    setDeletingId(product.id);
    setFeedback(null);
    try {
      const response = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || "Gagal menghapus produk.");
      }

      onProductsChange(products.filter((item) => item.id !== product.id));
      setFeedback({
        type: "success",
        message: `Produk "${product.name}" telah dihapus dari katalog.`,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error ? error.message : "Gagal menghapus produk.",
      });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="bg-[#F6F5F0] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#4A6B4C]/20 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#C86D3B]">
              Manajemen &amp; Etalase Real-Time
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-[#1C241D] sm:text-4xl">
              Katalog Produk NaturaX
            </h2>
          </div>
          <p className="max-w-lg text-sm text-[#526054]">
            Tambahkan perlengkapan outdoor baru melalui formulir di sebelah kiri
            atau kelola daftar produk yang tersimpan langsung di PostgreSQL.
          </p>
        </div>

        {/* Global Feedback Toast / Alert */}
        {feedback && (
          <div
            role="alert"
            className={`mb-8 flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm shadow-sm ${
              feedback.type === "success"
                ? "border-[#4A6B4C]/50 bg-[#E8EFE8] text-[#1E2B20]"
                : "border-red-300 bg-red-50 text-red-900"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2C3E2D]" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            )}
            <div className="flex-1 font-medium">{feedback.message}</div>
          </div>
        )}

        {/* Two-Column Main Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Form Tambah Produk */}
          <div id="tambah-produk" className="scroll-mt-28 lg:col-span-5">
            <div className="rounded-2xl border border-[#4A6B4C]/30 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center gap-3 border-b border-[#EAE7DC] pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C3E2D] text-[#F6F5F0]">
                  <Plus className="h-5 w-5 text-[#D97736]" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#1C241D]">
                    Tambah Produk Gear
                  </h3>
                  <p className="text-xs text-[#526054]">
                    Data otomatis tersimpan ke database PostgreSQL
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {/* Nama Produk */}
                <div>
                  <label
                    htmlFor="product-name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                  >
                    Nama Produk <span className="text-[#C86D3B]">*</span>
                  </label>
                  <input
                    id="product-name"
                    type="text"
                    required
                    maxLength={255}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Tenda Dome NaturaX Alpine 2P"
                    className="w-full rounded-xl border border-[#4A6B4C]/30 bg-[#F9FAF8] px-3.5 py-2.5 text-sm text-[#1C241D] placeholder:text-[#526054]/60 focus:border-[#2C3E2D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4A6B4C]/25"
                  />
                </div>

                {/* Kategori */}
                <div>
                  <label
                    htmlFor="product-category"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                  >
                    Kategori Gear
                  </label>
                  <select
                    id="product-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#4A6B4C]/30 bg-[#F9FAF8] px-3.5 py-2.5 text-sm font-medium text-[#1C241D] focus:border-[#2C3E2D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4A6B4C]/25"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Harga (Rp) */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="product-price"
                      className="block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                    >
                      Harga (Rp) <span className="text-[#C86D3B]">*</span>
                    </label>
                    {showPricePreview && (
                      <span className="rounded-md bg-[#E8EFE8] px-2 py-0.5 text-xs font-bold text-[#2C3E2D]">
                        {formatRupiah(numericPricePreview)}
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#526054]">
                      Rp
                    </span>
                    <input
                      id="product-price"
                      type="number"
                      required
                      min={1000}
                      step={500}
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="450000"
                      className="w-full rounded-xl border border-[#4A6B4C]/30 bg-[#F9FAF8] py-2.5 pl-10 pr-3.5 text-sm font-semibold text-[#1C241D] placeholder:font-normal placeholder:text-[#526054]/60 focus:border-[#2C3E2D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4A6B4C]/25"
                    />
                  </div>
                </div>

                {/* Deskripsi */}
                <div>
                  <label
                    htmlFor="product-description"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                  >
                    Deskripsi &amp; Spesifikasi{" "}
                    <span className="text-[#C86D3B]">*</span>
                  </label>
                  <textarea
                    id="product-description"
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tuliskan bahan, kapasitas, ketahanan cuaca, dan keunggulan gear..."
                    className="w-full resize-none rounded-xl border border-[#4A6B4C]/30 bg-[#F9FAF8] px-3.5 py-2.5 text-sm text-[#1C241D] placeholder:text-[#526054]/60 focus:border-[#2C3E2D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4A6B4C]/25"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C86D3B] px-5 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-[#D97736] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Menyimpan ke Database...</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      <span>Simpan Produk</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: Daftar Produk dari PostgreSQL */}
          <div id="katalog-gear" className="scroll-mt-28 lg:col-span-7">
            {/* Toolbar: Count Badge + Refresh + Search */}
            <div className="rounded-2xl border border-[#4A6B4C]/25 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2C3E2D] px-3.5 py-1.5 text-xs font-bold text-[#F6F5F0]">
                    <Package className="h-3.5 w-3.5 text-[#D97736]" />
                    <span>{products.length} Produk Tersedia</span>
                  </span>
                  {selectedCategory !== "Semua" && (
                    <span className="text-xs font-medium text-[#526054]">
                      Filter: <strong>{selectedCategory}</strong> (
                      {filteredProducts.length})
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={refreshProducts}
                  disabled={isRefreshing}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#4A6B4C]/30 bg-[#F9FAF8] px-3 py-1.5 text-xs font-semibold text-[#2C3E2D] transition hover:border-[#2C3E2D] hover:bg-[#E8EFE8] disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${
                      isRefreshing ? "animate-spin" : ""
                    }`}
                  />
                  <span>Segarkan</span>
                </button>
              </div>

              {/* Search & Category Filter Pills */}
              <div className="mt-4 flex flex-col gap-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526054]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama gear atau spesifikasi..."
                    className="w-full rounded-xl border border-[#4A6B4C]/25 bg-[#F9FAF8] py-2 pl-10 pr-4 text-sm text-[#1C241D] placeholder:text-[#526054]/60 focus:border-[#2C3E2D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {["Semua", ...PRODUCT_CATEGORIES].map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => onSelectCategory(cat)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                          active
                            ? "bg-[#2C3E2D] text-[#F6F5F0]"
                            : "bg-[#F6F5F0] text-[#526054] hover:bg-[#E8EFE8] hover:text-[#1C241D]"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-[#4A6B4C]/40 bg-white/80 p-10 text-center">
                <Package className="mx-auto h-10 w-10 text-[#4A6B4C]/60" />
                <h4 className="mt-3 font-display text-xl font-bold uppercase text-[#1C241D]">
                  Belum Ada Produk yang Cocok
                </h4>
                <p className="mt-1 text-sm text-[#526054]">
                  {products.length === 0
                    ? "Katalog masih kosong. Tambahkan gear pertama menggunakan formulir di sebelah kiri."
                    : "Ubah kata kunci pencarian atau pilih kategori 'Semua'."}
                </p>
                {selectedCategory !== "Semua" && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory("Semua");
                      setSearchQuery("");
                    }}
                    className="mt-4 rounded-lg bg-[#2C3E2D] px-4 py-2 text-xs font-semibold text-[#F6F5F0] hover:bg-[#1E2B20]"
                  >
                    Tampilkan Semua Produk
                  </button>
                )}
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group flex flex-col justify-between rounded-2xl border border-[#4A6B4C]/25 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A6B4C] hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E8EFE8] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#2C3E2D]">
                          <Tag className="h-3 w-3 text-[#C86D3B]" />
                          {product.category || "Aksesoris"}
                        </span>
                        <span className="text-[11px] font-medium text-[#526054]">
                          {formatDateId(product.created_at)}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold leading-snug text-[#1C241D] group-hover:text-[#2C3E2D]">
                        {product.name}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#526054]">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#EAE7DC] pt-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#526054]">
                          Harga UMKM
                        </p>
                        <p className="font-display text-xl font-bold text-[#C86D3B]">
                          {formatRupiah(product.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDelete(product)}
                        disabled={deletingId === product.id}
                        aria-label={`Hapus ${product.name}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50/70 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:border-red-300 hover:bg-red-100 disabled:opacity-50"
                      >
                        {deletingId === product.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                        <span>Hapus</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
