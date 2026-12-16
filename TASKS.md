# TASKS.md — Execution Roadmap & Priority Checklist

Dokumen ini memandu urutan pengerjaan proyek **Y2K Metallic Portfolio & Temporary Photobooth Web App**. 
**Instruksi untuk AI:** Kerjakan setiap fase secara berurutan. Selesaikan dan verifikasi seluruh *checklist* pada satu fase sebelum berpindah ke fase berikutnya. Patuhi seluruh aturan di `PRD.md`, `DESIGN.md`, dan `TECH_STACK.md`.

---

## Fase 1: Setup Proyek, Database & Design System Foundation (Prioritas 0 — Fondasi)
*Tujuan: Menyiapkan kerangka Laravel 13, skema MySQL, serta token desain Y2K Metallic.*

- [ ] **1.1 Inisialisasi Laravel 13 & Dependensi**
  - Pastikan proyek berjalan dengan PHP 8.3+, Laravel 13, Livewire, Tailwind CSS v4, dan Vite.
  - Jalankan `php artisan storage:link` untuk mengekspos direktori `storage/app/public`.
  - Buat folder penyimpanan sementara `storage/app/public/strips` (tambahkan `.gitignore` agar file hasil tidak ter-commit).
- [ ] **1.2 Konfigurasi Database MySQL & Seeder**
  - Buat migration dan model `Project` sesuai skema di `TECH_STACK.md` §4.1.
  - Buat migration dan model `TemporaryStrip` (dengan UUID primary key) sesuai skema di `TECH_STACK.md` §4.2.
  - Buat `ProjectSeeder` berisi 4–6 data dummy proyek GitHub realistis milik **Akbar Fajar Riyadi** (lengkap dengan `tech_stack` JSON, `primary_language`, `stars_count`, dan `repo_url`).
- [ ] **1.3 Setup Design Tokens & Metallic CSS (`DESIGN.md` §2)**
  - Konfigurasi Google Fonts (`Michroma`, `Inter`, `JetBrains Mono`) di `resources/views/components/layouts/app.blade.php`.
  - Daftarkan seluruh color tokens (`--color-obsidian-800`, `--color-chrome-100`, `--color-cyber-blue`, dll.) di `resources/css/app.css`.
  - Buat `resources/css/metallic.css` yang berisi utility class untuk: `.metallic-bevel`, `.specular-highlight`, `.metallic-panel`, `.glass-chrome`, dan aturan wajib `@media (prefers-reduced-motion: reduce)`.

---

## Fase 2: Portfolio Hero & 3D GitHub Carousel (Prioritas 1 & 2 — Nilai Inti)
*Tujuan: Membangun halaman utama dan pameran proyek interaktif untuk persona Recruiter/Tech Lead.*

- [ ] **2.1 Layout Utama & Hero Section (`PRD.md` §3.1)**
  - Buat `welcome.blade.php` dengan palet deep obsidian (`#15161A` / `#0A0A0C`) dan aturan kontras teks (`DESIGN.md` §2.1).
  - Tampilkan identitas **Akbar Fajar Riyadi — Full-Stack Web Developer & Digital Craftsman**, status ketersediaan beraksen `cyber-lime`, serta tombol CTA navigasi cepat ke Proyek dan Photobooth.
- [ ] **2.2 Komponen Livewire `PortfolioCarousel` (`PRD.md` §3.2 & `DESIGN.md` §4)**
  - Buat `app/Livewire/PortfolioCarousel.php` untuk mengambil data `Project` yang aktif berdasarkan `sort_order`.
  - Bangun tampilan CSS 3D Coverflow (`perspective`, `rotateY`, `scale(0.85)`) di `portfolio-carousel.blade.php` menggunakan Alpine.js untuk mengelola *active index*.
  - Tambahkan navigasi lengkap: tombol panah kiri/kanan, *touch swipe gesture* untuk mobile, indikator dot/stepper, dan navigasi keyboard (`ArrowLeft`, `ArrowRight`).
  - Terapkan penyederhanaan swipe horizontal 1 kartu penuh pada breakpoint mobile (`<640px`).
