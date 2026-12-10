"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  ImagePlus,
  Loader2,
  Mountain,
  PackageOpen,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image_url?: string | null;
  created_at?: string | Date | null;
}

const CATEGORIES = [
  "Tenda",
  "Carrier",
  "Sleeping Bag",
  "Jaket",
  "Peralatan Masak",
  "Aksesoris",
] as const;

type CategoryOption = (typeof CATEGORIES)[number];

interface ProductCatalogSectionProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onProductsChange: (products: Product[]) => void;
  initialDbError?: string | null;
  isAddModalOpen: boolean;
  onCloseAddModal: () => void;
  onOpenAddModal: () => void;
}

function formatPriceIdr(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function formatDateShort(dateValue?: string | Date | null): string {
  if (!dateValue) return "Baru";
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return "Baru";
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function resolveEffectiveCategory(
  name: string,
  category: string
): CategoryOption {
  const lower = name.toLowerCase();
  if (lower.includes("jaket") || lower.includes("jacket")) {
    return "Jaket";
  }
  const found = CATEGORIES.find(
    (c) => c.toLowerCase() === category.trim().toLowerCase()
  );
  return found ?? "Aksesoris";
}

function getFallbackProductImage(name: string, category: string): string {
  const lower = name.toLowerCase();

  if (lower.includes("jaket") || lower.includes("jacket")) {
    return "/jaket hitam1.jpg";
  }

  switch (category) {
    case "Tenda":
      return "/tenda.jpg";
    case "Carrier":
      return "/carrier.jpg";
    case "Sleeping Bag":
      return "/sleeping bag.jpg";
    case "Jaket":
      return "/jaket hitam1.jpg";
    case "Peralatan Masak":
      return "/kompor.jpg";
    case "Aksesoris":
    default:
      return "/topi camping.jpg";
  }
}

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 600;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width > height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => reject(new Error("File gambar tidak valid."));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.readAsDataURL(file);
  });
}

