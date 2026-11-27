# Praktikum Modul 07 — AJAX dan Konsumsi API

## Struktur
- `latihan-praktikan/soal-01/`: portal informasi (XHR + Fetch).
- `latihan-praktikan/soal-02/`: registrasi peserta (React + Axios).
- `server.cjs`: server statis dan mock API dari paket awal.
- `vendor/`: React, ReactDOM, Axios, dan Babel lokal dari paket awal.

## Cara menjalankan (Windows)
1. Ekstrak seluruh ZIP ke satu folder.
2. Pastikan Node.js versi 18 atau lebih baru terpasang.
3. Klik dua kali `JALANKAN.bat` pada folder utama, atau buka PowerShell pada folder utama lalu jalankan `node server.cjs`.
4. Biarkan terminal tetap berjalan.
5. Buka:
   - Soal 01: http://127.0.0.1:3007/latihan-praktikan/soal-01/
   - Soal 02: http://127.0.0.1:3007/latihan-praktikan/soal-02/

Tidak perlu `npm install` atau database. Internet hanya diperlukan untuk sumber JSONPlaceholder pada Soal 01.

## API yang digunakan
- GET `/api/users`: tiga pengguna contoh.
- GET `/api/users?delay=1500`: response ditunda 1.500 ms.
- GET `/api/users?mode=empty&delay=1000`: array kosong.
- GET `/api/users?mode=error&delay=1000`: HTTP 503.
- POST `/api/users`: JSON `{ "name": "...", "email": "..." }`; response HTTP 201 dengan `id: 101` dan `simulated: true`. Data tidak disimpan.

## Pengujian
Ikuti seluruh skenario pada PDF Soal Praktikum Modul 07 halaman 4. Catat hasil aktual dan tambahkan screenshot browser ke laporan sebelum dikumpulkan. Template laporan ada di `LAPORAN_PENGUJIAN.md`.
