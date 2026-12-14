// Photobooth online: tema, filter, penyusun strip, dan pembaca kontak.
// Semua foto diproses di perangkat pengunjung (canvas); tidak ada yang diunggah.

export type FilterId = "asli" | "bw" | "hangat";
export type TemaId = "emas" | "kertas" | "koran" | "jadi";

export type Tema = {
  id: TemaId;
  nama: string;
  bg: string;
  judul: string; // warna nama pasangan
  sub: string; // warna tanggal / tulisan kecil
  logo: string; // warna logo Tetra
  filter: FilterId; // filter bawaan saat tema dipilih
  bintik?: boolean; // grain ala kertas koran
};

export const TEMA: Tema[] = [
  { id: "emas", nama: "Malam Emas", bg: "#15120E", judul: "#E2C88C", sub: "#A99B87", logo: "#C8A96A", filter: "asli" },
  { id: "kertas", nama: "Kertas", bg: "#F5EFE4", judul: "#1C150E", sub: "#574A3A", logo: "#1C150E", filter: "asli" },
  { id: "koran", nama: "Koran", bg: "#ECE5D3", judul: "#16130F", sub: "#3D352B", logo: "#16130F", filter: "bw", bintik: true },
  { id: "jadi", nama: "Hari Jadi", bg: "#EED9D2", judul: "#6E2B2B", sub: "#8A5A55", logo: "#6E2B2B", filter: "hangat" },
];

export const FILTER: { id: FilterId; nama: string; css: string }[] = [
  { id: "asli", nama: "Asli", css: "none" },
  { id: "bw", nama: "Hitam putih", css: "grayscale(1) contrast(1.12)" },
  { id: "hangat", nama: "Hangat", css: "sepia(.28) saturate(1.1) contrast(.96) brightness(1.04)" },
];

// Strip 2×6 inci @200 dpi. Sel 4:3 = rasio asli webcam laptop, jadi tidak ada yang terpotong.
export const STRIP = { w: 1200, h: 3600, pad: 80, top: 70, gap: 28, sel: { w: 1040, h: 780 } };
export const JUMLAH_FOTO = 4;

/** Ambil satu frame video, potong tengah ke rasio sel, dicerminkan seperti preview selfie. */
export function jepret(video: HTMLVideoElement): HTMLCanvasElement {
  const { w, h } = STRIP.sel;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const vw = video.videoWidth;
  const vh = video.videoHeight;
  const r = w / h;
  let sw = vw;
  let sh = vh;
  if (vw / vh > r) sw = vh * r;
  else sh = vw / r;
  ctx.translate(w, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, w, h);
  return c;
}

// Filter dihitung per piksel, bukan ctx.filter: Safari lama mengabaikan ctx.filter
// diam-diam, hasil unduhan jadi beda dengan preview.
function terapkanFilter(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, f: FilterId, bintik: boolean) {
  if (f === "asli" && !bintik) return;
  const img = ctx.getImageData(x, y, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    let r = d[i];
    let g = d[i + 1];
    let b = d[i + 2];
    if (f === "bw") {
      const l = (0.299 * r + 0.587 * g + 0.114 * b - 128) * 1.12 + 128;
      r = g = b = l;
    } else if (f === "hangat") {
      r = r * 1.06 + 14;
      g = g * 1.0 + 6;
      b = b * 0.86 + 10;
    }
    if (bintik) {
      const n = (Math.random() - 0.5) * 22;
      r += n;
      g += n;
      b += n;
    }
    d[i] = r;
    d[i + 1] = g;
    d[i + 2] = b;
  }
  ctx.putImageData(img, x, y);
}

/** Logo PNG Tetra putih → diwarnai sesuai tema. */
function logoBerwarna(logo: HTMLImageElement, warna: string, tinggi: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.height = tinggi;
  c.width = Math.round((logo.naturalWidth / logo.naturalHeight) * tinggi);
  const ctx = c.getContext("2d")!;
  ctx.drawImage(logo, 0, 0, c.width, c.height);
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = warna;
  ctx.fillRect(0, 0, c.width, c.height);
  return c;
}

function teksPas(ctx: CanvasRenderingContext2D, teks: string, x: number, y: number, maks: number, ukuran: number, keluarga: string) {
  let u = ukuran;
  ctx.font = `${u}px ${keluarga}`;
  while (ctx.measureText(teks).width > maks && u > 28) {
    u -= 4;
    ctx.font = `${u}px ${keluarga}`;
  }
  ctx.fillText(teks, x, y);
}

function spasiHuruf(ctx: CanvasRenderingContext2D, px: string) {
  if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = px;
}

export type OpsiStrip = {
  tema: Tema;
  filter: FilterId;
  judul: string;
  sub: string;
  fontJudul: string; // font-family hasil next/font (lihat bacaFont)
  fontSub: string;
  logo: HTMLImageElement;
};

