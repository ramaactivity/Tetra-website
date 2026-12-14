import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import CtaFooter from "@/components/CtaFooter";
import Divider from "@/components/Divider";
import Pic from "@/components/Pic";
import { EVENTS, getEvent } from "@/lib/events";
import { GALLERY } from "@/lib/gallery";
import { AREAS } from "@/lib/areas";
import { WaButton } from "@/components/Wa";
import { BacaanTerkait } from "@/components/Artikel";
import { BUSINESS_REF } from "@/lib/facts";
import { PACKAGES, fmtIDR } from "@/lib/pricelist";

// Halaman layanan per jenis acara — SEO untuk query "photobooth wedding",
// "photobooth ulang tahun", "sewa 360 photobooth", dst. Statis penuh.
export const dynamicParams = false;

export function generateStaticParams() {
  return EVENTS.map((e) => ({ acara: e.slug }));
}

type Props = { params: Promise<{ acara: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { acara: slug } = await params;
  const ev = getEvent(slug);
  if (!ev) return {};
  return {
    title: ev.title,
    description: ev.description,
    alternates: { canonical: `/photobooth/${ev.slug}` },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: `/photobooth/${ev.slug}`,
      siteName: "Tetra Photobooth",
      title: `${ev.title} — Tetra Photobooth`,
      description: ev.description,
    },
  };
}

const pkgsOf = (ev: { pkgs?: string[] }) =>
  (ev.pkgs ?? []).map((id) => PACKAGES.find((p) => p.id === id)!);

function jsonLd(ev: NonNullable<ReturnType<typeof getEvent>>) {
  const url = `https://tetraphoto.com/photobooth/${ev.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: ev.title,
      serviceType: "Photobooth rental",
      url,
      description: ev.description,
      provider: BUSINESS_REF,
      areaServed: AREAS.filter((a) => !a.parent).map((a) => ({ "@type": "City", name: a.name })),
      ...(ev.pkgs && {
        offers: pkgsOf(ev).flatMap((p) =>
          p.tiers.map((t) => ({
            "@type": "Offer",
            name: `${p.name} — ${t.label}`,
            price: t.price,
            priceCurrency: "IDR",
            url,
          })),
        ),
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: "https://tetraphoto.com" },
        { "@type": "ListItem", position: 2, name: ev.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ev.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

export default async function EventPage({ params }: Props) {
  const { acara: slug } = await params;
  const ev = getEvent(slug);
  if (!ev) notFound();

  const others = EVENTS.filter((e) => e.slug !== ev.slug);
  const shots = ev.gallery ? GALLERY.filter((g) => g.cat === ev.gallery).slice(0, 3) : [];

  return (
    <>
      {jsonLd(ev).map((data, i) => (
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
            {ev.pkgs ? "Layanan" : "Jenis Acara"} · {ev.name}
          </span>
          <h1 className="gx-title" data-rv>
            Sewa Photobooth <span className="it">{ev.h1Tail}</span>.
          </h1>
          <p className="gx-lead" data-rv>
            {ev.lead}
          </p>
          <div className="area-cta" data-rv>
            {ev.pkgs ? (
              <WaButton label="Cek Jadwal & Harga" asal="layanan" paket={pkgsOf(ev)[0].name} />
            ) : (
              <WaButton label="Cek Jadwal & Harga" asal="acara" acara={ev.name} />
            )}
            <a className="btn" href="/harga-sewa-photobooth">
              Lihat Harga
            </a>
          </div>
        </div>
      </section>

      <Divider />

      <section className="area-story">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Jasa photobooth <span className="it">{ev.name}</span>{" "}
            di Bogor &amp; Jabodetabek.
          </h2>
          {ev.story.map((p) => (
            <p className="lead area-p" data-rv key={p.slice(0, 24)}>
              {p}
            </p>
          ))}
          {shots.length > 0 && (
            <div className="area-prints" data-rv>
              {shots.map((s) => (
                <div className="ap" key={s.src}>
                  <Pic
                    src={s.src}
                    alt={`Hasil photobooth ${ev.name.toLowerCase()} — ${s.title}, ${s.sub}`}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {ev.pkgs && (
        <>
          <Divider />
          <section className="area-points" id="harga">
            <div className="wrap">
              <h2 className="sec-title" data-rv>
                Harga sewa <span className="it">{ev.name}</span> per durasi.
              </h2>
              <div className="ev-harga">
                {pkgsOf(ev).map((p) => (
                  <div data-rv key={p.id}>
                    <h3>{p.name}</h3>
                    <ul className="pl-tiers">
                      {p.tiers.map((t) => (
                        <li className="pl-tier" key={t.label}>
                          <span className="pl-tier-label">{t.label}</span>
                          <span className="pl-tier-price">{fmtIDR(t.price)}</span>
                        </li>
                      ))}
                    </ul>
                    <a className="ev-harga-more" href={`/pricelist#${p.id}`}>
                      Isi paket &amp; ketentuan
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <Divider />

      <section className="area-points">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Kenapa Tetra cocok untuk photobooth{" "}
            <span className="it">{ev.name}</span>.
          </h2>
          <div className="area-grid">
            {ev.points.map((pt) => (
              <div className="area-point" data-rv key={pt.h}>
                <h3>{pt.h}</h3>
                <p>{pt.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      <section className="area-faqsec">
        <div className="wrap">
          <h2 className="sec-title" data-rv>
            Pertanyaan soal sewa photobooth{" "}
            <span className="it">{ev.name}</span>.
          </h2>
          <div className="area-faq">
            {ev.faq.map((f) => (
              <div className="area-qa" data-rv key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <BacaanTerkait path={`/photobooth/${ev.slug}`} />
          <p className="area-others" data-rv>
            Lihat juga photobooth untuk{" "}
            {others.map((o, i) => (
              <span key={o.slug}>
                <a href={`/photobooth/${o.slug}`}>{o.name.toLowerCase()}</a>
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
