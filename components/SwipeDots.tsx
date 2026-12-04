"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Titik penanda untuk deretan kartu yang digeser (HP). Menyala sesuai kartu yang paling terlihat; ketuk titik =
 * geser ke kartu itu. Tidak bergantung pada animasi (HP memakai flag `reduced`), karena menggeser dengan jari
 * bukan animasi. Di desktop deretannya bukan scroller, titik disembunyikan lewat CSS (.swipe-dots).
 */
export default function SwipeDots({ target, count }: { target: string; count: number }) {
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

  return (
    <div className="swipe-dots" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <button
          type="button"
          tabIndex={-1}
          key={i}
          className={i === aktif ? "on" : undefined}
          onClick={() => kartu.current[i]?.scrollIntoView({ inline: "start", block: "nearest" })}
        />
      ))}
    </div>
  );
}
