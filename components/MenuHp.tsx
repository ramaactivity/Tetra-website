"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

// Menu HP: bottom sheet yang dibuka tombol ☰ di header (Header.tsx, lewat id "menu-hp").
// Bottom navbar dibuang 14 Des 2026 (Rama): tidak lazim untuk situs web (Jakob's Law) — header
// standar logo + Chat + ☰ yang dikenal orang. Isi sheet dirender di server (AppNav) dan dikirim
// sebagai children, jadi data acara/area tidak ikut ke bundle browser.

function Ikon({ d }: { d: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {d}
    </svg>
  );
}

export default function MenuHp({ children }: { children: React.ReactNode }) {
  const path = usePathname() ?? "/";
  const sheet = useRef<HTMLDialogElement>(null);

  const tutup = useCallback(() => sheet.current?.close(), []);
  useEffect(() => {
    const el = sheet.current;
    if (!el) return;
    const kunci = () => document.documentElement.classList.toggle("wa-open", el.open);
    const mo = new MutationObserver(kunci);
    mo.observe(el, { attributes: true, attributeFilter: ["open"] });
    return () => mo.disconnect();
  }, []);
  // Pindah halaman → sheet ditutup (tautan anchor di beranda tidak memicu navigasi penuh).
  useEffect(tutup, [path, tutup]);

  return (
    <>
      <dialog
        className="menu-sheet"
        id="menu-hp"
        tabIndex={-1}
        ref={sheet}
        aria-label="Menu"
        onClick={(e) => {
          // Ketuk di luar panel (latar) atau ketuk tautan mana pun → tutup.
          if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) tutup();
        }}
      >
        <div className="menu-panel">
          <div className="menu-grip" aria-hidden />
          <div className="menu-head">
            <span>Menu</span>
            <ThemeToggle className="menu-tema" />
            <button type="button" className="menu-x" onClick={tutup} aria-label="Tutup menu">
              <Ikon d={<path d="M6 6l12 12M18 6 6 18" />} />
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
