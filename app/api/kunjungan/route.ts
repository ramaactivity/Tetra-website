import { createHash } from "node:crypto";

export const dynamic = "force-dynamic";

// Alamat Tetra Ops (domain tim). Bisa diganti lewat env OPS_URL tanpa mengubah kode.
const OPS = `${process.env.OPS_URL ?? "https://team.tetraphoto.com"}/api/website/kunjungan`;

/**
 * POST /api/kunjungan — penghitung kunjungan tanpa cookie (Tetra Ops DR-081, pola Atapura).
 * Browser mengirim {p: path, r: perujuk, s: utm_source, e?: jenis klik WA, l?: tombol asal} lewat sendBeacon
 * (lib/kunjungan.ts). Fungsi ini menambah kota/negara dari header Vercel, mengubah IP + browser jadi kode acak
 * harian (IP tidak pernah disimpan atau diteruskan), lalu meneruskan ke Tetra Ops dengan OPS_SECRET.
 * Robot disaring di Ops.
 */
export async function POST(request: Request) {
  const asal = request.headers.get("origin");
  try {
    if (!asal || new URL(asal).host !== new URL(request.url).host) return new Response(null, { status: 403 });
  } catch {
    return new Response(null, { status: 403 });
  }
  const rahasia = process.env.OPS_SECRET;
  if (!rahasia) return new Response(null, { status: 503 });

  let isi: Record<string, unknown>;
  try {
    isi = JSON.parse(await request.text());
  } catch {
    return new Response(null, { status: 400 });
  }
  const ua = (request.headers.get("user-agent") ?? "").slice(0, 500);
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
  const hari = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
  const visitor = createHash("sha256").update(`${rahasia}|${hari}|${ip}|${ua}`).digest("hex").slice(0, 16);
  const jenis = isi.e === "buka-form" || isi.e === "klik-wa" || isi.e === "klik-booking" ? isi.e : null;
  const label = /^[a-z0-9-]{1,40}$/.test(String(isi.l ?? "")) ? String(isi.l) : null;

  const r = await fetch(OPS, {
    method: "POST",
    headers: { "content-type": "application/json", "x-ops-secret": rahasia },
    body: JSON.stringify({
      path: String(isi.p ?? "").slice(0, 300),
      ref: isi.r ? String(isi.r).slice(0, 500) : null,
      utm: isi.s ? String(isi.s).slice(0, 100) : null,
      ua,
      city: request.headers.get("x-vercel-ip-city"),
      country: request.headers.get("x-vercel-ip-country"),
      visitor,
      ...(jenis && { event: jenis, label }),
    }),
    signal: AbortSignal.timeout(8000),
  }).catch((e: Error) => {
    console.error("[kunjungan] Ops tidak terjangkau:", e.message);
    return null;
  });
  if (r && !r.ok) console.error("[kunjungan] Ops menolak:", r.status, await r.text());
  return new Response(null, { status: r?.ok ? 204 : 502 });
}
