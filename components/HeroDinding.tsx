import fs from "node:fs";
import path from "node:path";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { PicThumb } from "./Pic";

/** Cetakan asli (sudah tayang di galeri) untuk dinding hero. Campuran 4R & strip
 *  supaya kolom punya ritme; tanpa frame bermerek perusahaan. */
const POOL = [
  "g-wed-adel-alpi",
  "a-tugu-bridesmaid-strip",
  "g-wed-aisy-bima",
  "a-rombongan-ungu-strip",
  "g-wed-riky-ita",
  "g-wed-dinda-rafi",
  "g-wed-filbert-yuliana",
  "a-rombongan-hitam-strip",
  "g-wed-shella-alfian",
  "a-cisarua-pink-strip",
  "g-wed-syifa-hilmi",
  "g-wed-iqbal-indi",
  "g-wed-rizka-iqbal",
  "a-kebaya-putih-strip",
  "g-wed-febi-rifki",
  "a-outing-topi-strip",
  "g-bday2",
  "g-wed-naad-sultan",
  "g-wed3",
  "a-rekan-kantor-strip",
  "g-wed-anne-arif",
  "g-strip1",
  "g-grad1",
  "g-wed1",
  "g-wed2",
  "g-wed4",
  "g-wed5",
  "g-wed6",
  "g-wed7",
  "g-wed8",
  "g-wed9",
  "g-bday1",
  "g-bday3",
  "g-grad2",
  "g-strip2",
  "g-strip3",
].map((n) => `/images/${n}.jpg`);

/** Kolom × 3 cetakan: cetakan milik halaman (seed) dulu, sisanya pool yang diacak
 *  tetap per `kunci`, jadi tiap halaman tampil beda (di HP dindingnya diam, jadi
 *  baris atasnya harus beda antarhalaman — Rama 17 Des 2026). */
function susun(seed: string[], kunci: string, kolom: number, tanpa: string[]): string[][] {
  let h = [...kunci].reduce(
    (n, c) => (Math.imul(n, 31) + c.charCodeAt(0)) >>> 0,
    7,
  );
  const acak = () => (h = (Math.imul(h, 1664525) + 1013904223) >>> 0) / 2 ** 32;
  const pool = POOL.filter((s) => !seed.includes(s) && !tanpa.includes(s));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(acak() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const picks = [...new Set(seed), ...pool];
  return Array.from({ length: kolom }, (_, c) =>
    [0, 1, 2].map((r) => picks[c + r * kolom]),
  );
}

/** Rasio lebar/tinggi cetakan dari header JPEG (marker SOF), dibaca saat build.
 *  Tanpa ini kartu baru punya tinggi setelah foto termuat, jadi kolom melompat &
 *  animasinya tersentak saat halaman dibuka (Rama 17 Des 2026: "ngeglitch"). */
const RASIO = new Map<string, number | undefined>();
function rasio(src: string): number | undefined {
  if (RASIO.has(src)) return RASIO.get(src);
  let r: number | undefined;
  try {
    const b = fs.readFileSync(path.join(process.cwd(), "public", src.replace(/\.jpg$/i, "-sm.jpg")));
    for (let i = 2; i + 9 < b.length && b[i] === 0xff; i += 2 + b.readUInt16BE(i + 2)) {
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
        r = b.readUInt16BE(i + 7) / b.readUInt16BE(i + 5);
        break;
      }
    }
  } catch {}
  if (!r) console.warn(`[HeroDinding] ukuran ${src} tidak terbaca; kartunya bisa melompat saat dimuat`);
  RASIO.set(src, r);
  return r;
}

/** Kolom-kolom cetakan yang pelan bergerak (diam di HP & reduced-motion). Gambar
 *  pakai varian kecil: kartunya cuma ±220 px, dan dinding ini dekorasi. */
