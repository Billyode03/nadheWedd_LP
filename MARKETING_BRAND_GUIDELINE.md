# NadheWedd — Marketing Brand Guideline & Handoff

> **Untuk siapa dokumen ini:** referensi utama bagi ChatGPT (dan tim marketing) untuk membuat strategi, campaign, flyer, konten Instagram/TikTok, dan materi partnership NadheWedd.
>
> **Disusun:** 12 Desember 2026, dari audit langsung atas project landing page NadheWedd (Astro + Tailwind CSS v4).
>
> **Sumber yang diperiksa:** `src/config/site.ts` (semua copy & harga), `src/styles/brand-tokens.css` + `src/styles/global.css` (design tokens), `src/components/*.astro`, `kit/PRODUCT-FACTS.md` (fakta produk terverifikasi pemilik, update 22 Okt 2026), `kit/PROMPT-LANDING-PAGE.md` (brief brand), `docs/LAUNCH.md`, `public/` (logo/OG/icon), serta `NadheWedd_Perbandingan_5_Kompetitor_UNDUH.pdf` (kajian internal 19 Okt 2026).

---

## 0. Aturan pakai dokumen ini (WAJIB dibaca ChatGPT)

1. **Bagian 1–6 = FAKTA** dari project. Boleh dipakai langsung di materi promosi.
2. **Bagian 7–8 = REKOMENDASI** dari auditor. Itu ide, bukan fakta produk. Jangan menuliskannya sebagai fitur atau promo yang sudah ada.
3. **Jangan mengarang** harga, promo, diskon, testimoni, jumlah klien, atau fitur yang tidak tercantum di sini.
4. Sebelum menulis klaim fitur, cek **§6.6 Daftar klaim terlarang**.
5. Jika ada konflik antara PDF kompetitor (19 Okt) dan dokumen ini, **dokumen ini yang benar**. PDF itu ditulis sebelum harga ditetapkan dan sebelum Web Album selesai dibangun.

---

## 1. Ringkasan Brand

| Aspek | Isi |
| --- | --- |
| Nama brand | **NadheWedd** |
| Induk / penyedia | **NadheStudio** — https://nadhestudio.id/ · selalu ditulis “**NadheWedd by NadheStudio**” |
| Kategori | Wedding Technology / Digital Wedding Experience |
| Tagline resmi | **Digital Wedding Experience** (eyebrow hero: *“Your Digital Wedding Experience”*) |
| Core message | **“Semua Momen Pernikahan, Terhubung dalam Satu Pengalaman Digital.”** |
| Supporting message | “Dari undangan pertama hingga kenangan terakhir, NadheWedd membantu menghadirkan pengalaman pernikahan yang lebih praktis, elegan, dan berkesan.” |
| Headline utama (H1) | **“Satu Platform untuk Momen Pernikahan yang Berkesan”** |
| Positioning | Bukan sekadar undangan digital: **satu rangkaian terhubung** — Undangan Digital → Buku Tamu QR (check-in hari H) → Web Album foto dari tamu. Dikerjakan langsung oleh tim NadheStudio (*managed service*). |
| Model layanan | **Managed service.** NadheStudio menyiapkan tiap acara. Belum ada self-service, akun klien, atau pembayaran online. Semua pemesanan lewat **konsultasi WhatsApp**. |
| Kontak resmi | WhatsApp **0852 1513 7709** (wa.me/6285215137709) |
| Domain | Direncanakan **nadhewedd.com** (default di kode; status pembelian/aktivasi belum terkonfirmasi di project) |
| Basis pasar | Makassar (zona WITA). Schema SEO menyebut area layanan “Indonesia”; transport operator luar kota “menyesuaikan”. |
| Media sosial | **Belum ada** akun resmi yang tercatat (`brand.sameAs` masih kosong). |
| Implementasi perdana | *The Wedding of Naubill & Dhea* — Selasa, 03 November 2026 (lihat catatan §4.6). |

### Brand personality
Diambil dari brief (`kit/PROMPT-LANDING-PAGE.md`) dan diterapkan di website:

- **Elegant** — nuansa undangan cetak mewah (maroon, emas, krem, bunga).
- **Warm** — menyapa tamu dengan nama, bahasa santun.
- **Modern** — produk teknologi yang rapi, bukan “template murahan”.
- **Trustworthy** — klaim jujur dan terukur (website sengaja menghindari klaim berlebihan).
- **Personal & melayani** — “Dikerjakan langsung oleh NadheStudio”.

Arah visual resmi: **“luxury wedding stationery × modern technology product.”**

---

## 2. Identitas Visual

### 2.1 Tabel warna resmi (dari `src/styles/brand-tokens.css`)

| Token | Nama | HEX | Peran | Pemakaian di website |
| --- | --- | --- | --- | --- |
| `maroon` | Maroon | **#7A1B1B** | **Primary** | Judul, tombol utama, section gelap, ikon bulat, warna tema browser |
| `maroon-deep` | Deep Maroon | **#5E1414** | Primary (gelap) | Footer, hover tombol, teks di atas champagne |
| `maroon-soft` | Soft Maroon | **#AB4545** | Pendukung | Border tombol outline, cahaya gradasi di section maroon |
| `gold` | Gold | **#D4AF37** | **Aksen** | Garis tipis/bingkai, ring logo. **Bukan untuk teks kecil di atas krem** |
| `gold-deep` | Antique Gold | **#8A6A22** | Aksen (teks) | Eyebrow/label kecil, ikon centang, teks emas di atas krem (lolos kontras WCAG AA) |
| `champagne` | Champagne | **#EBD3A1** | **Aksen** | Teks/aksen di atas maroon, badge “Paling Lengkap”, tombol emas |
| `cream` | Cream | **#FFF7EB** | **Background utama** | Latar halaman |
| `ivory` | Ivory | **#FFFBF4** | Background / teks terang | Kartu, teks di atas maroon |
| `sand` | Sand | **#F6ECDC** | Sekunder | Latar area mockup |
| `beige` | Beige | **#EADCC6** | Sekunder | Gradasi lembut, latar section |
| `warm-gray` | Warm Gray | **#7A6D60** | Teks sekunder | Paragraf pendukung, catatan |
| `ink` | Ink | **#4A2925** | Teks utama | Body text (cokelat tua, bukan hitam) |
| `rose` | Dusty Rose | **#C98B86** | Aksen minor | Tersedia di token, jarang dipakai |

