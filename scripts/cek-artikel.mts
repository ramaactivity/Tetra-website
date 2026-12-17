/**
 * Pemeriksa artikel sebelum terbit. Jalankan: `npm run cek-artikel`
 * (atau `node scripts/cek-artikel.ts [slug]`). Gagal (exit 1) bila ada ❌.
 *
 * Diadaptasi dari scripts/cek-panduan.ts tiskacatering.com (asalnya Atapura).
 * Beda utama: Tetra menayangkan harga, jadi angka Rp BOLEH ditulis — tapi
 * setiap angka wajib ada di lib/pricelist.ts atau lib/facts.ts (satu sumber angka).
 * Pengecualian kata terlarang: tulis `<!-- cek-izinkan: kata -->` di isi.
 */
import { readFileSync } from "node:fs";
import { semuaArtikel } from "../content/artikel/index.ts";
import { FAKTA_LUAR } from "../content/artikel/fakta-luar.ts";
import { KATEGORI_ARTIKEL, hariIniWib, type Artikel } from "../lib/artikel/types.ts";

// lib/areas.ts & lib/events.ts mengimpor modul tanpa ekstensi .ts, jadi tidak
// bisa di-import langsung oleh Node; slug cukup dibaca dari teksnya.
const baca = (f: string) => readFileSync(new URL(`../lib/${f}`, import.meta.url), "utf8");
const slugDari = (src: string) => [...src.matchAll(/^\s{2,4}slug: "([a-z0-9-]+)"/gm)].map((m) => m[1]);
const ACARA = slugDari(baca("events.ts")).map((s) => `/photobooth/${s}`);
const AREA = slugDari(baca("areas.ts")).map((s) => `/sewa-photobooth/${s}`);
const LANDING = ["/harga-sewa-photobooth", ...ACARA, ...AREA];
const HARI_INI = hariIniWib();
const STATIS = ["/", "/galeri", "/artikel", "/syarat-ketentuan", "/kebijakan-refund", "/privasi"];
const VALID = new Set([...STATIS, ...LANDING]);

// Semua nominal yang sah: harga tier di pricelist + nominal "Rp …" di pricelist/facts.
const sumberAngka = baca("pricelist.ts") + baca("facts.ts");
const ANGKA_SAH = new Set([
  ...[...sumberAngka.matchAll(/price: (\d+)/g)].map((m) => Number(m[1])),
  ...[...sumberAngka.matchAll(/Rp\s?([\d.]+)/g)].map((m) => Number(m[1].replace(/\./g, ""))),
  ...FAKTA_LUAR.map((f) => f.nominal),
]);

// Brand: tanpa hype, tanpa nama pesaing, tanpa klise AI.
const TERLARANG = [
  /\bterbaik\b/i, /\btermurah\b/i, /\bdijamin\b/i, /\bpasti\b/i, /\bnomor satu\b/i, /\bpaling murah\b/i,
  /wujudkan impian/i, /selamat menikmati/i, /\bsemoga\b/i, /tak perlu khawatir/i, /tidak perlu khawatir/i,
  /bukan sekadar/i, /lebih dari sekadar/i, /di era/i, /mari kita/i, /pada akhirnya/i, /tak terlupakan/i,
  /momen berharga/i, /\bmenghadirkan\b/i,
  /atedoz|photomatics|selfie time|photoism|life ?4 ?cuts|potomatic|snapbooth/i,
];

const kata = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const target = process.argv[2];
const slugs = new Map(semuaArtikel.map((p) => [p.slug, p]));
let gagal = 0;

