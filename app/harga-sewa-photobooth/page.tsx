import type { Metadata } from "next";
import Header from "@/components/Header";
import CtaFooter from "@/components/CtaFooter";
import Divider from "@/components/Divider";
import { AREAS } from "@/lib/areas";

const CITIES = AREAS.filter((a) => !a.parent);
import { PACKAGES, fromPrice, fmtIDR, priceRange } from "@/lib/pricelist";
import { WaButton } from "@/components/Wa";
import PkgOffer from "@/components/pricelist/PkgOffer";
import Pic from "@/components/Pic";
import Testimonials from "@/components/Testimonials";
import {
  BUSINESS_REF,
  TRANSPORT_SENTENCE,
  AREA_CLASSIC,
  MEJA_KURSI,
  LISTRIK_CLASSIC,
  PAJAK_NOTE,
  DURASI_PANJANG_NOTE,
  BACKDROP_INCLUDE_TEXT,
  KENANGAN_SENTENCE,
  TRANSPORT_MAGAZINE_EXCLUDED,
  POUCH_SENTENCE,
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

const AFFECTS = [
  {
    h: "Jenis paket",
    p: "Unlimited Photobooth, 360° Spin, Magazine Box, dan Photo Stage punya perangkat dan crew yang berbeda, jadi titik awal harganya juga berbeda.",
  },
  {
    h: "Durasi sewa",
    p: "Paket dihitung per jam, mulai 2 jam sampai 8 jam. Makin panjang durasinya, makin murah biaya per jamnya.",
  },
  {
    h: "Lokasi acara",
    p: TRANSPORT_SENTENCE,
  },
  {
    h: "Layanan tambahan",
    p: "Backdrop luxury, keychain station, flashdisk + box custom, jam extend, atau instalasi tambahan dihitung terpisah dan sepenuhnya opsional.",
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
            Mulai Rp 1.500.000. Paket cetak memberi lembaran tanpa batas selama durasi
            sewa, dan semua paket sudah termasuk frame yang didesain ulang sesuai tema
            acaramu, crew profesional, softfile realtime, serta transport gratis
            se-Jabodetabek. Tidak ada biaya cetak per lembar, tidak ada biaya kejutan.
          </p>
          <div className="area-cta" data-rv>
            <WaButton label="Cek Jadwal & Harga" asal="harga" />
            <a className="btn" href="/pricelist">
              Minta Pricelist Lengkap
            </a>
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
            Pilih durasi di tiap paket untuk melihat harganya. Keseluruhan tarif kami
            berkisar {fmtIDR(LOW)} sampai {fmtIDR(HIGH)}, tergantung paket dan durasi.
            Layanan tambahan dan backdrop luxury kami rinci lewat WhatsApp.
          </p>
          {/* Kartu paket berfoto — pola kartu kemarinphotobooth.site/paket-harga
              (pilihan Rama 14 Des 2026). Foto = ilustrasi alat asli Tetra
              (Canon 60D, Godox SK400II, DNP RX1HS) dibuat di Magnific. */}
          <div className="hpk-grid">
            {PACKAGES.map((p) => (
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
                  <p className="hpk-blurb">{p.blurb}</p>
                  <ul className="hpk-list">
                    {p.includes.slice(0, 4).map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  <PkgOffer pkg={p} compact asal="harga-paket" />
                </div>
              </article>
            ))}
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
              <p>{KENANGAN_SENTENCE}. Sudah termasuk di harga paket, tanpa biaya tambahan.</p>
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

      <section className="area-story">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Yang sudah <span className="it">termasuk</span> di harganya.
          </h2>
          <p className="lead area-p" data-rv>
            Pada paket cetak: foto unlimited selama durasi sewa dalam format 2R
            photostrip, 4R, atau polaroid-style, dan ketiganya bisa portrait maupun
            landscape. Peralatan profesional lengkap: kamera, printer, dan lighting. Dua
            crew yang menemani tamu sepanjang acara, properti, serta backdrop pilihan.
          </p>
          <p className="lead area-p" data-rv>
            Empat hal yang sering jadi biaya tambahan di tempat lain, di sini gratis:
            desain frame custom sesuai tema acaramu, properti, backdrop basic, dan
            transport untuk seluruh Jabodetabek. Softfile realtime lewat QR code serta
            galeri foto berisi seluruh file acara juga sudah termasuk. {POUCH_SENTENCE}. {KENANGAN_SENTENCE}.
          </p>
          <p className="lead area-p" data-rv>
            {BACKDROP_INCLUDE_TEXT}. {BACKDROP_LUXURY_NOTE} Dari pihakmu cukup area
            sekitar {AREA_CLASSIC}, {MEJA_KURSI}, dan sumber listrik {LISTRIK_CLASSIC}{" "}
            di dekat booth.
          </p>
        </div>
      </section>

      <Divider />

      <section className="area-points">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Yang mempengaruhi harga sewa <span className="it">photobooth</span>.
          </h2>
          <div className="area-grid">
            {AFFECTS.map((a) => (
              <div className="area-point" data-rv key={a.h}>
                <h3>{a.h}</h3>
                <p>{a.p}</p>
              </div>
            ))}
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
              <p>{TRANSPORT_SENTENCE}</p>
              <p className="hbn-note">Magazine Box: {TRANSPORT_MAGAZINE_EXCLUDED.toLowerCase()}.</p>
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
          <div className="area-faq">
            {FAQ.map((f) => (
              <div className="area-qa" data-rv key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <p className="area-others" data-rv>
            Lihat harga per kota:{" "}
            {CITIES.map((a, i) => (
              <span key={a.slug}>
                <a href={`/sewa-photobooth/${a.slug}`}>sewa photobooth {a.name}</a>
                {i < CITIES.length - 2 ? ", " : i === CITIES.length - 2 ? ", dan " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>

      <CtaFooter />
    </>
  );
}
