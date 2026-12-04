"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { WaButton } from "./Wa";
import { WaIcon } from "./SocialIcons";

// Tab bar bawah khusus HP (docs/09_AUDIT_MOBILE.md, tahap 1). Pola yang sudah dikenal dari aplikasi
// sehari-hari (Jakob's Law): 5 tujuan utama selalu terlihat, aksi utama (Chat) di tengah, sisanya di
// "Menu" yang membuka bottom sheet. Isi sheet dirender di server (AppNav) dan dikirim sebagai children,
// jadi data acara/area tidak ikut ke bundle browser. Desktop tidak menampilkan apa pun dari sini (CSS).

const ikon = {
  beranda: <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />,
  galeri: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <circle cx="9" cy="10" r="1.8" />
      <path d="m20.5 16-4.8-4.6L6 19.5" />
    </>
  ),
  harga: (
    <>
      <path d="M3.8 12.6 11.4 5h7.1a1.5 1.5 0 0 1 1.5 1.5v7.1l-7.6 7.6a1.5 1.5 0 0 1-2.1 0l-6.5-6.5a1.5 1.5 0 0 1 0-2.1Z" />
      <circle cx="15.6" cy="9.4" r="1.4" />
    </>
  ),
  menu: <path d="M4.5 7h15M4.5 12h15M4.5 17h15" />,
};

function Ikon({ d }: { d: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {d}
    </svg>
  );
}

export default function TabBar({ children }: { children: React.ReactNode }) {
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

  const tab = (href: string, kunci: keyof typeof ikon, label: string, on = path === href) => (
    <a className="tab" href={href} aria-current={on ? "page" : undefined}>
      <Ikon d={ikon[kunci]} />
      <span>{label}</span>
    </a>
  );

  return (
    <>
      <nav className="tabbar" aria-label="Navigasi utama">
        {tab("/", "beranda", "Beranda")}
        {tab("/galeri", "galeri", "Galeri")}
        <WaButton label="Chat" asal="sticky-hp" className="tab tab-chat" ariaLabel="Chat admin di WhatsApp">
          <span className="tab-chat-dot">
            <WaIcon />
          </span>
          <span>Chat</span>
        </WaButton>
        {tab("/pricelist", "harga", "Harga", path === "/pricelist" || path === "/harga-sewa-photobooth")}
        <button type="button" className="tab" aria-haspopup="dialog" onClick={() => sheet.current?.showModal()}>
          <Ikon d={ikon.menu} />
          <span>Menu</span>
        </button>
      </nav>
      <dialog
        className="menu-sheet"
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
