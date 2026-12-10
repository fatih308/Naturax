import { Pool } from "pg";
import type { Product } from "./constants";

const globalForDb = globalThis as typeof globalThis & {
  __naturaxPgPool?: Pool;
};

function createPgPool(): Pool {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("Variabel lingkungan DATABASE_URL belum diatur.");
  }

  const isLocalConnection =
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1");

  return new Pool({
    connectionString,
    ssl:
      process.env.NODE_ENV === "production" && !isLocalConnection
        ? { rejectUnauthorized: false }
        : undefined,
  });
}

export const pool: Pool = globalForDb.__naturaxPgPool ?? createPgPool();

if (process.env.NODE_ENV !== "production") {
  globalForDb.__naturaxPgPool = pool;
}

export interface DatabaseHealth {
  status: "ok" | "error";
  database: "connected" | "disconnected";
  error?: string;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  quote: string;
  created_at?: string | Date | null;
}

let schemaInitialized = false;

export async function ensureSchema(): Promise<void> {
  if (schemaInitialized) return;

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

  await pool.query(`
    CREATE TABLE IF NOT EXISTS reviews (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      quote TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  schemaInitialized = true;
}

export async function checkDatabaseHealth(): Promise<DatabaseHealth> {
  try {
    await pool.query("SELECT 1");
    return {
      status: "ok",
      database: "connected",
    };
  } catch (error) {
    return {
      status: "error",
      database: "disconnected",
      error:
        error instanceof Error ? error.message : "Gagal terhubung ke database.",
    };
  }
}

export async function listProducts(): Promise<Product[]> {
  await ensureSchema();

  const result = await pool.query<Product>(
    `SELECT id, name, price, category, description, image_url, created_at
     FROM products
     ORDER BY id DESC`
  );

  return result.rows.map((row) => ({
    ...row,
    price: Number(row.price),
  }));
}

export async function createProduct(input: {
  name: string;
  price: number;
  category: string;
  description: string;
  image_url?: string | null;
}): Promise<Product> {
  await ensureSchema();

  const result = await pool.query<Product>(
    `INSERT INTO products (name, price, category, description, image_url)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, price, category, description, image_url, created_at`,
    [
      input.name.trim(),
      Number(input.price),
      input.category.trim(),
      input.description.trim(),
      input.image_url?.trim() || null,
    ]
  );

  const created = result.rows[0];
  return {
    ...created,
    price: Number(created.price),
  };
}

export async function updateProduct(
  id: number,
  input: {
    name: string;
    price: number;
    category: string;
    description: string;
    image_url?: string | null;
  }
): Promise<Product | null> {
  await ensureSchema();

  const result =
    input.image_url !== undefined
      ? await pool.query<Product>(
          `UPDATE products
           SET name = $1, price = $2, category = $3, description = $4, image_url = $5
           WHERE id = $6
           RETURNING id, name, price, category, description, image_url, created_at`,
          [
            input.name.trim(),
            Number(input.price),
            input.category.trim(),
            input.description.trim(),
            input.image_url?.trim() || null,
            id,
          ]
        )
      : await pool.query<Product>(
          `UPDATE products
           SET name = $1, price = $2, category = $3, description = $4
           WHERE id = $5
           RETURNING id, name, price, category, description, image_url, created_at`,
          [
            input.name.trim(),
            Number(input.price),
            input.category.trim(),
            input.description.trim(),
            id,
          ]
        );

  if (result.rowCount === 0) return null;

  const updated = result.rows[0];
  return {
    ...updated,
    price: Number(updated.price),
  };
}

export async function deleteProduct(id: number): Promise<boolean> {
  await ensureSchema();

  const result = await pool.query(
    "DELETE FROM products WHERE id = $1 RETURNING id",
    [id]
  );

  return (result.rowCount ?? 0) > 0;
}

export async function listReviews(): Promise<Review[]> {
  await ensureSchema();

  const result = await pool.query<Review>(
    `SELECT id, name, rating, quote, created_at
     FROM reviews
     ORDER BY id DESC`
  );

  return result.rows.map((row) => ({
    ...row,
    rating: Number(row.rating) || 5,
  }));
}

export async function createReview(input: {
  name: string;
  rating: number;
  quote: string;
}): Promise<Review> {
  await ensureSchema();

  const clampedRating = Math.min(5, Math.max(1, Number(input.rating) || 5));

  const result = await pool.query<Review>(
    `INSERT INTO reviews (name, rating, quote)
     VALUES ($1, $2, $3)
     RETURNING id, name, rating, quote, created_at`,
    [input.name.trim(), clampedRating, input.quote.trim()]
  );

  return {
    ...result.rows[0],
    rating: Number(result.rows[0].rating) || 5,
  };
}