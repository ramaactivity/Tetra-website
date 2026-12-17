import type { Metadata } from "next";
import FaqList from "@/components/FaqList";
import Header from "@/components/Header";
import CtaFooter from "@/components/CtaFooter";
import Divider from "@/components/Divider";
import { AREAS } from "@/lib/areas";

const CITIES = AREAS.filter((a) => !a.parent);
import {
  PACKAGES,
  ADDITIONAL,
  KEYCHAIN,
  SNAPBOOK,
  SNAPBOOK_CETAK,
  PRINT_STATION,
  TV_LIVE,
  fromPrice,
  fmtIDR,
  priceRange,
} from "@/lib/pricelist";
import PkgPrints from "@/components/pricelist/PkgPrints";
import { WaButton } from "@/components/Wa";
import PkgOffer from "@/components/pricelist/PkgOffer";
import Pic from "@/components/Pic";
import Testimonials from "@/components/Testimonials";
import {
  BUSINESS_REF,
  TRANSPORT_SENTENCE,
  AREA_CLASSIC,
  AREA_SPIN,
  MINGLE_POLAROID,
  MEJA_KURSI,
  LISTRIK_CLASSIC,
  PAJAK_NOTE,
  DURASI_PANJANG_NOTE,
  BACKDROP_BASIC,
  POUCH,
  KENANGAN_SHORT,
  BACKDROP_LUXURY_NOTE,
  DP_MIN,
  PELUNASAN,
  TANPA_CETAK,
} from "@/lib/facts";

// Halaman harga publik — menjawab query "harga sewa photobooth" yang tidak
// bisa ditangkap /pricelist (noindex, dibagikan privat via WhatsApp).
// Sejak 11 Des 2026 (keputusan Rama) tiap paket punya pilihan durasi → harga,
// memakai komponen yang sama dengan /pricelist (varian ringkas).
// Angka diturunkan dari PACKAGES supaya tidak pernah beda dengan pricelist.

// Urutan kartu (Rama 14 Des 2026): Unlimited, Mingle, 360° dulu = baris pertama
// di desktop; paket lain menyusul dalam urutan PACKAGES.
const FIRST = ["unlimited", "mingle", "spin360"];
const CARD_ORDER = [
  ...FIRST.map((id) => PACKAGES.find((p) => p.id === id)!),
  ...PACKAGES.filter((p) => !FIRST.includes(p.id)),
];

// Tabel perbandingan (pola kemarinphotobooth, Rama 14 Des 2026): empat cara
// kerja yang paling beda. Harga & durasi diturunkan dari PACKAGES; sisanya
// fakta pendek dari includes paket & lib/facts.
const CMP_IDS = ["unlimited", "mingle", "spin360", "photostage"] as const;
const CMP = CMP_IDS.map((id) => PACKAGES.find((p) => p.id === id)!);
const jam = (p: (typeof PACKAGES)[number]) => {
  const h = p.tiers.filter((t) => !/extend/i.test(t.label)).map((t) => parseInt(t.label, 10));
  return `${Math.min(...h)}–${Math.max(...h)} jam`;
};
const CMP_ROWS: [string, string[]][] = [
  ["Mulai dari", CMP.map((p) => `${fmtIDR(fromPrice(p))} / ${parseInt(p.tiers[0].label, 10)} jam`)],
  ["Durasi", CMP.map(jam)],
  ["Cara kerja", ["Tamu datang ke booth", "Fotografer menghampiri tamu", "Tamu naik platform putar", "Foto rombongan di pelaminan"]],
  ["Hasil", ["Cetak unlimited + softfile", "Cetak unlimited + softfile", "Video 360° + softfile", "Softfile per rombongan"]],
  ["Format cetak", ["2R, 4R, polaroid-style", `2R atau 4R (polaroid +${MINGLE_POLAROID.replace("Rp ", "Rp")})`, "—", "Tanpa cetak"]],
  ["Lighting", ["Lampu studio + payung", "Flash di kamera", "Lighting profesional", "Lighting profesional"]],
  ["Butuh area", [AREA_CLASSIC.replace(" meter", " m"), "1 meja cetak", AREA_SPIN.replace(" meter", " m"), "Di pelaminan"]],
  ["Bonus pernikahan", ["Keychain foto + photo magnet", "—", "—", "—"]],
];

