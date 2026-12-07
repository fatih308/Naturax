import CatalogClient from "@/components/CatalogClient";
import type { Product } from "@/lib/constants";
import { listProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let initialProducts: Product[] = [];
  let initialDbError: string | null = null;

  try {
    initialProducts = await listProducts();
  } catch (error) {
    console.error("Gagal memuat produk awal di halaman utama:", error);
    initialDbError =
      error instanceof Error
        ? error.message
        : "Tidak dapat terhubung ke database PostgreSQL.";
  }

  return (
    <CatalogClient
      initialProducts={initialProducts}
      initialDbError={initialDbError}
    />
  );
}