**Proporsi warna resmi:** ±60% krem/ivory · 25% maroon · 10% emas/champagne · 5% floral.

**Kombinasi utama yang dipakai website:**
- Terang: latar `#FFF7EB` + judul `#7A1B1B` + label `#8A6A22` + body `#4A2925`.
- Gelap: latar `#7A1B1B` (gradasi halus ke `#5E1414`) + teks `#FFFBF4` + aksen `#EBD3A1`.

### 2.2 Tipografi

| Peran | Font | Bobot | Contoh pemakaian |
| --- | --- | --- | --- |
| **Display / Headline** | **Playfair Display** (serif) | 400 (normal), 500, 400 *italic* | Semua H1–H3, nama paket, harga, wordmark. Italic untuk kalimat benefit. |
| **Body / UI** | **Poppins** (sans-serif) | 400, 500, 600 | Paragraf, tombol, label, daftar fitur |
| **Script / Aksen romantis** | **Allura** | 400 | Sangat terbatas, mis. “The Wedding of” |

Ketiganya gratis di Google Fonts (tersedia juga di Canva).

**Gaya tipografi khas:**
- **Eyebrow** (label di atas judul): Poppins 500, ±11px, **HURUF KAPITAL**, letter-spacing **0.32em**, warna gold-deep (di krem) atau champagne (di maroon). Contoh: `YOUR DIGITAL WEDDING EXPERIENCE`, `PAKET & HARGA`.
- **Tombol**: Poppins 500, ±12px, HURUF KAPITAL, letter-spacing 0.15em, bentuk **pill** (sudut penuh).
- **Headline** memakai bobot normal (400), bukan bold. Kesan mewah datang dari ukuran dan ruang kosong, bukan ketebalan.

### 2.3 Logo & variasi

**Belum ada logo grafis resmi.** Logo saat ini adalah **text wordmark** (README: *“Real NadheWedd logo (currently a text wordmark + ‘NW’ favicon)”*).

| Variasi | Deskripsi | Lokasi |
| --- | --- | --- |
| Wordmark gelap (di latar terang) | “Nadhe**Wedd**” — Playfair Display, “Wedd” *italic*, warna maroon #7A1B1B; di bawahnya “BY NADHESTUDIO” Poppins 500 kapital, tracking 0.3em, gold-deep #8A6A22 | `src/components/Wordmark.astro` (tone `dark`) |
| Wordmark terang (di latar maroon) | Sama, teks ivory #FFFBF4 + “BY NADHESTUDIO” champagne #EBD3A1 | `Wordmark.astro` (tone `light`), dipakai di footer |
| Wordmark OG (versi banner) | “Nadhe” ivory + “*Wedd*” champagne italic, di atas maroon dengan bingkai garis emas tipis | `public/og-image.png` |
| Monogram / favicon “NW” | Lingkaran maroon #7A1B1B, ring emas #D4AF37, “N” krem + “*W*” champagne italic | `public/favicon.svg`, `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png` |

⚠️ `monogram-nd.png` (src/assets/ornaments) adalah **monogram pribadi Naubill & Dhea**, **bukan logo NadheWedd**. Jangan dipakai sebagai branding.

### 2.4 Karakter visual & elemen desain

- **Bunga sudut (corner florals)** dengan opacity rendah (30–40%), maksimal 1–2 per section.
- **Garis/divider emas tipis** (`gold-divider-*.png`).
- **Kartu “frame-inset”**: latar ivory semi-transparan, **border emas tipis ganda** (garis luar + garis dalam berjarak 5px), bayangan lembut hangat. Ini ciri khas paling mudah dikenali.
- **Section bergantian:** krem (“paper”, dengan cahaya lembut) ↔ maroon (“maroon-surface”, gradasi halus).
- **Sudut membulat besar** pada kartu (±24–28px); tombol berbentuk pill.
- **Mockup perangkat:** screenshot produk asli ditampilkan di dalam bingkai HP/laptop, kadang dimiringkan ±3–6°.
- **Ruang kosong lega**, layout editorial, rata tengah di mobile.
- Ornamen **lengkung Islami** (`islamic-arch.png`) tersedia di aset; undangan juga memuat kutipan Al-Qur’an. Nuansanya cocok untuk pernikahan muslim tanpa menjadi eksklusif.

---

## 3. Produk, Positioning & Customer Journey

### 3.1 Value proposition
> **Satu rangkaian digital untuk seluruh pernikahan.** Undangan personal yang menyapa tiap tamu dengan namanya, check-in hari H cukup dengan menunjukkan QR ke kamera, dan album foto bersama dari HP para tamu. Semuanya disiapkan oleh tim NadheStudio.

### 3.2 Target audience (resmi, dari brief)
1. **Pasangan calon pengantin.**
2. **Keluarga yang menyelenggarakan pernikahan** (panitia).
3. **Wedding organizer / planner.**

### 3.3 Layanan & fitur