// Satu baris per kartu (Rama 14 Des 2026: "terlalu penuh teks" dibanding
// kemarinphotobooth). Blurb panjang tetap di /pricelist.
const TAGLINE: Record<string, string> = {
  unlimited: "Cetak sepuasnya selama acara.",
  spin360: "Video berputar 360° untuk 2–4 orang.",
  "magazine-plus": "Spot foto editorial plus cetak instan.",
  "magazine-only": "Spot foto editorial, tanpa crew.",
  photostage: "Foto rombongan di pelaminan, simpan lewat QR.",
  "photostage-plus": "Foto rombongan di pelaminan plus cetak instan.",
  mingle: "Fotografer keliling, cetak di meja.",
  "mingle-file": "Fotografer keliling, file lewat QR.",
};

// "Yang sudah termasuk" dalam bentuk tabel berkelompok. Teks pendek, fakta
// panjangnya tetap dari lib/facts.
// Add-on berfoto (pola kemarinphotobooth, Rama 14 Des 2026). Harga diambil dari
// ADDITIONAL lewat label supaya tidak pernah beda dengan /pricelist; label yang
// hilang membuat build gagal, bukan harga kosong. Foto = ilustrasi Magnific dari
// produk asli (keychain: akrilik + tali kulit pastel, foto Rama). Keychain
// Rp10.000/pcs = KEYCHAIN.priceLabel "10K / pcs".
// `tambahan` = nilai chip TAMBAHAN di mini-form WA (components/Wa.tsx).
const addonPrice = (label: string) => {
  const t = ADDITIONAL.find((a) => a.label === label);
  if (!t) throw new Error(`Add-on tidak ada di ADDITIONAL: ${label}`);
  return fmtIDR(t.price);
};
const ADDONS: { id: string; name: string; desc: string; price: string; unit?: string; tambahan?: string }[] = [
  { id: "keychain", name: "Keychain Station", desc: "Gantungan akrilik dengan tali kulit, dibuat di acara.", price: fmtIDR(KEYCHAIN.price), unit: `/ pcs · ${KEYCHAIN.minNote.toLowerCase()}`, tambahan: "Keychain" },
  { id: "photomagnet", name: "Photomagnet", desc: "50 cetak foto magnet.", price: addonPrice("Photomagnet 50 cetak"), tambahan: "Photomagnet" },
  { id: "guestbook", name: "Guest book foto", desc: "25 lembar, tamu tempel foto dan tulis ucapan.", price: addonPrice("Guest book photo 25 lembar"), tambahan: "Guest book foto" },
  { id: "album", name: "Album photostrip", desc: "20 halaman untuk menyimpan cetakan.", price: addonPrice("Album photostripe 20 halaman") },
  { id: "sleeve", name: "Custom sleeve", desc: "1.000 lembar sleeve dengan desain acaramu.", price: addonPrice("Custom sleeve 1000 lembar"), tambahan: "Custom sleeve" },
  { id: "flashdisk", name: "Flashdisk + box", desc: "Semua file acara dalam flashdisk dan box custom.", price: addonPrice("Flashdisk + Box Custom"), tambahan: "Flashdisk" },
];

// Ikon garis kecil di judul kartu "Yang sudah termasuk" (Rama 17 Des 2026: kartu polos kerasa AI slop).
const IKON = {
  kamera: (
    <>
      <path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z" />
      <circle cx="12" cy="13.2" r="3.3" />
    </>
  ),
  kru: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6M15.5 5.8a3 3 0 0 1 0 5.6M17.5 14.7c1.6.6 2.7 2 3 4.3" />
    </>
  ),
  hadiah: (
    <>
      <rect x="4" y="9" width="16" height="11" rx="1.5" />
      <path d="M12 9v11M4 13h16M12 9c-1.5-3.5-5.5-3.5-5-1 .3 1.3 2.6 1 5 1Zm0 0c1.5-3.5 5.5-3.5 5-1-.3 1.3-2.6 1-5 1Z" />
    </>
  ),
  palet: (
    <>
      <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.3-1-1.5-1-2.6 0-1 .8-1.7 1.9-1.7h2.2c2.1 0 3.6-1.6 3.6-3.8 0-4-3.8-7.2-8.5-7.2Z" />
      <circle cx="7.8" cy="11.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="10.6" cy="7.6" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="8.2" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  ceklis: (
    <>
      <rect x="5" y="4.5" width="14" height="16" rx="2" />
      <path d="M9 3.5h6v2.5H9zM8.5 11l1.5 1.5 2.5-2.5M14.5 11.5h1.5M8.5 16l1.5 1.5 2.5-2.5M14.5 16.5h1.5" />
    </>
  ),
};

