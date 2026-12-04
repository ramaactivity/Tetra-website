import { NextResponse } from "next/server";
import { hariIniWib, keadaanArtikel, pathArtikel, semuaArtikel } from "@/lib/artikel";

export const dynamic = "force-dynamic";

/**
 * Jembatan ke Tetra Ops (header `x-ops-secret` = env OPS_SECRET di Vercel,
 * nilainya sama dengan WEBSITE_OPS_SECRET di Tetra Ops).
 * GET → semua artikel + keadaannya (tayang / terjadwal) untuk halaman
 * "Artikel website" dan pemantauan keyword di "SEO & GEO".
 */
export async function GET(req: Request) {
  const s = process.env.OPS_SECRET;
  if (!s || req.headers.get("x-ops-secret") !== s) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const hari = hariIniWib();
  return NextResponse.json({
    hari,
    artikel: semuaArtikel.map((p) => ({
      slug: p.slug,
      path: pathArtikel(p.slug),
      judul: p.judul,
      kategori: p.kategori,
      keyword: p.keyword,
      terbit: p.terbit,
      diperbarui: p.diperbarui ?? null,
      keadaan: keadaanArtikel(p, hari),
    })),
  });
}