#### A. Undangan Digital (live)
*Benefit:* “Undangan yang personal, praktis, dan berkesan sejak pertama dibuka.”
- Link personal: **nama tamu tampil di sampul** (“Kepada Yth. …”), dengan kode tamu rahasia (mengganti nama di URL tidak mengubah identitas tamu).
- Bagian: sampul, hero dengan ilustrasi pasangan, kutipan Al-Qur’an, profil mempelai, jadwal akad/resepsi, **hitung mundur**, love story, lokasi, RSVP, buku ucapan, amplop digital, penutup.
- **Petunjuk arah otomatis dari lokasi GPS tamu** ke lokasi acara (Google Maps).
- **RSVP 3 pilihan** (Hadir / Tidak hadir / Masih ragu) + jumlah orang + pesan; balasan menyesuaikan jawaban.
- **Buku ucapan** (bisa dengan persetujuan pasangan dulu).
- **Amplop digital:** transfer bank & **QRIS**.
- Musik latar dengan tombol play/pause.
- Preview link WhatsApp bergambar.
- **QR pribadi untuk check-in** (muncul saat panitia membuka check-in).
- **Desain bisa disesuaikan dengan motif undangan cetak.**

#### B. Buku Tamu Digital / Smart Guestbook (live, sudah diuji di HP sungguhan)
*Benefit:* “Penerimaan tamu lebih cepat, tertata, dan mudah dipantau.”
- Panitia menekan **“Buka Check-in”** di dashboard → setiap undangan menampilkan tombol Check-in + QR pribadi.
- **Mode Kamera:** HP/tablet/laptop di meja penerima tamu memindai QR; **tercatat otomatis tanpa menekan tombol**.
- **Layar menyapa tamu dengan namanya:** “Selamat Datang [nama] — Semoga sehat selalu”, disertai bunyi notifikasi. Siap untuk tamu berikutnya dalam ±3 detik.
- HP tamu berubah menjadi “Terima Kasih Sudah Check-in — Silakan masuk”.
- Jumlah orang otomatis diambil dari RSVP (bisa dikoreksi panitia). Check-in ganda ditolak.
- **Check-in cadangan:** QR umum di banner + verifikasi nama & 4 digit terakhir nomor WhatsApp; atau dicatat manual oleh panitia (bisa di-undo).
- **Full responsive:** berjalan di HP, tablet, maupun laptop. **Tamu tidak perlu install aplikasi.**
- Butuh koneksi internet di lokasi.

#### C. Dashboard Panitia (live)
- Halaman berpassword. Tab: Sudah Datang · Belum Datang · Tidak Datang · Semua, lengkap dengan penghitung.
- Cari nama/ID tamu, filter berdasarkan “Pengirim” undangan.
- Pembaruan ±2,5 detik (**mendekati real time**).
- **Ekspor CSV** (Excel / Google Sheets).

#### D. Daftar tamu & pengiriman (untuk pasangan)
- Google Spreadsheet: ketik nama + nomor WA → link personal & tombol “Kirim” WhatsApp dengan pesan otomatis.
- Pengiriman **satu klik per tamu dari WhatsApp milik pasangan**. Sengaja **tanpa broadcast massal**, untuk menghindari blokir WhatsApp.
- Status RSVP & check-in tiap tamu juga terlihat di spreadsheet.

#### E. Web Album & Frame Studio (live sejak 22 Okt 2026)
*Benefit:* “Momen dari sudut pandang setiap tamu, terkumpul dalam satu galeri.”
- Tamu memindai **QR album** di lokasi, **tanpa install aplikasi dan tanpa login**.
- Upload langsung dari HP, **hingga 10 foto sekali pilih**; foto dikompres otomatis & **data lokasi GPS dihapus**.
- Status **“Tersimpan”** muncul hanya setelah server mengonfirmasi foto tersimpan; sinyal putus pun tidak membuat foto dobel.
- **Galeri bersama:** semua tamu bisa melihat & mengunduh.
- Dashboard panitia: buka/tutup upload, sembunyikan galeri, **mode persetujuan**, sembunyikan/hapus foto, statistik, QR album siap cetak untuk X-banner.
- Batas upload per perangkat (anti-spam); foto disimpan privat, hanya foto yang disetujui yang tampil.
- **Frame Studio — “NadheWedd Signature Collection Vol. 01”:** 6 bingkai eksklusif — *Floral Classic, Minimal Elegant, Modern Arch, Botanical Corner, Polaroid Style, Elegant Frame* — atau Tanpa Frame. Foto bisa digeser dan di-zoom, nama pengantin + tanggal tampil dengan font undangan, hasil **1080×1350** (rasio feed Instagram 4:5) dikirim ke album atau disimpan ke HP.

### 3.4 Unique Selling Points (terverifikasi)

| # | USP | Kenapa kuat |
| --- | --- | --- |
| 1 | **Satu pengalaman terhubung** (undangan → check-in → album) | Data RSVP langsung terbawa ke check-in. Kebanyakan penyedia menjual produk terpisah. |
| 2 | **Tamu disambut dengan namanya** saat scan | Momen “wow” yang sangat visual, cocok untuk video. |
| 3 | **Check-in otomatis tanpa tombol** | Antrean di meja penerima tamu lebih singkat, tidak perlu menulis di buku tamu. |
| 4 | **Tanpa install aplikasi** untuk tamu | Cocok untuk tamu lintas usia, termasuk orang tua. |
| 5 | **Petunjuk arah dari GPS tamu** | Praktis untuk tamu dari luar kota. |
| 6 | **Desain mengikuti motif undangan cetak** | Undangan digital dan cetak tampil selaras. |
| 7 | **Frame Studio** dengan nama pengantin & tanggal | Foto tamu siap posting (1080×1350) dan ikut membawa nama acara. |
| 8 | **Check-in cadangan** (verifikasi WA / manual) | Tamu yang lupa membawa link tetap terlayani. |
| 9 | **Dikerjakan langsung oleh NadheStudio** | Pasangan tidak perlu mengatur sistem sendiri. |
| 10 | **Privasi foto** (GPS dihapus, mode persetujuan) | Rasa aman bagi keluarga. |

