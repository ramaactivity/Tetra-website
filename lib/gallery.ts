// Gallery data — sourced verbatim from reference/index.html (#ggrid markup).
// Until Sanity CMS lands (deferred), this is the single source for the gallery.

export type GalleryCategory = "wed" | "corp" | "bday" | "grad";

export interface GalleryItem {
  i: number;
  src: string;
  /** caption title (.t) */
  title: string;
  /** caption sub (.s) */
  sub: string;
  cat: GalleryCategory;
  /** width / height of the print file — lets phone layouts reserve space and show the whole print */
  ar: number;
}

export const GALLERY: GalleryItem[] = [
  { i: 0, src: "/images/g-wed1.jpg", ar: 0.78, title: "Ami & Awal", sub: "Wedding · Polaroid", cat: "wed" },
  { i: 1, src: "/images/g-corp1.jpg", ar: 1.502, title: "Indocement", sub: "Corporate · 4R", cat: "corp" },
  { i: 2, src: "/images/g-strip2.jpg", ar: 0.333, title: "Nerissa 14th", sub: "Ulang Tahun · 2R", cat: "bday" },
  { i: 3, src: "/images/g-wed4.jpg", ar: 1.502, title: "Nicholas & Felicia", sub: "Wedding · 4R", cat: "wed" },
  { i: 4, src: "/images/g-corp3.jpg", ar: 0.666, title: "Sharing Legacy", sub: "Corporate · 4R", cat: "corp" },
  { i: 5, src: "/images/g-strip1.jpg", ar: 0.333, title: "Koempoel Jadoel", sub: "Reuni · 2R", cat: "bday" },
  { i: 6, src: "/images/g-wed5.jpg", ar: 0.666, title: "Inggit & Agip", sub: "Wedding · 4R", cat: "wed" },
  { i: 7, src: "/images/g-grad1.jpg", ar: 1.502, title: "SDIT Al-Hidayah", sub: "Wisuda · 4R", cat: "grad" },
  { i: 8, src: "/images/g-corp6.jpg", ar: 0.333, title: "The 101 Hotel", sub: "Tahun Baru · 2R", cat: "corp" },
  { i: 9, src: "/images/g-bday1.jpg", ar: 0.666, title: "Mia's Sweet 17", sub: "Ulang Tahun · 4R", cat: "bday" },
  { i: 10, src: "/images/g-wed8.jpg", ar: 1.502, title: "Defika & Fajri", sub: "Wedding · 4R", cat: "wed" },
  { i: 11, src: "/images/g-strip3.jpg", ar: 0.333, title: "Implora Glam", sub: "Activation · 2R", cat: "corp" },
  { i: 12, src: "/images/g-corp4.jpg", ar: 0.666, title: "Patria Award", sub: "Corporate · 4R", cat: "corp" },
  { i: 13, src: "/images/g-wed6.jpg", ar: 0.333, title: "Rossa & Luthfi", sub: "Wedding · 2R", cat: "wed" },
  { i: 14, src: "/images/g-grad2.jpg", ar: 0.666, title: "MTs Umdatur", sub: "Wisuda · 4R", cat: "grad" },
  { i: 15, src: "/images/g-wed9.jpg", ar: 1.502, title: "Endang & Adam", sub: "Wedding · 4R", cat: "wed" },
  { i: 16, src: "/images/g-bday3.jpg", ar: 0.333, title: "Ayleen's 2nd", sub: "Ulang Tahun · 2R", cat: "bday" },
  { i: 17, src: "/images/g-corp2.jpg", ar: 0.666, title: "Kemenag DKI", sub: "Corporate · 4R", cat: "corp" },
  { i: 18, src: "/images/g-wed3.jpg", ar: 0.666, title: "Panca & Melissa", sub: "Wedding · Film", cat: "wed" },
  { i: 19, src: "/images/g-corp7.jpg", ar: 0.333, title: "Darfest 2026", sub: "Festival · 2R", cat: "corp" },
  { i: 20, src: "/images/g-wed2.jpg", ar: 0.761, title: "Marsya & Iwan", sub: "Wedding · Polaroid", cat: "wed" },
  { i: 21, src: "/images/g-bday2.jpg", ar: 0.666, title: "Little Builder", sub: "Ulang Tahun · 4R", cat: "bday" },
  { i: 22, src: "/images/g-corp8.jpg", ar: 0.333, title: "Pesta Untung", sub: "Activation · 2R", cat: "corp" },
  { i: 23, src: "/images/g-wed7.jpg", ar: 0.333, title: "Rika & Hendra", sub: "Wedding · 2R", cat: "wed" },
  { i: 24, src: "/images/g-bday4.jpg", ar: 0.333, title: "Dea's Sweet 17", sub: "Ulang Tahun · 2R", cat: "bday" },
  { i: 25, src: "/images/g-corp5.jpg", ar: 0.666, title: "Surveyor Indonesia", sub: "Corporate · 4R", cat: "corp" },
];

/** Alt text untuk tiap foto galeri — dipakai di homepage dan /galeri. */
export const galleryAlt = (g: GalleryItem): string =>
  `Hasil photobooth ${g.sub.replace(" · ", " format ")} — ${g.title}`;