export function Dinding({
  seed = [],
  kunci,
  kolom = 4,
  tanpa = [],
  className = "",
  id,
}: {
  seed?: string[];
  kunci: string;
  kolom?: number;
  /** cetakan yang sudah tampil di tempat lain di layar yang sama */
  tanpa?: string[];
  className?: string;
  id?: string;
}) {
  return (
    // .ahero-bg = lapisan latar bermasker: foto + tirai warna kertas memudar ke
    // transparan di bawah, jadi menyatu dengan latar body (yang punya cahaya
    // emas tetap) tanpa garis batas (Rama 17 Des 2026).
    <div className={`ahero-bg ${className}`} id={id} aria-hidden="true">
      <div className="ahero-wall">
        {susun(seed, kunci, kolom, tanpa).map((col, i) => (
          <div className="ahero-col" key={i}>
            {/* 4× ulang: animasi menggeser satu putaran (-25%), sisa tiga putaran
              cukup tinggi menutup layar walau kolomnya berisi cetakan landscape */}
            {[...col, ...col, ...col, ...col].map((src, j) => (
              <div className="ahero-card" key={j} style={{ "--r": rasio(src) } as CSSProperties}>
                <PicThumb src={src} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Hero "dinding cetakan" (Rama 17 Des 2026): dipakai semua halaman kecuali
 *  beranda (beranda punya versi sendiri di Hero.tsx). Isi teks (remah, H1, lead,
 *  tombol) diserahkan ke halaman. `pendek` = hero lebih rendah (legal, artikel);
 *  `judulPanjang` = huruf judul lebih kecil untuk judul artikel yang panjang. */
export default function HeroDinding({
  seed,
  kunci,
  pendek,
  judulPanjang,
  pita = true,
  note = "Cetakan asli dari acara-acara Tetra.",
  children,
}: {
  seed?: string[];
  kunci: string;
  pendek?: boolean;
  judulPanjang?: boolean;
  /** false kalau section berikutnya sudah dibuka pita sendiri (galeri) */
  pita?: boolean;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`ahero${pendek ? " ahero--pendek" : ""}${judulPanjang ? " ahero--panjang" : ""}`}
    >
      <Dinding seed={seed} kunci={kunci} />
      <div className="wrap ahero-in">{children}</div>
      <p className="ahero-note">{note}</p>
      {pita && <Pita />}
    </section>
  );
}

/** Isi paket Unlimited + layanan Mingle (lib/pricelist PACKAGES) dalam kalimat pendek.
 *  Dua item pertama = pita atas di HP, item 3–4 = pita penutup di HP. */
const PITA = [
  "Cetak unlimited",
  "Strip, 4R & polaroid",
  "Mingle Photobooth",
  "Frame custom",
  "Softfile via QR",
  "Gratis transport Jabodetabek",
  "Galeri foto 90 hari",
  "Crew profesional",
];

/** Running text pembatas hero → section berikut (Rama 17 Des 2026, referensi
 *  kemarinphotobooth.site). Dua grup kembar + translateX(-50%) = putaran mulus;
 *  diam di HP & reduced-motion. */
export function Pita({ className = "" }: { className?: string }) {
  return (
    <div className={`pita ${className}`}>
      <div className="pita-track">
        {[0, 1].map((k) => (
          <div className="pita-grup" aria-hidden={k > 0 || undefined} key={k}>
            {PITA.map((t) => (
              <span key={t}>
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
                  <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10Z" />
                </svg>
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Remah roti di atas judul hero. Item terakhir = halaman ini (tanpa tautan). */
export function Remah({
  items,
}: {
  items: { href?: string; label: string }[];
}) {
  return (
    <nav className="ahero-crumb" aria-label="Breadcrumb">
      {items.map((it, i) => (
        <span key={it.label} className="ahero-crumb-i">
          {i > 0 && <span aria-hidden>/</span>}
          {it.href ? (
            <Link href={it.href}>{it.label}</Link>
          ) : (
            <span aria-current="page">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
