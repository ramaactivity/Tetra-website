// Pricelist 2026 data — single source of truth for the /pricelist page.
// Prices/terms transcribed from the official 2026 PDF (reference only).
// Editing a price here updates the whole page; the JSX is a thin renderer.

/** Full-size original PDF — served from our own site (public/), not Drive.
 *  PDF_NAME is the friendly filename used for the browser download. */
export const PDF_URL = "/pricelist-tetra-photobooth-2026.pdf";
export const PDF_NAME = "Pricelist Tetra Photobooth 2026.pdf";

/** Indonesian Rupiah, dot-grouped, SSR-deterministic (no Intl locale dependency). */
/** Harga terendah sebuah paket. Tier "Extend" dikecualikan: itu tarif jam
 *  tambahan di hari-H, bukan harga paket, dan nilainya jauh di bawah tier
 *  terpendek — sempat membuat "mulai Rp 500.000" muncul di /harga & JSON-LD. */
export const fromPrice = (p: Pkg): number =>
  Math.min(...p.tiers.filter((t) => !/extend/i.test(t.label)).map((t) => t.price));

export const fmtIDR = (n: number): string =>
  "Rp " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/** Rentang harga paket seluruh katalog (tanpa tier Extend). Satu sumber untuk
 *  FAQ, JSON-LD priceRange, dan llms.txt — jangan tulis angkanya manual. */
export const priceRange = () => {
  const all = PACKAGES.flatMap((p) =>
    p.tiers
      .filter((t) => !/extend/i.test(t.label))
      .map((t) => ({ price: t.price, label: `${p.name} ${t.label.replace(/ Unlimited$/, "")}` }))
  );
  const lo = all.reduce((a, b) => (b.price < a.price ? b : a));
  const hi = all.reduce((a, b) => (b.price > a.price ? b : a));
  return { min: lo.price, max: hi.price, minLabel: lo.label, maxLabel: hi.label };
};

import {
  TRANSPORT_FREE,
  TRANSPORT_MAGAZINE_EXCLUDED,
  BACKDROP_INCLUDE_TEXT,
  SPIN_KAPASITAS,
  AREA_CLASSIC,
  LISTRIK_CLASSIC,
  MEJA_KURSI,
  LISTRIK_MAGAZINE,
  PELUNASAN,
  DP_MIN,
  MINGLE_POLAROID,
  CREW_SENTENCE,
  DURASI_PANJANG_NOTE,
  FLASHDISK_ADDON,
  KENANGAN_WEDDING,
  POUCH,
} from "./facts";

export type Tier = { label: string; price: number };
export type TermBlock = { title: string; items: string[] };

export type Pkg = {
  id: string; // also the section anchor id
  name: string;
  tag: string; // short category label (eyebrow)
  blurb: string;
  tiers: Tier[];
  includes: string[];
  /** Collapsible extras: flow/alur, syarat & ketentuan, catatan, etc. */
  extras?: TermBlock[];
};

