---
title: "App Manakhah — E-Commerce Toko Kebutuhan Rumah"
description: "Aplikasi toko online berbasis Laravel 12 dengan katalog produk, keranjang belanja, checkout, upload bukti bayar, dan panel admin."
category: "it"
tags: ["Laravel 12", "PHP", "Bootstrap", "MySQL"]
image: "/images/app-manakhah-home.png"
gallery:
  - src: "/images/app-manakhah-catalog.png"
    caption: "Halaman Katalog & Filter Produk"
  - src: "/images/app-manakhah-admin.png"
    caption: "Dashboard Admin Toko"
year: "2025"
order: 4
---

<!-- Tambahkan `link: "https://github.com/..."` jika ingin menautkan repository GitHub. -->

## Ringkasan
Aplikasi e-commerce untuk kebutuhan sehari-hari dengan skema belanja online dan pengambilan di toko, dibangun menggunakan **Laravel 12** (`PHP ^8.2`), controller autentikasi custom, dan Bootstrap.

## Fitur Utama
- **Katalog & Pencarian Pelanggan:** Halaman beranda, kategori produk, daftar produk aktif dengan filter kategori, dan halaman detail barang.
- **Keranjang, Checkout & Pembayaran:** Pengelolaan item keranjang belanja, proses checkout, unggah bukti pembayaran (*payment proof*), serta riwayat status pesanan.
- **Panel Admin:** Dashboard admin, pengelolaan produk (`Admin\ProductController`), serta konfirmasi bukti pembayaran dan pembaruan status pesanan pelanggan.

## Struktur Basis Data
Mengelola data melalui tabel `users` (dengan `role`), `categories`, `products`, `carts`, `orders`, `order_items`, dan `payment_proofs`.
