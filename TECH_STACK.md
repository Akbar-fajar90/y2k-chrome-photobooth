# TECH_STACK.md — Y2K Metallic Portfolio & Temporary Photobooth Web App

Dokumen ini menjadi acuan teknis tunggal bagi AI dan developer. Seluruh implementasi kode **wajib** mematuhi pilihan teknologi, arsitektur, skema database, dan batasan performa di bawah ini, serta merujuk pada `PRD.md` dan `DESIGN.md`.

---

## 1. Core Stack & Versi

* **Backend Framework:** Laravel 13 (PHP 8.3+)
* **Full-Stack Reactivity:** Livewire v3 / v4 (kompatibel Laravel 13) + Alpine.js (bawaan Livewire)
* **Database:** MySQL 8.0+
* **Styling & CSS:** Tailwind CSS v4 (dengan custom CSS tokens untuk permukaan metalik & bevel)
* **Build Tool:** Vite (bawaan Laravel 13)
* **Storage:** Laravel Local/Public Disk (`storage/app/public/strips`) untuk penyimpanan sementara 24 jam

---

## 2. Frontend Libraries (UI Components & Animation)

Pemilihan library dibatasi agar tetap ringan, mendukung akselerasi GPU (`transform`/`opacity`), dan tidak membebani perangkat kelas menengah (`PRD.md` §5.1).

* **UI Primitives & Interactivity:** **Alpine.js** (sudah terintegrasi dengan Livewire). Digunakan untuk state client-side seperti navigasi 3D carousel, hitung mundur kamera (3-2-1), dan live preview pilihan template strip tanpa bolak-balik request ke server.
* **Motion & Micro-Interactions:**
  * **CSS Native 3D Transforms & Keyframes:** Wajib digunakan untuk 3D GitHub Coverflow Carousel (`perspective`, `rotateY`, `translate3d`) dan efek specular highlight (`DESIGN.md` §4.4 — dilarang menggunakan Three.js atau WebGL berat).
  * **Vanilla JS + `requestAnimationFrame` (atau Motion One ringan):** Khusus untuk parallax ornamen Y2K (maks. 8–16px) dan pergeseran highlight spekular saat hover, dengan pengecekan `window.matchMedia('(prefers-reduced-motion: reduce)')`.
* **Icons:** **Lucide Icons** (via Blade components `blade-lucide-icons` atau SVG inline) + **Custom SVG Inline** untuk ornamen Y2K (bintang chrome 4/8 sudut, wireframe sphere, chrome ring).
* **Client-Side Image Processing:** **HTML5 Canvas API & MediaDevices API (`getUserMedia`)** murni (tanpa library pihak ketiga berat) untuk mengambil frame dari webcam dan merender photo strip resolusi tinggi (lebar 1200px) sebelum dikirim ke server atau diunduh langsung.

---

## 3. Arsitektur Aplikasi & Alur Data

### 3.1 Portfolio & 3D GitHub Carousel
* **Sumber Data:** Tabel MySQL `projects` (dikelola via seeder/admin sederhana, bukan live API call setiap page load agar waktu muat instan).
* **Rendering:** Komponen Blade/Livewire me-render daftar proyek ke DOM dengan atribut data. Alpine.js menangani indeks aktif, gesture *swipe* sentuh, tombol panah, serta navigasi keyboard (`ArrowLeft`, `ArrowRight`, `Enter`).

### 3.2 Photobooth & Mekanisme Retensi 24 Jam
Sesuai `PRD.md` §4, alur kerja dibagi menjadi dua tahap (Client-side Capture + Server-side Temporary Storage):
1. **Capture & Compositing (Client-Side):**
   * Browser mengakses kamera via `navigator.mediaDevices.getUserMedia`.
   * Foto per frame dan penggabungan strip (3 atau 4 frame + bingkai Y2K + warna aksen + caption) digambar menggunakan **HTML5 `<canvas>`** di browser pengguna.
2. **Export & Temporary Storage (Server-Side):**
   * Saat pengguna menekan tombol render/ekspor, hasil Base64/Blob PNG dari Canvas dikirim ke komponen Livewire (`PhotoboothExport`).
   * Laravel menyimpan file ke `storage/app/public/strips/photobooth-strip-YYYYMMDD-HHMM-{uuid}.png`.
   * Metadata file (path, nama file, `expires_at = now()->addHours(24)`) dicatat di tabel MySQL `temporary_strips`.
   * Pengguna langsung mendapatkan URL unduhan.
3. **Auto-Deletion Scheduler (Laravel 13 Console):**
   * Sebuah Artisan Command (`strips:prune-expired`) dijalankan setiap jam melalui Laravel Scheduler (`routes/console.php`).
   * Command ini menghapus fisik file dari disk dan menghapus baris data di MySQL di mana `expires_at <= now()`.

---

## 4. Database Schema (MySQL)

Gunakan Laravel Migrations standar untuk membuat dua tabel utama berikut:

### 4.1 Tabel `projects` (Katalog Portofolio)
Menyimpan daftar proyek yang ditampilkan pada 3D GitHub Carousel (`PRD.md` §3.2).