export const PACKAGES: Pkg[] = [
  {
    id: "unlimited",
    name: "Unlimited Photobooth",
    tag: "Photobooth Classic",
    blurb:
      "Cetak foto unlimited dalam format 2R photostrip, 4R, dan polaroid-style. Setiap momen singkat diabadikan jadi memori yang abadi.",
    tiers: [
      { label: "2 Jam Unlimited", price: 2000000 },
      { label: "3 Jam Unlimited", price: 2500000 },
      { label: "4 Jam Unlimited", price: 3000000 },
      { label: "5 Jam Unlimited", price: 3500000 },
      { label: "6 Jam Unlimited", price: 4000000 },
      { label: "8 Jam Unlimited", price: 5000000 },
      { label: "1 Jam OTS Extend", price: 500000 },
    ],
    includes: [
      "Cetak foto unlimited (2R photostrip, 4R, polaroid-style)",
      "Peralatan profesional (printer, kamera, lighting)",
      "Setup rapi & properti seru",
      "Crew profesional dan ramah",
      "Desain frame foto custom sesuai acara",
      "Akses softfile real-time via QR code",
      BACKDROP_INCLUDE_TEXT,
      "Galeri foto berisi seluruh file dokumentasi (aktif 90 hari)",
      KENANGAN_WEDDING,
      TRANSPORT_FREE,
      POUCH,
    ],
    extras: [
      {
        title: "Catatan",
        items: [DURASI_PANJANG_NOTE],
      },
    ],
  },
  {
    id: "spin360",
    name: "360° Spin Video Booth",
    tag: "Video Booth",
    blurb:
      "Di tengah putaran 360°, setiap wajah punya cerita. Tawa, senyum, dan ekspresi direkam jadi memori yang tetap ada untuk dikenang.",
    tiers: [
      { label: "2 Jam Unlimited", price: 2500000 },
      { label: "3 Jam Unlimited", price: 3000000 },
      { label: "4 Jam Unlimited", price: 3500000 },
      { label: "5 Jam Unlimited", price: 4000000 },
      { label: "6 Jam Unlimited", price: 4500000 },
      { label: "8 Jam Unlimited", price: 5500000 },
      { label: "1 Jam On The Day Extend", price: 500000 },
    ],
    includes: [
      "Video 360° berkualitas tinggi menggunakan iPhone",
      `Platform spin 360 untuk ${SPIN_KAPASITAS}`,
      "Lighting profesional",
      "Template video custom sesuai acara",
      "Pilihan musik sesuai preferensi",
      "Properti seru pilihan",
      "Sharing real-time via Airdrop atau QR code",
      TRANSPORT_FREE,
      POUCH,
    ],
  },
  {
    id: "magazine-plus",
    name: "Magazine Box + Photobooth Classic",
    tag: "Magazine Booth",
    blurb:
      "Magazine box booth menangkap setiap momen dengan gaya editorial yang sederhana namun elegan, lengkap dengan classic print photobooth.",
    tiers: [
      { label: "3 Jam Unlimited", price: 5500000 },
      { label: "5 Jam Unlimited", price: 6000000 },
      { label: "8 Jam Unlimited", price: 7000000 },
    ],
    includes: [
      "Magazine box booth",
      "Cetak foto unlimited (2R photostrip, 4R, polaroid-style)",
      "Peralatan profesional (printer, kamera, lighting)",
      "Setup rapi & properti seru",
      "Crew profesional dan ramah",
      "Desain frame foto custom sesuai acara",
      "Akses softfile real-time via QR code",
      BACKDROP_INCLUDE_TEXT,
      "Galeri foto berisi seluruh file dokumentasi (aktif 90 hari)",
      POUCH,
    ],
    extras: [
      {
        title: "Syarat & Ketentuan",
        items: [
          "Loading magazine booth dilakukan H-3 jam sebelum jam mulai photobooth",
          "Mohon disiapkan area minimal 4×5 meter",
          "Magazine booth hanya untuk indoor",
          "Magazine booth akan dibongkar setelah durasi photobooth selesai",
          `Sumber listrik terdekat wajib disediakan (${LISTRIK_MAGAZINE})`,
          "Klien menyiapkan 1 meja & 3 kursi untuk kebutuhan operasional",
          "Magazine booth tidak dapat dipindahkan setelah setup",
          "Dekorasi tambahan diperbolehkan selama tidak merusak struktur magazine; kerusakan akan dikenakan biaya penggantian",
          `${TRANSPORT_MAGAZINE_EXCLUDED}; penggantian sticker dan dekorasi tambahan juga tidak termasuk`,
        ],
      },
    ],
  },
  {
    id: "magazine-only",
    name: "Magazine Box Only",
    tag: "Magazine Booth",
    blurb:
      "Instalasi magazine box sebagai spot foto editorial yang clean dan stylish, tanpa crew standby, 8 jam unlimited.",
    tiers: [{ label: "8 Jam Unlimited", price: 2500000 }],
    includes: [
      "Instalasi magazine box",
      "Default sticker magazine",
      "Loading & dismantle sesuai ketentuan venue",
      "Tanpa crew standby",
      POUCH,
    ],
    extras: [
      {
        title: "Tidak Termasuk",
        items: [
          TRANSPORT_MAGAZINE_EXCLUDED,
          "Biaya penggantian sticker",
          "Dekorasi tambahan",
        ],
      },
      {
        title: "Catatan Penting",
        items: [
          "Loading dilakukan H-1 malam atau hari H",
          "Magazine dibongkar maksimal pukul 23.00",
          "Klien wajib mengirimkan foto area pemasangan dan surat loading (jika diperlukan)",
          "Daya listrik ±100 watt",
          "Penggunaan indoor only",
          "Magazine tidak dapat dipindahkan setelah setup",
          "Dekorasi tambahan diperbolehkan selama tidak merusak struktur magazine (kerusakan akan dikenakan biaya penggantian)",
        ],
      },
      {
        title: "Ketentuan Sticker Custom",
        items: [
          "Judul utama magazine (headline) tidak dapat diganti (penggantian dikenakan biaya mulai Rp 350.000)",
          "Tulisan kecil seperti barcode, judul acara, dan tanggal dapat diganti",
          "Tulisan ukuran sedang (nama, maksimal satu kalimat singkat) dapat diganti",
          "Logo Tetra Photobooth tidak dapat diganti / dihilangkan",
        ],
      },
    ],
  },
  {
    id: "photostage",
    name: "Photo Stage Only",
    tag: "Photostage Service",
    blurb:
      "Fotografer memotret tiap rombongan tamu di pelaminan, lalu tamu langsung menyimpan fotonya lewat QR code rombongannya, tanpa antre panjang; acara tetap berjalan lancar.",
    tiers: [
      { label: "2 Jam Unlimited", price: 1500000 },
      { label: "3 Jam Unlimited", price: 2000000 },
    ],
    includes: [
      "Layout desain custom 4R 1–2 pose",
      "QR code per rombongan untuk simpan softfile",
      "Galeri online untuk klien, tersusun per rombongan & bisa dicari nama grup",
      "Nama grup dari daftar klien / WO tampil di foto rombongan",
      "Lighting profesional",
      "Crew profesional & ramah untuk mengarahkan tamu",
      TRANSPORT_FREE,
      POUCH,
    ],
    extras: [
      {
        title: "Flow / Alur",
        items: [
          "Tamu diarahkan oleh crew profesional untuk berpose di photostage",
          "Foto diambil menggunakan kamera profesional dengan pencahayaan optimal",
          "Setelah berfoto, QR code rombongan langsung muncul di samping pelaminan; tamu scan dan menyimpan fotonya",
          "Semua foto tersimpan di galeri online klien, tersusun per rombongan dan bisa diunduh kapan saja",
          "Alur ini memastikan pengalaman tamu nyaman tanpa antre panjang dan menjaga kelancaran acara",
        ],
      },
      {
        title: "Notes",
        items: [
          "Harap dikoordinasikan dengan vendor dokumentasi utama untuk sinkronisasi alur foto dan setup",
        ],
      },
    ],
  },
  {
    id: "photostage-plus",
    name: "Photo Stage + Photobooth Classic",
    tag: "Photostage Service",
    blurb:
      "Pengalaman photostage lengkap: QR code per rombongan untuk softfile, ditambah cetak instan classic print photobooth.",
    tiers: [
      { label: "2 Jam Unlimited", price: 4000000 },
      { label: "3 Jam Unlimited", price: 4500000 },
    ],
    includes: [
      "Layout desain custom 4R 1–2 pose",
      "QR code per rombongan untuk simpan softfile",
      "Galeri online untuk klien, tersusun per rombongan & bisa dicari nama grup",
      "Nama grup dari daftar klien / WO tampil di foto rombongan",
      "Lighting profesional",
      "Crew profesional & ramah untuk mengarahkan tamu",
      TRANSPORT_FREE,
      POUCH,
    ],
    extras: [
      {
        title: "Flow / Alur",
        items: [
          "Tamu diarahkan oleh crew profesional untuk berpose di photostage",
          "Foto diambil menggunakan kamera profesional dengan pencahayaan optimal",
          "Setelah berfoto, tamu dapat memilih: unduh softfile via QR code, atau cetak instan dengan classic print photobooth",
          "Semua foto tersimpan di galeri online klien, tersusun per rombongan dan bisa diunduh kapan saja",
          "Alur ini memastikan pengalaman tamu nyaman tanpa antre panjang dan menjaga kelancaran acara",
        ],
      },
      {
        title: "Notes",
        items: [
          "Harap dikoordinasikan dengan vendor dokumentasi utama untuk sinkronisasi alur foto dan setup",
        ],
      },
    ],
  },
  {
    id: "mingle",
    name: "Mingle Photobooth",
    tag: "Mingle",
    blurb:
      "Tanpa booth dan tanpa antre: fotografer keliling menghampiri tamu di meja, di pelaminan, atau di tengah acara, lalu fotonya dicetak unlimited di meja cetak.",
    tiers: [
      { label: "2 Jam Unlimited", price: 2300000 },
      { label: "3 Jam Unlimited", price: 2800000 },
      { label: "4 Jam Unlimited", price: 3300000 },
      { label: "5 Jam Unlimited", price: 3800000 },
      { label: "6 Jam Unlimited", price: 4300000 },
      { label: "8 Jam Unlimited", price: 5300000 },
      { label: "1 Jam OTS Extend", price: 600000 },
    ],
    includes: [
      "Dua crew: fotografer keliling dan operator meja cetak",
      "Kamera portable dengan layar yang memperlihatkan tamu sebelum difoto",
      "Cetak foto unlimited di meja cetak (2R photostrip atau 4R)",
      "Nomor ambil di tiap foto supaya tamu mudah menemukan cetakannya",
      "Desain frame foto custom sesuai acara",
      "Akses softfile real-time via QR code",
      "Galeri foto berisi seluruh file dokumentasi (aktif 90 hari)",
      TRANSPORT_FREE,
      POUCH,
    ],
    extras: [
      {
        title: "Catatan",
        items: [
          "Tanpa booth dan backdrop: latar foto adalah dekorasi venue-mu sendiri",
          `Layout polaroid-style tambah ${MINGLE_POLAROID}`,
          "Klien menyiapkan 1 meja dan sumber listrik untuk meja cetak",
        ],
      },
    ],
  },
  {
    id: "mingle-file",
    name: "Mingle File Only",
    tag: "Mingle",
    blurb:
      "Fotografer keliling memotret tamu, lalu tamu menyimpan foto berbingkai lewat QR code. Tanpa cetak, tanpa booth, dan ringan untuk venue yang padat.",
    tiers: [
      { label: "2 Jam Unlimited", price: 1600000 },
      { label: "3 Jam Unlimited", price: 2000000 },
      { label: "4 Jam Unlimited", price: 2400000 },
      { label: "5 Jam Unlimited", price: 2900000 },
      { label: "6 Jam Unlimited", price: 3400000 },
      { label: "8 Jam Unlimited", price: 4400000 },
    ],
    includes: [
      "Satu fotografer keliling dengan kamera portable",
      "Foto berbingkai sesuai desain acara, tanpa cetakan fisik",
      "Softfile via QR code langsung setelah difoto",
      "Galeri foto berisi seluruh file dokumentasi (aktif 90 hari)",
      TRANSPORT_FREE,
      POUCH,
    ],
  },
];