- [ ] **2.3 Hover Repo Link Reveal & Fallback Aksesibilitas (`PRD.md` §3.3 & `DESIGN.md` §4.3)**
  - Tambahkan efek *specular shift* (pantulan cahaya mengikuti kursor) saat hover kartu proyek di desktop.
  - Tampilkan overlay tombol **"Lihat Repository →"** saat hover di desktop (`fade-in 150ms`) tanpa menutupi judul proyek.
  - Pastikan tombol **"Lihat Repository"** selalu tampil permanen (non-hover) pada breakpoint mobile/tablet (`≤1024px`) dan dapat difokuskan via `Tab` + `Enter` dengan outline `cyber-blue` 2px (`target="_blank" rel="noopener noreferrer"`).

---

## Fase 3: Photobooth Capture Flow (Prioritas 3 — Eksplorasi Playful)
*Tujuan: Membangun alur akses kamera browser, hitung mundur, dan pengambilan frame.*

- [ ] **3.1 Komponen Livewire `PhotoboothStudio` & Layar Izin Kamera (`PRD.md` §3.4)**
  - Buat komponen `app/Livewire/PhotoboothStudio.php` dan view `photobooth-studio.blade.php`.
  - Bangun **Layar 1 (Izin Kamera)**: tampilkan ilustrasi kamera chrome, penjelasan bahwa kamera diproses secara lokal di browser, serta **notice retensi 24 jam pertama** (inline banner halus, bukan modal blocking, sesuai `DESIGN.md` §6.3).
  - Tambahkan state fallback informatif jika izin kamera ditolak atau perangkat tidak memiliki kamera (tombol "Coba Lagi" dan panduan singkat mengaktifkan izin browser).
- [ ] **3.2 Live Preview, Hitung Mundur & Retake (`DESIGN.md` §5.1)**
  - Buat `resources/js/photobooth-canvas.js` menggunakan `navigator.mediaDevices.getUserMedia`.
  - Bangun **Layar 2 (Live Preview)**: tampilkan video stream kamera (mirrored secara natural) + overlay hitung mundur **3 - 2 - 1** menggunakan font `Michroma` dan ring chrome berdenyut.
  - Bangun **Layar 3 (Hasil per Frame)**: tangkap frame ke Canvas sementara, tampilkan pratinjau dengan tombol **"Retake"** dan **"Lanjut"** hingga seluruh frame (3 atau 4) terpenuhi.
  - Umumkan status kamera/hitung mundur ke pembaca layar melalui atribut `aria-live="polite"`.

---

## Fase 4: Strip Model Selector & High-Res Export (Prioritas 4 — Kustomisasi & Unduh)
*Tujuan: Memungkinkan pengguna memilih template Y2K dan merender photo strip resolusi tinggi.*

- [ ] **4.1 Pemilih Model Template Strip (`PRD.md` §3.5 & `DESIGN.md` §5.2)**
  - Bangun **Layar 4 (Template Selector)** dengan kontrol Alpine.js:
    - Pilihan jumlah frame: **3 Frame** atau **4 Frame**.
    - Pilihan gaya bingkai (minimal 3 varian): *Chrome Classic*, *Liquid Metal*, dan *Obsidian Glow*.
    - Pilihan warna aksen: `cyber-blue`, `cyber-violet`, atau netral `chrome`.
    - Input teks caption opsional (maksimal 24 karakter, font `JetBrains Mono`).
  - Tampilkan **live preview** photo strip yang diperbarui secara real-time saat pengguna mengubah opsi di atas.