### 3.5 Keunggulan vs undangan digital konvensional

| Undangan digital biasa | NadheWedd |
| --- | --- |
| Satu link sama untuk semua tamu | Link personal, nama tamu di sampul, identitas tamu terkunci kode |
| RSVP sederhana / tidak ada | RSVP 3 status + jumlah orang, terbawa otomatis ke check-in |
| Selesai saat tamu membuka link | Berlanjut ke **check-in QR hari H** dan **album foto** |
| Buku tamu kertas, antre menulis | Scan QR, tercatat otomatis, tamu disapa dengan nama |
| Rekap kehadiran manual | Dashboard + ekspor CSV |
| Foto tamu tersebar di grup WA | Satu galeri bersama, dengan frame bernama pengantin |
| Template generik | Bisa mengikuti motif undangan cetak |

### 3.6 Customer journey (sesuai website & model layanan saat ini)

1. **Menemukan** → link dibagikan (preview WA bergambar dari `og-image.png`) / pencarian Google.
2. **Landing page** (satu halaman): Beranda → Fitur → Cara Kerja → Demo → Harga → FAQ → CTA akhir.
3. **Demo:** saat ini berupa galeri screenshot. **Belum ada demo live publik** (`demoUrls` kosong), jadi tombol demo diarahkan ke WhatsApp (“Halo NadheWedd, saya ingin melihat demo …”).
4. **CTA WhatsApp** (“Konsultasi Gratis”, “Konsultasi via WhatsApp”, “Pesan Paket Ini”). Pesan otomatis menyertakan nama paket yang diminati.
5. **Konsultasi gratis** dengan tim NadheStudio → pemilihan paket.
6. **Setup oleh NadheStudio** (managed): desain, data tamu di spreadsheet. Revisi 2x sudah termasuk.
7. **Pengiriman undangan** oleh pasangan, satu klik per tamu (atau add-on “Bantuan kirim undangan WA”).
8. **Tamu RSVP** sebelum hari H.
9. **Hari H:** panitia membuka check-in → tamu scan QR → dashboard memantau kehadiran → tamu upload foto ke album.
10. **Pasca-acara:** ekspor data kehadiran; album aktif 1 bulan (bisa diperpanjang), undangan aktif 3 bulan; setelah itu data dihapus.

**Alur “Cara Kerja” versi website (6 langkah):** Kirim undangan personal lewat WhatsApp → Tamu RSVP sebelum hari H → Di hari H panitia membuka check-in → Tamu menunjukkan QR ke kamera Buku Tamu → Panitia memantau kehadiran → Tamu berbagi foto ke album acara.

---

## 4. Paket, Harga & Penawaran

Sumber: `src/config/site.ts` → `packages` (ditetapkan pemilik, update 22 Okt 2026). **Semua harga per acara.**

### 4.1 Paket utama

| Paket | Harga | Isi | Hemat (klaim website) | Label |
| --- | --- | --- | --- | --- |
| **Essential** | **Rp 399.000** | Undangan Digital Premium · Nama tamu di setiap link · RSVP & ucapan · Amplop digital & QRIS · Musik · Galeri · Peta lokasi · Countdown | — | — |
| **Elegant** | **Rp 1.199.000** | Semua isi Essential, **plus**: Buku Tamu Digital · QR check-in pribadi di undangan · Check-in lewat kamera tablet · Dashboard panitia & rekap kehadiran | Hemat ± Rp 200.000 | — |
| **Signature** | **Rp 1.449.000** | Semua isi Elegant, **plus**: Web Album Foto Tamu · Frame Studio (6 bingkai) · Moderasi foto oleh panitia | Hemat ± Rp 350.000 | **“Paling Lengkap”** (paket unggulan) |
| **Signature Plus** | **Rp 2.699.000** | Semua isi Signature, **plus**: Operator check-in di lokasi · Tablet & stand · Cetak 2 X-banner (QR check-in & QR album) · Frame custom sesuai tema | — | — |

**Perbedaan inti antar paket:**
- Essential → **undangan saja**.
- Elegant → + **check-in QR & dashboard** (lompatan terbesar: +Rp 800.000).
- Signature → + **album foto tamu & Frame Studio** (hanya +Rp 250.000 dari Elegant; nilai terbaik).
- Signature Plus → + **layanan fisik di lokasi** (operator, perangkat, banner, frame custom).

### 4.2 Layanan satuan

| Layanan | Harga |
| --- | --- |
| Undangan Basic | Rp 149.000 |
| Undangan Premium | Rp 349.000 – 499.000 |
| Buku Tamu Digital | Rp 799.000 – 1.500.000 |
| Web Album | Rp 149.000 – 249.000 |
| Frame Studio (tambahan Web Album) | + Rp 75.000 |

### 4.3 Add-on

| Add-on | Harga |
| --- | --- |
| Domain sendiri | Rp 150.000 / tahun |
| Bantuan kirim undangan WhatsApp | Rp 100.000 / 100 tamu |
| Perpanjangan album | Rp 100.000 / bulan |
| Frame custom | Rp 250.000 |
| Revisi tambahan | Rp 50.000 |
| Cetak X-banner QR | Rp 150.000 / pcs |