export function susunStrip(foto: HTMLCanvasElement[], o: OpsiStrip): HTMLCanvasElement {
  const { w, h, pad, top, gap, sel } = STRIP;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = o.tema.bg;
  ctx.fillRect(0, 0, w, h);

  foto.forEach((f, i) => {
    const y = top + i * (sel.h + gap);
    ctx.drawImage(f, pad, y, sel.w, sel.h);
    terapkanFilter(ctx, pad, y, sel.w, sel.h, o.filter, !!o.tema.bintik);
  });

  const bawah = top + JUMLAH_FOTO * sel.h + (JUMLAH_FOTO - 1) * gap; // 3274
  const tengah = w / 2;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  if (o.tema.id === "koran") {
    ctx.fillStyle = o.tema.judul;
    ctx.fillRect(pad, bawah + 30, sel.w, 5);
    ctx.fillRect(pad, bawah + 42, sel.w, 2);
    spasiHuruf(ctx, "6px");
    teksPas(ctx, "KABAR CINTA", tengah, bawah + 130, sel.w, 88, o.fontJudul);
    spasiHuruf(ctx, "3px");
    ctx.fillStyle = o.tema.sub;
    teksPas(ctx, `EDISI ${o.sub.toUpperCase()}  ·  ${o.judul.toUpperCase()}`, tengah, bawah + 182, sel.w, 28, o.fontSub);
    ctx.fillStyle = o.tema.judul;
    ctx.fillRect(pad, bawah + 206, sel.w, 2);
  } else {
    ctx.fillStyle = o.tema.judul;
    spasiHuruf(ctx, "0px");
    teksPas(ctx, o.judul, tengah, bawah + 128, sel.w, 84, o.fontJudul);
    ctx.fillStyle = o.tema.sub;
    spasiHuruf(ctx, "8px");
    teksPas(ctx, o.sub.toUpperCase(), tengah, bawah + 190, sel.w, 28, o.fontSub);
  }
  spasiHuruf(ctx, "0px");

  const lg = logoBerwarna(o.logo, o.tema.logo, 52);
  ctx.globalAlpha = 0.85;
  ctx.drawImage(lg, tengah - lg.width / 2, h - 80); // 3520–3572, lepas dari garis/tulisan
  ctx.globalAlpha = 1;
  return c;
}

/** Versi story IG/TikTok 1080×1920: strip miring sedikit di tengah, sisi kosong untuk stiker. */
export function susunStory(strip: HTMLCanvasElement, tema: Tema): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1920;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = tema.judul; // kontras dengan kertas strip, tetap satu palet
  ctx.fillRect(0, 0, 1080, 1920);
  const th = 1560; // aman dari UI story atas/bawah
  const tw = (strip.width / strip.height) * th;
  ctx.save();
  ctx.translate(540, 960);
  ctx.rotate((-3 * Math.PI) / 180);
  ctx.shadowColor = "rgba(0,0,0,.35)";
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 24;
  ctx.drawImage(strip, -tw / 2, -th / 2, tw, th);
  ctx.restore();
  return c;
}

/** font-family next/font dibaca dari variabel CSS (--disp / --sans) supaya canvas memakai huruf situs. */
export function bacaFont(variabel: "--disp" | "--sans"): string {
  const v = getComputedStyle(document.documentElement).getPropertyValue(variabel).trim();
  return v || (variabel === "--disp" ? "serif" : "sans-serif");
}

export function tanggalHariIni(): string {
  return new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
}

export type Kontak = { jenis: "wa"; nilai: string } | { jenis: "ig"; nilai: string };

/**
 * Longgar menerima (0812…, +62 812-…, 62812…, @user, instagram.com/user),
 * ketat mengirim: WA → 628…, IG → @user huruf kecil. null kalau tidak terbaca.
 */
export function bacaKontak(raw: string): Kontak | null {
  const s = raw.trim();
  if (!s) return null;
  const url = s.match(/instagram\.com\/([A-Za-z0-9._]+)/i);
  const angka = s.replace(/[\s\-().]/g, "");
  if (!url && /^\+?\d+$/.test(angka)) {
    let n = angka.replace(/^\+/, "");
    if (n.startsWith("0")) n = "62" + n.slice(1);
    else if (n.startsWith("8")) n = "62" + n;
    return /^628\d{8,12}$/.test(n) ? { jenis: "wa", nilai: n } : null;
  }
  const u = (url ? url[1] : s.replace(/^@/, "")).toLowerCase();
  if (/^[a-z0-9._]{1,30}$/.test(u) && !/^\d+$/.test(u) && !u.startsWith(".") && !u.endsWith(".")) {
    return { jenis: "ig", nilai: "@" + u };
  }
  return null;
}
