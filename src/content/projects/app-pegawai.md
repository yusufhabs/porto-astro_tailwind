---
title: "App Pegawai — Manajemen SDM & Absensi"
description: "Aplikasi web Laravel 11 untuk pengelolaan pegawai, departemen, jabatan, absensi harian, dan penggajian dengan hak akses Admin & Staff."
category: "it"
tags: ["Laravel 11", "PHP", "Tailwind CSS", "MySQL"]
image: "/images/app-pegawai-dashboard.png"
gallery:
  - src: "/images/app-pegawai-employees.png"
    caption: "Halaman Data Pegawai (DataTables CRUD)"
year: "2025"
order: 1
---

<!-- Tambahkan `link: "https://github.com/..."` jika ingin menautkan repository GitHub. -->

## Ringkasan
Aplikasi web manajemen kepegawaian dan absensi yang dibangun menggunakan **Laravel 11** (`PHP ^8.2`), Blade template, serta **Tailwind CSS** dan Vite.

## Fitur Utama
- **Autentikasi & Pemisahan Peran:** Login, lupa/reset kata sandi, dan pembatasan akses rute untuk peran `admin` serta `staff`.
- **Manajemen Master Data (Admin):** Pembuatan akun user sekaligus profil pegawai, pengelolaan data pegawai, departemen, dan jabatan (*positions*).
- **Absensi & Penggajian:** Admin memiliki kontrol penuh atas rekap absensi dan penggajian; sementara Staff dapat mengisi absensi harian serta melihat rekap kehadiran dan slip gaji pribadi.

## Struktur Basis Data
Menggunakan skema relasional melalui Laravel Migrations yang mencakup tabel `users` (berbasis role), `departments`, `positions`, `employees`, `attendance`, dan `salaries`.
