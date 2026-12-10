import { NextRequest, NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function ensureProductsSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      price NUMERIC NOT NULL,
      category VARCHAR(80) NOT NULL,
      description TEXT NOT NULL,
      image_url TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await pool.query(`
    ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url TEXT
  `);
}

export async function GET() {
  try {
    await ensureProductsSchema();
    const result = await pool.query(
      "SELECT id, name, price, category, description, image_url, created_at FROM products ORDER BY id DESC"
    );
    return NextResponse.json({
      success: true,
      products: result.rows,
    });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Gagal mengambil produk.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureProductsSchema();
    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const price = Number(body.price);
    const category = String(body.category ?? "").trim();
    const description = String(body.description ?? "").trim();
    const imageUrl = body.image_url ? String(body.image_url).trim() : null;

    if (name.length < 2) {
      return NextResponse.json(
        { success: false, error: "Nama produk minimal 2 karakter." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        { success: false, error: "Harga produk harus lebih dari 0." },
        { status: 400 }
      );
    }

    if (!category) {
      return NextResponse.json(
        { success: false, error: "Kategori wajib dipilih." },
        { status: 400 }
      );
    }

    if (description.length < 5) {
      return NextResponse.json(
        { success: false, error: "Deskripsi minimal 5 karakter." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO products (name, price, category, description, image_url)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, price, category, description, image_url, created_at`,
      [name, price, category, description, imageUrl]
    );

    return NextResponse.json(
      {
        success: true,
        product: result.rows[0],
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Gagal menyimpan produk.",
      },
      { status: 500 }
    );
  }
}