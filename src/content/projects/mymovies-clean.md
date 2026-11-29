---
title: "MyMovies — Aplikasi Daftar Film (Flutter)"
description: "Aplikasi mobile Flutter dengan arsitektur berlapis untuk menelusuri film Now Playing, pencarian judul, detail sinopsis & pemeran, serta daftar favorit."
category: "it"
tags: ["Flutter", "Dart", "Provider", "REST API"]
image: "/images/mymovies-cover.png"
showImageInDetail: false
galleryLayout: "mobile"
gallery:
  - src: "/images/mymovies-home.png"
    caption: "1. Beranda (Now Playing)"
  - src: "/images/mymovies-search.png"
    caption: "2. Pencarian Film"
  - src: "/images/mymovies-detail.png"
    caption: "3. Detail Film & Pemeran"
  - src: "/images/mymovies-favorite.png"
    caption: "4. Daftar Favorit"
order: 2
---

<!-- Tambahkan `link: "https://github.com/..."` jika ingin menautkan repository GitHub. -->

## Ringkasan
Aplikasi mobile berbasis **Flutter** (Dart SDK `>=3.0.0`) dengan tampilan Material 3 tema gelap yang disusun menggunakan pemisahan lapisan `core`, `models`, `data` (*datasource* & *repository*), `providers`, dan `screens`.

## Alur Halaman & Fitur
1. **Halaman Login:** Form masuk dengan validasi format email serta panjang kata sandi minimal 6 karakter.
2. **Beranda (Now Playing):** Menampilkan daftar film yang sedang tayang lengkap dengan poster, rating, tahun rilis, ringkasan singkat, dan tombol favorit cepat.
3. **Pencarian Film:** Pencarian judul film secara asinkron dengan penanganan status *loading* dan *error*.
4. **Detail Film & Pemeran:** Menampilkan backdrop, poster, skor rating, tanggal rilis, durasi, genre, sinopsis lengkap, serta daftar pemeran.
5. **Daftar Favorit:** Menyimpan dan mengelola film favorit secara lokal di perangkat menggunakan `SharedPreferences`.

## Teknologi yang Digunakan
Menggunakan `provider` untuk state management, `http` untuk komunikasi API, `cached_network_image` untuk optimalisasi poster film, dan `google_fonts`.
