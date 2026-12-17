import type { Metadata } from "next";
import FaqList from "@/components/FaqList";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import CtaFooter from "@/components/CtaFooter";
import Divider from "@/components/Divider";
import Pic from "@/components/Pic";
import HeroDinding, { Remah } from "@/components/HeroDinding";
import { WaButton } from "@/components/Wa";
import { BUSINESS_REF } from "@/lib/facts";
import { EVENTS } from "@/lib/events";
import { AREAS } from "@/lib/areas";
import {
  artikelBySlug,
  artikelTayang,
  KATEGORI_ARTIKEL,
  menitBaca,
  pathArtikel,
  renderIsi,
  tanggalPanjang,
  type Artikel,
} from "@/lib/artikel";

// Halaman /artikel dan /artikel/<slug>. Pola answer-first dari tiskacatering.com:
// kotak "Jawaban singkat" di atas, H2 berbentuk pertanyaan, FAQ, JSON-LD
// Article + BreadcrumbList + FAQPage. Penulis = Tetra Photobooth (organisasi).

const SITE = "https://tetraphoto.com";

const ld = (data: unknown) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
  />
);

/** Label untuk tautan "Lihat juga" dari path halaman acara/area/harga. */
export function labelHalaman(path: string): string | null {
  const ev = path.match(/^\/photobooth\/([^/]+)$/);
  if (ev) {
    const e = EVENTS.find((x) => x.slug === ev[1]);
    return e ? `Photobooth ${e.name}` : null;
  }
  const ar = path.match(/^\/sewa-photobooth\/([^/]+)$/);
  if (ar) {
    const a = AREAS.find((x) => x.slug === ar[1]);
    return a ? `Sewa Photobooth ${a.name}` : null;
  }
  return { "/harga-sewa-photobooth": "Harga sewa photobooth", "/galeri": "Galeri" }[path] ?? null;
}

/** Harga, angka bersatuan, dan "gratis" disorot supaya kartu bisa dipindai
 *  sekilas. Satu grup tangkap → indeks ganjil hasil split = yang cocok. */
const SOROT = /(Rp\s?\d+(?:\.\d{3})*(?:\s(?:juta|ribu))?|\b\d+(?:[.,]\d+)?\s(?:jam|menit|detik|lembar|orang|tamu|hari)\b|\bgratis\b)/gi;

/** Kartu "Jawaban singkat" (artikel & halaman area): paragraf answer-first untuk
 *  cuplikan Google & mesin jawab AI. */
export function JawabanSingkat({ teks, asal, lokasi }: { teks: string; asal: string; lokasi?: string }) {
  return (
    <div className="artikel-jawaban jwb" data-rv>
      {/* kilat = lampu flash photobooth sekaligus "jawaban cepat" */}
      <span className="artikel-jawaban-ikon" aria-hidden>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M13.2 2.8 5.6 13.1h5.6l-.9 8.1 7.6-10.3h-5.6l.9-8.1Z" />
        </svg>
      </span>
      <div className="jwb-isi">
        <span className="eyebrow">Jawaban singkat</span>
        <p>{teks.split(SOROT).map((s, i) => (i % 2 ? <b key={i}>{s}</b> : s))}</p>
      </div>
      {/* kolom kanan (Rama 17 Des 2026: kartu selebar kartu di bawahnya, sisi kanan
          jangan kosong): pertanyaan lanjutan langsung ke admin */}
      <div className="jwb-aksi">
        <span>Masih ada yang mau ditanyakan?</span>
        <WaButton label="Tanya Admin" asal={asal} lokasi={lokasi} />
      </div>
    </div>
  );
}

// ─── Daftar artikel ───────────────────────────────────────────────────────────

export const artikelIndexMetadata: Metadata = {
  title: "Artikel Photobooth: Panduan Sewa & Tips Acara",
  description:
    "Panduan menyewa photobooth untuk wedding, ulang tahun, wisuda, dan corporate event: harga, durasi, kebutuhan venue, dan tips supaya tamu benar-benar ikut berfoto.",
  alternates: { canonical: "/artikel" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/artikel",
    siteName: "Tetra Photobooth",
    title: "Artikel Photobooth — Tetra Photobooth",
  },
};

const idKategori = (k: string) => k.toLowerCase().replace(/[^a-z]+/g, "-");

