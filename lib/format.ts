/**
 * Format angka menjadi format mata uang Rupiah Indonesia (contoh: Rp 450.000).
 */
export function formatRupiah(amount: number | string): string {
  const numeric = typeof amount === "string" ? Number(amount) : amount;
  if (!Number.isFinite(numeric)) {
    return "Rp 0";
  }

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(Math.round(numeric))
    .replace(/\u00A0/g, " ");
}

/**
 * Format tanggal ISO menjadi tampilan ringkas Bahasa Indonesia.
 */
export function formatDateId(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return "-";
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
