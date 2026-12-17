import type { Metadata } from "next";
import FaqList from "@/components/FaqList";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import CtaFooter from "@/components/CtaFooter";
import Divider from "@/components/Divider";
import HeroDinding, { Remah } from "@/components/HeroDinding";
import { AREAS, getArea } from "@/lib/areas";
import { WaButton } from "@/components/Wa";
import { BacaanTerkait, JawabanSingkat } from "@/components/Artikel";
import BannerWedding from "@/components/BannerWedding";
import { UlasanSamping } from "@/components/Testimonials";
import {
  AREA_CLASSIC,
  BUSINESS_REF,
  CREW_SENTENCE,
  DP_MIN,
  LISTRIK_CLASSIC,
  MEJA_KURSI,
  PELUNASAN,
  TRANSPORT_FREE,
} from "@/lib/facts";
import { PACKAGES, fmtIDR, fromPrice, hargaMulai } from "@/lib/pricelist";

/** Baris tabel harga per area, semua diturunkan dari PACKAGES (satu sumber dengan
 *  /harga-sewa-photobooth). Durasi = tier termurah; transport = ada/tidaknya
 *  TRANSPORT_FREE di isi paket (Magazine Box tidak gratis). */
const HARGA = PACKAGES.map((p) => {
  const min = fromPrice(p);
  const tier = p.tiers.find((t) => t.price === min && !/extend/i.test(t.label))!;
  return {
    id: p.id,
    name: p.name,
    durasi: tier.label.replace(/ Unlimited$/, "").toLowerCase(),
    harga: fmtIDR(min),
    gratis: p.includes.includes(TRANSPORT_FREE),
  };
});
const UNLIMITED = HARGA.find((h) => h.id === "unlimited")!;

// Halaman area layanan — SEO lokal per kota. Statis penuh.
export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ area: a.slug }));
}

type Props = { params: Promise<{ area: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  // Harga di judul = pemikat klik di hasil Google (sama dengan judul beranda).
  const title = `${area.title} Mulai ${hargaMulai().replace("juta", "Juta")}`;
  return {
    title,
    description: area.description,
    alternates: { canonical: `/sewa-photobooth/${area.slug}` },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: `/sewa-photobooth/${area.slug}`,
      siteName: "Tetra Photobooth",
      title: `${title} — Tetra Photobooth`,
      description: area.description,
    },
  };
}

function jsonLd(area: NonNullable<ReturnType<typeof getArea>>) {
  const url = `https://tetraphoto.com/sewa-photobooth/${area.slug}`;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Sewa Photobooth ${area.name}`,
    serviceType: "Photobooth rental",
    url,
    description: area.description,
    areaServed: [
      { "@type": "City", name: area.name },
      ...area.cakupan.map((c) => ({ "@type": "AdministrativeArea", name: c })),
    ],
    provider: BUSINESS_REF,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "IDR",
      lowPrice: Math.min(...PACKAGES.map(fromPrice)),
      highPrice: Math.max(...PACKAGES.map(fromPrice)),
      offerCount: PACKAGES.length,
    },
  };
  const parent = area.parent ? getArea(area.parent) : undefined;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: "https://tetraphoto.com" },
      ...(parent
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: `Sewa Photobooth ${parent.name}`,
              item: `https://tetraphoto.com/sewa-photobooth/${parent.slug}`,
            },
          ]
        : []),
      { "@type": "ListItem", position: parent ? 3 : 2, name: `Sewa Photobooth ${area.name}`, item: url },
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: area.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return [service, breadcrumb, faq];
}