export function ArtikelIndex() {
  const semua = artikelTayang();
  const kelompok = KATEGORI_ARTIKEL.map((k) => ({ k, items: semua.filter((p) => p.kategori === k) })).filter(
    (g) => g.items.length > 0
  );
  const baru = semua[0];

  return (
    <>
      {ld({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": `${SITE}/artikel#halaman`,
            name: "Artikel Tetra Photobooth",
            url: `${SITE}/artikel`,
            inLanguage: "id-ID",
            publisher: BUSINESS_REF,
            hasPart: semua.map((p) => ({ "@type": "Article", headline: p.judul, url: SITE + pathArtikel(p.slug) })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Beranda", item: SITE },
              { "@type": "ListItem", position: 2, name: "Artikel", item: `${SITE}/artikel` },
            ],
          },
        ],
      })}
      <Header />

      <HeroDinding kunci="artikel" seed={semua.slice(0, 4).map((p) => p.sampul)} pendek>
        <Remah items={[{ href: "/", label: "Beranda" }, { label: "Artikel" }]} />
        <h1 className="ahero-title" data-rv>
          Panduan acara &amp; <span className="it">photobooth</span>.
        </h1>
        <p className="ahero-lead" data-rv>
          Jawaban langsung untuk pertanyaan yang paling sering masuk ke admin kami, dari harga dan durasi photobooth
          sampai persiapan acaranya: rincian biaya, contoh undangan dan ucapan, juga rundown.
        </p>
        {kelompok.length > 1 && (
          <nav className="aih-kat" aria-label="Kategori artikel" data-rv>
            {kelompok.map((g) => (
              <a key={g.k} className="pl-chip" href={`#${idKategori(g.k)}`}>
                {g.k} <span className="aih-n">{g.items.length}</span>
              </a>
            ))}
          </nav>
        )}
        {baru && (
          <a className="aih-baru" href={pathArtikel(baru.slug)} data-rv>
            <span className="aih-baru-label">Terbaru</span>
            <span className="artikel-kartu-judul">{baru.judul}</span>
            <span className="artikel-kartu-meta">
              {tanggalPanjang(baru.terbit)} · {menitBaca(baru.isi)} menit baca
            </span>
          </a>
        )}
      </HeroDinding>

      <Divider />

      <section className="area-faqsec">
        <div className="wrap">
          {kelompok.length === 0 && <p className="lead area-p">Artikel pertama sedang disiapkan.</p>}
          {kelompok.map((g) => (
            <div className="artikel-grup" id={idKategori(g.k)} key={g.k}>
              <div className="eyebrow">{g.k}</div>
              <ul className="artikel-daftar">
                {g.items.map((p) => (
                  <li key={p.slug}>
                    <a className="artikel-kartu" href={pathArtikel(p.slug)}>
                      <span className="artikel-kartu-img">
                        <Pic src={p.sampul} alt={p.sampulAlt} loading="lazy" />
                      </span>
                      <span className="artikel-kartu-teks">
                        <span className="artikel-kartu-judul">{p.judul}</span>
                        <span className="artikel-kartu-ring">{p.ringkasan}</span>
                        <span className="artikel-kartu-meta">
                          {tanggalPanjang(p.terbit)} · {menitBaca(p.isi)} menit baca
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CtaFooter />
    </>
  );
}

// ─── Detail artikel ───────────────────────────────────────────────────────────

/** Baris "Bacaan terkait" di halaman area & acara: artikel yang menyebut halaman
 *  itu di `terkait`, terbaru dulu. Menutup jalur tautan halaman layanan → artikel
 *  (sebelumnya artikel hanya ditaut dari /artikel dan sesama artikel). */
export function BacaanTerkait({ path, max = 6 }: { path: string; max?: number }) {
  const list = artikelTayang().filter((p) => p.terkait.includes(path)).slice(0, max);
  if (!list.length) return null;
  return (
    <div className="bacaan-terkait" data-rv>
      <div className="eyebrow">Bacaan terkait</div>
      <ul className="artikel-lain">
        {list.map((x) => (
          <li key={x.slug}>
            <a href={pathArtikel(x.slug)}>
              <span className="artikel-kartu-meta">{x.kategori}</span>
              <span className="artikel-kartu-judul">{x.judul}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function artikelMetadata(slug: string): Metadata {
  const p = artikelBySlug(slug);
  if (!p) return { title: "Artikel tidak ditemukan" };
  const url = pathArtikel(p.slug);
  return {
    // Judul artikel sudah panjang; akhiran "— Tetra Photobooth" bikin terpotong
    // di Google (>65 karakter), jadi dipakai hanya kalau masih muat.
    title: p.judul.length + 19 > 65 ? { absolute: p.judul } : p.judul,
    description: p.ringkasan,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      locale: "id_ID",
      siteName: "Tetra Photobooth",
      title: p.judul,
      description: p.ringkasan,
      publishedTime: p.terbit,
      modifiedTime: p.diperbarui ?? p.terbit,
      images: [{ url: p.sampul, alt: p.sampulAlt }],
    },
  };
}

export function ArtikelDetail({ slug }: { slug: string }) {
  const p = artikelBySlug(slug);
  if (!p) notFound();
  const { html, subjudul } = renderIsi(p.isi);
  const url = SITE + pathArtikel(p.slug);
  const lainnya = pilihLainnya(p, artikelTayang());
  const terkait = p.terkait
    .map((href) => ({ href, label: labelHalaman(href) }))
    .filter((x): x is { href: string; label: string } => !!x.label);
  const tgl = p.diperbarui ?? p.terbit;

  return (
    <>
      {ld({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "@id": `${url}#artikel`,
            headline: p.judul,
            description: p.ringkasan,
            image: [SITE + p.sampul],
            datePublished: `${p.terbit}T00:00:00+07:00`,
            dateModified: `${tgl}T00:00:00+07:00`,
            inLanguage: "id-ID",
            articleSection: p.kategori,
            keywords: p.keyword,
            author: BUSINESS_REF,
            publisher: BUSINESS_REF,
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Beranda", item: SITE },
              { "@type": "ListItem", position: 2, name: "Artikel", item: `${SITE}/artikel` },
              { "@type": "ListItem", position: 3, name: p.judul, item: url },
            ],
          },
          {
            "@type": "FAQPage",
            mainEntity: p.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ],
      })}
      <Header />

      <article>
        <HeroDinding kunci={p.slug} seed={[p.sampul, p.sampulStrip]} pendek judulPanjang>
          <Remah items={[{ href: "/", label: "Beranda" }, { href: "/artikel", label: "Artikel" }, { label: p.kategori }]} />
          <h1 className="ahero-title" data-rv>
            {p.judul}
          </h1>
          <p className="artikel-meta">
            Oleh Tim Tetra Photobooth · {p.diperbarui ? "Diperbarui" : "Terbit"}{" "}
            <time dateTime={tgl}>{tanggalPanjang(tgl)}</time> · {menitBaca(p.isi)} menit baca
          </p>
        </HeroDinding>

        <section className="area-jawaban-sec">
          <div className="wrap">
            <JawabanSingkat teks={p.jawaban} asal="artikel-jawaban" />
          </div>
        </section>

        <section className="artikel-badan">
          <div className="wrap artikel-grid">
            {subjudul.length > 2 && (
              <nav className="artikel-toc" aria-label="Daftar isi">
                <div className="eyebrow">Daftar isi</div>
                <ol>
                  {subjudul.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`}>{s.teks}</a>
                    </li>
                  ))}
                  <li>
                    <a href="#tanya-jawab">Tanya jawab</a>
                  </li>
                </ol>
              </nav>
            )}
            <div className="artikel-kolom">
              <div className="artikel-prose" dangerouslySetInnerHTML={{ __html: html }} />

              <section id="tanya-jawab" className="artikel-faq">
                <h2>Tanya jawab</h2>
                <FaqList items={p.faq} rv={false} />
              </section>

              <div className="artikel-cta">
                <div className="artikel-cta-kepala">
                  <span className="artikel-cta-ikon" aria-hidden>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
                      <path d="M8 3v4M16 3v4M3.5 10h17" />
                      <path d="m9.2 15 2 2 3.8-3.8" fill="none" />
                    </svg>
                  </span>
                  <p>Sudah punya tanggal acara? Ceritakan tanggal, lokasi, dan jumlah tamunya ke admin.</p>
                </div>
                <div className="area-cta">
                  <WaButton label="Cek Jadwal & Harga" asal="artikel" />
                  <a className="btn" href="/harga-sewa-photobooth">
                    Lihat Harga
                  </a>
                </div>
                {terkait.length > 0 && (
                  <p className="area-others">
                    Lihat juga:{" "}
                    {terkait.map((t, i) => (
                      <span key={t.href}>
                        {i > 0 && " · "}
                        <a href={t.href}>{t.label}</a>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      </article>

      {lainnya.length > 0 && (
        <>
          <Divider />
          <section className="area-faqsec">
            <div className="wrap">
              <div className="eyebrow">Artikel lainnya</div>
              <ul className="artikel-lain">
                {lainnya.map((x) => (
                  <li key={x.slug}>
                    <a href={pathArtikel(x.slug)}>
                      <span className="artikel-kartu-meta">{x.kategori}</span>
                      <span className="artikel-kartu-judul">{x.judul}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      <CtaFooter />
    </>
  );
}

/** Kategori sama didahulukan; artikel yang sudah ditautkan di isi dilewati. */
function pilihLainnya(p: Artikel, semua: Artikel[]): Artikel[] {
  return semua
    .filter((x) => x.slug !== p.slug && !p.isi.includes(pathArtikel(x.slug)))
    .sort((a, b) => Number(b.kategori === p.kategori) - Number(a.kategori === p.kategori))
    .slice(0, 3);
}