/** Standalone experience add-on (priced per piece, not by duration). */
export const KEYCHAIN = {
  name: "Keychain Photobooth Station",
  price: 10000,
  priceLabel: "10K / pcs",
  /** Booth keychain hanya dibuka mulai 100 pcs. */
  minNote: "Minimal 100 pcs",
  blurb:
    "Experience seru membuat gantungan kunci. Booth khusus keychain, frame akrilik variatif, pilihan gantungan & aksesoris, didukung crew ramah dan profesional.",
};

/** Snapbook (Guest Cam), "buku tamu versi kekinian". Harga final ACC owner 8 Okt 2026
 *  (Tetra Ops DR-042, rincian: TETRA BOOTH APP/handoff/REKAP-PRICING-GUEST-CAM-ADDON.md),
 *  sama dengan booking.tetraphoto.com. Sengaja DI LUAR `PACKAGES`: bukan paket photobooth,
 *  jadi tidak ikut rentang harga, tabel banding, dan JSON-LD paket. Bisa dijual sendiri atau
 *  sebagai add-on. 20 jepretan per tamu = kata Rama (14 Des 2026). Diskon bundling belum berlaku. */
const tamu = (n: number) => `${n} tamu`;
export const SNAPBOOK_TAMBAHAN: Tier[] = [
  { label: "Simpan album 1 tahun", price: 150000 },
  { label: "Kartu QR tambahan / box", price: 60000 },
];
/** Cetak foto tamu: 1 tamu = 1 cetak. Bersama photobooth, ukuran ikut cetakan booth. */
export const SNAPBOOK_CETAK: { ukuran: string; tiers: Tier[] }[] = [
  { ukuran: "Strip 2R", tiers: [
    { label: tamu(100), price: 400000 }, { label: tamu(200), price: 750000 },
    { label: tamu(300), price: 1100000 }, { label: tamu(500), price: 1750000 },
    { label: "tiap tambahan 100 tamu", price: 375000 },
  ] },
  { ukuran: "Polaroid", tiers: [
    { label: tamu(100), price: 450000 }, { label: tamu(200), price: 850000 },
    { label: tamu(300), price: 1250000 }, { label: tamu(500), price: 2000000 },
    { label: "tiap tambahan 100 tamu", price: 425000 },
  ] },
  { ukuran: "4R", tiers: [
    { label: tamu(100), price: 750000 }, { label: tamu(200), price: 1400000 },
    { label: tamu(300), price: 2100000 }, { label: tamu(500), price: 3500000 },
    { label: "tiap tambahan 100 tamu", price: 700000 },
  ] },
];
/** Wajib untuk cetak Snapbook tanpa photobooth: 1 crew + laptop + printer, maks. 4 jam. */
export const PRINT_STATION: Tier[] = [
  { label: "Print Station area Bogor", price: 750000 },
  { label: "Print Station luar Bogor", price: 1200000 },
  { label: "Extend Print Station / jam", price: 150000 },
];
export const TV_LIVE: Tier = { label: "TV Live Gallery 55 inci", price: 1500000 };

