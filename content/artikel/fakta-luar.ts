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
];
