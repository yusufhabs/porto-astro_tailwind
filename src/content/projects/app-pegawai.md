---
title: "App Pegawai: Manajemen SDM & Absensi"
description: "Aplikasi web Laravel 11 untuk pengelolaan pegawai, departemen, jabatan, absensi harian, dan penggajian dengan hak akses Admin dan Staff."
category: "it"
tags: ["Laravel 11", "PHP", "Tailwind CSS", "MySQL"]
image: "/images/app-pegawai-dashboard.png"
gallery:
  - src: "/images/app-pegawai-employees.png"
    caption: "Halaman Data Pegawai (DataTables CRUD)"
year: "2025"
order: 2
---

## Ringkasan
Aplikasi web manajemen kepegawaian dan absensi yang dibangun dengan **Laravel 11** (`PHP ^8.2`), Blade template, **Tailwind CSS**, dan Vite.

## Fitur Utama
- **Autentikasi & Pemisahan Peran:** Fitur login, lupa/reset kata sandi, dan pembatasan rute untuk peran `admin` serta `staff`.
- **Manajemen Master Data (Admin):** Membuat akun user sekaligus profil pegawai, serta mengelola data pegawai, departemen, dan jabatan (`positions`).
- **Absensi & Penggajian:** Admin memegang kontrol penuh atas rekap absensi dan penggajian, sementara Staff dapat mengisi absensi harian serta melihat riwayat kehadiran dan slip gaji pribadi.

## Struktur Basis Data
Menggunakan skema relasional lewat Laravel Migrations yang mencakup tabel `users` (berbasis role), `departments`, `positions`, `employees`, `attendance`, dan `salaries`.
