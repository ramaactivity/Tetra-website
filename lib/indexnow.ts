import "server-only";

/**
 * IndexNow — memberi tahu Bing (dan mesin lain yang ikut) bahwa URL baru/berubah.
 * Penting untuk GEO: ChatGPT Search & Copilot memakai indeks Bing. Google tidak
 * memakai IndexNow (tetap lewat sitemap + Search Console).
 * Kunci = nama berkas di public/ (bukan rahasia, memang harus publik).
 */
const KEY = "729b054e4856a66c22f056f8c6b3dc65";
const HOST = "tetraphoto.com";

export async function kirimIndexNow(paths: string[]): Promise<string> {
  if (!paths.length) return "tidak ada URL";
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList: paths.map((p) => `https://${HOST}${p}`),
    }),
  });
  return `HTTP ${res.status}`;
}