### 4.4 Syarat & ketentuan (tampil di website)
- Harga per acara (akad dan resepsi **di hari yang sama** dihitung 1 acara).
- Undangan aktif sampai 3 bulan setelah acara; album aktif 1 bulan dan bisa diperpanjang.
- Sudah termasuk 2x revisi.
- Musik bebas royalti atau pilihan klien.
- Data tamu dan foto dihapus setelah masa aktif berakhir.
- Transport operator untuk acara di luar kota menyesuaikan.

### 4.5 Promo
**Tidak ditemukan promo, diskon, kode voucher, atau penawaran berbatas waktu** di project. Satu-satunya “penawaran” resmi adalah **penghematan bundling** (Hemat ± Rp 200.000 / ± Rp 350.000) dan **konsultasi gratis**. Jangan membuat promo atas nama NadheWedd tanpa persetujuan pemilik.

### 4.6 Catatan audit (temuan yang perlu diketahui tim marketing)
1. **Implementasi perdana sudah lewat** (03 Nov 2026), tetapi website masih berstatus `upcoming` dan belum ada hasil/cerita pasca-acara (`copyAfter` kosong). Ini peluang konten pertama yang paling kuat, **dengan izin pasangan**.
2. **Belum ada testimoni**, belum ada akun sosial media resmi, belum ada demo live publik.
3. **Belum ada logo grafis resmi**, baru wordmark teks.
4. **Lisensi komersial gambar bunga & ornamen belum dikonfirmasi** (tercatat di README & LAUNCH.md). Jangan pakai aset floral di iklan berbayar sebelum lisensinya beres.
5. **Penamaan album tidak konsisten:** website memakai **“Web Album”**, sedangkan `og-image.png` menulis **“Wedding Album”**. Rekomendasi: pakai **“Web Album”** di semua materi.
6. Paket Elegant menulis “kamera **tablet**”, padahal produk juga berjalan di HP dan laptop. Di materi promosi boleh ditulis “HP, tablet, atau laptop”.
7. PDF kompetitor (19 Okt) menyebut harga “belum ditetapkan” dan album “belum dibangun”. **Keduanya sudah tidak berlaku.**

---

## 5. Aset Marketing (lokasi file)

Semua screenshot memakai **data tamu fiktif** (aman dipakai). Path relatif dari root project. Gunakan folder `src/assets/` (versi terlengkap). `kit/screenshots/` hanya salinan lama 01–15.

### 5.1 Brand & sosial
| Aset | Lokasi | Ukuran |
| --- | --- | --- |
| OG image / banner brand (maroon, wordmark) | `public/og-image.png` | 1200×630 |
| Favicon monogram NW (vektor) | `public/favicon.svg` | SVG |
| Icon app | `public/icon-512.png`, `public/icon-192.png`, `public/apple-touch-icon.png` | 512 / 192 / 180 |
| Wordmark (kode) | `src/components/Wordmark.astro` | — |

### 5.2 Screenshot Undangan Digital (mobile, 390×844)
| # | Isi | Lokasi |
| --- | --- | --- |
| 01 | Sampul dengan nama tamu | `src/assets/screenshots/01-undangan-sampul-mobile.png` |
| 02 | Hero / halaman pembuka | `src/assets/screenshots/02-undangan-hero-mobile.png` |
| 04 | Hitung mundur | `src/assets/screenshots/04-undangan-countdown-mobile.png` |
| 05 | Form RSVP | `src/assets/screenshots/05-undangan-rsvp-form-mobile.png` |
| 06 | RSVP terkirim | `src/assets/screenshots/06-undangan-rsvp-terkirim-mobile.png` |
| 07 | Tombol QR check-in | `src/assets/screenshots/07-undangan-tombol-qr-mobile.png` |
| 08 | QR pribadi | `src/assets/screenshots/08-undangan-qr-pribadi-mobile.png` |
| 12 | “Terima kasih sudah check-in” | `src/assets/screenshots/12-undangan-terima-kasih-checkin-mobile.png` |
| 16 | Lokasi + petunjuk arah GPS (**mockup**, bukan screenshot asli) | `src/assets/mockups/16-undangan-lokasi-gps-mobile.png` (780×1688) |

### 5.3 Screenshot Buku Tamu & Dashboard
| # | Isi | Lokasi | Ukuran |
| --- | --- | --- | --- |
| 09 | Login dashboard | `src/assets/screenshots/09-dashboard-login-desktop.png` | 1280×800 |
| 10 | Dashboard panitia (desktop) | `src/assets/screenshots/10-dashboard-desktop.png` | 1280×800 |
| 11 | **Mode Kamera menyapa tamu** (aset hero) | `src/assets/screenshots/11-buku-tamu-kamera-sapaan-desktop.png` | 1280×800 |
| 13 | Dashboard di HP | `src/assets/screenshots/13-dashboard-mobile.png` | 390×844 |
| 14 | Check-in cadangan | `src/assets/screenshots/14-checkin-cadangan-mobile.png` | 390×844 |
| 15 | Mode Kamera siap memindai | `src/assets/screenshots/15-buku-tamu-kamera-menunggu-desktop.png` | 1280×800 |
| 17 | Mode Kamera di HP (**mockup**) | `src/assets/mockups/17-buku-tamu-kamera-mobile.png` | 780×1688 |

