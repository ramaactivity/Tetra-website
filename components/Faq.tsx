"use client";

import { useState } from "react";
import { AREA_CLASSIC, LISTRIK_CLASSIC, MEJA_KURSI, TRANSPORT_SENTENCE } from "@/lib/facts";
import { PACKAGES, fromPrice, priceRange, fmtIDR } from "@/lib/pricelist";

const { min, max, minLabel, maxLabel } = priceRange();
// Sama dengan judul beranda (hargaMulai): photobooth cetak unlimited.
const unlimited = fromPrice(PACKAGES.find((p) => p.id === "unlimited")!);

const ITEMS = [
  {
    q: "Berapa harganya?",
    a: `Photobooth cetak unlimited mulai ${fmtIDR(unlimited)} untuk 2 jam. Seluruh paket berkisar ${fmtIDR(min)} sampai ${fmtIDR(max)}: paling hemat ${minLabel} (tanpa cetak), paling lengkap ${maxLabel}. Rincian per paket ada di halaman Harga, atau chat admin untuk penawaran sesuai acaramu.`,
  },
  {
    q: "Area jangkauannya mana aja?",
    a: `Berbasis di Bogor, melayani seluruh Jabodetabek. ${TRANSPORT_SENTENCE}`,
  },
  {
    q: "Frame-nya bisa custom?",
    a: "Selalu. Tiap acara, frame-nya kami desain ulang sesuai tema: wedding, korporat, sampai aktivasi brand.",
  },
  {
    q: "Butuh apa aja dari kami?",
    a: `Cukup area sekitar ${AREA_CLASSIC} dengan sumber listrik ${LISTRIK_CLASSIC} di dekatnya, plus ${MEJA_KURSI}. Sisanya — booth, properti, operator — kami yang bawa.`,
  },
  {
    q: "Photobooth sama photobox bedanya apa?",
    a: "Photobox (atau photo box) biasanya bilik swafoto di mal: pengunjung datang sendiri dan bayar per sesi. Photobooth sewaan seperti Tetra dibawa ke acaramu lengkap dengan operator, frame didesain sesuai tema, dan tamu foto sepuasnya selama durasi sewa. Di paket Photobooth Classic, hasilnya langsung dicetak di tempat.",
  },
  {
    q: "Hasil cetaknya awet?",
    a: "Sangat. Lapisan pelindungnya bikin cetakan tahan air, sidik jari, dan nggak gampang pudar bertahun-tahun.",
  },
];

// FAQPage structured data — mirrors ITEMS so Google (and AI search) can read
// the Q&A without expanding the accordion.
const FAQ_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
}).replace(/</g, "\\u003c");

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: FAQ_JSONLD }}
      />
      <div className="wrap">
        <div className="eyebrow" data-rv>
          Pertanyaan
        </div>
        <h2 className="sec-title" data-rv style={{ margin: "16px 0 7vh" }}>
          Yang sering <span className="it">ditanya</span>.
        </h2>
        <div className="qa" id="qa">
          {ITEMS.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <div className={`qrow${isOpen ? " open" : ""}`} key={item.q}>
                <h3 className="qh">
                  <button
                    className="q"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : idx)}
                  >
                    {item.q}
                    <span className="pm" aria-hidden />
                  </button>
                </h3>
                <div className="a">
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
