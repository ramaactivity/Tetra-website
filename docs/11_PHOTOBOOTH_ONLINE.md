# Photobooth Online Tetra — riset kompetitor & status demo (15 Des 2026)

## Kenapa
Riset Google Trends (docs/10): "photobooth" indeks 100 vs "sewa photobooth" 0,15 — mayoritas pencari
mau photobooth ONLINE. Sasaran Rama: **pasangan yang masih pacaran (termasuk LDR)** → inget Tetra
saat nanti nikah. Tujuan sekunder: kumpulkan kontak (WA/IG) untuk prospek + tanda "tertarik pakai
photobooth cetak di acara".

## Kompetitor (dicek langsung 15 Des 2026)
| Produk | Model | Foto bareng beda tempat | Catatan |
|---|---|---|---|
| Angie (getangie.com) | Web + iOS, inti gratis, Premium $10/2 mgg | 2 orang, jepret serentak, kode ruang | Pendiri pasangan LDR Calgary–Jakarta, situs EN/ID, jual magnet/keychain cetak kirim se-Indonesia. **Pesaing terdekat.** HD & video berbayar |
| Photobooth Online (photobooth-online.com) | Web gratis tanpa watermark | 2 orang, **saling lihat live**, 4 jepretan serentak | 13 bahasa termasuk Indonesia; klaim "tidak diunggah" bertentangan dengan fitur upload-nya |
| LensBooth (lensbooth.app) | Web gratis | Duo / Squad (s.d. 6?), WebRTC, rana serentak | Live view tidak tertulis jelas |
| Boothmates (boothmates.app) | Web + iOS gratis | s.d. 6, **async** (booth terbuka 24 jam) | Enkripsi end-to-end, "live strip" untuk Story |
| Zuychin (open source) | Web | 2–4, live, latar bersama | Proyek hobi |
| photobooth-io, PicapicaBooth, Picapica, Webcam Toy, Pixect | Web gratis | Tidak | Solo; PicapicaBooth pakai iklan + watermark |
| Funcam, Jepreto (Indonesia) | Web, wajib login | Tidak | Lebih ke B2B/kiosk |

Tidak ketemu sebagai photobooth online: Fremio (situs down), Moonbooth, Celf Studio, Whee, Mistletoe,
"newspaper photobooth" versi web.

**Standar minimum (semua punya):** gratis, tanpa daftar, jalan di browser, hitung mundur 3 dtk, strip 4
foto + grid 2×2, frame lucu/musiman, filter, stiker, foto ulang, unduh PNG, "foto tetap di perangkat".

**Celah yang bisa Tetra isi:**
1. Sesi ala Zoom 2–4 orang yang saling lihat **dan dengar** — belum ada yang terverifikasi.
2. Panduan pose pasangan beda tempat (mis. "condong ke tepi biar kayak nempel") — tidak ada.
3. Produk pasangan **berbahasa Indonesia** yang kuat — Angie masih EN-first.
4. Jembatan online → acara nyata: voucher strip, jalur WA, "frame yang sama di photobooth nikahmu".
5. Output bergerak gratis (GIF/video 9:16) — di Angie berbayar, di lainnya tidak ada.
6. Tulisan tanggal/"kota A ♥ kota B" untuk LDR.
7. Browser bawaan IG/TikTok memblokir kamera → wajib deteksi & arahkan buka di Chrome/Safari.

**Hindari:** iklan & watermark besar, paywall fitur inti/HD, klaim privasi yang tidak sesuai, mode
"bareng" yang cuma async, foto pasangan palsu AI, wajib login.

Sumber: getangie.com, photobooth-online.com/long-distance-photo-booth, lensbooth.app,
boothmates.app/long-distance-photo-booth, github.com/zuychin03/zuychin-photobooth, picapicabooth.app,
funcam.id, jepreto.com, webcamtoy.com, pixect.com.

## Demo yang sudah dibuat — `/photobooth-online` (noindex, tidak di sitemap, tidak ditaut)
- Kamera depan → hitung mundur 3 dtk × 4 jepretan → strip 1200×3600 (2×6 inci @200 dpi) + versi
  story 1080×1920. Semua diproses di perangkat; foto tidak diunggah.
- Frame: Malam Emas, Kertas, Koran ("KABAR CINTA"), Hari Jadi. Filter: Asli, Hitam putih, Hangat.
  Nama pasangan + tulisan kecil (default tanggal hari ini) bisa diubah setelah memotret.
- Gerbang kontak saat menyimpan: WA atau IG (format apa pun diterima, dinormalkan; cek:
  `node scripts/cek-photobooth.mts`) + sakelar "tertarik pakai photobooth cetak beneran" + pilihan acara.
  **Belum disimpan ke mana pun** (label "Mode demo" tampil).
- Setelah simpan: ajakan unggah ke story & tag @tetraphotobooth, lalu "Nanti pas nikah,
  photobooth-nya yang beneran aja" → WA (asal `photobooth-online`) + /photobooth/wedding.
- `next.config.ts`: Permissions-Policy situs memblokir kamera; khusus `/photobooth-online` dibuka
  `camera=(self)`. Tanpa ini fitur mati total di produksi.

## Belum / perlu keputusan Rama
- Simpan kontak ke Tetra Ops (tabel baru + endpoint, pola /api/kunjungan) + label `photobooth-online`
  di peta ASAL_WA Ops.
- Kebijakan privasi bagian 2 masih bilang situs tidak mengumpulkan data selain statistik → **wajib
  diperbarui sebelum tayang publik** (UU PDP: tujuan jelas, bisa minta berhenti).
- Wajib kontak sebelum unduh vs opsional dengan imbalan (voucher). Kompetitor semua tanpa daftar.
- Voucher nikah di strip (nominal & masa berlaku = keputusan Rama).
- Tahap 2: ruang bareng 2 orang via link (WebRTC + TURN Cloudflare gratis). Tahap 3: s.d. 4 orang,
  suara, frame "Save the date".