| Kolom | Tipe Data | Keterangan |
|---|---|---|
| `id` | `bigint unsigned` (PK) | Auto-increment |
| `title` | `string(120)` | Nama proyek / repositori |
| `slug` | `string(140)` (Unique) | Identifier unik |
| `summary` | `text` | Ringkasan singkat 1–2 kalimat |
| `repo_url` | `string(255)` | URL lengkap ke repositori GitHub |
| `thumbnail_path` | `string(255)` (Nullable) | Path gambar preview proyek |
| `tech_stack` | `json` | Array teknologi, mis. `["Laravel 13", "Livewire", "MySQL"]` |
| `primary_language` | `string(50)` (Nullable) | Bahasa utama (mis. `PHP`, `TypeScript`) |
| `stars_count` | `unsignedInteger` (Default: 0) | Jumlah stars (opsional) |
| `sort_order` | `unsignedInteger` (Default: 0) | Urutan tampil di carousel |
| `is_featured` | `boolean` (Default: true) | Status tampil di halaman utama |
| `timestamps` | `timestamp` | `created_at` & `updated_at` |

### 4.2 Tabel `temporary_strips` (Pelacakan File 24 Jam)
Menyimpan catatan photo strip sementara untuk proses pembersihan otomatis (`PRD.md` §4.3).

| Kolom | Tipe Data | Keterangan |
|---|---|---|
| `id` | `uuid` (PK) | UUID v4 untuk keamanan URL |
| `file_name` | `string(150)` | Format: `photobooth-strip-YYYYMMDD-HHMM.png` |
| `file_path` | `string(255)` | Path relatif di disk `public` |
| `frame_count` | `unsignedTinyInteger` | `3` atau `4` |
| `frame_style` | `string(50)` | `chrome-classic`, `liquid-metal`, atau `obsidian-glow` |
| `accent_color` | `string(30)` | `cyber-blue`, `cyber-violet`, atau `chrome` |
| `expires_at` | `timestamp` (Indexed) | Waktu kedaluwarsa (`created_at + 24 jam`) |
| `created_at` | `timestamp` | Waktu pembuatan |

---

## 5. Struktur Folder Proyek

Ikuti struktur standar Laravel 13 berikut agar kode tetap modular:

```text
app/
├── Console/Commands/
│   └── PruneExpiredStrips.php      # Command hapus file & record > 24 jam
├── Livewire/
│   ├── PortfolioCarousel.php       # Komponen data 3D carousel proyek
│   └── PhotoboothStudio.php        # Komponen manajemen ekspor & simpan strip sementara
├── Models/
│   ├── Project.php
│   └── TemporaryStrip.php
resources/
├── css/
│   ├── app.css                     # Import Tailwind v4 & CSS variables desain
│   └── metallic.css                # Utility bevel border, specular highlight, noise, 3D carousel
├── js/
│   ├── app.js
│   ├── ornaments.js                # Logic parallax pointer & reduced-motion check
│   └── photobooth-canvas.js        # Logic getUserMedia, countdown, & render HTML5 Canvas
└── views/
    ├── components/
    │   ├── layouts/app.blade.php   # Layout utama dengan font Google (Michroma, Inter, JetBrains Mono)
    │   └── y2k-ornaments.blade.php # Komponen SVG ornamen interaktif
    ├── livewire/
    │   ├── portfolio-carousel.blade.php
    │   └── photobooth-studio.blade.php
    └── welcome.blade.php           # Halaman utama (Hero + Carousel + Section Photobooth)
```

---

## 6. Aturan Teknis & Batasan Ketat untuk AI

1. **Dilarang Menambah Library Berat:** Jangan menginstal jQuery, Bootstrap, GSAP berbayar, atau Three.js. Gunakan Tailwind CSS, Alpine.js, dan CSS 3D Transforms.
2. **Kepatuhan Token Warna & Font (`DESIGN.md` §2):**
   * Daftarkan seluruh hex warna (`--color-obsidian-800`, `--color-cyber-blue`, dll.) ke dalam blok `@theme` di `resources/css/app.css`.
   * Muat font `Michroma` (Display), `Inter` (Body), dan `JetBrains Mono` (Mono).
3. **Aturan Animasi & Aksesibilitas (`DESIGN.md` §3.3):**
   * Semua elemen ornamen wajib memiliki class `pointer-events-none`.
   * Animasi hanya boleh memodifikasi properti `transform` dan `opacity`.
   * Wajib menyertakan media query `@media (prefers-reduced-motion: reduce)` di `metallic.css` untuk mematikan transisi/parallax.
4. **Validasi Upload Strip:** Pada komponen `PhotoboothStudio`, validasi string Base64/file gambar yang masuk agar hanya menerima format `image/png` dengan ukuran maksimal `5MB` untuk mencegah penyalahgunaan storage.
5. **Cron / Scheduler Wajib Terdaftar:** Pastikan perintah `strips:prune-expired` didaftarkan di `routes/console.php` menggunakan `Schedule::command('strips:prune-expired')->hourly();`.
