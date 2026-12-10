import { NextRequest, NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function ensureReviewsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS reviews (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      mountain VARCHAR(120) DEFAULT 'Nusantara',
      rating INT NOT NULL DEFAULT 5,
      quote TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

export async function GET() {
  try {
    await ensureReviewsTable();
    const result = await pool.query(
      "SELECT id, name, rating, quote, created_at FROM reviews ORDER BY created_at DESC, id DESC"
    );
    return NextResponse.json({
      success: true,
      reviews: result.rows,
    });
  } catch (error) {
    console.error("GET /api/reviews error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Gagal memuat data ulasan.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureReviewsTable();
    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const quote = String(body.quote ?? "").trim();
    const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));

    if (name.length < 2) {
      return NextResponse.json(
        { success: false, error: "Nama wajib diisi minimal 2 karakter." },
        { status: 400 }
      );
    }

    if (quote.length < 10) {
      return NextResponse.json(
        { success: false, error: "Isi ulasan minimal 10 karakter." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO reviews (name, rating, quote)
       VALUES ($1, $2, $3)
       RETURNING id, name, rating, quote, created_at`,
      [name, rating, quote]
    );

    return NextResponse.json(
      {
        success: true,
        review: result.rows[0],
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/reviews error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Gagal menyimpan ulasan.",
      },
      { status: 500 }
    );
  }
}