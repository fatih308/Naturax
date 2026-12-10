import { NextRequest, NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === "production"
      ? { rejectUnauthorized: false }
      : undefined,
});

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productId = Number(id);
    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { success: false, error: "ID produk tidak valid." },
        { status: 400 }
      );
    }

    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const price = Number(body.price);
    const category = String(body.category ?? "").trim();
    const description = String(body.description ?? "").trim();
    const imageUrl = body.image_url !== undefined ? body.image_url : undefined;

    if (
      name.length < 2 ||
      !Number.isFinite(price) ||
      price <= 0 ||
      description.length < 5
    ) {
      return NextResponse.json(
        { success: false, error: "Data produk tidak lengkap atau tidak valid." },
        { status: 400 }
      );
    }

    const result =
      imageUrl !== undefined
        ? await pool.query(
            `UPDATE products
             SET name = $1, price = $2, category = $3, description = $4, image_url = $5
             WHERE id = $6
             RETURNING id, name, price, category, description, image_url, created_at`,
            [name, price, category, description, imageUrl, productId]
          )
        : await pool.query(
            `UPDATE products
             SET name = $1, price = $2, category = $3, description = $4
             WHERE id = $5
             RETURNING id, name, price, category, description, image_url, created_at`,
            [name, price, category, description, productId]
          );

    if (result.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: "Produk tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      product: result.rows[0],
    });
  } catch (error) {
    console.error("PUT /api/products/[id] error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Gagal memperbarui produk.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productId = Number(id);
    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { success: false, error: "ID produk tidak valid." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      "DELETE FROM products WHERE id = $1 RETURNING id",
      [productId]
    );

    if (result.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: "Produk tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      deletedId: productId,
    });
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Gagal menghapus produk.",
      },
      { status: 500 }
    );
  }
}