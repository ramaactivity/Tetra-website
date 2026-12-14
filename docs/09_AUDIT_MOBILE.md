# Audit tampilan HP — 4 Des 2026

Nilai dari Rama: **4/10**. Arahan: "harus bener2 native seperti di smartphone", bukan desktop yang dikecilkan.
Diaudit di iPhone 390×844 (Chrome headless, UA iPhone, tanpa animasi sesuai aturan HP) untuk 8 halaman:
beranda, /harga-sewa-photobooth, /pricelist, /galeri, /photobooth/wedding, /sewa-photobooth/bogor, /artikel, satu artikel.

## Prinsip yang dipakai

- **Jakob's Law** (Nielsen, 2000): orang menghabiskan sebagian besar waktunya di aplikasi/situs lain, jadi mereka
  berharap situs kita bekerja seperti yang sudah mereka kenal. Di HP yang dikenal orang Indonesia: Instagram, Tokopedia,
  Shopee, Gojek, WhatsApp. Polanya: **tab bar bawah** untuk 4–5 tujuan utama, header tipis, daftar berbaris dengan
  panah (›), bottom sheet untuk pilihan, kartu yang digeser ke samping (snap), bukan blok raksasa yang ditumpuk.
- NN/g: menu yang disembunyikan (hamburger) kurang ditemukan; navigasi terlihat atau kombinasi lebih baik. Tab bar
  harus jadi chrome utama, jangan ditumpuk dengan bar lain.
- Logo klien di HP: dirapatkan (grid kecil, warna diredam), jangan diperkecil-paksa atau dipotong di tepi layar.
- Aturan Rama: HP tanpa animasi; target sentuh ≥44 px; tidak ada konten terpotong; tidak ada AI slop.

## Temuan per sudut pandang

### 1. Calon customer (orang yang buka dari Google/IG di HP)
- ❌ **Tidak ada menu sama sekali di HP.** Header cuma logo, 3 ikon sosmed, dan "Chat Admin". Untuk ke Galeri,
  Pricelist, Artikel, Area harus scroll sampai footer.
- ❌ **Tombol WhatsApp muncul 3 kali sekaligus** (ikon WA header, "Chat Admin" header, bar bawah). Ramai dan bingung.
- ❌ Logo klien: kartu putih raksasa, dua baris, terpotong di kiri-kanan, makan satu layar penuh (marquee yang dimatikan
  di HP jadi diam terpotong).
- ❌ Beranda 11,7 layar. "Kenapa Tetra" saja 2,7 layar (6 kartu besar dengan ilustrasi kosong). Footer ±1,5 layar
  daftar tautan.
- ❌ /pricelist 15,2 layar; layar efektif tinggal ±640 px karena header + bar chip + bar bawah. Judul bahasa Inggris
  ("Capture fond memories…") di situs berbahasa Indonesia.
- ❌ /harga-sewa-photobooth: harga berupa paragraf panjang, tidak bisa dipindai sekilas.
- ⚠️ Halaman area/acara: 3 foto polaroid tampil sebagian (foto kecil di atas, kartu putih kosong di bawah).

### 2. Owner (Rama)
- Kesan pertama mewah (warna gelap + emas) sudah kuat; masalahnya bentuk, bukan merek.
- Jalur ke WhatsApp sudah ada di mana-mana, tapi tidak ada jalur ke **pricelist** dan **galeri** dari layar atas.
  Sekarang klik tiap tombol tercatat di Tetra Ops → Website → Pengunjung, jadi efek rombakan bisa diukur.

### 3. Front-end / UI-UX
- ❌ ±45 target sentuh per halaman di bawah 44 px: ikon sosmed header 29 px, tautan footer 26 px, chip area 20–23 px,
  breadcrumb 16 px.
- ❌ Teks <14 px banyak (11 px eyebrow wajar; tapi 10–13 px untuk isi kartu/footer terlalu kecil di HP).
- ❌ Bagian scrolly desktop (Format) jadi satu foto mengambang di ruang kosong 1 layar.
- ❌ Hero: jarak kosong besar antara teks dan tumpukan foto.
- ⚠️ Bar chip pricelist terpotong tanpa petunjuk bisa digeser.
- ✅ Tidak ada scroll menyamping (overflow tertahan), tipografi judul enak dibaca, kontras teks cukup.