const baris = (t: Tier) => `${t.label}: ${fmtIDR(t.price)}`;

export const SNAPBOOK: Pkg = {
  id: "snapbook",
  name: "Snapbook (Guest Cam)",
  tag: "Buku tamu versi kekinian",
  blurb:
    "Tamu scan kartu QR di meja, lalu jepret sampai 20 foto dari HP, titip ucapan suara, dan bikin photo frame. Semua masuk satu album acara, tanpa install aplikasi.",
  tiers: [
    { label: tamu(100), price: 450000 },
    { label: tamu(200), price: 600000 },
    { label: tamu(300), price: 750000 },
    { label: tamu(500), price: 950000 },
    { label: "Tamu tak terbatas", price: 1200000 },
  ],
  includes: [
    "Satu link & QR untuk semua tamu, dibuka dari browser HP",
    "Sampai 20 foto per tamu, plus ucapan suara dan photo frame",
    "Kartu QR seukuran kartu nama dan 3 papan meja, dicetak Tetra",
    "Album gabungan dengan foto photobooth, disimpan 6 bulan",
    "Bisa dipesan tanpa photobooth",
  ],
  extras: [
    {
      title: "Tambahan Snapbook",
      items: [
        ...SNAPBOOK_TAMBAHAN.map(baris),
        "Kuota tamu penuh saat acara? Naik tier cukup bayar selisihnya.",
        "Tamu dihitung per HP yang mengirim minimal 1 foto.",
      ],
    },
    {
      title: "Cetak foto tamu",
      items: [
        "1 tamu = 1 cetak. Bersama photobooth, ukuran ikut cetakan booth.",
        ...SNAPBOOK_CETAK.map(
          (c) => `${c.ukuran}: ${c.tiers.map((t) => `${t.label} ${fmtIDR(t.price)}`).join(", ")}`,
        ),
      ],
    },
    {
      title: "Print Station & TV Live Gallery",
      items: [
        "Cetak tanpa photobooth wajib memakai Print Station (1 crew, laptop, printer, maks. 4 jam).",
        ...PRINT_STATION.map(baris),
        `${baris(TV_LIVE)}. Menampilkan foto booth dan Snapbook secara langsung. Tanpa photobooth, hanya bersama Print Station.`,
      ],
    },
  ],
};

