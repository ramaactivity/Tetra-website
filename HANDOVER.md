# HANDOVER — Tetra Photobooth Website

Terakhir diperbarui: **Selasa, 29 Des 2026**. Dibuat pertama kali dari memori proyek + `git log`; baca ini dulu, lalu
`git log --oneline -20` dan memori proyek (`~/.claude/projects/-Users-masrampc-Proyek-TETRA-PHOTOBOOTH-WEBSITE/memory/MEMORY.md`).

## Posisi sekarang

- Live di https://tetraphoto.com. Deploy = `git push` ke `main` → GitHub Actions → Vercel (akun `visualtetra@gmail.com`,
  push sebagai `rama.activity98@gmail.com`) — detail di [deploy.md](deploy.md). Jangan deploy lewat Vercel CLI.
- **122 artikel** di `content/artikel/` (semua sudah tayang, terakhir terbit 29 Des; tidak ada yang terjadwal).
  Aturan, jadwal & cara menambah: `docs/08_ARTIKEL_SEO_GEO.md`; pengecek: `npm run cek-artikel`.
- Riset aktif: `docs/12_RISET_RAMADAN_LEBARAN.md` (seri Ramadan–Syawal) dan `docs/13_RISET_JAKARTA_PIK_TIONGHOA.md`
  (seri Imlek/Tionghoa/grand opening/Jakarta) — antrean artikel keduanya sudah habis per 17 Des.
  Terbaru: `docs/14_RISET_ARTIKEL_SUSUNAN_ACARA.md` (susunan acara + naskah unduhan; §5 = batch 2 artikel tanggal, venue, dan sisanya; antrean habis).
- Fakta layanan satu sumber: `lib/facts.ts`. Format pesan WA = kontrak dengan bot (`npm run check`).

## Pekerjaan terakhir

- **17 Des 2026** (sesi besar): seri Ramadan–Lebaran (bukber, halal bihalal keluarga/perusahaan/sekolah, Syawal), seri Imlek &
  Tionghoa (persiapan Imlek, acara Imlek di kantor, ucapan Imlek, sangjit, tea pai, pernikahan Tionghoa, pemberkatan), grand opening,
  ulang tahun ke-60, gala dinner; halaman area Jakarta, Jakarta Utara, PIK 2 diperkuat; hero "dinding cetakan" di semua halaman;
  logo klien baru; `lastmod` di sitemap artikel (kuota "Minta pengindeksan" GSC habis hari itu).
- **22 Des 2026** (dari sesi repo Tiska): 4 artikel menaut ke panduan pasangannya di tiskacatering.com — halal-bihalal-kantor,
  halal-bihalal-keluarga-besar, acara-imlek-di-kantor, bukber-perusahaan-jakarta (Tiska menautkan balik). Aturan: panduan ↔ panduan
  untuk acara yang sama, satu kalimat, **jangan ditambah massal** atau ke halaman jualan.

- **29 Des 2026**: 10 artikel baru (susunan acara lamaran, HUT perusahaan, perpisahan karyawan, launching produk, perpisahan sekolah,
  wisuda TK; teks MC resepsi; games gathering; sewa polaroid; ukuran backdrop) + 5 naskah Word + 2 kit Excel. 13 artikel lama diberi satu
  tautan masuk; angka cetak The Green Peak (80 lembar) dilengkapi di `tempat-gathering-di-puncak`. Alasan & sumber: `docs/14`.
- **29 Des 2026 (batch 2)**: 18 artikel. Tanggal: merah 2027, cantik 2027, menikah 2027/2028/2029/2030, lamaran, jadian. Lainnya: ngunduh
  mantu, bridal shower, hashtag, prom night, sambutan pernikahan, 17 Agustus di kantor, tema gathering, venue wedding Depok/Bekasi/Tangerang.
  2 naskah Word + 1 kit Excel. 18 artikel lama diberi tautan masuk. Sumber & peran tiap artikel: `docs/14` §5.
- **29 Des 2026**: `venue-pernikahan-bogor` ditulis ulang (slug tetap): Kota Bogor per kecamatan, Kabupaten per lima wilayah, kapasitas,
  outdoor, 1.000 tamu, batas administrasi & KUA. `### ` di artikel sekarang punya gaya sendiri. Sumber: `docs/14` §5b.

## Menunggu Rama

- [ ] **22 artikel belum diminta pengindeksannya** (status 1 Jan 2027 20.22 WIB: **144/171 di Google**, 27 belum, semuanya artikel). Putaran
      berikutnya **2 Jan sesudah 20.20 WIB**. Dahulukan tanggal-cantik-menikah-2028, susunan-acara-ngunduh-mantu, photobooth-reuni,
      photobooth-untuk-perpisahan-sekolah, susunan-acara-perpisahan-sekolah, susunan-acara-wisuda-tk, photobooth-event-lari,
      mingle-photobooth-vs-photobooth, sambutan-pernikahan, hashtag-pernikahan, bridal-shower; yang sekolah paling lambat Februari.
