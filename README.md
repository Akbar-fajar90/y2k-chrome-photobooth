<div align="center">

  <img src="https://i.ibb.co.com/rGjcMyfd/Screenshot-2026-12-16-132110.png" alt="Y2K Chrome Banner" width="100%" style="border-radius: 10px;" />

  <br /><br />

  # Y2K Chrome Photobooth

  **Abadikan momen terbaikmu dengan sentuhan nostalgia awal tahun 2000-an, efek krom futuristik, dan filter retro langsung dari browser.**

  <p>
    <a href="https://opensource.org/licenses/MIT">
      <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
    </a>
    <a href="https://laravel.com">
      <img src="https://img.shields.io/badge/Laravel-FF2D20?logo=laravel&logoColor=white" alt="Laravel" />
    </a>
    <a href="https://vitejs.dev">
      <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite" />
    </a>
    <img src="https://img.shields.io/badge/Status-Active-success" alt="Status" />
  </p>

  <p>
    <a href="#cara-instalasi--menjalankan-lokal">Instalasi</a> •
    <a href="https://github.com">Laporkan Bug</a> •
    <a href="https://github.com">Ajukan Fitur</a>
  </p>

</div>

---

## Tentang Proyek

**Y2K Chrome Photobooth** adalah aplikasi web *photobooth* interaktif yang menghadirkan kembali estetika era awal 2000-an—lengkap dengan elemen *liquid chrome*, antarmuka retro-futuristik, dan nuansa kamera digital klasik. Aplikasi ini dibangun di atas kerangka kerja **Laravel** dan **Vite** untuk memastikan performa yang ringan dan responsif di browser.

> *"Bringing back the 2000s digital camera magic, one snapshot at a time."*

---

## Fitur Utama

* **Live Webcam Capture** — Mengambil foto secara langsung melalui kamera perangkat dengan hitung mundur (*timer*) ala *photobooth* klasik.
* **Y2K & Chrome Aesthetics** — Antarmuka bergaya *cyber-Y2K* dengan aksen metalik, *glossy*, dan *retro-futuristic*.
* **Photo Strip & Custom Frames** — Menyusun hasil jepretan menjadi *photo strip* dengan pilihan bingkai (*frame*) dan stiker khas tahun 2000-an.
* **Retro Camera Filters** — Efek *grain*, simulasi *flash* kamera digital lawas, serta pengaturan warna *lo-fi*.
* **Instant Download** — Mengunduh hasil foto beresolusi tinggi dalam sekali klik.

---

## Teknologi yang Digunakan

| Kategori | Teknologi |
| :--- | :--- |
| **Backend** | Laravel (PHP) |
| **Frontend & Bundler** | Vite, JavaScript, HTML5, CSS3 |
| **Database** | MySQL / SQLite |
| **Testing** | PHPUnit |

---

## Cara Instalasi & Menjalankan Lokal

### Prasyarat
Pastikan perangkat Anda telah terinstal:
* PHP >= 8.1 & Composer
* Node.js & NPM
* Database (MySQL / PostgreSQL / SQLite)

### Langkah Instalasi

1. **Clone repositori**
   ```bash
      git clone https://github.com/Akbar-fajar90/y2k-chrome-photobooth.git
   cd y2k-chrome-photobooth
   ```

2. **Instal dependensi PHP & JavaScript**
   ```bash
   composer install
   npm install
   ```

3. **Konfigurasi file environment**
   Salin file `.env.example` menjadi `.env`, lalu sesuaikan pengaturan database Anda:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Jalankan migrasi database**
   ```bash
   php artisan migrate
   ```

5. **Jalankan server pengembangan lokal**
   Buka dua terminal terpisah untuk menjalankan backend Laravel dan aset frontend Vite:
   ```bash
   # Terminal 1: Jalankan server Laravel
   php artisan serve
   ```
   ```bash
   # Terminal 2: Jalankan Vite bundler
   npm run dev
   ```

6. **Akses aplikasi**
   Buka browser dan kunjungi `http://127.0.0.1:8000`. Pastikan Anda memberikan izin akses kamera (*Camera Permission*) saat diminta oleh browser.

---

## Cara Penggunaan

1. **Izinkan Akses Kamera** — Klik *Allow* saat browser meminta izin menggunakan webcam.
2. **Pilih Gaya & Filter** — Tentukan layout *photo strip* (misal: 3 atau 4 frame), efek filter Y2K, dan durasi *timer*.
3. **Mulai Berpose** — Tekan tombol **Capture** dan bersiaplah sebelum hitungan mundur berakhir.
4. **Kustomisasi & Unduh** — Tambahkan stiker atau teks retro setelah semua foto terambil, lalu klik **Download** untuk menyimpan hasilnya ke perangkat.

---

## Kontribusi

Kontribusi sangat terbuka untuk pengembangan fitur baru maupun perbaikan *bug*!

1. *Fork* repositori ini.
2. Buat *branch* fitur baru (`git checkout -b fitur/NamaFitur`).
3. *Commit* perubahan Anda (`git commit -m 'Menambahkan fitur X'`).
4. *Push* ke *branch* tersebut (`git push origin fitur/NamaFitur`).
5. Buat *Pull Request* baru.

---

## Lisensi

Proyek ini didistribusikan di bawah lisensi **MIT**. Lihat file `LICENSE` atau kunjungi halaman [MIT License](https://opensource.org/licenses/MIT) untuk informasi lebih lanjut.

   ```bash
   git clone https://github.com/Akbar-fajar90/y2k-chrome-photobooth.git
   cd y2k-chrome-photobooth
