"use client";

import { useEffect, useRef, useState } from "react";

// Trusted-by ticker. Clients are ordered "biggest first" — national/SOE & global
// names lead, smaller venues/partners trail — so the strongest trust signals land
// first as the strip scrolls in.
//
// Logos keep their ORIGINAL company colours (Rama 17 Des 2026 — no grayscale or
// silhouette filters) on uniform 200×84 opaque white "glass" tiles; see
// `.marquee-group .mq-logo` in app/globals.css and `.trust-grid` in app/mobile.css.
// Logo files need a TRANSPARENT background so the tile shows through.
//
// Entries with a `logo` render as an image; if that file is missing/fails to load
// the item falls back to a flat-white wordmark so the strip never breaks — drop a
// correctly-named transparent file into /public/images/logos and it appears.
// pale: logo bergaris tipis yang butuh ruang lebih (Captain). Emas aslinya tidak
// kontras di ubin putih → file-nya dibuat hitam polos atas permintaan Rama (17 Des);
// jangan pakai CSS filter (latar ubin ada di <img> itu sendiri, ikut berubah).
// big: logo ringkas (lambang BAZNAS, script Yokke) — ruang dalam ubin ditipiskan
// supaya ukurannya setara wordmark lain.
type Client = { name: string; logo?: string; tall?: boolean; pale?: boolean; big?: boolean };

const CLIENTS: Client[] = [
  // — verified official logos, heaviest names first —
  { name: "Pertamina", logo: "/images/logos/pertamina.svg" },
  { name: "Bank Mandiri", logo: "/images/logos/mandiri.svg" },
  { name: "BRI", logo: "/images/logos/bri.svg" },
  { name: "Coca-Cola", logo: "/images/logos/coca-cola.svg" },
  { name: "Astra", logo: "/images/logos/astra.png" },
  { name: "CIMB Niaga", logo: "/images/logos/cimb-niaga.svg" },
  { name: "Pelindo", logo: "/images/logos/pelindo.png" },
  { name: "Danantara", logo: "/images/logos/danantara.svg" },
  { name: "Jamkrindo", logo: "/images/logos/jamkrindo.png" },
  { name: "SeaBank", logo: "/images/logos/seabank.svg" },
  { name: "Bank Raya", logo: "/images/logos/bank-raya.svg", tall: true },
  { name: "United Tractors", logo: "/images/logos/united-tractors.svg" },
  // — sisanya: di HP ada di balik tombol "Lihat klien lainnya" —
  { name: "EssilorLuxottica", logo: "/images/logos/essilorluxottica.svg" },
  { name: "Daihatsu Sales Operation", logo: "/images/logos/daihatsu.svg" }, // divisi Astra
  { name: "Indocement", logo: "/images/logos/indocement.svg", tall: true },
  // acara "Patria Innovation Award"; Patria kini bernama UTPE (logo resmi patria.co.id)
  { name: "UTPE (Patria)", logo: "/images/logos/patria.png", tall: true },
  { name: "BAZNAS", logo: "/images/logos/baznas.svg", tall: true, big: true },
  { name: "JW Marriott", logo: "/images/logos/jw-marriott.svg", tall: true },
  // NOTE: logo provided is "Kementerian Pendidikan Dasar & Menengah"
  // (Kemendikdasmen), which differs from the previous "Kemenag DKI" entry.
  { name: "Kemendikdasmen", logo: "/images/logos/kemendikdasmen.svg", tall: true },
  { name: "Kangean Energy Indonesia", logo: "/images/logos/kangean.png", tall: true },
  { name: "Gratama Finance", logo: "/images/logos/gratama-finance.png" },
  { name: "Framas", logo: "/images/logos/framas.svg" },
  // PT Mitra Transaksi Indonesia tidak punya logo korporat terpisah; merek resminya Yokke.
  { name: "Mitra Transaksi Indonesia (Yokke)", logo: "/images/logos/mitra-transaksi.svg", big: true },
  { name: "Ancol", logo: "/images/logos/ancol.svg" },
  { name: "Captain Barbershop", logo: "/images/logos/captain-barbershop.png", pale: true },
  { name: "Implora", logo: "/images/logos/implora.png" },
  // PAI's mark was white-on-dark; recoloured to near-black on transparent so it
  // sits on the same white tile as the rest (consistent wall).
  { name: "Prima Audio Indonesia", logo: "/images/logos/prima-audio.png", tall: true },
];

// HP: papan diam 3 kolom × 4 baris; logo tidak dikecilkan (masih kebaca), sisanya
// dibuka di tempat lewat tombol supaya papan tidak penuh sesak.
const HP_SHOWN = 12;

function Item({ c }: { c: Client }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // A 404 can fire its error event before React attaches onError during
  // hydration, leaving a broken-image icon. Re-check after mount: a
  // complete-but-zero-width image means the source failed → use the wordmark.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (c.logo && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={ref}
        className={["mq-logo", c.tall && "tall", c.pale && "pale", c.big && "big"].filter(Boolean).join(" ")}
        src={c.logo}
        alt={c.name}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  }
  return <span>{c.name}</span>;
}

// Continuous ticker (TV news-style). The track holds two identical groups and
// scrolls -50%, so the loop is seamless.
function Group({ items, hidden = false }: { items: Client[]; hidden?: boolean }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((c) => (
        <Item key={c.name} c={c} />
      ))}
    </div>
  );
}

function GridLogo({ c }: { c: Client }) {
  return (
    <li className={[c.tall && "tall", c.pale && "pale", c.big && "big"].filter(Boolean).join(" ") || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={c.logo} alt={c.name} loading="lazy" decoding="async" />
    </li>
  );
}

// Row B uses the reversed order so the two opposing lanes never show the same
// name side-by-side. The second lane is decorative (the first already names
// every client).
const CLIENTS_B = [...CLIENTS].reverse();

export default function TrustedBy() {
  return (
    <section className="trust-strip">
      <div className="wrap">
        <div className="lbl" data-rv>
          Dipercaya brand &amp; keluarga se-Jabodetabek
        </div>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          <Group items={CLIENTS} />
          <Group items={CLIENTS} hidden />
        </div>
      </div>
      {/* HP: papan logo diam satu kartu putih (12 nama terbesar), bukan pita berjalan yang terpotong di tepi
          layar. Pita di atas disembunyikan di HP, jadi grid inilah yang dibaca pembaca layar di sana. */}
      <div className="trust-grid">
        <ul aria-label="Klien Tetra Photobooth">
          {CLIENTS.slice(0, HP_SHOWN).map((c) => (
            <GridLogo key={c.name} c={c} />
          ))}
        </ul>
        <details>
          <summary>Lihat klien lainnya</summary>
          <ul aria-label="Klien lainnya">
            {CLIENTS.slice(HP_SHOWN).map((c) => (
              <GridLogo key={c.name} c={c} />
            ))}
          </ul>
        </details>
        <p className="more">
          Dan deretan nama lain yang terus bertambah.
        </p>
      </div>
      <div className="marquee rev" aria-hidden>
        <div className="marquee-track">
          <Group items={CLIENTS_B} />
          <Group items={CLIENTS_B} hidden />
        </div>
      </div>
    </section>
  );
}
