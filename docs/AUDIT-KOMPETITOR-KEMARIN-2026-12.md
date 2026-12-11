# Audit kompetitor: kemarinphotobooth.site (11 Des 2026)

Diaudit lewat Chrome headless + Playwright (desktop 1280 px, HP Pixel 7 412 px) dan Claude in Chrome
(uji tombol durasi). Data mentah: HTML, robots, sitemap, JSON-LD halaman beranda, paket, event, blog.

## Profil singkat

- Pemain **baru**: domain dibuat 14 Nov 2026, klaim sendiri "9 acara berhasil ditangani".
- Area: Kota Bekasi & Jakarta (gratis transport), Jabodetabek lain + Bandung tanya admin. Tidak menyentuh Bogor.
- Harga: Essential Rp1,7 jt / Signature Rp2,3 jt / Mingle Rp2,3 jt (2 jam unlimited), ada harga coret
  (Rp2,15 jt / Rp2,75 jt). Lite (kuota 80/160 cetak) dan Digital Only. DP 30%, batal H-1 DP hangus.
- Teknologi: HTML statis di belakang Cloudflare, beranda 67 KB HTML, 53 gambar (srcset WebP).
- Pelacakan: Meta Pixel + GA (setelah persetujuan cookie), event kustom ke Pixel.

## Yang bagus dan layak diambil (lalu dimodifikasi)

| # | Fitur mereka | Kenapa bagus | Versi Tetra yang disarankan |
|---|---|---|---|
| 1 | **Tombol durasi 2/3/4/5/6/8 jam** di atas kartu paket; harga semua kartu berubah langsung | Klien langsung tahu harga sesuai kebutuhannya tanpa chat dulu (Hick: satu pilihan, hasil langsung) | Pilihan durasi di kartu paket kalau pricelist Tetra punya harga per jam; angka dari satu sumber data |
| 2 | **Katalog template bernomor** (Desain 4R 01, Photostrip 03…) + kolom "Kode template" di form | Klien memilih desain sendiri, admin tidak perlu kirim katalog bolak-balik | Galeri frame Tetra diberi kode; kode ikut masuk pesan WA |
| 3 | **Form cek tanggal → pesan WA terisi** (nama, tanggal, lokasi, jenis acara, paket, durasi, kode template, add-on, catatan) + tombol **"Salin pesan"** kalau WA tidak terbuka | Pesan pertama klien sudah lengkap; cadangan salin menolong HP yang memblokir deep link | Tambah add-on & kode template + tombol salin. **Wajib sinkron dengan parser bot WA** (lihat memori kontrak pesan WA) |
| 4 | Ketentuan DP & pembatalan **ditulis tepat di atas tombol kirim** | Tidak ada kejutan di chat; klien yang lanjut sudah setuju syaratnya | Satu kalimat DP + pelunasan dari `lib/facts.ts` di atas tombol |
| 5 | **Halaman per paket** (`/paket-harga/essential/` dll.): tabel harga per durasi, fasilitas, add-on, FAQ | Menangkap pencarian ber-niat beli per produk | Halaman per produk Tetra (Classic, Photo Stage, 360 Spin, Magazine Box) — beda dari artikel yang sifatnya informasi |
| 6 | **Foto alat asli**: kamera mirrorless, lighting, booth kayu, tripod | Bukti fisik, bukan klaim; menaikkan kepercayaan | Seksi "alat yang kami bawa" pakai foto alat Tetra sendiri |
| 7 | Di HP, **paket rekomendasi (Signature) dipindah ke urutan pertama** | Yang ingin didorong muncul paling dulu di layar kecil (Fitts/Hick) | Terapkan di kartu paket versi HP |
| 8 | Penjelasan **ukuran cetak konkret** ("4 × 6 inci · ±10,2 × 15,2 cm") dengan pratinjau vertikal/horizontal | Fakta tegas yang mudah dikutip mesin pencari & AI | Tetra sudah punya FormatScrolly + artikel ukuran frame; tambahkan angka cm di kartu format |
| 9 | Add-on merchandise (acrylic frame, tote bag, album magnet) | Upsell bernilai tambah | Keputusan bisnis Rama — hanya kalau Tetra memang mau menjual |
| 10 | Artikel berbentuk pertanyaan nyata: "Photobooth 2 jam cukup untuk 200 tamu?" | Pola yang sering dikutip AI Overview/ChatGPT | Tambah ke rencana konten di `docs/08_ARTIKEL_SEO_GEO.md` (cek dulu belum ada) |

## Yang jangan ditiru

- **Harga coret** hanya boleh kalau harga normalnya memang pernah berlaku; harga coret karangan berisiko
  dianggap menyesatkan (UU Perlindungan Konsumen). Begitu juga promo "10 pasangan pertama" — hanya kalau nyata.
- Statistik lemah/omong kosong: "9 acara", "100% tamu tersenyum" dalam grid 4 kartu seragam (pola AI slop).
  Tetra punya bukti yang jauh lebih kuat: Google ★5,0 dari 26 ulasan.
