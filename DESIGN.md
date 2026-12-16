# DESIGN.md — Y2K Metallic Portfolio & Temporary Photobooth Web App

## 1. Design Vision & Y2K Metallic Aesthetic

Website ini memposisikan Akbar Fajar Riyadi (Full-Stack Web Developer & Digital Craftsman) sebagai developer yang memadukan kemampuan teknis solid dengan sensibilitas visual yang berani. Estetika **Y2K Metallic** dipilih karena dua alasan strategis:

1. **Diferensiasi.** Mayoritas portofolio developer memakai dark-mode minimalis generik. Nuansa chrome/liquid-metal yang nostalgik-futuristik membuat recruiter/tech lead/client langsung mengingat identitas visual Akbar.
2. **Narasi craftsmanship.** Tema "metalik yang dibentuk dengan presisi" merefleksikan pesan implisit: kode yang rapi, UI yang dipoles, dan detail interaksi yang disengaja — bukan kebetulan.

Prinsip desain yang mengikat seluruh keputusan visual di bawah:

- **Legibility first.** Semua efek metalik/iridescent adalah bingkai, bukan pengganti, dari keterbacaan teks dan hierarki informasi.
- **Restraint pada ornamen.** Elemen Y2K (bintang chrome, wireframe, chrome ring) dipakai sebagai aksen di ruang kosong, bukan menimpa area konten utama.
- **Precision over nostalgia-kitsch.** Y2K di sini condong ke arah "liquid metal premium" (ala Jony Ive-meets-2000s) ketimbang Y2K ramai/norak.

---

## 2. Color System, Metallic Surfaces & Typography

### 2.1 Palet Warna

| Token | Hex (acuan) | Peran |
|---|---|---|
| `--color-chrome-100` | #F2F3F5 | Highlight spekular paling terang pada permukaan metalik |
| `--color-chrome-300` | #C7CCD4 | Silver dasar untuk panel/border |
| `--color-gunmetal-500` | #5A6472 | Mid-tone metal, dipakai pada card/divider |
| `--color-obsidian-800` | #15161A | Background utama (deep obsidian) |
| `--color-obsidian-900` | #0A0A0C | Background terdalam / section gelap |
| `--color-cyber-blue` | #5EE1FF | Aksen interaktif primer (link, hover, fokus) |
| `--color-cyber-violet` | #B98BFF | Aksen sekunder (badge, gradient stop) |
| `--color-cyber-lime` | #C6FF6B | Aksen tersier, dipakai sangat terbatas (status "available", sukses) |
| `--color-text-primary` | #F5F6F8 | Teks utama di atas background gelap |
| `--color-text-muted` | #9AA1AC | Teks sekunder/metadata |

**Aturan kontras:** teks body minimal rasio kontras 4.5:1 terhadap background di baliknya. Gradient metalik tidak pernah diletakkan langsung di belakang teks body tanpa overlay gelap semi-transparan (`rgba(10,10,12,0.55)` minimum).

### 2.2 Permukaan Metalik (Surface System)

- **Bevel border:** border 1–2px dengan gradient linear dari `chrome-100` → `gunmetal-500` → `chrome-100` untuk efek emboss tipis pada card dan tombol.
- **Specular highlight:** pseudo-element `::before` dengan radial-gradient putih transparan (opacity 0.15–0.25), diposisikan di sudut kiri-atas elemen untuk mensimulasikan pantulan cahaya pada logam.
- **Metallic gradient panel:** linear-gradient 135° dari `gunmetal-500` ke `obsidian-800`, dipakai pada background card proyek dan navigasi.
- **Glass/chrome overlay:** `backdrop-filter: blur(12px)` + background semi-transparan putih 4–8% untuk panel navigasi sticky dan modal photobooth.
- **Tekstur:** noise/grain tipis (opacity ≤5%) di atas gradient agar tidak terlihat terlalu "plastik digital"; opsional, dapat dinonaktifkan di perangkat low-end.

### 2.3 Tipografi

- **Display/Badge font:** font futuristik-grotesk tebal (contoh arah: Michroma, Orbitron, atau Space Grotesk Bold) — dipakai hanya untuk judul hero, nama proyek pada carousel, dan label section. Ukuran besar, tracking sedikit dilebarkan (`letter-spacing: 0.02em`).
- **Body/metadata font:** sans-serif bersih (contoh arah: Inter, General Sans) untuk deskripsi, tech stack, dan copy UX pada photobooth. Prioritas keterbacaan di atas gaya.
- **Mono font:** dipakai khusus untuk metadata teknis (nama repo, bahasa pemrograman, timestamp retensi 24 jam) — contoh arah: JetBrains Mono, IBM Plex Mono.
- **Skala tipografi (rem, base 16px):** H1 — 3.5 / H2 — 2.25 / H3 — 1.5 / Body — 1 / Caption-mono — 0.8125.

---

## 3. Interactive Ornaments & Motion Choreography (Hover & Reduced Motion)

