import { Pool, type PoolConfig } from "pg";
import type { Product } from "./constants";

const SEED_PRODUCTS = [
  {
    name: "Tenda Dome NaturaX Alpine 2P",
    category: "Tenda",
    price: 1450000,
    description:
      "Tenda ultralight kapasitas 2 orang dengan frame alloy 7001, double layer waterproof PU3000mm, tahan angin kencang di ketinggian.",
  },
  {
    name: "Carrier NaturaX Rimba 60L",
    category: "Carrier",
    price: 985000,
    description:
      "Tas gunung ergonomis berkapasitas 60 liter dengan backsystem air-mesh sirkulasi udara, rangka aluminium, dan rain cover terintegrasi.",
  },
  {
    name: "Sleeping Bag Polar Ultralight",
    category: "Sleeping Bag",
    price: 425000,
    description:
      "Kantong tidur mummy-cut dengan lapisan thermal polar fleece dan dakron hollow fiber, nyaman hingga suhu ekstrem 5°C.",
  },
  {
    name: "Kompor Portable Windproof",
    category: "Peralatan Masak",
    price: 265000,
    description:
      "Kompor camping lipat berbahan stainless steel dengan pelindung angin 360°, pemantik piezo elektrik, dan output api stabil 3500W.",
  },
  {
    name: "Trekking Pole Carbon",
    category: "Aksesoris",
    price: 375000,
    description:
      "Tongkat pendakian 3-section berbahan serat karbon ultra ringan (185g), sistem pengunci quick-lock, dan grip EVA anti-slip.",
  },
];

declare global {
  // eslint-disable-next-line no-var
  var __naturaxPgPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __naturaxDbInitPromise: Promise<void> | undefined;
}

function getConnectionString(): string {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    throw new Error(
      "Variabel lingkungan DATABASE_URL atau POSTGRES_URL belum dikonfigurasi."
    );
  }
  return url;
}

function buildPoolConfig(connectionString: string): PoolConfig {
  const isLocal =
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1") ||
    connectionString.includes("sslmode=disable");

  return {
    connectionString,
    ssl: isLocal ? false : { rejectUnauthorized: false },
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  };
}

export function getPool(): Pool {
  if (!globalThis.__naturaxPgPool) {
    const connectionString = getConnectionString();
    globalThis.__naturaxPgPool = new Pool(buildPoolConfig(connectionString));
  }
  return globalThis.__naturaxPgPool;
}

/**
 * Inisialisasi otomatis tabel `products` jika belum tersedia,
 * sekaligus mengisi data seed awal apabila tabel masih kosong.
 */
export async function ensureProductsTable(): Promise<void> {
  if (!globalThis.__naturaxDbInitPromise) {
    globalThis.__naturaxDbInitPromise = (async () => {
      const pool = getPool();

      await pool.query(`
        CREATE TABLE IF NOT EXISTS products (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          category VARCHAR(100) NOT NULL DEFAULT 'Aksesoris',
          price INTEGER NOT NULL CHECK (price >= 0),
          description TEXT NOT NULL,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );
      `);

      // Antisipasi jika tabel sudah dibuat sebelumnya tanpa kolom category
      await pool.query(`
        ALTER TABLE products
        ADD COLUMN IF NOT EXISTS category VARCHAR(100) NOT NULL DEFAULT 'Aksesoris';
      `);

      const countResult = await pool.query<{ count: string }>(
        "SELECT COUNT(*)::text AS count FROM products"
      );
      const totalRows = Number.parseInt(countResult.rows[0]?.count ?? "0", 10);

      if (totalRows === 0) {
        for (const item of SEED_PRODUCTS) {
          await pool.query(
            `INSERT INTO products (name, category, price, description)
             VALUES ($1, $2, $3, $4)`,
            [item.name, item.category, item.price, item.description]
          );
        }
      }
    })().catch((error) => {
      // Reset agar request berikutnya tetap dapat mencoba ulang jika koneksi sempat gagal
      globalThis.__naturaxDbInitPromise = undefined;
      throw error;
    });
  }

  return globalThis.__naturaxDbInitPromise;
}

export async function listProducts(): Promise<Product[]> {
  await ensureProductsTable();
  const pool = getPool();
  const result = await pool.query<Product>(
    `SELECT id, name, category, price::int AS price, description, created_at::text AS created_at
     FROM products
     ORDER BY created_at DESC, id DESC`
  );
  return result.rows;
}

export async function createProduct(input: {
  name: string;
  category: string;
  price: number;
  description: string;
}): Promise<Product> {
  await ensureProductsTable();
  const pool = getPool();
  const result = await pool.query<Product>(
    `INSERT INTO products (name, category, price, description)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, category, price::int AS price, description, created_at::text AS created_at`,
    [input.name, input.category, input.price, input.description]
  );
  return result.rows[0];
}

export async function deleteProductById(id: number): Promise<boolean> {
  await ensureProductsTable();
  const pool = getPool();
  const result = await pool.query("DELETE FROM products WHERE id = $1", [id]);
  return (result.rowCount ?? 0) > 0;
}

export interface HealthCheckResult {
  status: "ok" | "error";
  database: "connected" | "disconnected";
  timestamp: string;
  latencyMs?: number;
  error?: string;
}

export async function checkDatabaseHealth(): Promise<HealthCheckResult> {
  const startedAt = Date.now();
  try {
    const pool = getPool();
    await pool.query("SELECT 1");
    return {
      status: "ok",
      database: "connected",
      timestamp: new Date().toISOString(),
      latencyMs: Date.now() - startedAt,
    };
  } catch (error) {
    return {
      status: "error",
      database: "disconnected",
      timestamp: new Date().toISOString(),
      error:
        error instanceof Error
          ? error.message
          : "Gagal terhubung ke database PostgreSQL",
    };
  }
}
