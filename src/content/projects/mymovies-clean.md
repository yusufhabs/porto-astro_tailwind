---
title: "MyMovies: Aplikasi Daftar Film (Flutter)"
description: "Aplikasi mobile Flutter untuk menelusuri film Now Playing, pencarian judul, detail sinopsis & pemeran, serta daftar favorit."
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
order: 3
---

## Ringkasan
Aplikasi mobile **Flutter** (Dart SDK `>=3.0.0`) bertema gelap Material 3 yang memisahkan kode ke dalam lapisan `core`, `models`, `data` (datasource & repository), `providers`, dan `screens`.

## Alur Halaman & Fitur
1. **Halaman Login:** Form masuk dengan validasi format email dan panjang kata sandi minimal 6 karakter.
2. **Beranda (Now Playing):** Menampilkan daftar film yang sedang tayang lengkap dengan poster, rating, tahun rilis, ringkasan singkat, dan tombol favorit cepat.
3. **Pencarian Film:** Pencarian judul film secara asinkron dengan penanganan status loading dan error.
4. **Detail Film & Pemeran:** Menampilkan backdrop, poster, skor rating, tanggal rilis, durasi, genre, sinopsis, serta daftar pemeran.
5. **Daftar Favorit:** Menyimpan film favorit secara lokal di perangkat menggunakan `SharedPreferences`.

## Teknologi yang Digunakan
Menggunakan `provider` untuk state management, `http` untuk komunikasi API TMDB, `cached_network_image` untuk cache dan pemuatan poster film, serta `google_fonts`.
