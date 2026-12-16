# PRD.md — Y2K Metallic Portfolio & Temporary Photobooth Web App

## 1. Product Vision, Objectives & Target Users

### 1.1 Visi Produk

Membangun website portofolio pribadi dengan estetika **Y2K Metallic** yang menggabungkan dua pengalaman utama: (1) pameran proyek GitHub interaktif dalam bentuk 3D carousel, dan (2) fitur **photobooth berbasis browser** dengan ekspor photo strip yang file-nya otomatis terhapus setelah 24 jam. Produk ini berfungsi ganda sebagai etalase kredibilitas teknis sekaligus ruang interaktif yang mengundang eksplorasi.

### 1.2 Tujuan Produk

- Menampilkan katalog proyek GitHub dengan cara yang lebih berkesan dibanding daftar statis konvensional.
- Memberikan pengalaman interaktif ringan (photobooth) yang memperkuat kesan kreatif dan playful dari developer tanpa mengorbankan kredibilitas profesional.
- Menjamin privasi pengunjung melalui kebijakan penyimpanan sementara (24 jam) yang dikomunikasikan secara transparan.

### 1.3 Target Pengguna

| Persona | Kebutuhan Utama | Metrik Keberhasilan bagi Persona |
|---|---|---|
| **Recruiter / Tech Lead / Client** | Menilai kualitas teknis, kreativitas visual, dan kredibilitas developer melalui katalog proyek GitHub dan pengalaman antarmuka | Dapat menjangkau repo GitHub proyek dalam ≤2 interaksi dari halaman utama |
| **Visitor / Peer / Creator** | Mengeksplorasi antarmuka interaktif, mencoba photobooth, mengunduh photo strip, berinteraksi dengan elemen visual Y2K | Berhasil menyelesaikan alur photobooth (ambil foto → pilih template → unduh) tanpa kebingungan |

---

## 2. UX Research Insights, Key User Journeys & Edge Cases

### 2.1 Key User Journeys

1. **Discovery & Immersi Visual** — Pengunjung membuka portofolio, merasakan nuansa Y2K metallic sejak hero section, dan menavigasi 3D carousel proyek GitHub menggunakan swipe/klik/keyboard.
2. **Evaluasi Teknis** — Pengunjung hover (atau fokus via keyboard) pada kartu proyek untuk melihat ringkasan, tech stack, lalu membuka link repositori GitHub terkait di tab baru.
3. **Eksplorasi Playful** — Pengunjung masuk ke fitur photobooth, memberi izin kamera, mengambil foto dengan hitung mundur, memilih model/template photo strip, dan mengekspor hasil akhirnya.
4. **Kesadaran Privasi** — Di titik ekspor (dan sekali di awal alur photobooth), pengunjung memahami bahwa file bersifat sementara dan akan terhapus otomatis setelah 24 jam, sehingga terdorong mengunduh segera.

### 2.2 Insight Riset UX

- Hover sebagai satu-satunya jalur ke link repo **tidak inklusif** untuk pengguna touch/keyboard — maka dibutuhkan fallback tombol yang selalu terlihat pada mobile dan selalu dapat diakses via keyboard di semua breakpoint (lihat `DESIGN.md` §4.3).
- Permintaan izin kamera adalah titik gesekan tertinggi dalam alur photobooth — copy penjelasan sebelum prompt native browser perlu menegaskan bahwa pemrosesan terjadi secara lokal untuk menurunkan keraguan.
- Kebijakan retensi 24 jam berisiko diabaikan jika hanya disampaikan di satu titik di awal alur — maka notice ditempatkan dua kali: sekali di awal (ringan, informatif) dan sekali tepat di titik ekspor (lebih menonjol, berdampingan dengan tombol unduh).
- Ornamen interaktif Y2K berisiko mengganggu performa dan aksesibilitas klik jika tidak dibatasi — maka ornamen harus bersifat `pointer-events: none` dan dibatasi jumlahnya pada layar kecil.

### 2.3 Edge Cases & Mitigasi

