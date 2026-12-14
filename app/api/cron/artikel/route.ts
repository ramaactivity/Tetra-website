import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { artikelTayang, hariIniWib, pathArtikel } from "@/lib/artikel";
import { kirimIndexNow } from "@/lib/indexnow";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

/** Segarkan halaman artikel tepat setelah tengah malam WIB (vercel.json) supaya
 *  artikel bertanggal hari ini langsung tayang, lalu kabari IndexNow. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  // Tertutup kalau CRON_SECRET belum diisi; artikel tetap tayang lewat ISR (≤1 jam).
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  revalidatePath("/artikel");
  revalidatePath("/artikel/[slug]", "page");
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");
  // Halaman area & acara memuat "Bacaan terkait" (components/Artikel.tsx).
  revalidatePath("/sewa-photobooth/[area]", "page");
  revalidatePath("/photobooth/[acara]", "page");
  const hari = hariIniWib();
  const paths = artikelTayang(hari)
    .filter((p) => p.terbit === hari)
    .map((p) => pathArtikel(p.slug));
  const indexnow = paths.length
    ? await kirimIndexNow([...paths, "/artikel"]).catch((e) => `gagal: ${e}`)
    : "tidak ada artikel baru";
  return NextResponse.json({ ok: true, hari, terbit: paths, indexnow });
}
