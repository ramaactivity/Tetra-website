"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { catatHalaman } from "@/lib/kunjungan";

/** Dipasang sekali di root layout: mencatat tiap halaman yang dibuka (lihat lib/kunjungan.ts). */
export function Kunjungan() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname) catatHalaman(pathname);
  }, [pathname]);
  return null;
}
