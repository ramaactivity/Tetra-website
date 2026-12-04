"use client";

import { useEffect } from "react";

// Footer dirender dengan semua kelompok tautan terbuka (desktop & tanpa JS tetap lengkap, tautan tetap
// terbaca mesin pencari). Di HP kelompoknya dilipat jadi daftar akordeon (docs/09_AUDIT_MOBILE.md).
// Footer ada di dasar halaman, jadi perubahan ini tidak pernah terlihat berkedip.
export default function LipatFooter() {
  useEffect(() => {
    if (!matchMedia("(max-width: 768px)").matches) return;
    for (const d of document.querySelectorAll<HTMLDetailsElement>("footer details.col")) d.open = false;
  }, []);
  return null;
}