- [ ] **4.2 Render HTML5 Canvas & Proses Ekspor (`DESIGN.md` §5.3)**
  - Implementasikan fungsi compositing di `photobooth-canvas.js` untuk menggabungkan foto, padding internal konsisten, bingkai metalik terpilih, dan caption ke dalam `<canvas>` resolusi tinggi (lebar `1200px`, rasio vertikal 1:3).
  - Kirim hasil gambar PNG dari client ke method `saveTemporaryStrip()` di Livewire `PhotoboothStudio` (dengan validasi format `image/png` dan ukuran maks. `5MB`).
  - Simpan file ke `storage/app/public/strips/photobooth-strip-YYYYMMDD-HHMM.png` dan catat ke tabel `temporary_strips`.
- [ ] **4.3 Layar Pratinjau Akhir & Notice Retensi Utama (`DESIGN.md` §6.3)**
  - Bangun **Layar 5 (Pratinjau & Ekspor)**: tampilkan gambar strip final, badge chrome-pill berikon jam (**notice retensi 24 jam kedua** yang menonjol tepat di atas tombol unduh), dan tombol **"Unduh Strip"** dengan atribut `download`.

---

## Fase 5: Kebijakan Retensi 24 Jam & Auto-Deletion (Prioritas 5 — Privasi Wajib)
*Tujuan: Memastikan penghapusan otomatis file berjalan akurat sebelum rilis publik (`PRD.md` §4 & §6.2).*

- [ ] **5.1 Artisan Command Pembersihan Otomatis**
  - Buat command `app/Console/Commands/PruneExpiredStrips.php` (`php artisan strips:prune-expired`).
  - Query seluruh record `TemporaryStrip` di mana `expires_at <= now()`.
  - Hapus file fisik dari disk `public` menggunakan `Storage::disk('public')->delete(...)`, lalu hapus record dari MySQL.
  - Catat log jumlah file yang berhasil dihapus.
- [ ] **5.2 Konfigurasi Laravel Scheduler**
  - Daftarkan `Schedule::command('strips:prune-expired')->hourly();` di dalam `routes/console.php`.

---

## Fase 6: Ornamen Interaktif Y2K & Quality Assurance (Prioritas 6 — Polish & Audit)
*Tujuan: Menyempurnakan estetika Y2K tanpa mengorbankan performa dan aksesibilitas.*

- [ ] **6.1 Komponen Ornamen SVG & Parallax (`DESIGN.md` §3)**
  - Buat `resources/views/components/y2k-ornaments.blade.php` berisi SVG inline ringan (bintang chrome 4/8 sudut, wireframe sphere, chrome ring, shard metalik) dengan class wajib `pointer-events-none`.
  - Batasi jumlah ornamen aktif: maksimal ~12 di desktop dan ~6 di mobile (`<640px`).
  - Buat `resources/js/ornaments.js` menggunakan `requestAnimationFrame` untuk efek parallax pointer (8–16px) dan mikro-rotasi hover (3–6°), serta nonaktifkan otomatis pada mobile dan saat `prefers-reduced-motion: reduce)` aktif.
- [ ] **6.2 Audit Akhir & Pengujian End-to-End**
  - **Uji Alur Recruiter:** Buka halaman → navigasi carousel via klik/swipe/keyboard → buka link repo GitHub di tab baru dalam ≤2 interaksi.
  - **Uji Alur Photobooth:** Tolak izin kamera (cek fallback) → izinkan kamera → ambil 3 & 4 foto → coba retake → ganti semua variasi template & caption → unduh PNG → cek nama file mengandung timestamp.
  - **Uji Auto-Deletion:** Ubah kolom `expires_at` salah satu record di MySQL menjadi waktu lampau, jalankan `php artisan strips:prune-expired`, dan pastikan file fisik di `storage` serta row di database terhapus bersih.
  - **Uji Performa & Kontras:** Pastikan animasi hanya menggunakan `transform`/`opacity` dan teks di atas permukaan chrome terang memakai warna gelap (`#0A0A0C`).
