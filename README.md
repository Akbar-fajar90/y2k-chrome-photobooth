<div align="center">

  <img src="https://unsplash.com" alt="Y2K Chrome Banner" width="100%" style="border-radius: 10px;" />

  <br /><br />

  # Y2K Chrome Photobooth

  **Abadikan momen terbaikmu dengan sentuhan nostalgia awal tahun 2000-an, efek krom futuristik, dan filter retro langsung dari browser.**

  <p>
    <a href="https://opensource.org">
      <img src="https://shields.io" alt="License: MIT" />
    </a>
    <a href="https://laravel.com">
      <img src="https://shields.io" alt="Laravel" />
    </a>
    <a href="https://vitejs.dev">
      <img src="https://shields.io" alt="Vite" />
    </a>
    <img src="https://shields.io" alt="Status" />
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
   git clone https://github.com
   cd y2k-chrome-photobooth
   ```

2. **Instal dependensi PHP dan JavaScript**
   ```bash
   composer install
   npm install
   ```

3. **Konfigurasi Environment**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Migrasi Database**
   Sesuaikan koneksi database pada file `.env`, lalu jalankan perintah:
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

6. **Akses Aplikasi**
   Buka `http://localhost:8000` di browser dan berikan izin akses kamera.

---

## Struktur Dokumentasi

Repositori ini menyertakan dokumentasi teknis dan desain pada direktori utama:
* `PRD.md` — *Product Requirements Document*
* `DESIGN.md` — Panduan desain dan sistem UI/UX
* `TECH_STACK.md` — Detail arsitektur dan teknologi
* `TASKS.md` — Daftar tugas dan progres pengembangan

---

## Kontribusi

Kontribusi sangat diterima untuk pengembangan fitur maupun penambahan aset bingkai baru:

1. *Fork* repositori ini.
2. Buat *branch* fitur baru (`git checkout -b feature/NamaFitur`).
3. *Commit* perubahan Anda (`git commit -m 'Menambahkan fitur baru'`).
4. *Push* ke *branch* tersebut (`git push origin feature/NamaFitur`).
5. Buka **Pull Request**.

---

## Lisensi

Proyek ini dilisensikan di bawah **Lisensi MIT**. Lihat file [LICENSE](LICENSE) untuk detail selengkapnya.

*Banner image via [Unsplash](https://unsplash.com) (Free to use under the Unsplash License).*
