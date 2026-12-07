# NaturaX Adventure — Katalog Produk UMKM Outdoor

Aplikasi web Single Page Product Catalog untuk UMKM peralatan outdoor & pendakian gunung **NaturaX Adventure**, dibangun dengan **Next.js (App Router)**, **Tailwind CSS**, dan **PostgreSQL (Neon / Supabase via Vercel Marketplace)**.

## Identitas Pembuat
- **Nama:** Fatih Khairil Jiyad Al Falah
- **NIM:** 241011700661
- **Mata Kuliah:** Cloud Computing (Deploy di Vercel)

## Fitur Utama
- **UI/UX Bertema Petualangan Alam:** Mengadaptasi palet *Moss Forest* (`#1E2B20`, `#2C3E2D`), *Terracotta Amber* (`#C86D3B`, `#D97736`), dan *Warm Ivory* (`#F6F5F0`).
- **Auto-Init & Auto-Seed PostgreSQL:** Tabel `products` dibuat otomatis (`CREATE TABLE IF NOT EXISTS`) dan diisi 5 data awal perlengkapan NaturaX apabila tabel masih kosong.
- **Manajemen Produk Real-Time:** Formulir tambah produk (`POST /api/products`) dengan pratinjau format Rupiah otomatis, filter kategori, pencarian, dan hapus produk (`DELETE /api/products/[id]`).
- **Health Check Endpoint:** Tersedia di `/api/health` dan `/health` untuk memantau status koneksi PostgreSQL secara real-time (`SELECT 1`).

## Menjalankan di Lokal
1. Salin `.env.example` menjadi `.env.local` dan isi `DATABASE_URL` dari Neon/Supabase:
   ```bash
   cp .env.example .env.local
   ```
2. Pasang dependensi dan jalankan server pengembangan:
   ```bash
   npm install
   npm run dev
   ```
3. Buka `http://localhost:3000` untuk katalog dan `http://localhost:3000/health` untuk status database.

## Deploy ke Vercel + Neon/Supabase
1. Push proyek ini ke repository GitHub/GitLab/Bitbucket (pastikan `.env` dan `.env.local` tidak ikut ter-commit).
2. Import repository ke **Vercel**.
3. Hubungkan database **Neon** atau **Supabase** melalui **Vercel Marketplace / Storage** sehingga variabel `DATABASE_URL` atau `POSTGRES_URL` otomatis terpasang.
4. (Opsional) Jalankan isi file `schema.sql` di SQL Editor Neon/Supabase jika ingin menginisialisasi tabel secara manual.
5. Deploy dan verifikasi endpoint `https://<domain-anda>.vercel.app/health`.