- [ ] **±September 2027**: SKB libur 2028 terbit → perbarui tanggal-cantik-menikah-2028 dan buat tanggal merah 2028.
- [ ] **±Maret 2027**: cek ulang surat edaran perpisahan sekolah (Jabar & DKI) sebelum musimnya, lalu perbarui artikelnya.
- [ ] **Search Console → Minta pengindeksan**, jatah ±11/hari. Akun pemilik `tetraphotobooth@gmail.com` ada di Chrome
      profil "t" (tersambung ke Claude in Chrome sejak 28 Des, juga login Ops) → buka `search.google.com/search-console?resource_id=sc-domain:tetraphoto.com`,
      ketik URL di kolom atas, klik "Minta pengindeksan", tunggu ±1 menit, lalu catat di Ops (tabel `website_index_requests`).
      1 Jan 20.08-20.20 WIB: 11 diminta, ke-12 "Kuota Terlampaui"; 6 masuk dalam hitungan menit. Diminta tapi belum dikunjungi:
      photobooth-outdoor, photobooth-brand-activation, gathering-kantor-puncak, intimate-wedding, sewa-360-video-booth (permintaan kedua;
      yang pertama 29 Des, teknis bersih). Cek ulang dulu sebelum putaran berikutnya, jangan langsung minta lagi.
      Chrome tidak mau terbuka (1 Jan)? Biasanya Chrome headless sisa sesi lain → `open -na "Google Chrome"`, lalu menu Profiles → tetra.
      Pola jatah: ±11 per putaran, terbuka lagi ±24 jam sesudah putaran sebelumnya (bukan tengah malam WIB).
      Cek API dulu tepat sebelum minta: sebagian masuk sendiri (buku-tamu-pernikahan membuang 1 jatah).
      Jebakan: tab Inspeksi URL lama menampilkan hasil saat dibuka dulu (kasus Cinere) → ketik ulang URL-nya sebelum percaya.
      Daftar lengkap yang belum di Google: jalankan ulang cek URL Inspection (GSC_SA_KEY di tetra-ops/.env.local) — jangan pakai daftar basi.
- [ ] **Bing**: 51/143 di indeks (cek 29 Des). Kirim otomatis tiap pagi dari Ops (DR-117), terbukti jalan 29 Des. 28 Des 93 halaman dikirim (SubmitUrlBatch + IndexNow): 68 belum pernah dirayapi + 25 yang
      statusnya tak terbaca (ThrottleHost). Cek ulang ±4 Jan lewat baris Bing di Ops; sisa kuota bulanan 307.
- [ ] **±14 Jan 2027**: cek GSC halaman area Jakarta, Jakarta Utara, PIK 2 setelah diperkuat 17 Des.
- [ ] **Google Business Profile** masih belum terverifikasi (opsi satu-satunya: video). Detail percobaan di memori `seo-offpage-todo`.
- [ ] **Backup LumaBooth** (153 acara, ±171,6 GB) — langganan habis **Januari 2027**. Rama bilang "nanti dulu"; perlu keputusan
      biaya R2 sebelum mulai salin (memori `lumabooth-backup`).
- [ ] Photobooth online (`/photobooth-online`, noindex): gerbang kontak masih demo (tidak menyimpan data) — sebelum dibuka publik
      butuh tabel/endpoint Ops + update /privasi (memori `photobooth-online`).

## Ditunda atas kata Rama ("nanti")

Kalkulator harga · halaman lokasi/kontak (menunggu GBP) · form cek ketersediaan tanggal · testimoni asli + `aggregateRating`.

## Setelah musim

- Ramadan 2027 (±8 Feb–9 Mar) adalah musim tersepi Tetra: ukur hasil seri bukber/halal bihalal di GSC & Ops setelah Lebaran
  sebelum menambah artikel bukber lagi (memori `segmen-ramadan`).
- Artikel Tetra sengaja **tanpa tahun** (jadwal relatif H-/H+ Lebaran), kecuali judul tren seperti `tren-pernikahan-2027` dan artikel tanggal merah/cantik (permintaan Rama 29 Des).

## Catatan kerja

- Verifikasi standar: `npx tsc --noEmit` → `npm run cek-artikel` → `next build` → push → `gh run watch` → curl halaman live →
  IndexNow (kunci `public/<32 hex>.txt`, lib/indexnow.ts; memori `indexnow`).
- Sering ada sesi paralel di repo ini: per 22 Des, `AGENTS.md` (modified), `.mcp.json` dan `docs/UPDATE-PRICELIST-2026-10.md`
  (untracked) bukan milik sesi yang menulis handover ini — jangan di-stage tanpa cek.
- UI: baca DESIGN.md + memori `kartu-tipis`, `hero-dinding-cetakan`, `mobile-no-motion`, `header-tag-is-fixed` sebelum mengubah tampilan.
