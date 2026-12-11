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
