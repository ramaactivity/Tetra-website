"use client";

import { useEffect, useState } from "react";
import { WaButton } from "./Wa";
import { SocialLinks } from "./SocialIcons";
import ThemeToggle from "./ThemeToggle";
import { catatWa } from "@/lib/kunjungan";
import { BOOKING_URL } from "@/lib/site";

const NAV = [
  // Galeri, Paket & Artikel are full pages (Paket → kartu paket berfoto, Rama 14 Des 2026);
  // the rest stay smooth-scroll anchors. Format dicabut dari menu atas (Rama 14 Des 2026).
  { id: "/galeri", label: "Galeri", page: true },
  { id: "/harga-sewa-photobooth", label: "Paket", page: true },
  { id: "#cara", label: "Cara Kerja" },
  { id: "/artikel", label: "Artikel", page: true },
  { id: BOOKING_URL, label: "Booking Online", page: true },
];

// Fixed frosted header. Phase 1: simple scroll listener toggles `.solid` after 40px.
// Phase 2 will drive this off Lenis' scroll + add smooth-scroll on nav links.
export default function Header() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="hdr" className={solid ? "solid" : undefined}>
      <div className="wrap">
        <a className="nlogo" href="/#top" data-scroll="#top" aria-label="Tetra Photobooth — ke atas">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/word-white.png" alt="Tetra Photobooth" />
        </a>
        <nav>
          {NAV.map((n) =>
            n.page ? (
              // Real route → plain navigation (no smooth-scroll hijack).
              <a
                key={n.id}
                className="lnk"
                href={n.id}
                onClick={n.id === BOOKING_URL ? () => catatWa("klik-booking", "header") : undefined}
              >
                <span className="roll">
                  <span>{n.label}</span>
                  <span aria-hidden>{n.label}</span>
                </span>
              </a>
            ) : (
              // root-relative so the smooth-scroll handler works on the home page
              // and the link still navigates home from other routes (e.g. /pricelist)
              <a key={n.id} className="lnk" href={`/${n.id}`} data-scroll={n.id}>
                <span className="roll">
                  <span>{n.label}</span>
                  <span aria-hidden>{n.label}</span>
                </span>
              </a>
            )
          )}
          <SocialLinks className="hdr-socials" />
          <ThemeToggle className="hdr-tema" />
          <WaButton label="Chat Admin" asal="header" />
          {/* HP saja (CSS): buka menu-sheet milik MenuHp (dirender sekali di layout). */}
          <button
            type="button"
            className="hdr-menu"
            aria-label="Buka menu"
            aria-haspopup="dialog"
            aria-controls="menu-hp"
            onClick={() => {
              const d = document.getElementById("menu-hp") as HTMLDialogElement | null;
              d?.showModal();
              d?.focus(); // fokus ke sheet, bukan tombol ✕ (bingkai fokus emas di sudut)
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M4.5 7h15M4.5 12h15M4.5 17h15" />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
}