### 4. DevOps
- ✅ Situs statis/ISR, cepat; tidak ada error. Penghitung kunjungan sudah live (bisa ukur sebelum/sesudah).
- ⚠️ `mobile.css` 793 baris berupa tambalan di atas `globals.css` 5.900 baris — rombakan HP harus tetap di lapisan HP
  supaya desktop tidak ikut berubah.

### 5. AI / GEO (mesin jawaban)
- ✅ Konten teks lengkap dan answer-first; tidak terpengaruh rombakan tampilan selama teks dan tautan internal tetap
  ada di HTML (menu/footer lipat tetap dirender, hanya disembunyikan visual).
- ⚠️ Jangan hapus tautan footer ke 16 halaman area: itu satu-satunya jalur internal ke sub-area.

## Rencana rombakan (HP saja, desktop tidak berubah)

**Tahap 1 — Kerangka aplikasi** (paling berpengaruh ke rasa "native")
1. Tab bar bawah ala aplikasi: Beranda · Galeri · Harga · **Chat** (emas, di tengah) · Menu. Selalu tampil,
   aman untuk notch/home bar, menggantikan bar "Chat Admin" dan bar bawah pricelist.
2. Header HP tipis: logo saja (ikon sosmed + Chat Admin pindah ke tab bar/menu).
3. Menu = bottom sheet berisi daftar berbaris (›): halaman, jenis acara, area, sosmed.
4. Logo klien: grid 3 kolom logo kecil diredam, tanpa kartu, tidak terpotong.
5. Footer HP: daftar tautan dilipat per kelompok (akordeon), target sentuh 48 px.

**Tahap 2 — Isi halaman**
6. "Kenapa Tetra" jadi kartu geser horizontal (snap) satu layar.
7. Hero tanpa ruang kosong; bagian Format tanpa layar kosong.
8. /harga-sewa-photobooth: daftar harga berbaris (nama paket kiri, "mulai Rp" kanan).
9. /pricelist: judul Indonesia, chip dengan petunjuk geser, jarak antarpaket dirapatkan.
10. Polaroid halaman area/acara diperbaiki; semua target sentuh ≥44 px; teks isi minimal 14 px.

Ukur ulang dengan skrip yang sama (`hp.mjs`, tinggi halaman + jumlah target kecil) dan screenshot iPhone/Android.

## Status (4 Des 2026, malam)

Nilai Rama setelah tahap 1: 4,5/10. Tahap 2 dikerjakan setelahnya.

- ✅ Tahap 1: tab bar, menu sheet, header logo saja, papan logo, footer akordeon (bea483e).
- 🔁 14 Des 2026 (Rama): **tab bar bawah dibuang** — tidak lazim untuk situs web (Jakob + Hick). HP kini pakai
  header standar: logo kiri, "Chat Admin" emas + tombol ☰ kanan; ☰ membuka menu sheet yang sama
  (components/MenuHp.tsx, id `menu-hp`). Poin 1–2 di atas tidak berlaku lagi.
- ✅ Akar masalah ditemukan: sejak HP ber-flag `reduced` (33f0141), carousel HP ikut mati dan jatuh ke
  tumpukan desktop. Pola geser kini lepas dari animasi (91a4704):
  - Kenapa Tetra dan Format cetak (beranda + /galeri) jadi kartu geser dengan titik penanda (`SwipeDots`).
  - Galeri beranda: satu baris geser.
  - Form WA tanpa kontrol bawaan browser: sakelar + chip bulan.
  - Harga ringkas jadi daftar berbaris.
- ✅ /pricelist HP: chip jadi tab, hanya paket terpilih yang tampil (8089cf3).
- ✅ Target sentuh: logo header, chip, pil sosmed galeri, breadcrumb artikel, sub-area footer ≥44 px.

| Halaman (HP 390 px) | Awal | Sekarang |
| --- | --- | --- |
| Beranda | 11,7 layar · 46 target kecil | 8,5 layar · 10 |
| /pricelist | 15,2 layar · 75 target kecil | ±4 layar per tab · 7 |
| /galeri | 6,9 layar | 5,9 layar, Format kini tampil lengkap |

Sisa yang sengaja belum diubah (butuh keputusan Rama):
- Judul pricelist berbahasa Inggris ("Capture fond memories…"), mengikuti PDF pricelist.
- Tab Ketentuan pricelist menampilkan nomor rekening BCA (konten lama; halaman noindex yang dibagikan admin).
- Tautan di dalam kalimat (halaman area/acara) tetap ukuran teks, sesuai pengecualian WCAG untuk tautan inline.
