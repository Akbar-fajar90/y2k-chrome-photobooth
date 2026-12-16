<div align="center">

  # 💿✨ Y2K Chrome Photobooth ✨💿
  
  **Abadikan momen terbaikmu dengan sentuhan nostalgia awal tahun 2000-an, efek krom futuristik, dan filter retro langsung dari browser!**

  [![License: MIT](https://shields.io)](https://opensource.org)
  [![Laravel](https://shields.io)](https://laravel.com)
  [![Vite](https://shields.io)](https://vitejs.dev)
  [![Status](https://shields.io)]()

  [Lihat Demo](#) • [Laporkan Bug](https://github.com) • [Ajukan Fitur](https://github.com)

</div>

---

## 🌟 Tentang Proyek

**Y2K Chrome Photobooth** adalah aplikasi web *photobooth* interaktif yang membawa kembali estetika ikonik era Y2K (*Year 2000*)—lengkap dengan elemen *liquid chrome*, antarmuka retro-futuristik, dan nuansa kamera digital klasik. Dibangun di atas kerangka kerja **Laravel** yang tangguh dan **Vite** untuk pengalaman pengguna yang cepat dan mulus.

> *"Bringing back the 2000s digital camera magic, one snapshot at a time."* 📸

---

## ✨ Fitur Utama

* 🎥 **Live Webcam Capture** – Ambil foto secara langsung menggunakan kamera perangkatmu dengan hitung mundur (*timer*) ala *photobooth* klasik.
* 🪩 **Y2K & Chrome Aesthetics** – Antarmuka bergaya *cyber-Y2K* dengan aksen metalik, *glossy*, dan *retro-futuristic*.
* 🖼️ **Photo Strip & Custom Frames** – Susun hasil jepretan menjadi *photo strip* ikonik dengan berbagai pilihan bingkai (*frame*) dan stiker khas tahun 2000-an.
* 🎨 **Retro Camera Filters** – Tambahkan efek *grain*, *flash* kamera digital lawas, hingga nuansa warna *lo-fi*.
* 💾 **Instant Download & Share** – Unduh hasil foto berkualitas tinggi dalam sekali klik dan bagikan ke media sosial.

*(Catatan: Sesuaikan daftar fitur di atas dengan fitur spesifik yang sudah diimplementasikan pada kode Anda).*

---

## 🛠️ Teknologi yang Digunakan

Berdasarkan struktur repositori, proyek ini dibangun menggunakan:

* **Backend:** [Laravel](https://laravel.com) (PHP)
* **Frontend & Build Tool:** [Vite](https://vitejs.dev), JavaScript, HTML5 / CSS3
* **Database:** MySQL / SQLite (sesuai konfigurasi `.env`)
* **Testing:** PHPUnit

---

## 🚀 Cara Instalasi & Menjalankan Lokal

Ikuti langkah-langkah berikut untuk menjalankan proyek ini di komputer lokal Anda:

### Prasyarat
Pastikan Anda sudah menginstal:
* PHP >= 8.1 & Composer
* Node.js & NPM
* Database (MySQL / PostgreSQL / SQLite)

### Langkah-langkah

1. **Clone repositori ini**
   ```bash
   git clone https://github.com
   cd y2k-chrome-photobooth
   ```

2. **Instal dependensi PHP & JavaScript**
   ```bash
   composer install
   npm install
   ```

3. **Konfigurasi Environment**
   Salin file `.env.example` menjadi `.env` dan buat *application key*:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Konfigurasi Database & Migrasi**
   Sesuaikan pengaturan database di dalam file `.env`, lalu jalankan migrasi:
   ```bash
   php artisan migrate
   ```

5. **Jalankan Server Pengembangan**
   Buka dua terminal terpisah untuk menjalankan Vite dan server Laravel:
   ```bash
   # Terminal 1
   npm run dev

   # Terminal 2
   php artisan serve
   ```

6. **Buka di Browser**
   Akses aplikasi melalui `http://localhost:8000` dan izinkan akses kamera pada browser Anda.

---

## 📂 Struktur Dokumentasi Proyek

Repositori ini juga dilengkapi dengan dokumen perencanaan dan desain internal:
* `PRD.md` – *Product Requirements Document*
* `DESIGN.md` – Panduan desain & estetika UI/UX
* `TECH_STACK.md` – Detail arsitektur dan teknologi
* `TASKS.md` – Daftar tugas dan progres pengembangan

---

## 🤝 Kontribusi

Kontribusi selalu terbuka! Jika Anda memiliki ide fitur baru, perbaikan *bug*, atau tambahan aset stiker/bingkai Y2K:

1. *Fork* repositori ini
2. Buat *branch* fitur baru (`git checkout -b feature/FiturKeren`)
3. *Commit* perubahan Anda (`git commit -m 'Menambahkan fitur keren'`)
4. *Push* ke *branch* tersebut (`git push origin feature/FiturKeren`)
5. Buat **Pull Request**

---

## 📄 Lisensi

Didistribusikan di bawah **Lisensi MIT**. Lihat file `LICENSE` untuk informasi lebih lanjut.

---

<div align="center">
  Dibuat dengan 💖 dan estetika krom oleh <a href="https://github.com/Akbar-fajar90">Akbar-fajar90</a>
</div>