export default async function AreaPage({ params }: Props) {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  // Sesama level saja: kota utama saling menautkan, sub-area saling menautkan.
  const others = AREAS.filter(
    (a) => a.slug !== area.slug && (a.parent === area.parent || area.tetangga?.includes(a.slug)),
  );
  const subs = AREAS.filter((a) => a.parent === area.slug);
  const parent = area.parent ? getArea(area.parent) : undefined;

  return (
    <>
      {jsonLd(area).map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <Header />

      {/* Hero "dinding cetakan" (Rama 17 Des 2026: hero kurang wah, perlu foto besar).
          Latar = kolom-kolom cetakan asli acara Tetra yang pelan bergerak di desktop
          (diam di HP & reduced-motion), seperti papan kenangan di resepsi. Teks kiri
          + tiga fakta cepat. Cetakan bukan foto lokasi kota ini: diberi keterangan. */}
      <HeroDinding kunci={area.slug}>
          <Remah
            items={[
              { href: "/", label: "Beranda" },
              ...(parent ? [{ href: `/sewa-photobooth/${parent.slug}`, label: parent.name }] : []),
              { label: area.name },
            ]}
          />
          <h1 className="ahero-title" data-rv>
            Sewa Photobooth <span className="it">{area.h1Tail}</span>.
          </h1>
          <p className="ahero-lead" data-rv>
            {area.lead}
          </p>
          <div className="ahero-cta" data-rv>
            <WaButton label="Cek Jadwal & Harga" asal="area" lokasi={area.name} />
            <a className="btn" href="#harga">
              Lihat Harga
            </a>
          </div>
          <dl className="ahero-facts" data-rv>
            <div>
              <dt>{hargaMulai()}</dt>
              <dd>mulai, {UNLIMITED.durasi} unlimited</dd>
            </div>
            <div>
              <dt>Gratis</dt>
              <dd>transport ke {area.name}</dd>
            </div>
            <div>
              <dt>±10 dtk</dt>
              <dd>per lembar cetak</dd>
            </div>
          </dl>
      </HeroDinding>

      {/* Jawaban singkat untuk mesin jawab AI & cuplikan Google: harga, transport,
          wilayah, kru dalam satu paragraf. Semua angka dari lib/facts & PACKAGES. */}
      <section className="area-jawaban-sec">
        <div className="wrap">
          <JawabanSingkat
            teks={`Sewa photobooth di ${area.name} bersama Tetra mulai ${UNLIMITED.harga} untuk ${UNLIMITED.durasi} cetak unlimited. Transport dari Bogor gratis ke ${area.cakupanLabel ?? `seluruh ${area.name}`}, kecuali paket Magazine Box. ${CREW_SENTENCE}.`}
            asal="area-jawaban"
            lokasi={area.name}
          />
        </div>
      </section>

      <section className="area-story">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Jasa photobooth di <span className="it">{area.name}</span>.
          </h2>
          <div className="area-story-grid">
            <div>
              {area.story.map((p) => (
                <p className="lead area-p" data-rv key={p.slice(0, 24)}>
                  {p}
                </p>
              ))}
            </div>
            <UlasanSamping kunci={area.slug} />
          </div>
          {area.acara && (
            <div className="atbl atbl--acara" data-rv>
              <table>
                <caption>Acara yang pernah kami layani di {area.name}</caption>
                <thead>
                  <tr>
                    <th scope="col">Venue</th>
                    <th scope="col">Wilayah</th>
                    <th scope="col">Acara</th>
                    <th scope="col">Hasil</th>
                  </tr>
                </thead>
                <tbody>
                  {area.acara.map((x) => {
                    const w = AREAS.find((a) => a.name === x.wilayah);
                    return (
                      <tr key={x.venue}>
                        <th scope="row">{x.venue}</th>
                        <td>{w ? <a href={`/sewa-photobooth/${w.slug}`}>{x.wilayah}</a> : x.wilayah}</td>
                        <td>{x.jenis}</td>
                        <td>{x.hasil}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Banner besar cakupan wilayah (pola banner 2 /harga-sewa-photobooth): kota
          utama menampilkan sub-areanya, sub-area menampilkan kecamatannya. */}
      <section className="hbn-sec">
        <div className="wrap">
          <div className="hbn hbn--area" data-rv>
            <div className="hbn-text">
              <span className="hbn-chip">Area {area.name}</span>
              <h2>
                Gratis transport ke <span className="it">{area.cakupanLabel ?? `seluruh ${area.name}`}</span>.
              </h2>
              <p className="hbn-sub">Ongkos perjalanan sudah termasuk harga paket.</p>
              <p>
                {subs.length > 0
                  ? `Mencakup ${area.cakupan.join(", ")}.`
                  : "Termasuk semua kelurahan dan perumahan di kecamatan berikut."}
              </p>
              <p className="hbn-note">Kecuali Magazine Box.</p>
              <WaButton label={`Cek Jadwal di ${area.name}`} asal="area-banner" lokasi={area.name} />
            </div>
            {/* Daftar kecamatan panjang (>8) jadi dua kolom tanpa label per baris,
                supaya banner tidak setinggi layar; label cukup sekali di judul. */}
            <ul className={subs.length === 0 && area.cakupan.length > 8 ? "hbn-areas hbn-areas--2" : "hbn-areas"}>
              {subs.length > 0
                ? subs.map((sub) => (
                    <li key={sub.slug}>
                      <a href={`/sewa-photobooth/${sub.slug}`}>
                        <span>{sub.name}</span>
                        <span className="hbn-ok">Gratis transport</span>
                      </a>
                    </li>
                  ))
                : area.cakupan.map((c) => (
                    <li key={c}>
                      <span className="hbn-row">
                        <span>{c}</span>
                        <span className="hbn-ok">Gratis transport</span>
                      </span>
                    </li>
                  ))}
              {parent && (
                <li>
                  <a href={`/sewa-photobooth/${parent.slug}`}>
                    <span>Seluruh {parent.name}</span>
                    <span className="hbn-ok">Lihat →</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="area-points" id="harga">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Harga sewa photobooth di <span className="it">{area.name}</span>.
          </h2>
          <p className="lead area-p" data-rv>
            Harga di bawah adalah harga mulai tiap paket untuk acara di {area.name}, sudah termasuk kru dan cetak
            unlimited. Rincian semua durasi ada di <a href="/harga-sewa-photobooth">halaman harga</a>.
          </p>
          <div className="atbl-grid">
            <div className="atbl" data-rv>
              <table>
                <caption>Harga mulai per paket</caption>
                <thead>
                  <tr>
                    <th scope="col">Paket</th>
                    <th scope="col">Mulai</th>
                    <th scope="col">Transport</th>
                  </tr>
                </thead>
                <tbody>
                  {HARGA.map((h) => (
                    <tr key={h.id} className={h.id === "unlimited" ? "on" : undefined}>
                      <th scope="row">
                        {h.name}
                        <small>{h.durasi}</small>
                      </th>
                      <td className="num">{h.harga}</td>
                      <td>{h.gratis ? "Gratis" : "Diinfokan di awal"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="atbl atbl--ringkas" data-rv>
              <table>
                <caption>Ringkasan sewa di {area.name}</caption>
                <tbody>
                  <tr>
                    <th scope="row">Wilayah</th>
                    <td>{area.cakupan.join(", ")}</td>
                  </tr>
                  <tr>
                    <th scope="row">Kru & setup</th>
                    <td>{CREW_SENTENCE}</td>
                  </tr>
                  <tr>
                    <th scope="row">Disiapkan tuan rumah</th>
                    <td>
                      Listrik {LISTRIK_CLASSIC}, area {AREA_CLASSIC}, {MEJA_KURSI}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Hasil</th>
                    <td>Cetak unlimited 2R photostrip, 4R, atau polaroid-style, plus galeri digital lewat QR</td>
                  </tr>
                  <tr>
                    <th scope="row">Pemesanan</th>
                    <td>
                      DP {DP_MIN}. {PELUNASAN}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      <section className="area-points">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Kenapa memilih <span className="it">Tetra</span> di {area.name}.
          </h2>
          <div className="area-grid">
            {area.points.map((pt) => (
              <div className="area-point" data-rv key={pt.h}>
                <h3>{pt.h}</h3>
                <p>{pt.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BannerWedding asal={`area-${area.slug}-banner-wedding`} />

      <section className="area-faqsec">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Pertanyaan soal sewa photobooth{" "}
            <span className="it">{area.name}</span>.
          </h2>
          <FaqList items={area.faq} />
          {subs.length > 0 && (
            <p className="area-others" data-rv>
              Termasuk area{" "}
              {subs.map((sub, i) => (
                <span key={sub.slug}>
                  <a href={`/sewa-photobooth/${sub.slug}`}>{sub.name}</a>
                  {i < subs.length - 2 ? ", " : i === subs.length - 2 ? ", dan " : "."}
                </span>
              ))}
            </p>
          )}
          <BacaanTerkait path={`/sewa-photobooth/${area.slug}`} />
          <p className="area-others" data-rv>
            Kami juga melayani{" "}
            {others.map((o, i) => (
              <span key={o.slug}>
                <a href={`/sewa-photobooth/${o.slug}`}>sewa photobooth {o.name}</a>
                {i < others.length - 2 ? ", " : i === others.length - 2 ? ", dan " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>

      <CtaFooter />
    </>
  );
}
