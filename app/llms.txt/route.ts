import { AREAS } from "@/lib/areas";
import { EVENTS } from "@/lib/events";
import { PACKAGES, fromPrice, fmtIDR, priceRange } from "@/lib/pricelist";
import {
  TRANSPORT_SENTENCE,
  TRANSPORT_MAGAZINE_EXCLUDED,
  VENUE_SENTENCE,
  CREW_SENTENCE,
  GALERI_SENTENCE,
  FLASHDISK_SENTENCE,
  KENANGAN_SENTENCE,
  POUCH_SENTENCE,
  DP_MIN,
  PELUNASAN,
  TANPA_CETAK,
  PAJAK_NOTE,
  ACARA_TERLAKSANA,
} from "@/lib/facts";
import { GBP_COUNT, GBP_RATING } from "@/lib/reviews";
import { LEGAL, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/site";
import { artikelTayang, pathArtikel } from "@/lib/artikel";

// Ringkasan situs untuk mesin AI (llmstxt.org). Semua angka diturunkan dari
// lib/pricelist.ts + lib/facts.ts supaya tidak pernah beda dengan halaman.
// Pola dari tiskacatering.com. Jujur saja: opsional, Google mengabaikannya;
// gunanya untuk asisten AI yang membaca situs langsung.
// ISR per jam (bukan force-static) supaya daftar artikel ikut bertambah saat
// artikel terjadwal tayang; cron /api/cron/artikel me-revalidate tengah malam.
export const revalidate = 3600;

const SITE = "https://tetraphoto.com";
const { min, max } = priceRange();

const paket = PACKAGES.map(
  (p) =>
    `- ${p.name}: mulai ${fmtIDR(fromPrice(p))}. ${p.blurb}${
      (TANPA_CETAK as readonly string[]).includes(p.name) ? " (Tanpa cetakan fisik.)" : ""
    }`
).join("\n");

const body = (artikel: string) => `# Tetra Photobooth

> Jasa sewa photobooth (photo booth) untuk acara, berbasis di Kota Bogor dan
> melayani seluruh Jabodetabek. Photobooth cetak instan unlimited, 360° spin
> video booth, magazine box, dan photo stage; frame didesain custom per acara
> dan softfile realtime lewat QR code.

Tetra Photobooth membawa booth, kamera, lighting, printer, properti, dan
operator ke lokasi acara: pernikahan, ulang tahun, wisuda, corporate event,
dan aktivasi brand. Usaha perorangan milik ${LEGAL.owner}, NIB ${LEGAL.nib}
(KBLI ${LEGAL.kbli}), berjalan sejak Januari 2025.

Fakta ringkas:

- ${ACARA_TERLAKSANA} acara terlaksana; rating Google ${GBP_RATING} dari ${GBP_COUNT} ulasan.
- Harga paket ${fmtIDR(min)} sampai ${fmtIDR(max)}, tergantung paket dan durasi.
- ${TRANSPORT_SENTENCE} Pengecualian Magazine Box: ${TRANSPORT_MAGAZINE_EXCLUDED.toLowerCase()}.
- ${VENUE_SENTENCE}
- ${CREW_SENTENCE}.
- ${GALERI_SENTENCE}.
- ${FLASHDISK_SENTENCE}.
- ${POUCH_SENTENCE}.
- ${KENANGAN_SENTENCE}.
- Booking dengan DP minimal ${DP_MIN}. ${PELUNASAN}.
- ${PAJAK_NOTE}
- Photobox (bilik swafoto di mal, bayar per sesi) berbeda dengan photobooth
  sewaan: Tetra datang ke acara dengan operator dan frame bertema acara.
- Kontak utama lewat WhatsApp (tombol di setiap halaman). Instagram dan TikTok:
  ${INSTAGRAM_URL} · ${TIKTOK_URL}

## Paket

${paket}

## Halaman utama

- [Beranda](${SITE}/): profil, format cetak, paket, cara kerja, FAQ.
- [Harga sewa photobooth](${SITE}/harga-sewa-photobooth): harga mulai per paket, yang termasuk, dan ketentuan.
- [Galeri](${SITE}/galeri): hasil cetak dan dokumentasi acara.

## Jenis acara

${EVENTS.map((e) => `- [Photobooth ${e.name}](${SITE}/photobooth/${e.slug}): ${e.description}`).join("\n")}

## Area layanan

${AREAS.map(
  (a) =>
    `- [Sewa Photobooth ${a.name}](${SITE}/sewa-photobooth/${a.slug})${
      a.parent ? ` (bagian dari ${AREAS.find((x) => x.slug === a.parent)?.name ?? a.parent})` : ""
    }`
).join("\n")}

## Kebijakan

- [Syarat & Ketentuan](${SITE}/syarat-ketentuan)
- [Kebijakan Refund](${SITE}/kebijakan-refund)
- [Kebijakan Privasi](${SITE}/privasi)

## Artikel

- [Semua artikel](${SITE}/artikel): panduan sewa photobooth per topik.
${artikel}

## Layanan saudara

- [Tetra Visual](https://visual.tetraphoto.com/): jasa foto dan video dokumentasi acara (situs terpisah).
`;

export function GET() {
  const artikel = artikelTayang()
    .map((p) => `- [${p.judul}](${SITE}${pathArtikel(p.slug)}): ${p.ringkasan}`)
    .join("\n");
  return new Response(body(artikel), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
