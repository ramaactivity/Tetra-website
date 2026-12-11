import type { Artikel } from "../../lib/artikel/types.ts";
import bedaPhotoboothDanPhotobox from "./beda-photobooth-dan-photobox.ts";
import berapaJamSewaPhotobooth from "./berapa-jam-sewa-photobooth.ts";
import photoboothUntukNatal from "./photobooth-untuk-natal.ts";
import ukuranAreaPhotobooth from "./ukuran-area-photobooth.ts";
import photoboothUntukPerpisahanSekolah from "./photobooth-untuk-perpisahan-sekolah.ts";
import photoboothMurahBogor from "./photobooth-murah-bogor.ts";
import photoboothWeddingBogor from "./photobooth-wedding-bogor.ts";
import photoboxBogor from "./photobox-bogor.ts";
import vendorPhotoboothBogor from "./vendor-photobooth-bogor.ts";
import photoboothGratisBogor from "./photobooth-gratis-bogor.ts";
import photoboothGatheringSentul from "./photobooth-gathering-sentul.ts";
import outingKantorSentul from "./outing-kantor-sentul.ts";
import acaraNatalKantor from "./acara-natal-kantor.ts";
import acaraTahunBaruKantor from "./acara-tahun-baru-kantor.ts";
import bukberKantor from "./bukber-kantor.ts";
import halalBihalalKantor from "./halal-bihalal-kantor.ts";
import photoboothLebaran from "./photobooth-lebaran.ts";
import minglePhotobooth from "./mingle-photobooth.ts";
import minglePhotoboothVsPhotobooth from "./mingle-photobooth-vs-photobooth.ts";

// Registri artikel. Tambah artikel baru di sini; tayang otomatis saat tanggal
// `terbit` (WIB) tiba. Aturan & jadwal: docs/08_ARTIKEL_SEO_GEO.md.
export const semuaArtikel: Artikel[] = [
  bedaPhotoboothDanPhotobox,
  berapaJamSewaPhotobooth,
  photoboothUntukNatal,
  ukuranAreaPhotobooth,
  photoboothUntukPerpisahanSekolah,
  photoboothMurahBogor,
  photoboothWeddingBogor,
  photoboxBogor,
  vendorPhotoboothBogor,
  photoboothGratisBogor,
  photoboothGatheringSentul,
  outingKantorSentul,
  acaraNatalKantor,
  acaraTahunBaruKantor,
  bukberKantor,
  halalBihalalKantor,
  photoboothLebaran,
  minglePhotobooth,
  minglePhotoboothVsPhotobooth,
];
