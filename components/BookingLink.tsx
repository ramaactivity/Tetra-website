"use client";

import { catatWa } from "@/lib/kunjungan";
import { BOOKING_URL } from "@/lib/site";

/** Tautan ke booking online (booking.tetraphoto.com). Klik dicatat sebagai "klik-booking" per tombol asal. */
export function BookingLink({
  asal,
  className,
  children,
}: {
  asal: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a className={className} href={BOOKING_URL} onClick={() => catatWa("klik-booking", asal)}>
      {children}
    </a>
  );
}