| Edge Case | Mitigasi Produk |
|---|---|
| Izin kamera ditolak atau perangkat tidak memiliki kamera | Tampilkan state fallback dengan pesan jelas ("Kamera tidak tersedia/ditolak") dan tombol "Coba Lagi" / tautan bantuan cara mengaktifkan izin kamera di browser; fitur lain di situs tetap dapat diakses normal |
| Hover sulit dilakukan di layar sentuh/mobile atau navigasi keyboard | Tombol akses link repo selalu tampil (non-hover-dependent) di breakpoint mobile/tablet; seluruh carousel dan kartu dapat dioperasikan penuh via keyboard |
| Kekhawatiran privasi terkait foto yang diproses/disimpan | Komunikasikan eksplisit bahwa pemrosesan capture terjadi di browser pengguna, dan file hasil akhir bersifat sementara dengan jangka waktu hapus otomatis yang jelas (24 jam) |
| Kinerja 3D carousel dan ornamen hover pada perangkat menengah/layar kecil | Gunakan animasi berbasis GPU (`transform`/`opacity`) saja, batasi jumlah ornamen aktif, sediakan mode reduced-motion, dan sederhanakan carousel 3D menjadi swipe horizontal pada mobile |

---

## 3. Functional Requirements (Portfolio, 3D GitHub Carousel, Hover Repo Link, Photobooth & Strip Models)

### 3.1 Portfolio — Umum

- **FR-1.1** Sistem menampilkan halaman utama dengan hero section bertema Y2K Metallic yang memuat nama, peran (Full-Stack Web Developer & Digital Craftsman), dan ornamen interaktif.
- **FR-1.2** Sistem menampilkan ornamen Y2K yang merespons pergerakan pointer (parallax/mikro-rotasi) sesuai spesifikasi di `DESIGN.md` §3, dengan fallback statis saat `prefers-reduced-motion` aktif.

### 3.2 3D GitHub Carousel

- **FR-2.1** Sistem menampilkan daftar proyek GitHub dalam bentuk 3D carousel (coverflow-style) yang dapat dinavigasi via klik panah, swipe (touch), dan keyboard (`←`/`→`).
- **FR-2.2** Setiap kartu proyek menampilkan minimal: nama repo, ringkasan singkat, dan tech stack; metadata bahasa utama/jumlah stars ditampilkan apabila data tersedia dari sumber data proyek.
- **FR-2.3** Sistem menyediakan indikator posisi (dot/stepper) agar pengguna mengetahui jumlah total proyek dan posisi saat ini dalam carousel.

### 3.3 Hover Repo Link Reveal

- **FR-3.1** Saat kursor hover pada kartu proyek (desktop), sistem menampilkan overlay dengan tombol akses langsung ke link repositori GitHub proyek tersebut.
- **FR-3.2** Pada breakpoint mobile/tablet, atau saat navigasi keyboard, tombol akses repo ditampilkan secara persisten (tidak bergantung pada hover) agar tetap dapat diakses oleh seluruh pengguna.
- **FR-3.3** Klik/tap pada tombol repo membuka link GitHub di tab baru tanpa meninggalkan halaman portofolio pengguna.

### 3.4 Photobooth — Capture Flow

- **FR-4.1** Sistem meminta izin akses kamera pengguna dengan copy penjelasan sebelum memicu prompt native browser.
- **FR-4.2** Sistem menampilkan hitung mundur visual (mis. 3-2-1) sebelum pengambilan gambar otomatis per frame.
- **FR-4.3** Setelah setiap pengambilan gambar, sistem menampilkan pratinjau hasil dengan opsi "Retake" (ambil ulang) dan "Lanjut".
- **FR-4.4** Sistem menangani skenario izin kamera ditolak/tidak tersedia dengan state fallback yang informatif (lihat §2.3).

### 3.5 Strip Model Selector & Export

- **FR-5.1** Sistem menyediakan pilihan jumlah frame per strip (3 atau 4 frame, preset tetap).
- **FR-5.2** Sistem menyediakan minimal 3 varian bingkai (frame style) sesuai `DESIGN.md` §5.2, serta pilihan warna aksen.
- **FR-5.3** Sistem menyediakan input caption/label opsional dengan batas karakter.
- **FR-5.4** Sistem menampilkan pratinjau photo strip secara real-time saat pengguna mengganti pilihan template, sebelum proses render akhir.
- **FR-5.5** Sistem menghasilkan output photo strip sebagai file gambar resolusi tinggi yang dapat diunduh langsung oleh pengguna (lihat spesifikasi teknis di `DESIGN.md` §5.3).

