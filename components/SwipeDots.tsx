"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Titik penanda untuk deretan kartu yang digeser (HP). Menyala sesuai kartu yang paling terlihat; ketuk titik =
 * geser ke kartu itu. Tidak bergantung pada animasi (HP memakai flag `reduced`), karena menggeser dengan jari
 * bukan animasi. Di desktop deretannya bukan scroller, titik disembunyikan lewat CSS (.swipe-dots).
 * `labels` → tombol pill berlabel (.swipe-tabs) dipasang DI ATAS deretan, bukan titik: pilihan langsung
 * terbaca tanpa menggeser (Format cetak, Rama 14 Des 2026 — pola tab situs referensi).
 */
export default function SwipeDots({ target, count, labels }: { target: string; count: number; labels?: string[] }) {
  const [aktif, setAktif] = useState(0);
  const kartu = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const deck = document.getElementById(target);
    if (!deck || !("IntersectionObserver" in window)) return;
    kartu.current = Array.from(deck.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setAktif(kartu.current.indexOf(e.target as HTMLElement));
      },
      { root: deck, threshold: 0.6 },
    );
    for (const k of kartu.current) io.observe(k);
    return () => io.disconnect();
  }, [target]);

  const ke = (i: number) => kartu.current[i]?.scrollIntoView({ inline: "start", block: "nearest" });

  if (labels)
    return (
      <div className="swipe-tabs">
        {labels.map((l, i) => (
          <button type="button" key={l} className="pl-chip" aria-pressed={i === aktif} onClick={() => ke(i)}>
            {l}
          </button>
        ))}
      </div>
    );

  return (
    <div className="swipe-dots" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <button
          type="button"
          tabIndex={-1}
          key={i}
          className={i === aktif ? "on" : undefined}
          onClick={() => ke(i)}
        />
      ))}
    </div>
  );
}