/** Real prints per package — the brand's hero asset (white prints glowing on
 *  the dark paper) instead of line-art. `main` is the framed print, `strip` a
 *  2R photostrip tucked behind it; `caption` is written on the print's bottom
 *  margin. Files live in /public/images (each has a -sm.jpg variant). */
export type PkgPrint = { main: string; strip: string; alt: string; caption: string };

export const PKG_PRINTS: Record<string, PkgPrint> = {
  unlimited: {
    main: "/images/g-wed1.jpg",
    strip: "/images/g-strip1.jpg",
    alt: "Cetak photobooth pernikahan",
    caption: "Cetak 4R · frame custom",
  },
  spin360: {
    main: "/images/g-bday1.jpg",
    strip: "/images/g-strip2.jpg",
    alt: "Keseruan 360° spin video booth",
    caption: "Momen 360° spin",
  },
  "magazine-plus": {
    main: "/images/g-wed2.jpg",
    strip: "/images/g-strip3.jpg",
    alt: "Magazine box booth pernikahan",
    caption: "Magazine box booth",
  },
  "magazine-only": {
    main: "/images/g-corp2.jpg",
    strip: "/images/g-strip1.jpg",
    alt: "Instalasi magazine box editorial",
    caption: "Instalasi magazine box",
  },
  photostage: {
    main: "/images/g-grad1.jpg",
    strip: "/images/g-strip2.jpg",
    alt: "Photo stage di acara wisuda",
    caption: "Photo stage · 4R layout",
  },
  "photostage-plus": {
    main: "/images/g-grad2.jpg",
    strip: "/images/g-strip3.jpg",
    alt: "Photo stage dengan cetak instan",
    caption: "Stage + cetak instan",
  },
};