---

## 4. Data Lifecycle & 24-Hour Auto-Deletion Policy (Temporary Storage & Privacy)

### 4.1 Prinsip Umum

Seluruh data gambar yang dihasilkan dari fitur photobooth (foto mentah per frame maupun photo strip hasil akhir) bersifat **sementara** dan **tidak dipertahankan secara permanen** oleh sistem.

### 4.2 Siklus Hidup Data

| Tahap | Perilaku Data |
|---|---|
| Capture (pengambilan foto per frame) | Data gambar diproses untuk kebutuhan pratinjau dan penyusunan strip; diperlakukan sebagai data sementara sejak awal |
| Penyusunan & Ekspor Strip | File photo strip final dibuat tersedia untuk diunduh pengguna |
| Pasca-ekspor (0–24 jam) | File hasil (jika disimpan sementara di storage/server untuk keperluan unduh ulang dalam sesi yang sama) tetap berstatus temporary |
| Setelah 24 jam | Seluruh file gambar hasil photobooth/strip **dijadwalkan terhapus otomatis** tanpa perlu tindakan manual dari pengguna |

### 4.3 Kebijakan Retensi 24 Jam

- **DR-1** Sistem menjadwalkan penghapusan otomatis seluruh file gambar hasil photobooth/strip paling lambat 24 jam setelah file dibuat.
- **DR-2** Sistem tidak menyediakan mekanisme pemulihan (recovery) file setelah batas waktu 24 jam terlampaui.
- **DR-3** Informasi masa berlaku 24 jam disampaikan kepada pengguna secara transparan di dua titik dalam alur (lihat `DESIGN.md` §6.3): saat awal masuk fitur photobooth, dan secara lebih menonjol saat layar pratinjau & ekspor, berdampingan dengan tombol unduh.
- **DR-4** Nama file unduhan mencantumkan timestamp pembuatan agar pengguna dapat mengenali usia file relatif terhadap batas retensi.

### 4.4 Catatan Privasi

- Proses capture foto diupayakan berlangsung di sisi klien/browser pengguna sejauh arsitektur implementasi memungkinkan, guna meminimalkan jejak data di sisi server.
- Tidak ada fitur berbagi otomatis (auto-share) ke platform lain; pengguna secara eksplisit memutuskan untuk mengunduh hasil strip-nya sendiri.
- Kebijakan retensi ini berlaku sebagai batas maksimum; implementasi dapat memilih untuk tidak menyimpan file di server sama sekali (proses penuh di sisi klien), selama janji "terhapus dalam ≤24 jam" tetap terpenuhi atau terlampaui secara lebih ketat (lebih cepat dihapus = tetap memenuhi kebijakan).

---

## 5. Non-Functional Requirements (Performance, Responsiveness, Browser/Device Support, Privacy)

### 5.1 Performa

- **NFR-1.1** Animasi ornamen interaktif dan transisi carousel hanya menggunakan properti CSS `transform` dan `opacity` (GPU-accelerated) untuk menjaga frame rate ≥50fps pada perangkat kelas menengah.
- **NFR-1.2** Thumbnail/gambar proyek pada carousel dimuat secara lazy-load untuk mempercepat waktu muat awal halaman.
- **NFR-1.3** Jumlah ornamen interaktif aktif dibatasi sesuai breakpoint (lihat `DESIGN.md` §3.3) untuk menjaga performa pada layar kecil/perangkat menengah.

### 5.2 Responsivitas

- **NFR-2.1** Tata letak menyesuaikan tiga breakpoint utama (mobile <640px, tablet 640–1024px, desktop >1024px) sesuai tabel pada `DESIGN.md` §6.1.
- **NFR-2.2** Carousel 3D disederhanakan menjadi swipe horizontal pada mobile tanpa kehilangan akses ke informasi inti proyek.

### 5.3 Dukungan Browser/Perangkat

