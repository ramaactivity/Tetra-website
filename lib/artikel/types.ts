/**
 * Artikel — konten SEO/GEO yang ditulis di repo (pola dari tiskacatering.com).
 *
 * File ini sengaja tanpa import supaya bisa dibaca langsung oleh
 * `node scripts/cek-artikel.ts` (pemeriksa sebelum terbit) tanpa bundler.
 */

export const KATEGORI_ARTIKEL = [
  "Wedding",
  "Ulang Tahun",
  "Sekolah & Wisuda",
  "Corporate",
  "Perencanaan",
] as const;
export type KategoriArtikel = (typeof KATEGORI_ARTIKEL)[number];

export type Artikel = {
  slug: string;
  /** ≤ 70 karakter; keyword utama ada di sini. */
  judul: string;
  /** 90–160 karakter; dipakai sebagai meta description. */
  ringkasan: string;
  /** Jawaban singkat 35–75 kata di atas isi — bagian yang paling sering dikutip AI. */
  jawaban: string;
  kategori: KategoriArtikel;
  /** Keyword utama (dipantau di Tetra Ops → SEO & GEO). */
  keyword: string;
  /** Tanggal tayang, YYYY-MM-DD, zona WIB. Artikel tidak terlihat sebelum tanggal ini. */
  terbit: string;
  /** Diisi saat isi diperbarui setelah terbit. */
  diperbarui?: string;
  /** File di public, mis. "/images/g-wed1.jpg". */
  sampul: string;
  sampulAlt: string;
  /** Strip 2R yang diselipkan di belakang sampul (sampul = cetakan 4R). Dekoratif, tanpa alt. */
  sampulStrip: string;
  /** Isi dalam Markdown. Subjudul H2 sebaiknya berbentuk pertanyaan. */
  isi: string;
  faq: { q: string; a: string }[];
  /** Halaman acara/area/harga yang paling relevan, mis. "/photobooth/wedding". */
  terkait: string[];
};

/** Tanggal hari ini di WIB, format YYYY-MM-DD. */
export function hariIniWib(now = new Date()): string {
  return now.toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
}

export type KeadaanArtikel = "tayang" | "terjadwal";

export function keadaanArtikel(p: Pick<Artikel, "terbit">, hari = hariIniWib()): KeadaanArtikel {
  return p.terbit <= hari ? "tayang" : "terjadwal";
}
