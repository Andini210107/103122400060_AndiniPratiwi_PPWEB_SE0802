# LAPORAN PRAKTIKUM

*Disusun untuk memenuhi Tugas Laporan Praktikum Mata Kuliah Perancangan dan Pemrograman Web*

![Logo Telkom University](TUP_Vertikal.png)

**Disusun oleh:**

| Nama | NIM |
|---|---|
| Andini Pratiwi | 103122400060 |

**PROGRAM STUDI S1 SOFTWARE ENGINEERING**  
**TELKOM UNIVERSITY PURWOKERTO**  
**2026 / 2027**

---

# LAPORAN PRAKTIKUM 07: AJAX

**Nama:** Andini Pratiwi  
**NIM:** 103122400060  
**Kelas:** SE-08-02  
**Dosen Pengampu:** Arif Amrulloh

## 1. Tujuan Praktikum

Praktikum Modul 07 bertujuan untuk memahami konsep AJAX (Asynchronous JavaScript and XML) serta penerapannya dalam proses komunikasi antara aplikasi web dengan sumber data. Praktikum ini mencakup penggunaan XMLHttpRequest, Fetch API, dan Axios untuk mengambil maupun mengirim data secara asynchronous tanpa harus memuat ulang seluruh halaman.

Selain itu, praktikum ini bertujuan untuk memahami penggunaan React Hooks, yaitu useState dan useEffect, serta menerapkan loading state, validasi formulir, dan penanganan error ketika melakukan komunikasi dengan API.

## 2. Persiapan dan Lingkungan Praktikum

Praktikum dikerjakan menggunakan paket praktikum AJAX yang telah disediakan. Pengembangan dan pengujian dilakukan menggunakan Visual Studio Code, browser Google Chrome, serta Node.js sebagai lingkungan untuk menjalankan server lokal.

Struktur pengerjaan terdiri dari dua proyek utama:

- **Soal 01:** Portal informasi praktikum menggunakan HTML, JavaScript, XMLHttpRequest, dan Fetch API.
- **Soal 02:** Aplikasi registrasi peserta menggunakan React dan Axios.

Server lokal dijalankan melalui file `JALANKAN.bat` dengan alamat akses `http://127.0.0.1:3007/`.

## 3. Soal 01 – Portal Informasi Praktikum

### 3.1 Deskripsi Implementasi

Soal 01 merupakan aplikasi portal informasi praktikum yang terdiri dari fitur pemuatan pengumuman dan direktori peserta. Aplikasi dibuat menggunakan HTML dan JavaScript dengan menerapkan dua metode komunikasi asynchronous, yaitu XMLHttpRequest dan Fetch API.

Pada bagian pengumuman, XMLHttpRequest digunakan untuk mengambil isi file `pengumuman.txt`. Proses permintaan dilakukan secara asynchronous sehingga halaman tidak perlu dimuat ulang. Program memeriksa nilai `readyState` dan status HTTP untuk menentukan apakah permintaan berhasil atau gagal.

Pada bagian direktori peserta, Fetch API digunakan untuk mengambil data dari Mock API lokal maupun JSONPlaceholder. Data yang diterima kemudian ditampilkan maksimal tiga peserta pertama beserta alamat emailnya.

Aplikasi juga menyediakan kolom catatan praktikan, tombol penambahan hitungan, serta informasi waktu pertama halaman dibuka. Fitur-fitur tersebut tetap dapat digunakan ketika proses pengambilan data berlangsung.

### 3.2 Fitur yang Diimplementasikan

1. Memuat pengumuman dari file teks menggunakan XMLHttpRequest.
2. Mengambil data peserta menggunakan Fetch API.
3. Menyediakan pilihan sumber data Mock lokal dan JSONPlaceholder.
4. Menampilkan maksimal tiga peserta beserta emailnya.
5. Menampilkan status loading selama proses permintaan data.
6. Menampilkan pesan error apabila terjadi kegagalan HTTP atau gangguan jaringan.
7. Menyediakan fitur catatan, penghitung aktivitas, dan waktu awal halaman dibuka.

### 3.3 Hasil Pengujian Soal 01

| No. | Pengujian | Hasil |
|---|---|---|
| 1 | Memuat pengumuman menggunakan XMLHttpRequest | Berhasil menampilkan isi pengumuman |
| 2 | Mengakses file pengumuman yang tidak ditemukan | Menampilkan pesan HTTP 404 |
| 3 | Mengambil data dari Mock API lokal | Berhasil menampilkan maksimal tiga peserta |
| 4 | Mengambil data dari JSONPlaceholder | Berhasil menerima dan menampilkan tiga peserta |

### 3.4 Dokumentasi Soal 01

**Gambar 1.** Tampilan utama portal informasi praktikum.

**Gambar 2.** Pengujian kegagalan pemuatan pengumuman dengan HTTP 404.

**Gambar 3.** Pengujian pengambilan data peserta dari JSONPlaceholder.

## 4. Soal 02 – Aplikasi Registrasi Peserta React

### 4.1 Deskripsi Implementasi

Soal 02 merupakan aplikasi registrasi peserta yang dikembangkan menggunakan React dan Axios. Aplikasi memiliki fitur untuk mengambil daftar peserta dari API serta mengirimkan data pendaftaran melalui formulir.