export default function ProductCatalogSection({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onProductsChange,
  initialDbError = null,
  isAddModalOpen,
  onCloseAddModal,
  onOpenAddModal,
}: ProductCatalogSectionProps) {
  const [dbError, setDbError] = useState<string | null>(initialDbError);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // State Form Tambah Produk
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<CategoryOption>("Tenda");
  const [description, setDescription] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // State Modal Edit Produk
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCategory, setEditCategory] = useState<CategoryOption>("Tenda");
  const [editDescription, setEditDescription] = useState("");
  const [editImagePreview, setEditImagePreview] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [editFormError, setEditFormError] = useState<string | null>(null);

  // State Hapus Produk
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const effectiveCat = resolveEffectiveCategory(item.name, item.category);
      const matchesCategory =
        selectedCategory === "Semua" || effectiveCat === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        q === "" ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        effectiveCat.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [products, selectedCategory, searchQuery]);

  async function refreshProducts() {
    setIsRefreshing(true);
    setDbError(null);
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Gagal memuat ulang katalog produk.");
      }
      onProductsChange(data.products);
    } catch (err) {
      setDbError(
        err instanceof Error ? err.message : "Gagal terhubung ke database."
      );
    } finally {
      setIsRefreshing(false);
    }
  }

  async function handleSelectAddImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setFormError("File harus berupa gambar (JPG, PNG, atau WEBP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFormError("Ukuran gambar maksimal 5 MB.");
      return;
    }
    try {
      setFormError(null);
      const compressed = await compressImageToDataUrl(file);
      setImagePreview(compressed);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Gagal memproses gambar."
      );
    }
  }

  async function handleSelectEditImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setEditFormError("File harus berupa gambar (JPG, PNG, atau WEBP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setEditFormError("Ukuran gambar maksimal 5 MB.");
      return;
    }
    try {
      setEditFormError(null);
      const compressed = await compressImageToDataUrl(file);
      setEditImagePreview(compressed);
    } catch (err) {
      setEditFormError(
        err instanceof Error ? err.message : "Gagal memproses gambar."
      );
    }
  }

  async function handleCreateSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);

    const parsedPrice = Number(price);
    if (!name.trim() || name.trim().length < 2) {
      setFormError("Nama produk wajib diisi minimal 2 karakter.");
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setFormError("Harga produk harus berupa angka lebih dari 0.");
      return;
    }
    if (!description.trim() || description.trim().length < 5) {
      setFormError("Deskripsi produk minimal 5 karakter.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          price: parsedPrice,
          category,
          description: description.trim(),
          image_url: imagePreview,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Gagal menambahkan produk ke database.");
      }

      onProductsChange([data.product, ...products]);
      setName("");
      setPrice("");
      setCategory("Tenda");
      setDescription("");
      setImagePreview(null);
      setDbError(null);
      onCloseAddModal();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat menyimpan."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function openEditModal(product: Product) {
    setEditingProduct(product);
    setEditName(product.name);
    setEditPrice(String(product.price));
    setEditCategory(resolveEffectiveCategory(product.name, product.category));
    setEditDescription(product.description);
    setEditImagePreview(product.image_url || null);
    setEditFormError(null);
  }

  async function handleUpdateSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editingProduct) return;

    setEditFormError(null);
    const parsedPrice = Number(editPrice);

    if (!editName.trim() || editName.trim().length < 2) {
      setEditFormError("Nama produk wajib diisi minimal 2 karakter.");
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setEditFormError("Harga produk harus berupa angka lebih dari 0.");
      return;
    }
    if (!editDescription.trim() || editDescription.trim().length < 5) {
      setEditFormError("Deskripsi produk minimal 5 karakter.");
      return;
    }

    setIsUpdating(true);
    try {
      const res = await fetch(`/api/products/${editingProduct.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editName.trim(),
          price: parsedPrice,
          category: editCategory,
          description: editDescription.trim(),
          image_url: editImagePreview,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Gagal memperbarui produk.");
      }

      onProductsChange(
        products.map((item) =>
          item.id === editingProduct.id ? data.product : item
        )
      );
      setEditingProduct(null);
    } catch (err) {
      setEditFormError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat memperbarui produk."
      );
    } finally {
      setIsUpdating(false);
    }
  }

  async function handleDelete(product: Product) {
    const confirmed = window.confirm(
      `Hapus "${product.name}" secara permanen dari database NaturaX?`
    );
    if (!confirmed) return;

    setDeletingId(product.id);
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Gagal menghapus produk.");
      }

      onProductsChange(products.filter((item) => item.id !== product.id));
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Gagal menghapus data produk."
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section
      id="katalog-gear"
      className="border-t border-[#2C3E2D]/10 bg-white py-10 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header Simetris */}
        <div className="flex items-center gap-3 sm:gap-5">
          <span className="h-[1px] flex-1 bg-[#2C3E2D]/30" />
          <div className="flex shrink-0 items-center gap-2">
            <Mountain className="h-4 w-4 text-[#C86D3B] sm:h-5 sm:w-5" />
            <h2 className="font-display text-xl font-extrabold uppercase tracking-[0.12em] text-[#1C241D] sm:text-[26px] sm:tracking-[0.14em]">
              FEATURED GEAR
            </h2>
          </div>
          <span className="h-[1px] flex-1 bg-[#2C3E2D]/30" />
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-5 flex flex-col gap-3 lg:mt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {["Semua", ...CATEGORIES].map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`shrink-0 rounded-[3px] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition sm:text-xs ${
                    active
                      ? "bg-[#1E2B20] text-[#F6F5F0]"
                      : "bg-[#EFECE4] text-[#526054] hover:bg-[#2C3E2D]/15 hover:text-[#1C241D]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-60 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526054]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari gear..."
                className="w-full rounded-[3px] border border-[#2C3E2D]/20 bg-white py-2 pl-9 pr-3 text-xs text-[#1C241D] focus:border-[#2C3E2D] focus:outline-none sm:py-1.5"
              />
            </div>

            <button
              type="button"
              onClick={refreshProducts}
              disabled={isRefreshing}
              title="Muat ulang data dari PostgreSQL"
              className="inline-flex shrink-0 items-center justify-center rounded-[3px] border border-[#2C3E2D]/25 bg-white p-2 text-xs font-bold text-[#1E2B20] transition hover:bg-[#EFECE4] sm:px-3 sm:py-1.5"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
              />
            </button>

            <button
              type="button"
              onClick={onOpenAddModal}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-[3px] bg-[#C86D3B] px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-[#D97736] sm:px-4 sm:py-1.5 sm:text-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah</span>
            </button>
          </div>
        </div>

        {/* DB Error Alert */}
        {dbError && (
          <div className="mt-5 flex items-start gap-3 rounded-[4px] border border-red-300 bg-red-50 p-4 text-xs text-red-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <div>
              <p className="font-bold">Koneksi Database PostgreSQL Terkendala</p>
              <p className="mt-0.5 text-red-700">{dbError}</p>
            </div>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-[4px] border border-dashed border-[#4A6B4C]/40 bg-[#EFECE4]/60 px-6 py-14 text-center">
            <PackageOpen className="h-10 w-10 text-[#526054]" />
            <h3 className="mt-3 font-display text-lg font-bold uppercase text-[#1C241D]">
              Gear Tidak Ditemukan
            </h3>
            <p className="mt-1 max-w-md text-xs text-[#526054]">
              Belum ada peralatan outdoor pada kategori atau kata kunci ini.
              Klik tombol Tambah untuk menyimpan perlengkapan baru ke
              PostgreSQL.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {filteredProducts.map((product, index) => {
              const effectiveCategory = resolveEffectiveCategory(
                product.name,
                product.category
              );
              const imageSrc =
                product.image_url && product.image_url.trim() !== ""
                  ? product.image_url
                  : getFallbackProductImage(product.name, effectiveCategory);

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-[4px] border border-[#2C3E2D]/15 bg-[#EFECE4]/60 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="relative flex h-36 items-center justify-center bg-white p-3 sm:h-48 sm:p-4">
                      {index === 0 && (
                        <span className="absolute left-2 top-2 z-10 rounded-[2px] bg-[#C86D3B] px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white sm:left-2.5 sm:top-2.5 sm:px-2 sm:text-[10px]">
                          NEW
                        </span>
                      )}
                      <span className="absolute right-2 top-2 z-10 rounded bg-[#EFECE4]/90 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#526054] sm:right-2.5 sm:top-2.5 sm:px-2 sm:text-[10px]">
                        {effectiveCategory}
                      </span>
                      <img
                        src={imageSrc}
                        alt={product.name}
                        className="h-28 w-full object-contain transition-transform duration-300 group-hover:scale-105 sm:h-36"
                      />
                    </div>

                    <div className="px-2.5 pt-2.5 sm:px-3.5 sm:pt-3.5">
                      <h3 className="line-clamp-1 text-xs font-bold text-[#1C241D] sm:text-sm">
                        {product.name}
                      </h3>

                      <div className="mt-1 flex items-center gap-0.5 text-[#C86D3B]">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-2.5 w-2.5 fill-[#C86D3B] text-[#C86D3B] sm:h-3 sm:w-3"
                          />
                        ))}
                        <span className="ml-1 hidden text-[10px] text-[#526054] sm:inline">
                          ({formatDateShort(product.created_at)})
                        </span>
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[#526054] sm:text-xs">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5 px-2.5 pb-2.5 pt-1 sm:mt-3 sm:px-3.5 sm:pb-3.5">
                    <span className="font-display text-sm font-extrabold text-[#1C241D] sm:text-base">
                      {formatPriceIdr(product.price)}
                    </span>

                    <div className="flex items-center gap-1 sm:gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(product)}
                        title="Edit Harga & Detail Produk"
                        aria-label={`Edit ${product.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-[3px] bg-[#2C3E2D] text-[#F6F5F0] transition hover:bg-[#18221A] sm:h-8 sm:w-8"
                      >
                        <Pencil className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(product)}
                        disabled={deletingId === product.id}
                        title="Hapus Produk dari Database"
                        aria-label={`Hapus ${product.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-[3px] bg-[#C86D3B] text-white transition hover:bg-red-700 disabled:opacity-50 sm:h-8 sm:w-8"
                      >
                        {deletingId === product.id ? (
                          <Loader2 className="h-3 w-3 animate-spin sm:h-3.5 sm:w-3.5" />
                        ) : (
                          <Trash2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal Tambah Produk */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-xs">
          <div className="my-auto w-full max-w-lg overflow-hidden rounded-lg border border-[#4A6B4C] bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#1E2B20] px-5 py-4 text-[#F6F5F0]">
              <div className="flex items-center gap-2.5">
                <Plus className="h-5 w-5 text-[#D97736]" />
                <h3 className="font-display text-base font-bold uppercase tracking-wider">
                  TAMBAH PRODUK GEAR BARU
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseAddModal}
                aria-label="Tutup modal"
                className="rounded p-1 text-[#F6F5F0]/75 hover:bg-[#2C3E2D] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4 p-5 sm:p-6">
              {formError && (
                <div className="rounded border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800">
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="add-name"
                  className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                >
                  Nama Peralatan <span className="text-[#C86D3B]">*</span>
                </label>
                <input
                  id="add-name"
                  type="text"
                  required
                  maxLength={150}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Jaket Gunung Windproof"
                  className="w-full rounded border border-[#4A6B4C]/35 bg-[#F9FAF8] px-3.5 py-2 text-sm text-[#1C241D] focus:border-[#2C3E2D] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="add-price"
                    className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                  >
                    Harga (IDR) <span className="text-[#C86D3B]">*</span>
                  </label>
                  <input
                    id="add-price"
                    type="number"
                    required
                    min={1000}
                    step={500}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="450000"
                    className="w-full rounded border border-[#4A6B4C]/35 bg-[#F9FAF8] px-3.5 py-2 text-sm text-[#1C241D] focus:border-[#2C3E2D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="add-category"
                    className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                  >
                    Kategori <span className="text-[#C86D3B]">*</span>
                  </label>
                  <select
                    id="add-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as CategoryOption)
                    }
                    className="w-full rounded border border-[#4A6B4C]/35 bg-[#F9FAF8] px-3.5 py-2 text-sm text-[#1C241D] focus:border-[#2C3E2D] focus:bg-white focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Input Upload Gambar Produk */}
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]">
                  Gambar Produk (Opsional)
                </label>
                <div className="flex items-center gap-3 rounded border border-dashed border-[#4A6B4C]/45 bg-[#F9FAF8] p-3">
                  {imagePreview ? (
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded border border-[#2C3E2D]/20 bg-white">
                      <img
                        src={imagePreview}
                        alt="Pratinjau produk"
                        className="h-full w-full object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => setImagePreview(null)}
                        title="Hapus gambar"
                        className="absolute right-0.5 top-0.5 rounded-full bg-red-600 p-0.5 text-white hover:bg-red-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded border border-[#2C3E2D]/15 bg-white text-[#526054]">
                      <ImagePlus className="h-6 w-6" />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="add-image"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#2C3E2D] px-3 py-1.5 text-xs font-bold text-[#F6F5F0] transition hover:bg-[#18221A]"
                    >
                      <ImagePlus className="h-3.5 w-3.5" />
                      <span>
                        {imagePreview ? "Ganti Gambar" : "Pilih Gambar"}
                      </span>
                    </label>
                    <input
                      id="add-image"
                      type="file"
                      accept="image/*"
                      onChange={handleSelectAddImage}
                      className="hidden"
                    />
                    <p className="mt-1 text-[11px] text-[#526054]">
                      JPG, PNG, atau WEBP (maks. 5 MB). Jika kosong, otomatis
                      memakai foto kategori.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="add-desc"
                  className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                >
                  Deskripsi &amp; Spesifikasi{" "}
                  <span className="text-[#C86D3B]">*</span>
                </label>
                <textarea
                  id="add-desc"
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Material, berat, ketahanan suhu/air, atau fitur unggulan..."
                  className="w-full resize-none rounded border border-[#4A6B4C]/35 bg-[#F9FAF8] px-3.5 py-2 text-sm text-[#1C241D] focus:border-[#2C3E2D] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onCloseAddModal}
                  className="rounded border border-[#4A6B4C]/35 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#526054] hover:bg-[#EFECE4]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded bg-[#C86D3B] px-5 py-2 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#D97736] disabled:opacity-60"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Simpan ke PostgreSQL</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Edit Produk */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-xs">
          <div className="my-auto w-full max-w-lg overflow-hidden rounded-lg border border-[#4A6B4C] bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#1E2B20] px-5 py-4 text-[#F6F5F0]">
              <div className="flex items-center gap-2.5">
                <Pencil className="h-4 w-4 text-[#D97736]" />
                <h3 className="font-display text-base font-bold uppercase tracking-wider">
                  EDIT PRODUK #{editingProduct.id}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                aria-label="Tutup modal edit"
                className="rounded p-1 text-[#F6F5F0]/75 hover:bg-[#2C3E2D] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-4 p-5 sm:p-6">
              {editFormError && (
                <div className="rounded border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800">
                  {editFormError}
                </div>
              )}

              <div>
                <label
                  htmlFor="edit-name"
                  className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                >
                  Nama Peralatan
                </label>
                <input
                  id="edit-name"
                  type="text"
                  required
                  maxLength={150}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded border border-[#4A6B4C]/35 bg-[#F9FAF8] px-3.5 py-2 text-sm text-[#1C241D] focus:border-[#2C3E2D] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-price"
                    className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                  >
                    Harga Baru (IDR)
                  </label>
                  <input
                    id="edit-price"
                    type="number"
                    required
                    min={1000}
                    step={500}
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="w-full rounded border border-[#4A6B4C]/35 bg-[#F9FAF8] px-3.5 py-2 text-sm text-[#1C241D] focus:border-[#2C3E2D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-category"
                    className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                  >
                    Kategori
                  </label>
                  <select
                    id="edit-category"
                    value={editCategory}
                    onChange={(e) =>
                      setEditCategory(e.target.value as CategoryOption)
                    }
                    className="w-full rounded border border-[#4A6B4C]/35 bg-[#F9FAF8] px-3.5 py-2 text-sm text-[#1C241D] focus:border-[#2C3E2D] focus:bg-white focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Edit Gambar Produk */}
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]">
                  Gambar Produk
                </label>
                <div className="flex items-center gap-3 rounded border border-dashed border-[#4A6B4C]/45 bg-[#F9FAF8] p-3">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded border border-[#2C3E2D]/20 bg-white">
                    <img
                      src={
                        editImagePreview ||
                        getFallbackProductImage(editName, editCategory)
                      }
                      alt="Pratinjau produk"
                      className="h-full w-full object-contain"
                    />
                    {editImagePreview && (
                      <button
                        type="button"
                        onClick={() => setEditImagePreview(null)}
                        title="Reset ke foto kategori"
                        className="absolute right-0.5 top-0.5 rounded-full bg-red-600 p-0.5 text-white hover:bg-red-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="edit-image"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#2C3E2D] px-3 py-1.5 text-xs font-bold text-[#F6F5F0] transition hover:bg-[#18221A]"
                    >
                      <ImagePlus className="h-3.5 w-3.5" />
                      <span>Ganti Gambar</span>
                    </label>
                    <input
                      id="edit-image"
                      type="file"
                      accept="image/*"
                      onChange={handleSelectEditImage}
                      className="hidden"
                    />
                    <p className="mt-1 text-[11px] text-[#526054]">
                      Pilih foto baru atau klik tanda silang untuk kembali ke
                      foto default kategori.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-desc"
                  className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#1C241D]"
                >
                  Deskripsi Produk
                </label>
                <textarea
                  id="edit-desc"
                  required
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full resize-none rounded border border-[#4A6B4C]/35 bg-[#F9FAF8] px-3.5 py-2 text-sm text-[#1C241D] focus:border-[#2C3E2D] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="rounded border border-[#4A6B4C]/35 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#526054] hover:bg-[#EFECE4]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="inline-flex items-center gap-2 rounded bg-[#2C3E2D] px-5 py-2 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#18221A] disabled:opacity-60"
                >
                  {isUpdating && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}