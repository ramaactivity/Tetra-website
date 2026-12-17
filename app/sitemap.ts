import type { MetadataRoute } from "next";
import { AREAS } from "@/lib/areas";
import { EVENTS } from "@/lib/events";
import { artikelTayang, pathArtikel } from "@/lib/artikel";

// /pricelist is intentionally absent — it is noindexed and shared privately.
//
// No lastModified / changeFrequency / priority on purpose. Google ignores the
// last two outright, and only honours lastmod when it is truthful; `new Date()`
// runs at build time, so every deploy would claim all 24 URLs just changed.
// A plain URL list is what Google asks for. Exception: articles carry a truthful
// date (diperbarui ?? terbit), so they get lastmod — that is how Google learns an
// article was rewritten without spending the daily "Request indexing" quota.
// Artikel terjadwal masuk otomatis saat tayang (ISR + cron revalidate).
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/harga-sewa-photobooth",
    "/galeri",
    ...EVENTS.map((e) => `/photobooth/${e.slug}`),
    ...AREAS.map((a) => `/sewa-photobooth/${a.slug}`),
    "/artikel",
    "/syarat-ketentuan",
    "/kebijakan-refund",
    "/privasi",
  ];
  return [
    ...paths.map((path) => ({ url: `https://tetraphoto.com${path}` })),
    ...artikelTayang().map((p) => ({
      url: `https://tetraphoto.com${pathArtikel(p.slug)}`,
      lastModified: p.diperbarui ?? p.terbit,
    })),
  ];
}
