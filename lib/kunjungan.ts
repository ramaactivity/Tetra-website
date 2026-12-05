// Penghitung kunjungan tanpa cookie (Tetra Ops DR-081, pola Atapura). Dipakai di browser saja:
// <Kunjungan /> di root layout mencatat tiap halaman yang dibuka, <WaButton> mencatat klik WhatsApp.
// Data dikirim ke fungsi situs sendiri /api/kunjungan (app/api/kunjungan/route.ts), yang meneruskannya ke Tetra Ops.

type Kiriman = { p: string; r: string; s: string | null; e?: "buka-form" | "klik-wa" | "klik-booking"; l?: string };

let asal: { r: string; s: string | null } | null = null;
let terakhir: string | null = null;

/** Robot, browser otomatis (uji Playwright/Lighthouse), dan localhost tidak dihitung. */
function boleh() {
  const n = navigator;
  return (
    typeof n.sendBeacon === "function" &&
    !n.webdriver &&
    !/bot|headless|lighthouse/i.test(n.userAgent) &&
    !/^(localhost|127\.)/.test(location.hostname)
  );
}

function kirim(d: Kiriman) {
  try {
    if (boleh()) navigator.sendBeacon("/api/kunjungan", JSON.stringify(d));
  } catch {
    // pencatat tidak boleh pernah mengganggu pengunjung
  }
}

/**
 * Satu halaman dibuka. Halaman pertama membawa perujuk & utm asli; pindah halaman di dalam situs (Next tidak memuat
 * ulang) memakai alamat sebelumnya sebagai perujuk → tercatat "Langsung", bukan dihitung lagi sebagai asal Google/IG.
 */
export function catatHalaman(path: string) {
  if (path === terakhir) return;
  if (!asal) {
    asal = { r: document.referrer, s: new URLSearchParams(location.search).get("utm_source") };
    kirim({ p: path, ...asal });
  } else {
    kirim({ p: path, r: location.origin + (terakhir ?? "/"), s: null });
  }
  terakhir = path;
}

/**
 * Klik WhatsApp: "buka-form" = tombol diklik (mini-form terbuka), "klik-wa" = WhatsApp benar-benar dibuka.
 * "klik-booking" = tautan Booking online (components/BookingLink.tsx).
 */
export function catatWa(e: "buka-form" | "klik-wa" | "klik-booking", label: string) {
  kirim({ p: location.pathname, r: asal?.r ?? document.referrer, s: asal?.s ?? null, e, l: label });
}