Pengambilan data peserta dilakukan menggunakan `axios.get()`, sedangkan pengiriman data pendaftaran dilakukan menggunakan `axios.post()`. Pengelolaan kondisi aplikasi menggunakan React Hooks, yaitu `useState` dan `useEffect`.

Hook `useState` digunakan untuk mengelola data peserta, status loading, pesan error, input formulir, dan hasil pengiriman. Sementara itu, `useEffect` digunakan untuk menjalankan permintaan GET secara otomatis ketika halaman dibuka maupun ketika skenario pengujian berubah.

Aplikasi juga menerapkan penanganan error, pembatalan request ketika diperlukan, validasi input nama dan email, serta penampilan hasil respons POST secara terpisah dari daftar peserta.

### 4.2 Fitur yang Diimplementasikan

1. Mengambil data peserta secara otomatis ketika halaman dibuka.
2. Menyediakan tombol untuk memuat ulang data peserta.
3. Menyediakan empat skenario GET, yaitu Berhasil, Data kosong, Error HTTP, dan Timeout.
4. Menampilkan status loading selama proses pengambilan data.
5. Menampilkan pesan sesuai hasil permintaan API.
6. Menyediakan formulir pendaftaran dengan input nama dan email.
7. Melakukan validasi nama dan format email sebelum pengiriman.
8. Mengirim data pendaftaran menggunakan Axios POST.
9. Menampilkan status HTTP dan detail respons hasil pendaftaran.

### 4.3 Hasil Pengujian Soal 02

| No. | Pengujian | Hasil |
|---|---|---|
| 1 | GET dengan skenario Berhasil | Berhasil menampilkan tiga peserta |
| 2 | GET dengan skenario Data kosong | Menampilkan kondisi data kosong |
| 3 | GET dengan skenario Error HTTP | Menampilkan kegagalan HTTP 503 |
| 4 | GET dengan skenario Timeout | Menampilkan pesan timeout |
| 5 | POST pendaftaran peserta | Menampilkan respons pengiriman dengan status HTTP 201 |

### 4.4 Dokumentasi Soal 02

**Gambar 4.** Tampilan aplikasi React dengan pengambilan data peserta berhasil.

**Gambar 5.** Pengujian skenario GET dengan kondisi data kosong.

**Gambar 6.** Pengujian skenario GET dengan HTTP Error 503.

**Gambar 7.** Pengujian skenario GET dengan kondisi timeout.

**Gambar 8.** Pengujian pengiriman data pendaftaran menggunakan Axios POST.

## 5. Hasil dan Pembahasan

Berdasarkan pengerjaan praktikum, penggunaan AJAX memungkinkan aplikasi web melakukan komunikasi dengan sumber data secara asynchronous tanpa perlu memuat ulang seluruh halaman.

Pada Soal 01, XMLHttpRequest berhasil digunakan untuk mengambil isi file pengumuman, sedangkan Fetch API digunakan untuk mengambil data peserta dari API lokal dan eksternal. Penanganan status HTTP juga diterapkan agar aplikasi dapat memberikan informasi ketika terjadi kegagalan permintaan.

Pada Soal 02, Axios digunakan untuk menjalankan proses GET dan POST. Penggunaan React Hooks membantu mengelola perubahan data dan kondisi aplikasi. Pengujian dengan beberapa skenario menunjukkan bagaimana aplikasi menangani data berhasil, data kosong, kegagalan HTTP, dan timeout.

Melalui kedua proyek tersebut, praktikum memberikan pemahaman mengenai proses komunikasi asynchronous, pengelolaan respons API, validasi data, serta penanganan kondisi ketika permintaan tidak berjalan sesuai harapan.

## 6. Kesimpulan

Berdasarkan praktikum Modul 07, dapat disimpulkan bahwa AJAX merupakan salah satu konsep penting dalam pengembangan aplikasi web karena memungkinkan pertukaran data tanpa harus melakukan pemuatan ulang halaman secara keseluruhan.

Penggunaan XMLHttpRequest dan Fetch API memberikan pemahaman mengenai pengambilan data menggunakan JavaScript, sedangkan Axios mempermudah proses komunikasi API pada aplikasi React. Selain itu, penerapan useState, useEffect, validasi formulir, loading state, dan penanganan error membantu membuat aplikasi lebih interaktif dan mampu menangani berbagai kondisi permintaan data.

Dengan menyelesaikan praktikum ini, mahasiswa memperoleh pengalaman dalam menerapkan komunikasi asynchronous melalui API serta memahami proses pengambilan dan pengiriman data pada aplikasi web.

## 7. Program dan Kode Sumber

Kode sumber kedua proyek praktikum tersedia pada direktori berikut:

- [Soal 01 – Portal Informasi Praktikum](Paket_Praktikum_AJAX/latihan-praktikan/soal-01)
- [Soal 02 – Aplikasi Registrasi Peserta React](Paket_Praktikum_AJAX/latihan-praktikan/soal-02)

Dokumentasi hasil pengujian tersedia pada folder `screenshot` di dalam direktori `Paket_Praktikum_AJAX`.