/**
 * Nominal dari luar Tetra yang boleh ditulis di artikel (biaya resmi pemerintah, data survei).
 * Tiap entri wajib bersumber dan bertanggal; cek ulang sumbernya sebelum memakai angka lama.
 * Dibaca scripts/cek-artikel.mts bersama lib/pricelist.ts & lib/facts.ts.
 */
export const FAKTA_LUAR = [
  {
    nominal: 600000,
    isi: "PNBP akad nikah di luar KUA atau di luar jam kerja (di KUA pada jam kerja gratis)",
    sumber: "https://www.detik.com/sumut/berita/d-8286984/segini-biaya-akad-nikah-di-luar-kua-sesuai-aturan",
    dicek: "2026-12-14",
  },
  {
    nominal: 50000000,
    isi: "Batas rentang anggaran nikah ideal survei Jakpat Juni 2025 (32% di bawah, 41% sampai Rp100.000.000)",
    sumber: "https://databoks.katadata.co.id/en/demographics/statistics/689bf39a83b02/ideal-wedding-budget-according-to-indonesian-youth",
    dicek: "2026-12-14",
  },
  {
    nominal: 100000000,
    isi: "Batas rentang anggaran nikah ideal survei Jakpat Juni 2025",
    sumber: "https://databoks.katadata.co.id/en/demographics/statistics/689bf39a83b02/ideal-wedding-budget-according-to-indonesian-youth",
    dicek: "2026-12-14",
  },
  {
    nominal: 250000000,
    isi: "Batas rentang anggaran nikah ideal survei Jakpat Juni 2025 (16% Rp100.000.000-Rp250.000.000)",
    sumber: "https://databoks.katadata.co.id/en/demographics/statistics/689bf39a83b02/ideal-wedding-budget-according-to-indonesian-youth",
    dicek: "2026-12-14",
  },
  {
    nominal: 500000000,
    isi: "Batas rentang anggaran nikah ideal survei Jakpat Juni 2025 (7% sampai, 4% di atas)",
    sumber: "https://databoks.katadata.co.id/en/demographics/statistics/689bf39a83b02/ideal-wedding-budget-according-to-indonesian-youth",
    dicek: "2026-12-14",
  },
  {
    nominal: 25000,
    isi: "Contoh harga paket katering mulai per porsi (Antara, Juli 2024; harga 2024)",
    sumber: "https://www.antaranews.com/berita/4224291/cara-hitung-biaya-katering-resepsi-pernikahan",
    dicek: "2026-12-14",
  },
  {
    nominal: 15000000,
    isi: "Contoh hitungan katering Antara Juli 2024: 300 undangan x 2 x Rp25.000",
    sumber: "https://www.antaranews.com/berita/4224291/cara-hitung-biaya-katering-resepsi-pernikahan",
    dicek: "2026-12-14",
  },
];
