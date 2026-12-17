// Fakta layanan yang muncul di lebih dari satu tempat.
//
// Ini sumber kebenaran tunggal untuk halaman, FAQ, JSON-LD, dan metadata.
// Sebelum file ini ada, transport/area/pelunasan ditulis ulang di tiap halaman
// dan akhirnya saling bertentangan (dan berbeda dengan yang dikatakan admin ke
// klien). Kalau sebuah fakta muncul di dua tempat, taruh di sini.
//
// Keputusan owner 27 Sep 2026. Bot WA memakai sumber yang sama
// (~/tetra-wa-bot/docs/FAQ-KLIEN.md) — perbarui keduanya bersamaan.
// PDF pricelist di /public dibuat di Canva dan diperbarui manual oleh owner.

/** Jumlah acara yang sudah dilayani, untuk teks publik. Sengaja "lebih dari" dan
 *  dibulatkan ke bawah: angka pasti cepat basi, dan catatan Tetra Ops belum memuat
 *  semua acara lama (Rama 17 Des 2026: "163 acara" membatasi). Naikkan manual. */
export const ACARA_TOTAL = "lebih dari 200 acara";

/** Paket yang transportnya gratis se-Jabodetabek. */
export const TRANSPORT_FREE = "Free transport seluruh area Jabodetabek";

/** Kalimat panjang untuk FAQ/body. */
export const TRANSPORT_SENTENCE =
  "Seluruh Jabodetabek bebas biaya transport: Bogor, Jakarta, Depok, Tangerang, dan Bekasi. Di luar Jabodetabek ada biaya transport yang kami sebutkan di penawaran awal, bukan di akhir.";

/** Magazine Box dikecualikan dari transport gratis. */
export const TRANSPORT_MAGAZINE_EXCLUDED =
  "Biaya transport tidak termasuk, nominalnya kami infokan di awal";

/** Photobooth Classic & Photo Stage. */
export const AREA_CLASSIC = "3 × 4 meter";
export const LISTRIK_CLASSIC = "±500 watt";
export const MEJA_KURSI = "1 meja dan 2 kursi";

/** Kalimat kebutuhan venue yang dipakai berulang di FAQ area & acara. */
export const VENUE_SENTENCE = `Kami butuh area sekitar ${AREA_CLASSIC}, ${MEJA_KURSI}, dan sumber listrik ${LISTRIK_CLASSIC} di dekat booth.`;

/** 360° Spin punya kebutuhan sendiri — jangan disamakan dengan Classic. */
export const AREA_SPIN = "3 × 3 meter";
export const SPIN_KAPASITAS = "2–4 orang (maks. 250 kg)";

/** Magazine Box. */
export const AREA_MAGAZINE = "4 × 5 meter";
export const LISTRIK_MAGAZINE = "±700 watt";

/** Mingle: layout polaroid-style adalah add-on khusus Mingle (DR-078 Tetra Ops). */
export const MINGLE_POLAROID = "Rp 500.000";

export const DP_MIN = "Rp 500.000";
export const PELUNASAN =
  "Pelunasan dilakukan paling lambat H-1 sebelum acara";

/** Semua file acara lewat galeri foto. Flashdisk tidak termasuk paket untuk booking mulai
 *  14 Des 2026 (Tetra Ops DR-105, meluruskan 10 Des), tetapi tersedia sebagai add-on. */
export const GALERI_SENTENCE =
  "Link galeri foto berisi semua file acara dikirim di hari H setelah acara selesai, aktif 90 hari, dan bisa diunduh sekaligus atau disimpan ke Google Drive";

/** Add-on flashdisk (DR-105). Harga di `price` dan di kalimat harus sama. */
export const FLASHDISK_ADDON = { label: "Flashdisk + Box Custom", price: 150000 };
export const FLASHDISK_SENTENCE =
  "Flashdisk tidak termasuk paket; tersedia add-on Flashdisk + Box Custom Rp 150.000 berisi seluruh file foto acara";

/** Kenang-kenangan untuk klien (DR-105, Rama 14 Des 2026): HANYA acara pernikahan dengan
 *  paket Unlimited Photobooth (Photobooth Classic). Jumlahnya diatur per event, jadi sengaja
 *  tidak ditulis. Jangan dicampur dengan add-on keychain & photomagnet berbayar untuk tamu.
 *  Tulis "pengantin", bukan "klien" (Rama 14 Des 2026): "klien" terbaca seolah semua tamu dapat. */
export const KENANGAN_WEDDING =
  "Khusus acara pernikahan: kenang-kenangan keychain foto dan photo magnet untuk pengantin";
/** Versi pendek untuk banner/kartu. */
export const KENANGAN_SHORT = "Keychain foto dan photo magnet untuk pengantin";
export const KENANGAN_SENTENCE =
  "Khusus acara pernikahan dengan paket Unlimited Photobooth, pengantin menerima kenang-kenangan berupa keychain foto dan photo magnet";

/** Pouch untuk klien di SEMUA acara dan paket (Rama 14 Des 2026). */
/** Penerima ditulis "pengantin atau tuan rumah acara", bukan "klien" (Rama 14 Des 2026):
 *  jelas bukan untuk tamu, dan tetap benar untuk acara non-pernikahan. */
export const POUCH = "Pouch untuk pengantin atau tuan rumah acara";
export const POUCH_SENTENCE = "Setiap acara sudah termasuk pouch untuk pengantin atau tuan rumah acara";

export const CREW_SENTENCE =
  "Dua crew datang paling lambat 1 jam sebelum acara, setup alat sekitar 30 menit";

/** Backdrop basic yang sudah termasuk di paket. Hitam sudah tidak ada. */
export const BACKDROP_BASIC = [
  "Putih",
  "Merah",
  "Silver",
  "Gold",
  "Hijau Emerald",
  "Biru",
] as const;

export const BACKDROP_INCLUDE_TEXT = `Backdrop basic pilihan: ${BACKDROP_BASIC.join(", ").replace(/, ([^,]*)$/, ", dan $1")}`;

export const BACKDROP_LUXURY_NOTE =
  "Backdrop luxury atau tema khusus bisa kami adakan dengan biaya tambahan. Kamu juga boleh memakai dekorasi acaramu sendiri.";

/** Jam tambahan. */
export const EXTEND_PER_JAM = "Rp 500.000";
export const DURASI_PANJANG_NOTE = `Butuh lebih dari 8 jam? Ambil paket 8 jam lalu tambah ${EXTEND_PER_JAM} per jam berikutnya.`;

/** Tetra usaha perorangan non-PKP. */
export const PAJAK_NOTE =
  "Harga belum termasuk pajak. Tetra Photobooth adalah usaha perorangan non-PKP, jadi kami tidak memungut PPN. Kalau perusahaanmu perlu pajak dicantumkan di invoice, harga di-gross up 2,5% dan selisihnya ditanggung klien.";

/** Paket mana yang menghasilkan cetakan fisik. */
export const TANPA_CETAK = [
  "360° Spin Video Booth",
  "Photo Stage Only",
  "Magazine Box Only",
  "Mingle File Only",
] as const;

/**
 * Rujukan ke node LocalBusiness di beranda. Google me-resolve @id per halaman,
 * jadi @id sendirian membuat provider/publisher terbaca sebagai entitas kosong
 * di halaman selain beranda. name + url membuatnya berdiri sendiri.
 */
export const BUSINESS_REF = {
  "@id": "https://tetraphoto.com/#business",
  name: "Tetra Photobooth",
  url: "https://tetraphoto.com",
} as const;