export type Layout = {
  name: string;
  size: string;
  poses: string;
  note?: string;
  /** Example photo + shape class for the layout thumbnail. */
  img: string;
  shape: "stripe" | "fourr" | "polaroid";
};

export const LAYOUTS: Layout[] = [
  {
    name: "Stripe / 2R",
    size: "1200 × 3600 px",
    poses: "2–4 pose",
    note: "Landscape & portrait, kolom foto bisa dikustom",
    img: "/images/g-strip1.jpg",
    shape: "stripe",
  },
  {
    name: "4R",
    size: "2400 × 3600 px",
    poses: "2–4 pose",
    note: "Landscape & portrait, kolom bisa dikustom",
    img: "/images/g-corp2.jpg",
    shape: "fourr",
  },
  {
    name: "Polaroid",
    size: "2400 × 1800 px",
    poses: "1–2 pose",
    note: "Landscape & portrait",
    img: "/images/g-grad1.jpg",
    shape: "polaroid",
  },
];

export const ADDITIONAL: Tier[] = [
  { label: "Voucher photobooth 100 pcs", price: 35000 },
  { label: "Guest book photo 25 lembar", price: 200000 },
  { label: "Photomagnet 50 cetak", price: 650000 },
  { label: "Break time / 1 jam", price: 150000 },
  { label: "Album photostripe 20 halaman", price: 100000 },
  { label: "Custom sleeve 1000 lembar", price: 1500000 },
  FLASHDISK_ADDON,
];

export type Backdrop = { name: string; css: string; dark?: boolean };