### 5.4 Screenshot Web Album & Frame Studio (demo fiktif “Raka & Salsa · 12 Desember 2026”)
| # | Isi | Lokasi | Ukuran |
| --- | --- | --- | --- |
| 18 | Upload: status “Tersimpan” | `src/assets/screenshots/18-album-upload-tersimpan-mobile.png` | 780×1688 |
| 19 | Frame Studio: Floral Classic | `src/assets/screenshots/19-album-frame-studio-mobile.png` | 780×1688 |
| 20 | Frame Studio: Polaroid Style | `src/assets/screenshots/20-album-frame-polaroid-mobile.png` | 780×1688 |
| 21 | Galeri bersama | `src/assets/screenshots/21-album-galeri-mobile.png` | 780×1688 |
| 22 | Menunggu persetujuan | `src/assets/screenshots/22-album-menunggu-persetujuan-mobile.png` | 780×1688 |
| 23 | Dashboard admin album (desktop) | `src/assets/screenshots/23-album-admin-desktop.png` | 1280×800 |
| 24 | Dashboard admin album (HP) | `src/assets/screenshots/24-album-admin-mobile.png` | 780×1688 |

### 5.5 Ornamen, bunga & ilustrasi
| Aset | Lokasi | Catatan |
| --- | --- | --- |
| Bunga sudut (4 arah) | `src/assets/florals/floral-{top-left,top-right,bottom-left,bottom-right}.webp` | Transparan. ⚠️ Lisensi komersial belum dikonfirmasi |
| Strip bunga horizontal | `src/assets/florals/floral-horizontal-{top,bottom}.png` | ⚠️ idem |
| Bunga sudut cadangan (vektor) | `src/assets/florals/floral-corner-fallback.svg` | — |
| Divider emas | `src/assets/ornaments/gold-divider-01/02/03.png` | ⚠️ idem |
| Lengkung Islami | `src/assets/ornaments/islamic-arch.png` | ⚠️ idem |
| Monogram N&D | `src/assets/ornaments/monogram-nd.png` | **Milik Naubill & Dhea**, bukan logo NadheWedd |
| Ilustrasi pasangan | `src/assets/illustrations/couple-hero.png`, `couple-closing.png` | **Milik Naubill & Dhea**; hanya untuk konteks “Implementasi Perdana”, butuh izin |

### 5.6 Yang BELUM tersedia
- Demo live publik (undangan / buku tamu / album).
- Video atau screen recording produk.
- Testimoni & foto dokumentasi acara nyata.
- Portfolio selain implementasi perdana.
- Template undangan bertema lain (saat ini satu gaya visual: maroon-emas-floral).
- Logo grafis resmi.
- Akun Instagram / TikTok resmi.

### 5.7 Copy siap pakai (dari website)
- Headline: “Satu Platform untuk Momen Pernikahan yang Berkesan”
- “Lebih dari Sekadar Undangan Digital”
- “Sederhana untuk Tamu, Praktis untuk Penyelenggara”
- “Penerimaan tamu tanpa antre menulis”
- “Undangan yang menyapa setiap tamu”
- “Foto dari setiap tamu, dalam satu album”
- “Dirancang untuk Hari yang Tak Terlupakan”
- “Wujudkan Pengalaman Pernikahan yang Lebih Berkesan”
- “Mulai dari undangan hingga kenangan, NadheWedd hadir membantu merangkai setiap momen istimewa Anda.”
- CTA: “Konsultasi Gratis” · “Konsultasi via WhatsApp” · “Pesan Paket Ini” · “Konsultasikan Pernikahan Anda”

---

## 6. Brand Guideline untuk Materi Promosi

### 6.1 Palet resmi (ringkas untuk desainer)
- **Primary:** Maroon `#7A1B1B` · Deep Maroon `#5E1414`
- **Aksen:** Gold `#D4AF37` (garis/bingkai) · Antique Gold `#8A6A22` (teks kecil) · Champagne `#EBD3A1` (aksen di atas maroon)
- **Netral:** Cream `#FFF7EB` · Ivory `#FFFBF4` · Sand `#F6ECDC` · Beige `#EADCC6`
- **Teks:** Ink `#4A2925` · Warm Gray `#7A6D60`
- Proporsi: 60 krem / 25 maroon / 10 emas / 5 floral.

### 6.2 Tipografi
- Judul: **Playfair Display** Regular / *Italic* (jangan bold berat).
- Body & tombol: **Poppins** Regular/Medium.
- Label kecil: Poppins Medium KAPITAL, spasi huruf lebar.
- Aksen romantis: **Allura**, maksimal satu frasa per desain.

### 6.3 Visual direction
- *Luxury wedding stationery × modern tech*: terasa seperti undangan cetak premium yang “hidup” di layar HP.
- Tampilkan **produk asli di dalam bingkai HP/laptop**.
- Bingkai emas tipis ganda (gaya frame-inset), bunga sudut transparan, banyak ruang kosong.
- Feed bergantian: **slide krem** ↔ **slide maroon**.
- Format konten: feed 4:5 (1080×1350, sama dengan output Frame Studio), story/reels 9:16.

### 6.4 Tone of voice
- **Elegan, hangat, modern, terpercaya, bahasa Indonesia natural.**
- Menyapa dengan **“Anda”** (sesuai website).
- Fokus pada **perasaan dan kemudahan** (“tamu disambut dengan namanya”), bukan istilah teknis.
- Jujur dan spesifik: “hingga 10 foto sekali pilih”, “mendekati real time”.
- **Kata yang tidak boleh muncul di copy pelanggan:** Spreadsheet/Apps Script (sebut “daftar tamu”), polling, server, API, SaaS.

| ✅ Sesuai | ❌ Tidak sesuai |
| --- | --- |
| “Setiap tamu disambut dengan namanya.” | “Sistem scan QR canggih berbasis AI!!!” |
| “Tanpa antre menulis buku tamu.” | “Dijamin 100% tanpa gangguan.” |
| “Konsultasi gratis via WhatsApp.” | “Daftar sekarang & bayar online!” |

