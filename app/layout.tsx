import type { Metadata, Viewport } from "next";
import { hargaMulai } from "@/lib/pricelist";
import { Marcellus, Outfit } from "next/font/google";
import "./globals.css";
import "./mobile.css";
import "./terang.css";
import Loader from "@/components/Loader";
import MotionRoot from "@/components/MotionRoot";
import { Kunjungan } from "@/components/Kunjungan";
import AppNav from "@/components/AppNav";
import { WaProvider } from "@/components/Wa";

// Display / headlines — Marcellus (italic emphasis rendered synthetically via font-style:italic)
const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--disp",
  display: "swap",
});

// Body / UI — Outfit
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--sans",
  display: "swap",
});

const SITE_DESCRIPTION = `Sewa photobooth di Bogor & Jabodetabek mulai ${hargaMulai()} (2 jam unlimited). Cetak instan, frame custom gratis, softfile via QR untuk wedding, ulang tahun & corporate.`;
const SITE_TITLE = `Sewa Photobooth Bogor & Jabodetabek Mulai ${hargaMulai().replace("juta", "Juta")} — Tetra Photobooth`;

export const metadata: Metadata = {
  metadataBase: new URL("https://tetraphoto.com"),
  title: {
    default: SITE_TITLE,
    template: "%s — Tetra Photobooth",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Tetra Photobooth",
  creator: "Tetra Photobooth",
  publisher: "Tetra Photobooth",
  keywords: [
    "sewa photobooth",
    "sewa photobooth Bogor",
    "sewa photobooth Jakarta",
    "jasa photobooth Jabodetabek",
    "photobooth wedding",
    "photobooth pernikahan",
    "photobooth ulang tahun",
    "photobooth wisuda",
    "photobooth corporate event",
    "360 spin video booth",
    "photobooth cetak instan",
    "photobooth unlimited",
  ],
  category: "photography",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "Tetra Photobooth",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
  },
  // Bing Webmaster Tools (cadangan public/BingSiteAuth.xml).
  verification: { other: { "msvalidate.01": "BF445EB48CDB6BB12F7B4B27DA0B998C" } },
};

export const viewport: Viewport = {
  themeColor: "#15120e",
  // Tab bar HP memakai env(safe-area-inset-bottom) supaya tidak tertutup garis home iPhone.
  viewportFit: "cover",
};

// Runs before first paint: flags JS/reduced-motion/touch + a `lite` profile so
// CSS can gate the loader + hidden reveal states (no FOUC for JS users; full
// content for no-JS). `lite` = the visitor asked to save data, or is on a very
// slow link (2G) — they skip the cinematic intro and get content immediately.
// The intro plays on the homepage only (Rama 14 Des 2026): other pages get
// `seen-intro` so visitors landing from search read immediately.
// Landing on any other page also marks the session as seen, so clicking a nav
// link like /#format later never plays the intro; a #section link never does either.
// Phones (coarse pointer, ≤768px) are flagged `reduced` too: Rama asked for no
// motion on HP so the site feels lighter — they get the static reduced-motion
// layout (no loader, no scroll reveals, no marquees). Keep in sync with the
// PHONE query in globals.css/mobile.css reduced-motion blocks.
// Phone check also uses screen size (14 Des 2026): this runs before first layout,
// and iOS Safari can still report the 980px default viewport to matchMedia here,
// which let desktop motion run on Rama's iPhone (content held back, Format pin
// overlapping). screen.width is the device size regardless of viewport/orientation.
const FLAGS = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('tetra_tema')==='terang'){d.classList.add('terang');var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#f5efe4');}var c=navigator.connection;if((c&&(c.saveData===true||/(^|-)2g$/.test(c.effectiveType||'')))||matchMedia('(prefers-reduced-data: reduce)').matches)d.classList.add('lite');var t=matchMedia('(pointer: coarse)').matches;if(matchMedia('(prefers-reduced-motion: reduce)').matches||(t&&Math.min(screen.width,screen.height)<=768)||matchMedia('(pointer: coarse) and (max-width: 768px)').matches)d.classList.add('reduced');if(t)d.classList.add('touch');if(location.pathname!=='/')sessionStorage.setItem('tetra_intro','1');if(location.pathname!=='/'||location.hash||sessionStorage.getItem('tetra_intro')==='1')d.classList.add('seen-intro');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${marcellus.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: FLAGS }} />
        <div className="scrollprog" id="scrollprog" aria-hidden />
        <Loader />
        <WaProvider>
          {children}
          <AppNav />
          <Kunjungan />
        </WaProvider>
        {/* atmosphere overlays (fixed, non-interactive) */}
        <div className="vignette" aria-hidden />
        <div className="grain" aria-hidden />
        <MotionRoot />
      </body>
    </html>
  );
}