function cek(p: Artikel) {
  const err: string[] = [];
  const warn: string[] = [];
  const izin = [...p.isi.matchAll(/<!--\s*cek-izinkan:\s*([^>]+?)\s*-->/g)].map((m) => m[1].toLowerCase());
  const teks = [p.judul, p.ringkasan, p.jawaban, p.isi.replace(/<!--[\s\S]*?-->/g, ""), ...p.faq.flatMap((f) => [f.q, f.a])].join("\n");

  // marked menganggap baris yang diawali <!-- sebagai blok HTML: Markdown di sisa paragrafnya tampil mentah.
  if (/(^|\n)<!--[^\n]*?-->[^\n]*\S/.test(p.isi)) err.push("komentar <!-- --> di awal paragraf: taruh di baris sendiri lalu baris kosong");
  if (!/^[a-z0-9-]+$/.test(p.slug)) err.push("slug hanya huruf kecil, angka, tanda hubung");
  if (p.judul.length > 70) err.push(`judul ${p.judul.length} karakter (maks 70)`);
  if (p.ringkasan.length > 160 || p.ringkasan.length < 90) err.push(`ringkasan ${p.ringkasan.length} karakter (90–160)`);
  const kj = kata(p.jawaban);
  if (kj < 35 || kj > 75) err.push(`jawaban ${kj} kata (35–75)`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.terbit) || Number.isNaN(Date.parse(p.terbit))) err.push(`terbit "${p.terbit}" bukan YYYY-MM-DD`);
  if (!KATEGORI_ARTIKEL.includes(p.kategori)) err.push(`kategori "${p.kategori}" tidak dikenal`);
  if (!p.sampulAlt.trim()) err.push("sampulAlt kosong");
  // Sampul = cetakan 4R + strip 2R (Rama 14 Des 2026: jangan cuma satu foto).
  for (const [k, f] of [["sampul", p.sampul], ["sampulStrip", p.sampulStrip]] as const) {
    try {
      readFileSync(new URL(`../public${f}`, import.meta.url));
    } catch {
      err.push(`${k} tidak ada di public: ${f}`);
    }
  }
  if (p.sampulStrip === p.sampul) err.push("sampulStrip harus foto lain (strip 2R), bukan sampul yang sama");

  const ki = kata(p.isi);
  if (ki < 800) err.push(`isi ${ki} kata (min 800)`);
  const h2 = p.isi.match(/^## .+$/gm) ?? [];
  if (h2.length < 3) err.push(`hanya ${h2.length} subjudul H2 (min 3)`);
  const h2Tanya = h2.filter((h) => h.trim().endsWith("?")).length;
  if (h2Tanya < Math.ceil(h2.length / 2)) warn.push(`baru ${h2Tanya}/${h2.length} subjudul berbentuk pertanyaan`);
  if (p.faq.length < 3) err.push(`FAQ ${p.faq.length} (min 3)`);

  // keyword utama: tiap kata ada di judul, dan di jawaban/paragraf pertama
  const kw = p.keyword.toLowerCase().split(/\s+/);
  if (!kw.every((w) => p.judul.toLowerCase().includes(w))) warn.push(`keyword "${p.keyword}" tidak utuh di judul`);
  const pembuka = (p.jawaban + " " + p.isi.split(/\n\n/)[0]).toLowerCase();
  if (!kw.every((w) => pembuka.includes(w))) warn.push(`keyword "${p.keyword}" tidak ada di jawaban/paragraf pertama`);

  for (const re of TERLARANG) {
    const m = teks.match(re);
    if (m && !izin.includes(m[0].toLowerCase())) err.push(`kata terlarang: "${m[0]}"`);
  }

  // angka rupiah: harus persis salah satu nominal resmi
  for (const m of teks.matchAll(/Rp\s?([\d.]+)/g)) {
    const n = Number(m[1].replace(/\.$/, "").replace(/\./g, ""));
    if (!ANGKA_SAH.has(n)) err.push(`nominal "${m[0]}" tidak ada di lib/pricelist.ts, lib/facts.ts, atau content/artikel/fakta-luar.ts`);
  }
  if (/\b\d+\s?(rb|ribu|jt|juta)\b/i.test(teks)) err.push('tulis nominal lengkap "Rp 1.500.000", bukan "1,5 juta"/"500rb"');

  // tabel: maks 4 kolom supaya terbaca di HP
  for (const baris of p.isi.split("\n").filter((l) => /^\|.*\|$/.test(l.trim()))) {
    const kol = baris.trim().slice(1, -1).split("|").length;
    if (kol > 4) { err.push(`tabel ${kol} kolom (maks 4)`); break; }
  }

  // foto di isi: ![alt](/images/x.jpg "keterangan") — semua varian (penuh & -sm) wajib ada, alt wajib diisi
  const GAMBAR = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  for (const [, alt, src] of p.isi.matchAll(GAMBAR)) {
    if (!/^\/images\/[^/]+\.jpg$/.test(src)) { err.push(`foto di isi harus /images/<nama>.jpg: ${src}`); continue; }
    if (!alt.trim()) err.push(`alt foto kosong: ${src}`);
    for (const ext of [".jpg", ".webp", ".avif", "-sm.jpg", "-sm.webp", "-sm.avif"]) {
      try { readFileSync(new URL(`../public${src.replace(/\.jpg$/, ext)}`, import.meta.url)); }
      catch { err.push(`varian foto tidak ada: ${src.replace(/\.jpg$/, ext)}`); }
    }
  }

  // tautan internal (foto dibuang dulu supaya tidak terhitung tautan)
  const tautan = [...p.isi.replace(GAMBAR, "").matchAll(/\]\((\/[^)\s#]*)(#[^)]*)?\)/g)].map((m) => m[1]);
  let keLanding = 0;
  let keArtikel = 0;
  for (const href of tautan) {
    if (href.startsWith("/artikel/")) {
      const t = slugs.get(href.slice(9));
      if (!t) err.push(`tautan ke artikel tidak ada: ${href}`);
      // Tautan aman kalau artikel tujuan sudah tayang saat artikel ini terlihat:
      // artikel lama boleh menautkan artikel baru yang sudah tayang hari ini.
      else if (t.terbit > (p.terbit > HARI_INI ? p.terbit : HARI_INI)) err.push(`tautan ke ${href} yang baru tayang ${t.terbit} (artikel ini terlihat ${p.terbit > HARI_INI ? p.terbit : HARI_INI}) → 404`);
      else keArtikel++;
    } else if (href.startsWith("/unduh/")) {
      try { readFileSync(new URL(`../public${href}`, import.meta.url)); }
      catch { err.push(`file unduhan tidak ada di public: ${href}`); }
    } else if (!VALID.has(href)) err.push(`tautan internal tidak dikenal: ${href}`);
    else if (LANDING.includes(href)) keLanding++;
  }
  if (keLanding < 1) err.push("min 1 tautan ke halaman harga/acara/area di isi");
  if (tautan.length < 3) err.push(`baru ${tautan.length} tautan internal (min 3)`);
  if (keArtikel < 1) warn.push("belum menautkan artikel lain (tambahkan setelah ada yang tayang)");
  for (const t of p.terkait) if (!LANDING.includes(t)) err.push(`terkait tidak dikenal: ${t}`);

  const masuk = semuaArtikel.filter((x) => x.slug !== p.slug && x.isi.includes(`/artikel/${p.slug}`)).length;
  return { err, warn, info: `${ki} kata · ${h2.length} H2 · ${tautan.length} tautan · ${masuk} tautan masuk · terbit ${p.terbit}` };
}

if (ACARA.length < 5 || AREA.length < 16) {
  console.log(`❌ gagal membaca slug dari lib (acara ${ACARA.length}, area ${AREA.length}) — pola regex perlu dicek`);
  gagal++;
}
const dup = semuaArtikel.map((p) => p.slug).filter((s, i, a) => a.indexOf(s) !== i);
if (dup.length) { console.log(`❌ slug ganda: ${dup.join(", ")}`); gagal++; }

for (const p of semuaArtikel) {
  if (target && p.slug !== target) continue;
  const { err, warn, info } = cek(p);
  console.log(`${err.length ? "❌" : "✅"} ${p.slug} — ${info}`);
  for (const e of err) console.log(`   ❌ ${e}`);
  for (const w of warn) console.log(`   ⚠️  ${w}`);
  if (err.length) gagal++;
}
process.exit(gagal ? 1 : 0);