- **NFR-3.1** Fitur photobooth bergantung pada akses kamera melalui browser (mis. getUserMedia API) dan harus menampilkan state fallback yang jelas pada browser/perangkat yang tidak mendukung atau menolak akses tersebut.
- **NFR-3.2** Situs tetap dapat diakses dan dinavigasi (portofolio & carousel) pada browser modern tanpa dukungan kamera, karena fitur photobooth bersifat independen dari fitur katalog proyek.

### 5.4 Aksesibilitas

- **NFR-4.1** Seluruh interaksi utama (carousel, hover reveal, photobooth) dapat dioperasikan penuh via keyboard, dengan indikator fokus yang kontras jelas terhadap background metalik gelap.
- **NFR-4.2** Mode `prefers-reduced-motion` didukung penuh dengan menonaktifkan parallax/mikro-rotasi tanpa menghilangkan informasi atau fungsi.
- **NFR-4.3** Status proses (loading kamera, render strip, unduh) diumumkan ke pembaca layar via `aria-live`.

### 5.5 Privasi & Keamanan Data

- **NFR-5.1** Kebijakan retensi 24 jam (lihat §4) berlaku konsisten di seluruh instance aplikasi tanpa pengecualian.
- **NFR-5.2** Tidak ada data foto pengguna yang digunakan untuk keperluan di luar pembuatan photo strip yang diminta pengguna itu sendiri.

---

## 6. MVP Scope, Prioritization & Success Metrics

### 6.1 Ruang Lingkup MVP

**Termasuk dalam MVP:**
- Halaman portofolio dengan hero section bertema Y2K Metallic dan ornamen interaktif dasar (dengan fallback reduced-motion).
- 3D GitHub carousel dengan navigasi klik/swipe/keyboard dan hover/fallback link reveal ke repositori.
- Alur photobooth lengkap: izin kamera → hitung mundur → pratinjau/retake → pilih template strip → ekspor & unduh.
- Minimal 3 varian template strip dan 2 pilihan jumlah frame (3/4 frame).
- Notice kebijakan retensi 24 jam di titik awal dan titik ekspor.
- Mekanisme penghapusan otomatis file setelah 24 jam.

**Di luar cakupan MVP (dicatat sebagai potensi iterasi lanjutan):**
- Fitur berbagi hasil strip langsung ke media sosial.
- Filter/efek foto tambahan (mis. black-and-white, vintage) pada photobooth.
- Riwayat/galeri strip yang pernah dibuat pengguna dalam sesi yang sama.
- Statistik/analytics proyek GitHub secara real-time (mis. live star count via API).

### 6.2 Prioritas Implementasi (urutan disarankan)

1. Portofolio statis + 3D carousel (nilai inti bagi persona Recruiter/Tech Lead/Client).
2. Hover/fallback link reveal ke repo (melengkapi nilai inti carousel).
3. Alur capture photobooth dasar (izin kamera → hitung mundur → pratinjau).
4. Strip model selector & export.
5. Kebijakan retensi 24 jam & komunikasi UX-nya (harus selesai sebelum fitur photobooth dirilis ke publik, bukan ditambahkan belakangan).
6. Ornamen interaktif Y2K & polish motion (penyempurnaan estetika di atas fondasi fungsional yang sudah solid).

### 6.3 Success Metrics (indikatif)

| Metrik | Target Arah |
|---|---|
| Tingkat penyelesaian alur photobooth (mulai izin kamera → unduh strip) | Mayoritas pengguna yang memulai alur berhasil menyelesaikan hingga unduh |
| Interaksi dengan carousel GitHub (klik/swipe/navigasi keyboard per sesi) | Mayoritas pengunjung berinteraksi dengan minimal satu kartu proyek |
| Klik ke repositori GitHub dari kartu proyek | Proporsi signifikan pengunjung yang berinteraksi dengan carousel lanjut membuka minimal satu repo |
| Tidak ada laporan file "hilang tanpa peringatan" terkait kebijakan 24 jam | Nol insiden komplain terkait kejutan penghapusan file (menandakan komunikasi UX retensi efektif) |

---

*Dokumen ini saling terhubung dengan `DESIGN.md` — rujukan spesifikasi visual dan interaksi teknis merujuk pada bagian terkait di `DESIGN.md`.*
