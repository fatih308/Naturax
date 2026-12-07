import { NextRequest, NextResponse } from "next/server";
import { deleteProductById } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const numericId = Number.parseInt(id, 10);

    if (!Number.isInteger(numericId) || numericId <= 0) {
      return NextResponse.json(
        { success: false, error: "ID produk tidak valid." },
        { status: 400 }
      );
    }

    const deleted = await deleteProductById(numericId);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Produk tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Produk berhasil dihapus." },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Gagal menghapus produk dari database.",
      },
      { status: 500 }
    );
  }
}
