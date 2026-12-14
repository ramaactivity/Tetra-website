"use client";

import { useState } from "react";
import { fmtIDR, type Pkg, type Tier } from "@/lib/pricelist";
import { WaButton } from "../Wa";
import FeatsDisclosure from "./FeatsDisclosure";
import Collapsible from "./Collapsible";

// The interactive tariff: pick a duration, one big price answers. Replaces the
// old 7-row price table. "Extend" tiers become a footnote, and the WhatsApp
// CTA carries the chosen duration into the chat.
const isExtend = (t: Tier) => /extend/i.test(t.label);

// `compact` (halaman harga publik): hanya durasi → harga → tombol WA, tanpa daftar
// fasilitas & ketentuan yang panjang. `asal` = label klik WA di Tetra Ops.
export default function PkgOffer({
  pkg,
  compact = false,
  asal = "pricelist-paket",
}: {
  pkg: Pkg;
  compact?: boolean;
  asal?: string;
}) {
  const durations = pkg.tiers.filter((t) => !isExtend(t));
  const extend = pkg.tiers.find(isExtend);
  const [sel, setSel] = useState(0);
  const tier = durations[sel] ?? durations[0];

  // "2 Jam Unlimited" → "2 Jam" on the pill; the full label lives next to the price
  const short = (label: string) => label.replace(/\s+unlimited\s*$/i, "");

  return (
    <div className={`pl-offer${compact ? " pl-offer--compact" : ""}`} data-rv>
      {durations.length > 1 && (
        <div className="pl-durs-block">
          <span className="pl-offer-label" id={`${pkg.id}-durasi`}>
            {durations.some((t) => /jam/i.test(t.label)) ? "Pilih durasi" : "Pilih jumlah tamu"}
          </span>
          <div className="pl-durs" role="group" aria-labelledby={`${pkg.id}-durasi`}>
            {durations.map((t, i) => (
              <button
                key={t.label}
                type="button"
                className={`pl-dur${i === sel ? " on" : ""}`}
                aria-pressed={i === sel}
                onClick={() => setSel(i)}
              >
                {short(t.label)}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="pl-price" aria-live="polite">
        <span className="pl-price-num" key={tier.label}>
          <span className="pl-price-rp">Rp</span>
          {fmtIDR(tier.price).replace(/^Rp\s*/, "")}
        </span>
        <span className="pl-price-for">untuk {tier.label.toLowerCase()}</span>
      </div>

      {extend && (
        <p className="pl-extend">
          {extend.label} <b>{fmtIDR(extend.price)}</b>
        </p>
      )}

      {!compact && <FeatsDisclosure items={pkg.includes} />}

      {!compact && pkg.extras && pkg.extras.length > 0 && (
        <div className="pl-extras">
          {pkg.extras.map((e) => (
            <Collapsible key={e.title} title={e.title} items={e.items} />
          ))}
        </div>
      )}

      <WaButton
        label="Booking paket ini"
        asal={asal}
        className="btn fill pl-pkg-cta"
        paket={`${pkg.name} - ${short(tier.label)}`}
      />
    </div>
  );
}
