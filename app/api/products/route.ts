import { NextRequest, NextResponse } from "next/server";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { createProduct, listProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = await listProducts();
    return NextResponse.json(
      {
        success: true,
        count: products.length,
        products,
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store, max-age=0" },
      }
    );
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Gagal mengambil data produk dari database.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Payload JSON tidak valid." },
        { status: 400 }
      );
    }

    const rawName = typeof body.name === "string" ? body.name.trim() : "";
    const rawCategory =
      typeof body.category === "string" ? body.category.trim() : "Aksesoris";
    const rawDescription =
      typeof body.description === "string" ? body.description.trim() : "";
    const parsedPrice =
      typeof body.price === "number"
        ? body.price
        : typeof body.price === "string" && body.price.trim() !== ""
          ? Number(body.price.replace(/[^\d.-]/g, ""))
          : Number.NaN;

    if (!rawName || rawName.length < 2 || rawName.length > 255) {
      return NextResponse.json(
        {
          success: false,
          error: "Nama produk wajib diisi (2–255 karakter).",
        },
        { status: 400 }
      );
    }

    if (
      !Number.isFinite(parsedPrice) ||
      parsedPrice <= 0 ||
      parsedPrice > 2_000_000_000
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Harga produk harus berupa angka valid lebih dari Rp 0.",
        },
        { status: 400 }
      );
    }

    if (!rawDescription || rawDescription.length < 5) {
      return NextResponse.json(
        {
          success: false,
          error: "Deskripsi produk wajib diisi (minimal 5 karakter).",
        },
        { status: 400 }
      );
    }

    const validCategory = PRODUCT_CATEGORIES.includes(
      rawCategory as (typeof PRODUCT_CATEGORIES)[number]
    )
      ? rawCategory
      : "Aksesoris";

    const product = await createProduct({
      name: rawName,
      category: validCategory,
      price: Math.round(parsedPrice),
      description: rawDescription,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Produk berhasil disimpan ke katalog NaturaX Adventure.",
        product,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan saat menyimpan produk ke database.",
      },
      { status: 500 }
    );
  }
}
