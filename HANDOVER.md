# HANDOVER — Tetra Photobooth Website

Terakhir diperbarui: **Selasa, 29 Des 2026**. Dibuat pertama kali dari memori proyek + `git log`; baca ini dulu, lalu
`git log --oneline -20` dan memori proyek (`~/.claude/projects/-Users-masrampc-Proyek-TETRA-PHOTOBOOTH-WEBSITE/memory/MEMORY.md`).

## Posisi sekarang

- Live di https://tetraphoto.com. Deploy = `git push` ke `main` → GitHub Actions → Vercel (akun `visualtetra@gmail.com`,
  push sebagai `rama.activity98@gmail.com`) — detail di [deploy.md](deploy.md). Jangan deploy lewat Vercel CLI.
- **95 artikel** di `content/artikel/` (semua sudah tayang, terakhir terbit 17 Des; tidak ada yang terjadwal).
  Aturan, jadwal & cara menambah: `docs/08_ARTIKEL_SEO_GEO.md`; pengecek: `npm run cek-artikel`.
- Riset aktif: `docs/12_RISET_RAMADAN_LEBARAN.md` (seri Ramadan–Syawal) dan `docs/13_RISET_JAKARTA_PIK_TIONGHOA.md`
  (seri Imlek/Tionghoa/grand opening/Jakarta) — antrean artikel keduanya sudah habis per 17 Des.
- Fakta layanan satu sumber: `lib/facts.ts`. Format pesan WA = kontrak dengan bot (`npm run check`).

## Pekerjaan terakhir

- **17 Des 2026** (sesi besar): seri Ramadan–Lebaran (bukber, halal bihalal keluarga/perusahaan/sekolah, Syawal), seri Imlek &
  Tionghoa (persiapan Imlek, acara Imlek di kantor, ucapan Imlek, sangjit, tea pai, pernikahan Tionghoa, pemberkatan), grand opening,
  ulang tahun ke-60, gala dinner; halaman area Jakarta, Jakarta Utara, PIK 2 diperkuat; hero "dinding cetakan" di semua halaman;
  logo klien baru; `lastmod` di sitemap artikel (kuota "Minta pengindeksan" GSC habis hari itu).
- **22 Des 2026** (dari sesi repo Tiska): 4 artikel menaut ke panduan pasangannya di tiskacatering.com — halal-bihalal-kantor,
  halal-bihalal-keluarga-besar, acara-imlek-di-kantor, bukber-perusahaan-jakarta (Tiska menautkan balik). Aturan: panduan ↔ panduan
  untuk acara yang sama, satu kalimat, **jangan ditambah massal** atau ke halaman jualan.

## Menunggu Rama

- [ ] **Search Console → Minta pengindeksan**, jatah ±11/hari. Akun pemilik `tetraphotobooth@gmail.com` ada di Chrome
      profil "t" (tersambung ke Claude in Chrome sejak 28 Des, juga login Ops) → buka `search.google.com/search-console?resource_id=sc-domain:tetraphoto.com`,
      ketik URL di kolom atas, klik "Minta pengindeksan", tunggu ±1 menit, lalu catat di Ops (tabel `website_index_requests`).
      Status 29 Des 13.36 WIB (URL Inspection): **107/143 di Google, 36 belum (semuanya artikel)**. Semua halaman yang pernah diminta
      s.d. 28 Des sudah masuk, tidak ada yang ditolak. 36 sisanya tidak beda mutu dari yang sudah masuk (kata, kemiripan, tautan
      masuk setara; teknis bersih) → belum dikunjungi, bukan perlu diperbaiki. 29 Des baru 2 yang berhasil (photobooth-unlimited,
      sewa-360-video-booth), lalu kuota habis → **mulai dari photobooth-acara-kantor**; dahulukan yang dekat ke booking.
      Kuota diduga reset ±15.00 WIB (tengah malam Pasifik) atau 24 jam berjalan, bukan tengah malam WIB → coba sesudah 15.00.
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
- Artikel Tetra sengaja **tanpa tahun** (jadwal relatif H-/H+ Lebaran), kecuali judul tren seperti `tren-pernikahan-2027`.

## Catatan kerja

- Verifikasi standar: `npx tsc --noEmit` → `npm run cek-artikel` → `next build` → push → `gh run watch` → curl halaman live →
  IndexNow (kunci `public/<32 hex>.txt`, lib/indexnow.ts; memori `indexnow`).
- Sering ada sesi paralel di repo ini: per 22 Des, `AGENTS.md` (modified), `.mcp.json` dan `docs/UPDATE-PRICELIST-2026-10.md`
  (untracked) bukan milik sesi yang menulis handover ini — jangan di-stage tanpa cek.
- UI: baca DESIGN.md + memori `kartu-tipis`, `hero-dinding-cetakan`, `mobile-no-motion`, `header-tag-is-fixed` sebelum mengubah tampilan.
