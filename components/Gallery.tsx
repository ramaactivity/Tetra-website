"use client";

import { GALLERY_ALL as GALLERY, galleryAlt } from "@/lib/gallery";
import { useLightbox } from "./lightbox/useLightbox";
import Pic from "./Pic";
import { IgIcon, TiktokIcon } from "./SocialIcons";
import { INSTAGRAM_URL, TIKTOK_URL } from "@/lib/site";

// Same curated set as /galeri (sharp prints only, see GALLERY_ALL).
// Two marquee rows (top scrolls right→left, bottom left→right). Each row uses
// the full set (row B reversed so the rows differ). One group of ~26 photos is
// ~5,000px wide — already wider than any screen — so each group holds the set
// once; the second (aria-hidden) group is what makes the loop seamless.
// (Until 11 Dec 2026 the set was doubled inside each group too: 208 <img> on the
// homepage instead of 104, for no visible difference.)
const ROW_A = GALLERY;
const ROW_B = [...GALLERY].reverse();

export default function Gallery() {
  // Fullscreen detail view is the shared lightbox (see useLightbox).
  const { openAt, portal } = useLightbox(GALLERY);

  const renderRow = (items: typeof GALLERY, reverse: boolean) => {
    return (
      <div className={`gmarq${reverse ? " rev" : ""}`}>
        <div className="gmarq-track">
          {[0, 1].map((dup) => (
            <div className="gmarq-group" key={dup} aria-hidden={dup === 1 || undefined}>
              {items.map((g, k) => (
                <button
                  className="gitem"
                  key={`${dup}-${k}`}
                  type="button"
                  tabIndex={dup === 1 ? -1 : 0}
                  aria-label={`Lihat ${g.title} — ${g.sub}`}
                  onClick={() => openAt(GALLERY.indexOf(g))}
                >
                  <Pic src={g.src} alt={galleryAlt(g)} loading="lazy" />
                  <span className="gitem-cap">
                    <b>{g.title}</b>
                    <i>{g.sub}</i>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <section className="gal" id="galeri">
        <div className="wrap ghead">
          <div className="eyebrow" data-rv>
            Kilas Momen
          </div>
          <h2 className="sec-title gal-title" data-rv>
            Cara kita merawat <span className="it">ingatan</span> agar terus hidup.
          </h2>
          <p className="lead gal-lead" data-rv>
            Lembaran kenangan dan cerita hangat yang mereka bawa pulang dari acaramu.
          </p>
          <div className="gal-socials" data-rv>
            <span>Lihat portofolio lainnya</span>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram Tetra Photobooth">
              <IgIcon />
              <i>Instagram</i>
            </a>
            <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="TikTok Tetra Photobooth">
              <TiktokIcon />
              <i>TikTok</i>
            </a>
          </div>
        </div>

        <div className="gmarqs" data-rv>
          {renderRow(ROW_A, false)}
          {renderRow(ROW_B, true)}
        </div>

        <div className="gx-more" data-rv>
          <a className="btn" href="/galeri">
            Lihat Galeri Lengkap
          </a>
        </div>
      </section>

      {portal}
    </>
  );
}