function KartuJudul({ ikon, children }: { ikon: keyof typeof IKON; children: string }) {
  return (
    <h3>
      <span className="hinc-ikon" aria-hidden>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {IKON[ikon]}
        </svg>
      </span>
      {children}
    </h3>
  );
}

const INCLUDED: { h: string; ikon: keyof typeof IKON; gold?: boolean; rows: [string, string][] }[] = [
  {
    h: "Hasil foto",
    ikon: "kamera",
    rows: [
      ["Cetak unlimited", "2R, 4R, atau polaroid-style"],
      ["Softfile realtime", "Lewat QR code, langsung di HP tamu"],
      ["Galeri foto", "Semua file acara, aktif 90 hari"],
    ],
  },
  {
    h: "Tim & peralatan",
    ikon: "kru",
    rows: [
      ["Dua crew", "Menemani tamu sepanjang acara"],
      ["Alat profesional", "Kamera, printer, dan lighting"],
      ["Properti", "Props seru untuk berpose"],
    ],
  },
  {
    h: "Biasanya berbayar, di sini gratis",
    ikon: "hadiah",
    gold: true,
    rows: [
      ["Desain frame", "Sesuai tema acaramu"],
      ["Backdrop basic", "Enam pilihan warna"],
      ["Transport", "Seluruh Jabodetabek"],
      ["Pouch", POUCH.replace(/^Pouch untuk /, "Untuk ")],
    ],
  },
];
// Warna perkiraan untuk contoh di layar (bukan foto kain aslinya).
const BACKDROP_HEX: Record<(typeof BACKDROP_BASIC)[number], string> = {
  Putih: "#f3efe7",
  Merah: "#8f1d24",
  Silver: "#b8bbbf",
  Gold: "#c8a96a",
  "Hijau Emerald": "#1d5c45",
  Biru: "#27467a",
};

