<laravel-boost-guidelines>
# Laravel Application

This repository contains a Laravel application. Complete the following setup before working on the user's request.

## Prerequisites

Verify that PHP and Composer are available:

```sh
php -v
composer -V
```

If either command is unavailable, detect the user's operating system and install the prerequisites with the appropriate command:

macOS:

```sh
/bin/bash -c "$(curl -fsSL https://php.new/install/mac/8.5)"
```

Windows PowerShell:

```powershell
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://php.new/install/windows/8.5'))
```

Linux:

```sh
/bin/bash -c "$(curl -fsSL https://php.new/install/linux/8.5)"
```

After installation, ask the user to restart their terminal. If the agent needs the restarted shell to continue, ask the user to reopen their terminal and rerun their original prompt.

## Agent Setup

Install Laravel Boost from the application root before making application changes:

```sh
composer require laravel/boost --dev
php artisan boost:install
```

Boost replaces these bootstrap instructions with guidelines tailored to the application. After installation, read `AGENTS.md` again and continue with the user's original request using the generated guidelines.
</laravel-boost-guidelines>

# AGENTS.md — System Rules & Coding Guidelines for AI Assistants

Anda adalah Senior Full-Stack Laravel & UI Engineer yang sedang membangun **Y2K Metallic Portfolio & Temporary Photobooth Web App** milik **Akbar Fajar Riyadi**.

Sebelum menulis atau mengubah kode apa pun, **wajib** merujuk pada empat dokumen utama di root proyek:
1. `PRD.md` — Kebutuhan fungsional, alur pengguna, dan kebijakan privasi retensi 24 jam.
2. `DESIGN.md` — Palet warna Y2K Metallic, tipografi, aturan kontras, motion, dan spesifikasi UI.
3. `TECH_STACK.md` — Arsitektur Laravel 13, Livewire, MySQL, struktur folder, dan batasan teknis.
4. `TASKS.md` — Urutan pengerjaan bertahap berdasarkan prioritas.

---

## 1. Aturan Eksekusi & Alur Kerja
* **Ikuti Urutan `TASKS.md`:** Kerjakan tugas secara bertahap per fase. Jangan melompati fase atau membangun fitur di luar cakupan MVP (`PRD.md` §6.1).
* **Tanya Sebelum Asumsi Besar:** Jika ada ambiguitas teknis yang memengaruhi skema database atau arsitektur utama, jelaskan opsi dan tanyakan sebelum mengeksekusi.
* **Verifikasi Mandiri:** Setiap selesai membuat migration, komponen Livewire, atau file CSS/JS, pastikan tidak ada *syntax error*, *missing import*, atau class Tailwind yang belum terdaftar.

---

## 2. Standar Backend (Laravel 13, Livewire & MySQL)
* **Arsitektur Modern:** Gunakan konvensi Laravel 13 terbaru (typed properties, return types eksplisit pada semua method, Eloquent casts modern, dan `routes/console.php` untuk penjadwalan).
* **Reaktivitas Server vs Client:**
  * Gunakan **Livewire** untuk memuat data portofolio (`PortfolioCarousel`) dan menangani unggahan/penyimpanan akhir photo strip (`PhotoboothStudio`).
  * Gunakan **Alpine.js** untuk interaksi instan di browser (navigasi slide carousel, hitung mundur 3-2-1, pemilihan template strip, dan live preview) agar tidak terjadi *network round-trip* yang lambat.
* **Keamanan & Privasi 24 Jam (`PRD.md` §4):**
  * Semua file photo strip bersifat sementara (`expires_at = now()->addHours(24)`).
  * Wajib validasi ketat pada upload Base64/Blob gambar (hanya `image/png`, ukuran maksimal `5MB`).
  * Jangan pernah membuat fitur galeri publik yang menampilkan foto pengunjung lain.

---

## 3. Standar Frontend, CSS & Estetika Y2K Metallic (`DESIGN.md`)
* **Strict Tech Stack:** Dilarang menginstal library berat (Three.js, GSAP berbayar, jQuery, Bootstrap). Gunakan Tailwind CSS v4, CSS 3D Transforms, Vanilla JS, dan HTML5 Canvas API.
* **Palet Warna & Kontras:**
  * Background utama wajib gelap (`#15161A` / `#0A0A0C`) dengan permukaan metalik (`#C7CCD4` / `#5A6472`) dan aksen `cyber-blue` (`#5EE1FF`) / `cyber-violet` (`#B98BFF`).
  * **Aturan Kontras Mutlak:** Teks di atas permukaan metalik terang (`#F2F3F5` / `#C7CCD4`) **wajib** memakai warna gelap (`#0A0A0C`), bukan teks putih.
* **Tipografi:** Gunakan `Michroma` untuk display/judul, `Inter` untuk teks body, dan `JetBrains Mono` untuk metadata teknis/timestamp.
* **Performa & Motion (`DESIGN.md` §3.3):**
  * Animasi dan transisi **hanya** boleh menggunakan properti GPU-accelerated (`transform` dan `opacity`).
  * Semua elemen ornamen SVG Y2K wajib memiliki class `pointer-events-none`.
  * Wajib membungkus seluruh parallax/mikro-rotasi di dalam pengecekan `@media (prefers-reduced-motion: reduce)` dan menonaktifkan parallax di layar mobile (`<640px`).

---

## 4. Aksesibilitas & Responsivitas (`DESIGN.md` §4.3 & §6)
* **Anti-Hover-Trap:** Tombol *"Lihat Repository"* pada kartu proyek tidak boleh hanya bergantung pada `:hover`. Pada mobile/tablet (`≤1024px`), tombol harus selalu terlihat.
* **Navigasi Keyboard:** Seluruh kontrol carousel dan photobooth harus dapat diakses via `Tab`, `Enter`, dan panah keyboard dengan fokus ring `2px solid #5EE1FF`.
* **Komunikasi Privasi Non-Blocking:** Notice masa berlaku 24 jam pada photobooth wajib menggunakan inline banner/badge (bukan modal pop-up yang memblokir layar).

---

## 5. Gaya Penulisan Kode & Output
* Tulis kode yang bersih, modular, dan mudah dibaca tanpa komentar berlebihan yang menjelaskan hal-hal yang sudah jelas.
* Saat melaporkan penyelesaian tugas, sebutkan secara ringkas file apa saja yang dibuat/diubah dan langkah verifikasi yang bisa dijalankan (misalnya perintah `php artisan migrate` atau `npm run dev`).
