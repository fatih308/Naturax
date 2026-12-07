-- =============================================================================
-- Skema Database PostgreSQL: NaturaX Adventure (Katalog Produk UMKM Outdoor)
-- Kompatibel dengan Neon Postgres & Supabase PostgreSQL (Vercel Marketplace)
-- Jalankan file ini di SQL Editor Neon/Supabase jika ingin inisialisasi manual
-- (Aplikasi juga memiliki fungsi auto-init & auto-seed saat API/halaman diakses).
-- =============================================================================

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL DEFAULT 'Aksesoris',
  price INTEGER NOT NULL CHECK (price >= 0),
  description TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indeks opsional untuk mempercepat pengurutan katalog terbaru & filter kategori
CREATE INDEX IF NOT EXISTS idx_products_created_at ON products (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_category ON products (category);

-- Seed data awal (hanya disisipkan jika tabel masih kosong)
INSERT INTO products (name, category, price, description)
SELECT * FROM (
  VALUES
    (
      'Tenda Dome NaturaX Alpine 2P',
      'Tenda',
      1450000,
      'Tenda ultralight kapasitas 2 orang dengan frame alloy 7001, double layer waterproof PU3000mm, tahan angin kencang di ketinggian.'
    ),
    (
      'Carrier NaturaX Rimba 60L',
      'Carrier',
      985000,
      'Tas gunung ergonomis berkapasitas 60 liter dengan backsystem air-mesh sirkulasi udara, rangka aluminium, dan rain cover terintegrasi.'
    ),
    (
      'Sleeping Bag Polar Ultralight',
      'Sleeping Bag',
      425000,
      'Kantong tidur mummy-cut dengan lapisan thermal polar fleece dan dakron hollow fiber, nyaman hingga suhu ekstrem 5°C.'
    ),
    (
      'Kompor Portable Windproof',
      'Peralatan Masak',
      265000,
      'Kompor camping lipat berbahan stainless steel dengan pelindung angin 360°, pemantik piezo elektrik, dan output api stabil 3500W.'
    ),
    (
      'Trekking Pole Carbon',
      'Aksesoris',
      375000,
      'Tongkat pendakian 3-section berbahan serat karbon ultra ringan (185g), sistem pengunci quick-lock, dan grip EVA anti-slip.'
    )
) AS seed_data(name, category, price, description)
WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);
