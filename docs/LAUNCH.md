# Launch checklist — nadhewedd.com

Semua SEO di kode sudah siap. Domain default di kode: `https://nadhewedd.com`
([src/config/site-url.ts](../src/config/site-url.ts)). Yang tersisa di bawah ini harus dikerjakan
manual karena butuh login ke akun lo.

## Sudah otomatis (tidak perlu disentuh)

| Item | Di mana |
| --- | --- |
| Title, description (dengan "Paket mulai Rp 399.000"), `lang="id"`, satu H1 | `seo` di `src/config/site.ts` |
| Canonical, `og:url`, OG image absolut, Twitter card | `src/layouts/Base.astro` |
| `meta robots` index + preview gambar besar | `Base.astro` |
| JSON-LD: Organization, WebSite, WebPage, Service + 4 paket berharga (IDR), FAQPage | `src/lib/schema.ts` (dibaca dari `site.ts`) |
| `sitemap.xml` (dengan lastmod), `robots.txt` | `src/pages/[seo].ts` |
| Halaman 404 (noindex) | `src/pages/404.astro` |
| Favicon, apple-touch-icon, icon 192/512, `site.webmanifest` | `public/` |
| Redirect `www.nadhewedd.com` → `nadhewedd.com`, header keamanan, cache aset | `vercel.json` |
| URL ikut domain Vercel sebelum domain tersambung (preview link tetap jalan) | `site-url.ts` |

## Manual — urutan yang disarankan

### 1. Domain
- [ ] Beli `nadhewedd.com` (cek dulu masih tersedia).

### 2. Vercel
- [ ] Import repo `Billyode03/nadheWedd_LP` → Deploy (preset Astro, sudah diatur di `vercel.json`).
- [ ] Settings → Build and Deployment → Node.js Version: **24.x**.
- [ ] Settings → Domains → tambah `nadhewedd.com` dan `www.nadhewedd.com`.
- [ ] Di registrar domain, isi record DNS **persis seperti yang ditampilkan Vercel**, tunggu status Valid + SSL aktif.
- [ ] Settings → Environment Variables → `SITE_URL` = `https://nadhewedd.com` (Production) → **Redeploy**.
- [ ] Plan: Hobby tidak untuk pemakaian komersial; Pro menghilangkan risiko penangguhan.

### 3. Cek setelah live
- [ ] `https://nadhewedd.com/robots.txt` dan `/sitemap.xml` terbuka dan berisi `nadhewedd.com`.
- [ ] View source halaman: `rel="canonical"` = `https://nadhewedd.com/`.
- [ ] `https://www.nadhewedd.com` redirect ke `https://nadhewedd.com`.
- [ ] Preview link: tempel URL di [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) → "Scrape Again" (WhatsApp memakai data yang sama), lalu kirim link ke diri sendiri di WhatsApp.
- [ ] [Rich Results Test](https://search.google.com/test/rich-results) dan [Schema Validator](https://validator.schema.org/): tidak ada error.
- [ ] [PageSpeed Insights](https://pagespeed.web.dev/) versi mobile.

### 4. Google Search Console
- [ ] Tambah property **Domain** `nadhewedd.com` (verifikasi lewat record TXT di registrar), **atau**
      property URL-prefix dengan metode HTML tag → tempel nilai `content` ke
      `seo.googleSiteVerification` di `site.ts` → push.
- [ ] Sitemaps → kirim `https://nadhewedd.com/sitemap.xml`.
- [ ] URL Inspection → `https://nadhewedd.com/` → Request indexing.

### 5. Bing Webmaster Tools
- [ ] Import dari Google Search Console (paling cepat), atau tempel kode ke `seo.bingSiteVerification`.

### 6. Opsional, setelah siap
- [ ] Google Business Profile sebagai *service-area business* (tanpa alamat publik), isi website + WhatsApp.
- [ ] Akun sosial resmi (mis. Instagram) → isi URL-nya di `brand.sameAs` di `site.ts` → push.
- [ ] Analytics (mis. Vercel Web Analytics) — belum dipasang; minta kalau mau.

### 7. Sebelum link disebar
- [ ] Lisensi komersial gambar bunga & ornamen sudah dikonfirmasi.
- [ ] Izin Naubill & Dhea untuk ilustrasi, monogram, dan screenshot undangan mereka.

## Catatan jujur
- Google saat ini menampilkan rich result FAQ hampir hanya untuk situs pemerintah/kesehatan. Schema
  FAQ tetap valid dan dipakai mesin lain (Bing, AI search); jangan berharap FAQ muncul di Google.
- Harga di schema `Offer` membantu mesin pencari memahami paket, tapi Google tidak menjanjikan
  menampilkannya untuk layanan (Service).
- Peringkat butuh waktu (minggu–bulan) dan konten; schema/meta hanya memastikan halaman terbaca benar.
