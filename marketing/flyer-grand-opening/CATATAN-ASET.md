# Flyer Grand Opening — Catatan Aset (revisi 2)

**Status: DRAFT.** Harga sudah final (pemilik, 12 Des 2026); pemeriksaan di bawah belum selesai.

## File
| File | Ukuran | Pakai untuk |
| --- | --- | --- |
| `output/NadheWedd-GrandOpening-Feed-1080x1350.png` | 1080×1350 | Instagram Feed |
| `output/NadheWedd-GrandOpening-Feed-1080x1350@2x.png` | 2160×2700 | Versi tajam / cetak |
| `output/NadheWedd-GrandOpening-Story-1080x1920.png` | 1080×1920 | IG Story / WhatsApp Story |
| `output/NadheWedd-GrandOpening-Story-1080x1920@2x.png` | 2160×3840 | Versi tajam / cetak |
| `output/feed.html`, `output/story.html` | — | Sumber desain |
| `make-flyer.mjs` | — | Generator. Teks/harga ada di objek `promo` |
| `capture-demo.mjs` | — | Mengambil ulang screenshot demo (lihat langkah di header file) |
| `screenshots-demo/demo-01…07.png` | 780×1688 | Screenshot asli demo, siap dipakai konten lain |

## Harga di flyer (final)
| Paket Digital Wedding Invitation | Normal | Promo | Hemat |
| --- | --- | --- | --- |
| Basic | Rp149.000 | Rp100.000 | Rp49.000 |
| Premium | Rp399.000 | Rp299.000 | Rp100.000 |

Headline: "Hemat hingga Rp100.000 — untuk 100 pemesan pertama".

## Sumber screenshot (asli, data fiktif)
Mesin undangan multi-klien `IT PROJECT/WebSite/nadhewedd-client`, demo **contoh-maroon-klasik**:
pasangan fiktif **Rizky & Aulia**, 12 Juni 2027, "Masjid Raya Contoh", tamu fiktif "Bapak Ahmad & Keluarga",
backend mock (tidak ada data tersimpan). Disajikan dari `dist/` yang sudah ada (build 8 Des, sesuai source)
lewat `vite preview`. Repo itu **tidak diubah**.

| Screenshot | Feed | Story |
| --- | --- | --- |
| demo-01-sampul (sampul + nama tamu) | ✓ depan | ✓ tengah |
| demo-04-acara (Akad Nikah) | ✓ belakang | — |
| demo-05-countdown | — | ✓ kiri |
| demo-06-rsvp | — | ✓ kanan |
| demo-02-hero, demo-03-mempelai, demo-07-ucapan | cadangan | cadangan |

## Sumber fitur per paket
`nadhewedd-client/docs/PAKET-BASIC-VS-PREMIUM.md` + `src/lib/template.ts` (bukan paket Essential di landing page).
- Basic: sampul nama tamu · profil mempelai & info acara · hitung mundur · RSVP & ucapan · Google Maps · amplop transfer.
- Premium: semua Basic + kisah cinta · ornamen bunga bergerak · rute dari lokasi tamu · QRIS.
- **Sengaja tidak dicantumkan:** musik (engine belum punya lagu bebas royalti, player tersembunyi), galeri (belum dibangun), revisi & masa aktif (masih angka usulan), "3 tema" (tema sage berwarna hijau).

## Pemeriksaan yang belum selesai
1. **Website tidak sinkron dengan harga ini.** Lihat bagian "Website" di bawah. Belum diubah dan menunggu konfirmasi.
2. **Ilustrasi pengantin di demo = file yang sama persis dengan ilustrasi Naubill & Dhea** (`couple-hero.png`, identik byte-per-byte). Nama di flyer sudah fiktif dan wajah ilustrasinya tanpa detail, tapi gambarnya tetap gambar mereka. Pilihan: izin pasangan, atau ilustrasi generik untuk template Maroon Klasik.
3. "Kisah cinta" tercatat sebagai fitur Premium, tetapi di kode masih tampil juga di Basic (catatan internal di dokumen paket).
4. **www.nadhewedd.com** belum terkonfirmasi aktif (`docs/LAUNCH.md`).
5. Lisensi komersial bunga/ornamen (ikut terlihat di screenshot) belum dikonfirmasi.
6. S&K promo (periode, cara klaim) belum ditulis; flyer hanya mencantumkan "S&K berlaku".

## Website (`src/config/site.ts`), belum diubah
- `packages.single` → "Undangan Basic Rp 149.000" ✓ sesuai.
- `packages.single` → "Undangan Premium **Rp 349.000–499.000**" ✗ tidak sama dengan harga tetap Rp399.000.
- `packages.items` → paket **Essential Rp 399.000** berisi item "**Undangan Digital Premium**". Nama ini bisa disangka produk yang sama dengan Premium di flyer. Perubahan di sini berdampak ke paket Essential, jadi perlu keputusan pemilik.
- Website belum punya rincian fitur Basic vs Premium.
- Landing page masih memakai screenshot Naubill & Dhea (`src/assets/screenshots/01…08`).