export const BACKDROPS: Backdrop[] = [
  { name: "Merah", css: "linear-gradient(150deg, #7a1320, #b22234 55%, #5e0f1a)" },
  { name: "Gold", css: "linear-gradient(150deg, #b88a3e, #e9cd8e 50%, #9c7634)" },
  { name: "Putih", css: "linear-gradient(150deg, #f4efe6, #ffffff 55%, #e6ddcd)", dark: true },
  { name: "Silver", css: "linear-gradient(150deg, #9aa0a6, #e3e6ea 50%, #888d93)", dark: true },
  { name: "Hijau Emerald", css: "linear-gradient(150deg, #1a4239, #2c645c 55%, #0f2a21)" },
  { name: "Biru", css: "linear-gradient(150deg, #232a5e, #334197 55%, #1a1a42)" },
];

export const BOOKING_TERMS: string[] = [
  `Minimal booking DP sebesar ${DP_MIN}`,
  "Melakukan DP sama dengan keep tanggal",
  PELUNASAN,
  // Nomor rekening tidak ditayangkan (sama dengan S&K): detailnya dikirim admin bersama invoice.
  "Pembayaran ke rekening resmi atas nama pemilik usaha; detail rekening dikirim admin bersama invoice",
  "Untuk pembayaran melalui wedding / event organizer harap konfirmasi terlebih dahulu maksimal H-7 sebelum pembayaran",
  "Reschedule dapat dilakukan maksimal H-30 sebelum acara dan jika tanggal masih kosong",
  "DP yang sudah masuk tidak dapat diambil kembali",
];

export const TECH_TERMS: TermBlock[] = [
  {
    title: "Area & Perlengkapan",
    items: [
      `Sediakan area minimal ${AREA_CLASSIC}, ${MEJA_KURSI}, serta sumber listrik ${LISTRIK_CLASSIC} di dekat area photobooth.`,
    ],
  },
  {
    title: "Kedatangan & Waktu Operasional",
    items: [
      `${CREW_SENTENCE}, dan layanan selesai tepat waktu sesuai durasi booking.`,
    ],
  },
  {
    title: "Khusus Acara Pernikahan",
    items: ["Terdapat 15 menit sesi khusus pengantin."],
  },
  {
    title: "Ketentuan Lokasi Outdoor",
    items: [
      "Area photobooth tidak boleh terkena sinar matahari langsung.",
      "Client wajib menyediakan tenda atau payung, serta lokasi alternatif jika hujan.",
    ],
  },
  {
    title: "Larangan Pemindahan Peralatan",
    items: [
      "Setelah peralatan terpasang, tidak diperkenankan dipindahkan. Jika darurat, durasi layanan tetap mengikuti waktu booking dan tidak dapat dijeda atau diperpanjang.",
    ],
  },
  {
    title: "Force Majeure",
    items: [
      "Mati listrik, daya listrik tidak mencukupi, hujan, atau gangguan lain di luar kendali kami bukan tanggung jawab pihak photobooth.",
    ],
  },
  {
    title: "Break Time, Perubahan & Tambahan Waktu",
    items: [
      "Perubahan, penambahan waktu, dan break time pada hari H wajib diinformasikan terlebih dahulu.",
    ],
  },
  {
    title: "Kontak Penanggung Jawab",
    items: [
      "Client wajib memberikan nomor kontak PIC / panitia / WO yang bertanggung jawab saat acara.",
    ],
  },
];

/** Quick-nav chips → in-page section anchors. */
export const PRICE_NAV: { id: string; label: string }[] = [
  { id: "unlimited", label: "Unlimited" },
  { id: "spin360", label: "360° Spin" },
  { id: "magazine-plus", label: "Magazine" },
  { id: "photostage", label: "Photo Stage" },
  { id: "mingle", label: "Mingle" },
  { id: "snapbook", label: "Snapbook" },
  { id: "tambahan", label: "Tambahan" },
  { id: "pilihan", label: "Format" },
  { id: "ketentuan", label: "Ketentuan" },
];

/** Harga mulai paket photobooth utama (Unlimited Photobooth, tier terpendek),
 *  ditulis singkat untuk judul & H1 beranda: "Rp2 juta". Diturunkan dari
 *  PACKAGES supaya judul ikut berubah saat harga berubah. */
export const hargaMulai = (): string => {
  const n = fromPrice(PACKAGES.find((p) => p.id === "unlimited")!);
  return `Rp${String(n / 1_000_000).replace(".", ",")} juta`;
};
