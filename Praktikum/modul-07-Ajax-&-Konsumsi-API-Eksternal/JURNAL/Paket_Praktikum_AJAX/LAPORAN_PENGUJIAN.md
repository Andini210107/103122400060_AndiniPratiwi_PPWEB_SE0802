# Laporan Praktikum Modul 07 — AJAX dan Konsumsi API

**Nama:** ........................................  
**NIM:** ........................................  
**Kelas:** ........................................  
**Tanggal:** ........................................

## 1. Soal 01 — Portal Informasi Praktikum

Portal memuat `pengumuman.txt` menggunakan XMLHttpRequest asynchronous. Event klik memulai request; `readyState` diperiksa sampai `DONE`, kemudian status HTTP diperiksa. Jika berhasil, `responseText` ditampilkan pada elemen `pre`; jika gagal, pesan error ditampilkan.

Direktori peserta dimuat menggunakan Fetch API berdasarkan sumber yang dipilih. Program memeriksa `response.ok`, membaca JSON, lalu menampilkan maksimal tiga nama dan email dari response. Saat request berjalan, tombol request dinonaktifkan dan pesan loading ditampilkan. Catatan, hitungan, dan waktu awal berada pada state aktivitas terpisah sehingga tetap dapat digunakan.

**Bukti screenshot:**  
- Tempel screenshot pengumuman berhasil di sini.  
- Tempel screenshot tiga peserta dari Mock lokal di sini.  
- Tempel screenshot kondisi HTTP 404 (uji sementara dengan mengubah URL file menjadi `hilang.txt`) di sini.  
- Tempel screenshot ketika request berjalan dan hitungan tetap bertambah di sini.

## 2. Soal 02 — Aplikasi Registrasi Peserta React

`useState` menyimpan data peserta, loading, error, pilihan skenario, input formulir, dan status/response POST. `useEffect` menjalankan Axios GET pada render awal dan saat skenario berubah. Cleanup menggunakan `AbortController` dan penanda `aktif` agar response lama tidak menimpa pilihan terbaru.

Axios GET membaca `response.data`, sedangkan Axios POST mengirim objek `name` dan `email`. Form mencegah reload dengan `preventDefault()`, memvalidasi nama dan format email, serta menonaktifkan tombol selama pengiriman. Response POST ditampilkan terpisah dari daftar GET karena server hanya mensimulasikan penyimpanan.

**Bukti screenshot:**  
- Tempel screenshot daftar peserta saat berhasil di sini.  
- Tempel screenshot data kosong dan HTTP 503 di sini.  
- Tempel screenshot timeout 700 ms di sini.  
- Tempel screenshot POST Rina Praktikan / rina@example.com (HTTP 201, id 101, simulated true) di sini.  
- Tempel screenshot validasi nama/email tidak valid di sini.

## 3. Tabel hasil pengujian

Isi kolom hasil aktual setelah menjalankan pengujian di browser. Jangan menandai berhasil jika belum diuji.

| No. | Skenario | Hasil aktual / status |
|---|---|---|
| 1 | Soal 01: muat pengumuman, ubah isi file, muat ulang | ................................ |
| 2 | Soal 01: URL pengumuman menjadi `hilang.txt` (HTTP 404) | ................................ |
| 3 | Soal 01: ambil Mock sambil mengetik dan klik hitungan 3 kali | ................................ |
| 4 | Soal 01: ambil JSONPlaceholder atau catat kegagalan internet | ................................ |
| 5 | Soal 02: GET otomatis saat halaman dibuka dan tombol Muat ulang | ................................ |
| 6 | Soal 02: Data kosong dan Error HTTP 503; daftar lama dibersihkan | ................................ |
| 7 | Soal 02: Timeout 700 ms, lalu kembali ke Berhasil | ................................ |
| 8 | Soal 02: ganti pilihan saat request berlangsung | ................................ |
| 9 | Soal 02: POST Rina Praktikan, rina@example.com | ................................ |
| 10 | Soal 02: nama kosong/spasi atau email tidak valid | ................................ |

## 4. Kesimpulan

Praktikum menerapkan komunikasi asynchronous tanpa memuat ulang halaman. XMLHttpRequest digunakan untuk membaca teks pengumuman, Fetch API untuk mengambil direktori peserta, dan Axios untuk GET serta POST pada React. Loading, validasi, timeout, pembatalan request, dan error handling membantu aplikasi tetap informatif ketika request berlangsung maupun gagal.

## 5. Catatan pengumpulan

Sertakan screenshot aktual dari browser. Pastikan nama arsip akhir mengikuti format `NIM_Nama_Modul07.zip`.
