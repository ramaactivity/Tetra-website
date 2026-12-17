// ULASAN — kutipan ulasan Google asli (lib/reviews.ts). Testimoni placeholder lama
// dicabut 4 Des 2026; ini penggantinya dengan sumber yang bisa dicek pengunjung.
import { GBP_COUNT, GBP_RATING, GBP_URL, REVIEWS } from "@/lib/reviews";
import SwipeDots from "./SwipeDots";

export default function Testimonials() {
  return (
    <section className="testi" id="ulasan">
      <div className="wrap">
        <div className="eyebrow" data-rv>
          Ulasan Google
        </div>
        <h2 className="sec-title" data-rv style={{ marginTop: 16 }}>
          Yang <span className="it">dirasakan</span> klien.
        </h2>
        <a className="trate" href={GBP_URL} target="_blank" rel="noopener noreferrer" data-rv>
          <span className="trate-num">{GBP_RATING}</span>
          <span className="trate-meta">
            <span className="stars" aria-hidden>
              ★★★★★
            </span>
            <span>
              dari {GBP_COUNT} ulasan di Google · <u>baca semua</u>
            </span>
          </span>
        </a>
        <div className="tgrid" id="tdeck">
          {REVIEWS.map((t) => (
            <figure className="tcard" data-rv key={t.who}>
              <blockquote className="q">{`“${t.q}”`}</blockquote>
              <figcaption className="who">
                <b>{t.who}</b> · Ulasan Google ★★★★★
              </figcaption>
            </figure>
          ))}
        </div>
        <SwipeDots target="tdeck" count={REVIEWS.length} />
      </div>
    </section>
  );
}

/** Kartu ulasan di samping cerita halaman area & acara (Rama 17 Des 2026: kanan
 *  kosong setelah 3 foto dibuang). Kutipan dipilih tetap per halaman supaya
 *  halaman bertetangga tidak menampilkan kutipan yang sama. */
export function UlasanSamping({ kunci }: { kunci: string }) {
  const t = REVIEWS[[...kunci].reduce((n, c) => n + c.charCodeAt(0), 0) % REVIEWS.length];
  return (
    <figure className="tcard area-ulasan" data-rv>
      <a className="trate" href={GBP_URL} target="_blank" rel="noopener noreferrer">
        <span className="trate-num">{GBP_RATING}</span>
        <span className="trate-meta">
          <span className="stars" aria-hidden>
            ★★★★★
          </span>
          <span>
            dari {GBP_COUNT} ulasan di Google · <u>baca semua</u>
          </span>
        </span>
      </a>
      <blockquote className="q">{`“${t.q}”`}</blockquote>
      <figcaption className="who">
        <b>{t.who}</b> · Ulasan Google
      </figcaption>
    </figure>
  );
}
