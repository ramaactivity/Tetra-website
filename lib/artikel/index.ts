/**
 * Artikel — satu pintu baca untuk semua permukaan (halaman, sitemap, llms.txt,
 * API Tetra Ops). Jangan memfilter artikel di tempat lain.
 *
 * Terbit otomatis: tiap artikel punya `terbit` (WIB). Halaman memakai ISR, jadi
 * artikel muncul sendiri begitu tanggalnya tiba; cron 00.05 WIB
 * (/api/cron/artikel) me-revalidate supaya munculnya tepat tengah malam.
 *
 * ponytail: belum ada tombol "tahan" seperti Tiska (perlu penyimpanan). Untuk
 * menahan artikel sekarang: majukan `terbit` atau hapus dari registri, lalu push.
 */
import "server-only";
import { marked } from "marked";
import { semuaArtikel } from "@/content/artikel";
import { hariIniWib, keadaanArtikel, type Artikel } from "./types";

export { semuaArtikel };
export * from "./types";

/** Artikel yang sudah tayang hari ini (WIB), terbaru dulu. */
export function artikelTayang(hari = hariIniWib()): Artikel[] {
  return semuaArtikel
    .filter((p) => keadaanArtikel(p, hari) === "tayang")
    .sort((a, b) => (a.terbit < b.terbit ? 1 : a.terbit > b.terbit ? -1 : a.slug.localeCompare(b.slug)));
}

export function artikelBySlug(slug: string): Artikel | null {
  return artikelTayang().find((p) => p.slug === slug) ?? null;
}

export const pathArtikel = (slug: string) => `/artikel/${slug}`;

// ─── Render isi ───────────────────────────────────────────────────────────────

export type Subjudul = { id: string; teks: string };

const idDari = (teks: string) =>
  teks
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64);

/** Markdown → HTML + daftar H2 (untuk daftar isi). Isi ditulis tim sendiri, bukan input publik. */
export function renderIsi(md: string): { html: string; subjudul: Subjudul[] } {
  const subjudul: Subjudul[] = [];
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const teks = this.parser.parseInline(tokens);
    if (depth !== 2) return `<h${depth}>${teks}</h${depth}>`;
    const polos = teks.replace(/<[^>]+>/g, "");
    const id = idDari(polos);
    subjudul.push({ id, teks: polos });
    return `<h2 id="${id}">${teks}</h2>`;
  };
  renderer.table = function (token) {
    // Tabel dibungkus agar bisa digeser di layar HP tanpa merusak tata letak.
    return `<div class="artikel-tabel">${marked.Renderer.prototype.table.call(this, token)}</div>`;
  };
  renderer.image = function ({ href, title, text }) {
    // ![alt](/images/x.jpg "keterangan") → cetakan foto, varian sama dengan <Pic>: HP (≤768px)
    // dapat -sm, layar besar versi penuh; avif → webp → jpg. <span> karena marked
    // membungkus gambar di dalam <p>.
    const f = href.replace(/\.jpg$/i, "");
    const hp = "(max-width: 768px)";
    const alt = text.replace(/"/g, "&quot;");
    return `<span class="artikel-foto"><picture><source media="${hp}" srcset="${f}-sm.avif" type="image/avif"><source media="${hp}" srcset="${f}-sm.webp" type="image/webp"><source media="${hp}" srcset="${f}-sm.jpg"><source srcset="${f}.avif" type="image/avif"><source srcset="${f}.webp" type="image/webp"><img src="${href}" alt="${alt}" loading="lazy" decoding="async"></picture>${title ? `<span class="artikel-foto-ket">${title}</span>` : ""}</span>`;
  };
  const html = marked.parse(md, { renderer, async: false }) as string;
  return { html, subjudul };
}

export function menitBaca(md: string): number {
  return Math.max(1, Math.round(md.split(/\s+/).length / 200));
}

const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

/** "2026-12-04" → "Jumat, 4 Desember 2026" (aturan Rama: tanggal pakai nama hari). */
export function tanggalPanjang(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const hari = HARI[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${hari}, ${d} ${BULAN[m - 1]} ${y}`;
}
