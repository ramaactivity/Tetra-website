import type { Artikel } from "../../lib/artikel/types.ts";
import bedaPhotoboothDanPhotobox from "./beda-photobooth-dan-photobox.ts";
import berapaJamSewaPhotobooth from "./berapa-jam-sewa-photobooth.ts";
import photoboothUntukNatal from "./photobooth-untuk-natal.ts";
import ukuranAreaPhotobooth from "./ukuran-area-photobooth.ts";
import photoboothUntukPerpisahanSekolah from "./photobooth-untuk-perpisahan-sekolah.ts";

// Registri artikel. Tambah artikel baru di sini; tayang otomatis saat tanggal
// `terbit` (WIB) tiba. Aturan & jadwal: docs/08_ARTIKEL_SEO_GEO.md.
export const semuaArtikel: Artikel[] = [
  bedaPhotoboothDanPhotobox,
  berapaJamSewaPhotobooth,
  photoboothUntukNatal,
  ukuranAreaPhotobooth,
  photoboothUntukPerpisahanSekolah,
];