- Kontrol bawaan browser (`<select>`, `<input type=date>`, checkbox native) — dilarang di aturan desain Rama.
- Hiasan cat biru melayang, pita marquee yang keluar layar, dan banner cookie yang menutupi tombol CTA di HP.
- Konten disembunyikan sampai di-scroll (scroll-reveal): screenshot full-page headless kosong setelah hero.
  Teks tetap ada di HTML jadi Google aman, tapi pratinjau/alat yang tidak scroll melihat halaman kosong.
- `og:image` = logo di semua halaman (pratinjau WA/sosmed jadi hambar).
- Mode gelap — tidak menambah booking, tidak perlu.

## Sisi SEO & GEO

### Perbandingan

| Aspek | Kemarin | Tetra (tetraphoto.com) |
|---|---|---|
| Umur domain | ±1 bulan | lebih tua, GSC terverifikasi, 39 halaman diindeks |
| URL di sitemap | 26 (10 blog, 5 event, 4 paket), tanpa `lastmod` | 33 + artikel |
| Halaman area | tidak ada (Bekasi/Jakarta hanya di judul) | ada `/sewa-photobooth/[area]` |
| Title beranda | "Jasa Photobooth Bekasi & Jakarta **Mulai Rp1,7 Juta**" | "Sewa Photobooth Bogor & Jabodetabek — Tetra Photobooth" (tanpa harga) |
| H1 beranda | "Photobooth Unlimited Mulai 1 Jutaan!" (kata kunci + harga) | "Sesuatu untuk dipegang, abadi untuk dikenang." (tanpa kata kunci); ada H2 sebelum H1 |
| Schema | `ProfessionalService` minim (nama, telepon, areaServed) di semua halaman; `BlogPosting` + `BreadcrumbList` di blog; breadcrumb hanya sebagian | `LocalBusiness` lengkap (alamat, jam, sameAs, priceRange, OfferCatalog) + `WebSite` + `FAQPage` |
| FAQ schema | FAQ tampil, **tanpa** `FAQPage` | ada |
| llms.txt | 404 | ada |
| Robots AI | Cloudflare managed: `ai-train=no`, `search=yes`, Amazonbot & Applebot-Extended diblok | — |
| Ulasan/testimoni di situs | tidak ada sama sekali | GBP ★5,0/26 belum ditampilkan maksimal |
| Bobot beranda | 67 KB HTML, 53 `<img>` | 298 KB HTML, 294 `<img>` |

### Kesimpulan SEO

1. **Mereka menang di judul & H1 yang memuat harga** → CTR di hasil Google lebih tinggi untuk pencari harga.
   Tetra kalah di sini padahal secara teknis jauh lebih kuat. Ini perbaikan termurah dengan dampak terbesar.
2. Mereka belum punya otoritas (domain baru, tanpa ulasan, tanpa alamat). Untuk kueri Bogor mereka bukan ancaman;
   untuk "photobooth bekasi / jakarta" mereka akan naik karena halaman event + harga yang tegas.
3. Halaman per paket mereka menargetkan niat beli per produk — celah yang bisa Tetra isi duluan untuk
   360 Spin dan Magazine Box (produk yang mereka tidak punya).
4. Jangan pasang `AggregateRating` untuk bisnis sendiri di situs sendiri (Google tidak menampilkan bintang
   "self-serving" untuk LocalBusiness). Tampilkan ulasan Google sebagai konten biasa dengan tautan ke GBP.

### Kesimpulan GEO (dikutip AI)

- FAQ mereka berisi kalimat fakta yang tegas dan berdiri sendiri ("Booking fee sebesar 30%…",
  "Pembatalan dapat diajukan hingga H-1…") — format yang paling mudah dikutip AI. Tetra sudah punya
  `lib/facts.ts`; pastikan tiap halaman paket/area punya paragraf fakta pendek yang menjawab langsung
  harga mulai, durasi, area gratis transport, DP, dan ukuran area.
- Mereka memblokir pelatihan AI tapi mengizinkan pengambilan untuk jawaban (`use=reference`);
  Tetra dengan llms.txt + FAQPage sudah selangkah di depan.

## Urutan kerja yang disarankan (dampak besar, kerja kecil dulu)

1. Title + H1 beranda memuat kata kunci dan "mulai Rp…" (angka dari pricelist resmi), kalimat puitis tetap
   dipakai sebagai subjudul.
2. Tampilkan ulasan Google asli (kutipan + tautan GBP) dekat kartu paket.
3. Form WA: kode template, add-on, tombol "Salin pesan", kalimat DP di atas tombol — bersamaan dengan
   pembaruan parser bot WA.
4. Paket rekomendasi di urutan pertama versi HP.
5. Halaman per produk (360 Spin, Magazine Box dulu) dengan tabel durasi + FAQ.
6. Pilihan durasi di kartu paket (kalau harga per jam Tetra sudah final).
7. Cek performa beranda (298 KB HTML, 294 gambar) dengan Lighthouse sebelum menambah seksi baru.
