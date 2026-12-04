"use client";

import { useEffect, useRef, useState } from "react";
import { PRICE_NAV } from "@/lib/pricelist";

// Baris chip paket yang menempel di bawah header.
// Desktop / tanpa JS: tautan anchor biasa (lompat ke paket; `data-scroll` = smooth-scroll MotionRoot).
// HP: chip jadi TAB (docs/09_AUDIT_MOBILE.md). Yang tampil hanya kelompok yang dipilih, bukan 15 layar
// yang digulir. Satu kelompok = section chip itu sampai sebelum section chip berikutnya (mis. "Magazine" =
// Magazine Box + Photobooth Classic dan Magazine Box Only). Section disembunyikan lewat kelas, bukan
// dihapus, jadi isi tetap ada di HTML.
export default function PriceNav() {
  const [aktif, setAktif] = useState<string | null>(null);
  const grup = useRef(new Map<string, HTMLElement[]>());
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!matchMedia("(max-width: 768px)").matches) return;
    let kini: string | null = null;
    for (const s of document.querySelectorAll<HTMLElement>("section.pl-pkg, section.pl-screen")) {
      if (PRICE_NAV.some((c) => c.id === s.id)) kini = s.id;
      if (!kini) continue;
      const daftar = grup.current.get(kini) ?? [];
      daftar.push(s);
      grup.current.set(kini, daftar);
    }
    // Tautan berbagi dengan #paket membuka tab paket itu.
    const dariHash = PRICE_NAV.find((c) => grup.current.get(c.id)?.some((s) => `#${s.id}` === location.hash));
    setAktif(dariHash?.id ?? PRICE_NAV[0].id);
  }, []);

  useEffect(() => {
    if (!aktif) return;
    for (const [id, secs] of grup.current) for (const s of secs) s.classList.toggle("pl-off", id !== aktif);
    // Chip aktif digeser ke tengah baris (hanya gulir horizontal, halaman tidak ikut loncat).
    const n = nav.current;
    const chip = n?.querySelector<HTMLElement>(`[data-tab="${aktif}"]`);
    if (n && chip) n.scrollLeft = chip.offsetLeft - (n.clientWidth - chip.offsetWidth) / 2;
  }, [aktif]);

  return (
    <div className="pl-chips-wrap">
      <nav className="pl-chips wrap" aria-label="Navigasi paket" ref={nav}>
        {PRICE_NAV.map((c) => (
          <a
            key={c.id}
            className="pl-chip"
            href={`#${c.id}`}
            data-scroll={`#${c.id}`}
            data-tab={c.id}
            aria-current={aktif === c.id ? "true" : undefined}
            onClick={(e) => {
              if (!aktif) return; // desktop: anchor biasa
              e.preventDefault();
              setAktif(c.id);
              history.replaceState(null, "", `#${c.id}`);
              // Isi tab mulai tepat di bawah header + baris chip.
              const hero = document.querySelector<HTMLElement>(".pl-hero");
              if (hero) window.scrollTo({ top: hero.offsetTop + hero.offsetHeight - 49 });
            }}
          >
            {c.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