### 6.5 Elemen wajib dipertahankan
1. Penulisan nama: **NadheWedd** (N dan W kapital, tanpa spasi) + “by NadheStudio”.
2. Wordmark: “Nadhe” tegak + “*Wedd*” italic, Playfair Display.
3. Warna maroon + emas/champagne + krem sebagai fondasi.
4. Bingkai garis emas tipis & bunga sudut ber-opacity rendah.
5. Screenshot produk **asli** (data tamu fiktif).
6. CTA mengarah ke **WhatsApp 0852 1513 7709**.
7. Harga sesuai tabel §4, dengan keterangan “/ acara”.

### 6.6 DON’TS — klaim & praktik terlarang
**Klaim yang TIDAK BOLEH dipakai** (dari `PRODUCT-FACTS.md` & kajian internal):
- ❌ Tamu/penyimpanan/upload **unlimited**.
- ❌ “**100% aman**” / “**tanpa gangguan**”.
- ❌ “**Real-time**” (gunakan “mendekati real time” / “langsung terpantau”).
- ❌ **Check-in offline** (butuh internet).
- ❌ **AI / face recognition**.
- ❌ **Upload video** ke album.
- ❌ **Broadcast / kirim massal WhatsApp otomatis** (sengaja tidak ada).
- ❌ Video undangan, seating plan/meja VIP, pencatatan souvenir/angpao, layar sapa TV/LED, multi-gate (belum ada).
- ❌ Self-service / daftar akun / bayar online.
- ❌ **Jumlah klien, acara, atau tamu yang sudah dilayani**; **testimoni** (belum ada).
- ❌ Promo/diskon yang tidak disetujui pemilik.
- ❌ Menyebut pesaing tidak punya fitur tertentu (data pesaing banyak yang “?”/belum terverifikasi).