### 3.1 Jenis Ornamen

- Bintang chrome (star-4 / star-8 point) — tersebar di area kosong hero dan section break.
- Wireframe sphere/ring — motif "global" Y2K, dipakai di sekitar judul section.
- Chrome ring (donut 3D sederhana via CSS/SVG gradient) — aksen dekat CTA.
- Shard metalik — pecahan geometris kecil di sudut card.

### 3.2 Perilaku Respons Kursor

- **Parallax halus:** ornamen bergerak maksimum 8–16px relatif terhadap posisi pointer, menggunakan `transform: translate3d()`, di-throttle via `requestAnimationFrame`.
- **Mikro-rotasi on hover:** ornamen individual berotasi 3–6° saat kursor mendekat dalam radius ±80px, easing `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Specular shift:** pada hover card proyek, posisi highlight spekular bergeser mengikuti posisi kursor relatif terhadap card (efek "logam yang memantulkan cahaya saat digerakkan").

### 3.3 Aksesibilitas & Performa

- Semua animasi **hanya memakai `transform` dan `opacity`** (GPU-accelerated), tidak pernah animasi `width`, `top/left`, atau `box-shadow` besar-besaran.
- `@media (prefers-reduced-motion: reduce)`: parallax dan mikro-rotasi dinonaktifkan total; ornamen ditampilkan statis pada posisi default, specular highlight tetap tampil secara statis (tanpa pergerakan).
- Ornamen diberi `pointer-events: none` secara default agar **tidak pernah menghalangi klik** pada elemen di baliknya; hanya kartu proyek dan tombol yang memiliki `pointer-events: auto`.
- Ornamen dirender sebagai SVG inline atau CSS gradient (bukan gambar raster besar) untuk menjaga ukuran halaman tetap ringan.
- Jumlah ornamen aktif dibatasi (maks. ~12 pada viewport desktop, ~6 pada mobile) untuk menjaga frame rate ≥50fps pada perangkat menengah.

---

## 4. 3D GitHub Carousel UI & Hover Link Reveal Pattern

### 4.1 Struktur Layout

- Carousel menampilkan kartu proyek dalam formasi melengkung (coverflow-style): kartu aktif di tengah tampil penuh dan tajam, kartu di kiri/kanan tampil lebih kecil dengan `scale(0.85)` dan opacity 0.6, memberi kesan kedalaman 3D menggunakan `perspective` dan `rotateY`.
- Navigasi: tombol panah kiri/kanan (ikon chrome), swipe gesture di mobile/touch, dan dukungan keyboard (`←` `→` untuk navigasi, `Enter`/`Space` untuk membuka link repo saat kartu fokus).
- Indikator posisi berupa dot/stepper metalik kecil di bawah carousel.

### 4.2 Konten per Kartu

Setiap kartu menampilkan, dari atas ke bawah:
1. Nama repo (font display, ukuran H3)
2. Ringkasan 1–2 kalimat (font body)
3. Baris tech stack sebagai badge kecil bergaya chrome-pill
4. Metadata opsional (bahasa utama, jumlah stars) dalam font mono kecil di pojok kartu

### 4.3 Pola Reveal Link Repositori (Hover & Fallback)

- **Desktop (hover):** saat kursor berada di atas kartu, muncul overlay semi-transparan gelap dengan tombol "Lihat Repository →" bergaya chrome-bevel di tengah kartu, fade-in 150ms. Overlay tidak menutupi judul proyek.
- **Fallback sentuh/keyboard:** tombol "Lihat Repository" **selalu terlihat** (tidak disembunyikan) di bagian bawah setiap kartu pada breakpoint mobile/tablet, dan selalu dapat diakses via `Tab` + `Enter` pada semua breakpoint — hover bukan satu-satunya jalur akses link, hanya penguat visual di desktop.
- Klik/tap pada tombol membuka repo GitHub di tab baru (`target="_blank" rel="noopener noreferrer"`).

### 4.4 Catatan Performa

- Gunakan CSS 3D transform (bukan library 3D berat seperti Three.js) jika kebutuhan hanya coverflow sederhana — direkomendasikan untuk device kelas menengah.
- Lazy-load thumbnail/gambar proyek yang berada di luar viewport carousel.

---

## 5. Photobooth UI, Strip Model Selector & Export Layout Specs

### 5.1 Alur UI Photobooth (selaras dengan `flow id="3"` pada PRD)

1. **Layar Izin Kamera** — ilustrasi kamera bergaya chrome + copy singkat menjelaskan kamera hanya dipakai lokal di browser.
2. **Layar Live Preview + Hitung Mundur** — preview kamera penuh dengan overlay angka hitung mundur (3-2-1) bergaya display font metalik besar, ring chrome berdenyut mengikuti hitungan.
3. **Layar Hasil per Frame** — menampilkan hasil jepretan dengan dua tombol: "Retake" (ikon refresh chrome) dan "Lanjut" (ikon centang).
4. **Layar Pemilihan Template Strip** — grid pilihan model strip (lihat 5.2).
5. **Layar Pratinjau & Ekspor** — menampilkan photo strip final + notice retensi 24 jam (lihat Section 6) + tombol "Unduh Strip".

### 5.2 Strip Template Selector

- Pilihan jumlah frame: **3 frame** atau **4 frame** per strip (preset, bukan input bebas agar layout tetap presisi).
- Pilihan bingkai (frame style): minimal 3 varian —
  - *Chrome Classic*: border silver solid + sudut membulat kecil
  - *Liquid Metal*: border gradient cair dengan highlight spekular
  - *Obsidian Glow*: background gunmetal/obsidian dengan aksen garis cyber-blue/violet tipis
- Pilihan warna aksen: cyber-blue, cyber-violet, atau netral chrome (dipakai pada garis pemisah frame dan teks caption).
- Label/caption opsional: input teks singkat (maks. ~24 karakter) yang dicetak di bagian bawah strip, font mono kecil.
- Pratinjau template diperbarui secara real-time (live preview thumbnail) setiap pengguna mengganti pilihan, sebelum commit ke proses render akhir.

### 5.3 Spesifikasi Layout Ekspor

- Rasio strip: vertikal, rasio umum photo strip (mis. 2" × 6" setara ±600×1800px pada 300dpi, atau disesuaikan rasio 1:3 untuk versi digital-only).
- Setiap frame foto memiliki padding internal konsisten (mis. 16px pada skala render 600px lebar) agar tidak terpotong oleh border bingkai.
- Output diekspor sebagai gambar raster resolusi tinggi (PNG disarankan untuk mempertahankan transparansi ornamen, kualitas ekspor ≥2x dari ukuran tampilan layar — mis. render ke canvas 1200px lebar lalu diunduh).
- Nama file unduhan otomatis mengandung indikator waktu, mis. `photobooth-strip-YYYYMMDD-HHMM.png`, agar pengguna mudah mengenali kapan file dibuat relatif terhadap batas 24 jam.

---

## 6. Responsive Behavior, Accessibility & 24-Hour Temporary Notice UX

### 6.1 Responsive Breakpoints (acuan)

| Breakpoint | Lebar | Penyesuaian Utama |
|---|---|---|
| Mobile | <640px | Carousel 3D disederhanakan jadi swipe horizontal 1 kartu penuh per layar; ornamen parallax dinonaktifkan, diganti posisi statis; tombol repo selalu tampil (tanpa hover) |
| Tablet | 640–1024px | Carousel menampilkan kartu tengah + sebagian kartu kiri/kanan; ornamen parallax aktif dengan radius lebih kecil |
| Desktop | >1024px | Full 3D coverflow carousel, parallax penuh, hover reveal aktif |

### 6.2 Aksesibilitas

- Semua interaksi carousel dan photobooth dapat dioperasikan penuh via keyboard (fokus terlihat jelas dengan outline cyber-blue 2px, bukan outline default yang mudah tenggelam di background metalik gelap).
- Teks alternatif (`alt`) deskriptif untuk ikon-ikon fungsional (tombol retake, tombol unduh, dsb).
- Status loading kamera, proses render strip, dan proses unduh diumumkan ke pembaca layar via `aria-live="polite"`.
- Kontras warna dicek ulang khusus untuk teks di atas area metalik terang (`chrome-100`/`chrome-300`) — gunakan teks gelap (`obsidian-900`) pada area tersebut, bukan teks putih default.

### 6.3 UX Komunikasi Masa Berlaku 24 Jam

Prinsip: **transparan, ringkas, tidak mengganggu alur, tapi cukup menonjol untuk mencegah kehilangan foto.**

- **Saat Pratinjau & Ekspor (titik utama):** badge kecil bergaya chrome-pill dengan ikon jam, teks singkat — contoh: *"Tersimpan sementara — otomatis terhapus 24 jam lagi. Unduh sekarang."* Badge ditempatkan tepat di atas tombol "Unduh Strip" agar pengguna melihatnya tepat sebelum/ saat memutuskan unduh.
- **Saat awal masuk fitur Photobooth (sekunder, satu kali per sesi):** satu baris notice halus di bagian atas layar izin kamera, nada informatif bukan alarmis — contoh: *"Foto yang kamu ambil di sini bersifat sementara dan otomatis terhapus dalam 24 jam."*
- **Tidak menggunakan modal/dialog blocking** untuk notice ini — cukup inline banner/badge agar alur tidak terasa rumit sebagaimana diminta pada requirement.
- Tidak ada countdown timer real-time yang mengganggu secara visual pada layar; cukup pernyataan kebijakan yang jelas dan tombol unduh yang menonjol sebagai dorongan tindakan.

---

*Dokumen ini saling terhubung dengan `PRD.md` pada bagian Functional Requirements dan Data Lifecycle & 24-Hour Auto-Deletion Policy.*