const MIN = priceRange().min;
// Tanpa tahun (cepat basi) dan tanpa akhiran merek: judul penuh sudah 58 karakter.
// "Jabodetabek" ikut di judul karena kueri "harga sewa photobooth" datang dari
// seluruh Jabodetabek, bukan Bogor saja.
const TITLE = `Harga Sewa Photobooth Bogor & Jabodetabek Mulai Rp${String(MIN / 1_000_000).replace(".", ",")} Juta`;
const DESCRIPTION = `Harga sewa photobooth di Bogor & Jabodetabek mulai ${fmtIDR(MIN)}. Rincian harga per paket dan durasi, apa saja yang sudah termasuk, dan hal yang mempengaruhi biaya.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/harga-sewa-photobooth" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/harga-sewa-photobooth",
    siteName: "Tetra Photobooth",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const FAQ = [
  {
    q: "Berapa harga sewa photobooth di Bogor?",
    a: "Mulai dari Rp 1.500.000 untuk paket Photo Stage 2 jam, dan Rp 2.000.000 untuk Unlimited Photobooth 2 jam dengan cetak tanpa batas. Seluruh Jabodetabek bebas biaya transport.",
  },
  {
    q: "Apa yang menentukan harga sewa photobooth?",
    a: "Empat hal: jenis paket yang dipilih, durasi sewa, lokasi acara kalau berada di luar Jabodetabek, dan layanan tambahan seperti backdrop luxury atau jam extend.",
  },
  {
    q: "Apakah harga sudah termasuk cetak foto?",
    a: `Untuk paket yang mencetak, ya: cetak unlimited selama durasi sewa tanpa biaya per lembar, lengkap dengan frame custom, crew, properti, dan softfile. Beberapa paket memang tidak menghasilkan cetakan fisik karena bentuknya berbeda: ${TANPA_CETAK.join(", ")}. Semuanya memberi hasil digital yang diunduh tamu lewat QR code.`,
  },
  {
    q: "Ada biaya transport tambahan?",
    a: TRANSPORT_SENTENCE + " Khusus paket Magazine Box, biaya transport tidak termasuk dan nominalnya kami sebutkan di awal.",
  },
  {
    q: "Ada paket photobooth yang lebih terjangkau?",
    a: "Ada. Photo Stage 2 jam di Rp 1.500.000 adalah titik masuk paling ringan: tamu berfoto lalu mengunduh softfile lewat QR code, tanpa cetak fisik. Kalau yang kamu cari tetap cetakan, Unlimited Photobooth 2 jam di Rp 2.000.000 sudah termasuk cetak tanpa batas.",
  },
  {
    q: "Harga sudah termasuk pajak?",
    a: PAJAK_NOTE,
  },
  {
    q: "Bisa sewa lebih dari 8 jam?",
    a: DURASI_PANJANG_NOTE,
  },
  {
    q: "Berapa DP untuk booking?",
    a: `Minimal ${DP_MIN}, dan tanggalmu terkunci begitu DP diterima. ${PELUNASAN}.`,
  },
];


// Rentang tarif sebenarnya. Dipakai di teks halaman DAN di AggregateOffer,
// supaya markup tidak pernah mengklaim angka yang tidak terlihat pengunjung.
const LOW = Math.min(...PACKAGES.map(fromPrice));
const HIGH = Math.max(...PACKAGES.flatMap((p) => p.tiers.map((t) => t.price)));

const url = "https://tetraphoto.com/harga-sewa-photobooth";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Sewa Photobooth Bogor & Jabodetabek",
    serviceType: "Photobooth rental",
    url,
    description: DESCRIPTION,
    provider: BUSINESS_REF,
    areaServed: CITIES.map((a) => ({ "@type": "City", name: a.name })),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "IDR",
      lowPrice: LOW,
      highPrice: HIGH,
      offerCount: PACKAGES.length,
      availability: "https://schema.org/InStock",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: "https://tetraphoto.com" },
      { "@type": "ListItem", position: 2, name: "Harga Sewa Photobooth", item: url },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function HargaPage() {
  return (
    <>
      {jsonLd.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <Header />

      <section className="gx-hero">
        <div className="wrap">
          <span className="eyebrow" data-rv>
            Harga &amp; Paket
          </span>
          <h1 className="gx-title" data-rv>
            Harga Sewa Photobooth <span className="it">Bogor</span>{" "}
            &amp; Jabodetabek.
          </h1>
          <p className="gx-lead" data-rv>
            Mulai {fmtIDR(MIN)}. Frame custom, crew, softfile, dan transport
            se-Jabodetabek sudah termasuk.
          </p>
          <div className="area-cta" data-rv>
            <WaButton label="Cek Jadwal & Harga" asal="harga" />
          </div>
        </div>
      </section>

      <Divider />

      <section className="area-points">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Harga sewa photobooth per <span className="it">paket</span>.
          </h2>
          <p className="lead area-p" data-rv>
            {fmtIDR(LOW)} sampai {fmtIDR(HIGH)}. Pilih durasi untuk melihat harganya.
          </p>
          {/* Kartu paket berfoto — pola kartu kemarinphotobooth.site/paket-harga
              (pilihan Rama 14 Des 2026). Foto = ilustrasi alat asli Tetra
              (Canon 60D, Godox SK400II, DNP RX1HS) dibuat di Magnific. */}
          <div className="hpk-grid">
            {CARD_ORDER.map((p) => (
              <article
                className={`hpk${p.id === "unlimited" ? " hpk--top" : ""}`}
                data-rv
                key={p.id}
              >
                <Pic
                  src={`/images/p-${p.id}.jpg`}
                  alt={`Ilustrasi peralatan paket ${p.name}`}
                  className="hpk-photo"
                  loading="lazy"
                />
                <div className="hpk-body">
                  <div className="hpk-meta">
                    <span className="hpk-tag">{p.tag}</span>
                    {p.id === "unlimited" && <span className="harga-badge">Rekomendasi kami</span>}
                  </div>
                  <h3>{p.name}</h3>
                  <p className="hpk-blurb">{TAGLINE[p.id] ?? p.blurb}</p>
                  <ul className="hpk-list">
                    {p.includes.slice(0, 3).map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  <PkgOffer pkg={p} compact asal="harga-paket" />
                </div>
              </article>
            ))}
          </div>

          <div className="hcmp" data-rv>
            <h3 className="hcmp-title">
              Bandingkan <span className="it">paket</span>.
            </h3>
            <p className="hcmp-hint" aria-hidden>Geser untuk melihat semua →</p>
            <div className="hcmp-scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr-only">Detail</span>
                    </th>
                    {CMP.map((p) => (
                      <th scope="col" key={p.id} className={p.id === "unlimited" ? "on" : undefined}>
                        {p.name.replace(" Photobooth", "").replace(" Video Booth", "").replace(" Only", "")}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CMP_ROWS.map(([label, vals]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {vals.map((v, i) => (
                        <td key={CMP[i].id} className={CMP[i].id === "unlimited" ? "on" : undefined}>
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="hadd">
            <h3 className="hcmp-title" data-rv>
              Tambahan <span className="it">untuk acaramu</span>.
            </h3>
            {/* Snapbook (Guest Cam): bisa dipesan sendiri atau bersama paket, jadi
                kartu lebar sendiri, bukan kartu add-on biasa. Visual = desain kartu QR
                asli dari aplikasi Tetra Booth. */}
            <article className="hpk hsnap" data-rv>
              <div className="hsnap-art">
                <PkgPrints id="snapbook" num="" />
              </div>
              <div className="hpk-body">
                <div className="hpk-meta">
                  <span className="hpk-tag">{SNAPBOOK.tag}</span>
                </div>
                <h3>{SNAPBOOK.name}</h3>
                <p className="hpk-blurb">{SNAPBOOK.blurb}</p>
                <ul className="hpk-list">
                  {SNAPBOOK.includes.slice(2).map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <PkgOffer pkg={SNAPBOOK} compact asal="harga-snapbook" />
                <p className="hsnap-note">
                  Cetak foto tamu mulai {fmtIDR(Math.min(...SNAPBOOK_CETAK.map((c) => c.tiers[0].price)))} untuk
                  100 tamu. Tanpa photobooth, cetak memakai Print Station mulai {fmtIDR(PRINT_STATION[0].price)}.
                  {" "}{TV_LIVE.label} {fmtIDR(TV_LIVE.price)}.
                </p>
              </div>
            </article>
            <div className="hadd-grid">
              {ADDONS.map((a) => (
                <article className="hadd-card" data-rv key={a.id}>
                  <Pic
                    src={`/images/ad-${a.id}.jpg`}
                    alt={`Ilustrasi ${a.name}`}
                    className="hpk-photo"
                    loading="lazy"
                  />
                  <div className="hadd-body">
                    <h4>{a.name}</h4>
                    <p>{a.desc}</p>
                    <p className="hadd-price">
                      {a.price}
                      {a.unit && <span> {a.unit}</span>}
                    </p>
                    <WaButton
                      label="Tambahkan"
                      className="hadd-cta"
                      asal={`harga-addon-${a.id}`}
                      tambahan={a.tambahan}
                      ariaLabel={`Tanya ${a.name} lewat WhatsApp`}
                    />
                  </div>
                </article>
              ))}
            </div>
            <p className="hadd-more">
              Juga tersedia: voucher photobooth 100 pcs {addonPrice("Voucher photobooth 100 pcs")} · break time{" "}
              {addonPrice("Break time / 1 jam")}/jam.
            </p>
          </div>
        </div>
      </section>
      {/* Banner besar 1 (pola kemarinphotobooth, Rama 14 Des 2026): fasilitas asli
          wedding Unlimited dari lib/facts, bukan promo karangan. Foto = cetakan
          acara pernikahan asli. */}
      <section className="hbn-sec">
        <div className="wrap">
          <div className="hbn" data-rv>
            <div className="hbn-text">
              <span className="hbn-chip">Khusus pernikahan</span>
              <h2>
                Bawa pulang <span className="it">kenang-kenangan</span> dari hari kalian.
              </h2>
              <p>{KENANGAN_SHORT}, sudah termasuk di paket Unlimited Photobooth.</p>
              <WaButton
                label="Tanya Paket Pernikahan"
                asal="harga-banner-wedding"
                acara="Wedding"
                paket="Unlimited Photobooth"
              />
            </div>
            <div className="hbn-art" aria-hidden="true">
              <Pic src="/images/a-wedding-cisarua.jpg" alt="" className="hbn-print hbn-print--a" loading="lazy" />
              <Pic src="/images/a-wedding-hijau.jpg" alt="" className="hbn-print hbn-print--b" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
      <Testimonials />

      <Divider />

      {/* Dulu tiga paragraf panjang (Rama 14 Des 2026: "bingung bacanya, bikin
          tabel atau ilustrasi"). Sekarang dikelompokkan (hukum Miller): tabel per
          kelompok + contoh warna backdrop + kebutuhan dari klien. Fakta dari lib/facts. */}
      <section className="area-story hinc-sec">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Yang sudah <span className="it">termasuk</span> di harganya.
          </h2>
          <div className="hinc-grid">
            {INCLUDED.map((g) => (
              <div className={`hinc${g.gold ? " hinc--gold" : ""}`} data-rv key={g.h}>
                <KartuJudul ikon={g.ikon}>{g.h}</KartuJudul>
                <dl>
                  {g.rows.map(([t, d]) => (
                    <div key={t}>
                      <dt>{t}</dt>
                      <dd>{d}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div className="hinc-extra">
            <div className="hinc-bd" data-rv>
              <KartuJudul ikon="palet">Backdrop basic, pilih satu warna</KartuJudul>
              <ul className="hinc-sw">
                {BACKDROP_BASIC.map((c) => (
                  <li key={c}>
                    <span className="hinc-dot" style={{ background: BACKDROP_HEX[c] }} aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
              <p>{BACKDROP_LUXURY_NOTE}</p>
            </div>
            <div className="hinc-need" data-rv>
              <KartuJudul ikon="ceklis">Dari pihakmu cukup</KartuJudul>
              <ul>
                <li>
                  <b>{AREA_CLASSIC.replace(" meter", " m")}</b>
                  <span>area untuk booth</span>
                </li>
                <li>
                  <b>{MEJA_KURSI.replace(" dan ", " + ")}</b>
                  <span>untuk meja cetak</span>
                </li>
                <li>
                  <b>{LISTRIK_CLASSIC}</b>
                  <span>listrik di dekat booth</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>


      <Divider />

      {/* Banner besar 2: area layanan + transport gratis (fakta dari lib/facts). */}
      <section className="hbn-sec">
        <div className="wrap">
          <div className="hbn hbn--area" data-rv>
            <div className="hbn-text">
              <span className="hbn-chip">Area layanan</span>
              <h2>
                Gratis transport se-<span className="it">Jabodetabek</span>.
              </h2>
              <p className="hbn-sub">Tanpa biaya perjalanan tambahan.</p>
              <p>Di luar Jabodetabek, biayanya kami sebutkan di penawaran awal.</p>
              <p className="hbn-note">Kecuali Magazine Box.</p>
            </div>
            <ul className="hbn-areas">
              {CITIES.map((a) => (
                <li key={a.slug}>
                  <a href={`/sewa-photobooth/${a.slug}`}>
                    <span>{a.name}</span>
                    <span className="hbn-ok">Gratis transport</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="area-faqsec">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Pertanyaan soal harga sewa <span className="it">photobooth</span>.
          </h2>
          <FaqList items={FAQ} />
        </div>
      </section>

      <CtaFooter />
    </>
  );
}