**Praktik visual yang tidak boleh:**
- ❌ Gradasi biru/ungu ala SaaS, neon, glassmorphism berat.
- ❌ Hitam pekat sebagai warna utama; teks body hitam murni (gunakan Ink #4A2925).
- ❌ Teks kecil berwarna Gold #D4AF37 di atas krem (kurang terbaca; gunakan #8A6A22).
- ❌ Font selain Playfair/Poppins/Allura; Allura untuk paragraf.
- ❌ Bunga berlebihan (lebih dari 1–2 per desain) atau opacity penuh yang menutupi teks.
- ❌ UI palsu yang menampilkan fitur yang belum ada.
- ❌ Memakai monogram N&D / ilustrasi pasangan sebagai logo NadheWedd.
- ❌ Menampilkan undangan asli Naubill & Dhea, data rekening, QRIS, alamat, nama/nomor tamu nyata.
- ❌ Memakai aset floral/ornamen di iklan berbayar sebelum lisensi komersial dikonfirmasi.

---

## 7. Rekomendasi Strategi Marketing

> ⚠️ Bagian ini adalah **rekomendasi auditor**, bukan fakta produk. Asumsi pasar ditandai *(perlu divalidasi)*.

### 7.1 Target pasar potensial
1. **Pasangan muda 23–32 tahun di Makassar & Sulawesi Selatan** yang aktif di Instagram/TikTok dan merencanakan pernikahan 3–9 bulan ke depan.
2. **Keluarga penyelenggara** (orang tua/kakak) yang mengelola daftar tamu besar *(asumsi: pernikahan adat Bugis-Makassar umumnya bertamu banyak; perlu divalidasi)*.
3. **Wedding organizer** yang ingin menambah layanan digital tanpa membangun sistem sendiri.
4. **Pasangan yang sudah memesan undangan cetak** dan ingin versi digital yang selaras.

### 7.2 Segmentasi & paket yang cocok

| Segmen | Kebutuhan utama | Paket yang ditawarkan | Pesan kunci |
| --- | --- | --- | --- |
| Budget-conscious / acara kecil | Undangan cantik & praktis | **Essential Rp 399.000** | “Undangan personal dengan nama setiap tamu.” |
| Tamu banyak (300+), keluarga besar | Antrean meja tamu, rekap kehadiran | **Elegant** → upsell **Signature** | “Tanpa antre menulis buku tamu.” |
| Pasangan aktif sosial media | Momen & foto | **Signature** (paket unggulan) | “Foto dari setiap tamu, dalam satu album.” |
| Keluarga yang tidak mau repot hari H | Ada petugas di lokasi | **Signature Plus** | “Operator, tablet, dan banner kami siapkan.” |
| WO / vendor | Nilai tambah untuk klien | Paket + skema referral *(diusulkan)* | “Layanan digital lengkap tanpa membangun sistem sendiri.” |

### 7.3 Keunggulan yang paling layak ditonjolkan di iklan (urutan prioritas)
1. **“Tamu disambut dengan namanya”**: Mode Kamera, momen paling visual dan emosional.
2. **Tanpa antre menulis buku tamu**: scan QR, otomatis tercatat.
3. **Satu rangkaian:** undangan → check-in → album (pembeda utama vs undangan biasa).
4. **Frame Studio:** foto tamu langsung berbingkai nama pengantin, siap posting.
5. **Tanpa install aplikasi:** ramah untuk tamu orang tua.
6. **Desain mengikuti undangan cetak.**
7. **Harga jelas** mulai Rp 399.000; bundling hemat hingga ± Rp 350.000. Harga dicantumkan terbuka, sementara dua penyedia Makassar dalam kajian internal tidak mempublikasikan harga.

### 7.4 Ide campaign Instagram & TikTok

**Prasyarat produksi:** buat **screen recording asli** Mode Kamera, undangan, dan Frame Studio dengan data fiktif (saat ini baru ada screenshot statis).

| # | Ide | Format | Hook / isi |
| --- | --- | --- | --- |
| 1 | **“Disambut dengan Nama”** | Reels/TikTok 15–20 dtk | Tamu menunjukkan QR → layar “Selamat Datang [nama]” + bunyi chime. Hook: *“Bayangkan tamu Anda disambut seperti ini.”* |
| 2 | **Buku Tamu Kertas vs NadheWedd** | Split-screen | Kiri: antre menulis; kanan: scan 3 detik. |
| 3 | **“Satu Link, Semua Beres”** | Carousel 7 slide | Sampul nama → countdown → GPS → RSVP → amplop → QR → terima kasih (screenshot 01–12). |
| 4 | **POV: Jadi Panitia Hari H** | Reels | Panitia buka check-in → dashboard “Sudah Datang” bertambah → ekspor data. |
| 5 | **Frame Studio Collection Vol. 01** | Carousel/Reels | Satu foto tamu dengan 6 bingkai berbeda; ajak audiens memilih favorit (engagement). |
| 6 | **Undangan Digital Senada Undangan Cetak** | Before/after | Undangan cetak di meja → versi digital dengan motif sama *(butuh contoh nyata)*. |
| 7 | **Behind the Scene: Implementasi Perdana** | Mini-dokumenter | Cerita pernikahan pertama yang memakai NadheWedd, **dengan izin pasangan**. |
| 8 | **Paket Mana yang Cocok?** | Carousel kuis | “Tamu < 150? Essential. Tamu ramai? Elegant. Ingin semua? Signature.” |
| 9 | **FAQ Series** | Reels pendek | “Tamu harus install aplikasi?”, “Kalau tamu lupa QR?”, “Butuh internet?” (jawab jujur). |
| 10 | **Checklist Persiapan Nikah** | Carousel edukasi | Konten bermanfaat dengan NadheWedd sebagai solusi bagian daftar tamu & dokumentasi. |

**Pilar konten:** Produk (40%) · Edukasi persiapan nikah (25%) · Bukti/cerita (20%, setelah ada) · Promo/paket (15%).
**CTA konsisten:** “Konsultasi gratis via WhatsApp 0852 1513 7709.”

### 7.5 Peluang partnership dengan WO & vendor

| Partner | Alasan cocok | Bentuk kerja sama *(diusulkan)* |
| --- | --- | --- |
| **Wedding Organizer** | Mereka mengurus meja penerima tamu & rekap; dashboard & ekspor CSV memudahkan kerja WO | Referral fee/komisi per paket, harga khusus WO, co-branding di X-banner |
| **Percetakan undangan** | Produk “desain mengikuti motif undangan cetak” sangat cocok | Bundling cetak + digital; QR di undangan cetak |
| **Fotografer / videografer** | Web Album melengkapi dokumentasi profesional dengan sudut pandang tamu | Saling rekomendasi; frame custom co-branded |
| **Venue / gedung / hotel** | Butuh koneksi internet stabil di meja tamu | Rekomendasi vendor resmi; info Wi-Fi venue untuk SOP |
| **Penyedia usher / among tamu** | Melengkapi Signature Plus (operator) | Kolaborasi tenaga operator check-in |
| **MUA, dekorasi, katering** | Jaringan rekomendasi pengantin | Cross-promo konten & giveaway bersama |

Catatan: **belum ada program partner/reseller** di project. Komisi, harga WO, dan co-branding perlu ditetapkan pemilik terlebih dahulu.

### 7.6 Strategi penawaran untuk pasar Makassar
1. **Bukti lokal dulu:** dokumentasikan implementasi perdana (waktu check-in, kelancaran, kesan keluarga, **dengan izin**) sebelum membuat klaim performa. Ini juga rekomendasi kajian internal.
2. **Buat demo live publik** (data fiktif). Tanpa demo, prospek hanya melihat screenshot.
3. **Jual Signature sebagai “default”:** selisihnya hanya Rp 250.000 dari Elegant, tetapi sudah mendapat album + Frame Studio.
4. **Tonjolkan transparansi harga** dibanding penyedia lokal yang meminta “tanya admin”.
5. **Jangan perang harga** dengan platform nasional murah (mis. kredit/akses software). Jual *managed service* + desain custom + layanan lokal.
6. **Rangkaian adat berhari-hari** *(perlu divalidasi)*: aturan “1 acara = akad & resepsi di hari yang sama” berarti acara di hari berbeda (mis. malam mappacci) dihitung terpisah. Pertimbangkan paket multi-acara. Ini butuh keputusan pemilik dan saat ini **belum ada**.
7. **Kanal offline:** X-banner QR album di acara klien sebagai iklan gratis (setiap tamu yang upload foto melihat brand NadheWedd), serta brosur di pameran pernikahan lokal.
8. **SOP koneksi:** karena check-in butuh internet, siapkan penjelasan (Wi-Fi/hotspot cadangan) sebagai bagian penawaran agar keluarga merasa tenang.
9. **Lengkapi fondasi sebelum iklan berbayar:** akun IG/TikTok resmi, Google Business Profile, domain aktif, lisensi aset floral, logo resmi.

---

## 8. Checklist sebelum kampanye berbayar
- [ ] Lisensi komersial bunga & ornamen dikonfirmasi.
- [ ] Logo resmi NadheWedd (atau tetapkan wordmark sebagai logo final).
- [ ] Akun Instagram & TikTok resmi dibuat (lalu isi `brand.sameAs` di website).
- [ ] Domain nadhewedd.com aktif.
- [ ] Demo live publik (data fiktif).
- [ ] Screen recording produk.
- [ ] Izin Naubill & Dhea untuk konten implementasi perdana; update section “Implementasi Perdana” ke status selesai.
- [ ] Testimoni nyata pertama (tertulis/video, dengan izin).
- [ ] Penamaan seragam: “Web Album” (termasuk `og-image.png`).
