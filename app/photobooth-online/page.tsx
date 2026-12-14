import type { Metadata } from "next";
import Header from "@/components/Header";
import Photobooth from "@/components/photobooth/Photobooth";
import "./pb.css";

// DEMO: noindex & tidak ada di sitemap sampai Rama setuju tayang.
export const metadata: Metadata = {
  title: "Photobooth Online Gratis",
  description:
    "Photobooth online gratis dari Tetra Photobooth: foto 4 kali lewat kamera HP atau laptop, pilih frame, lalu simpan strip-nya. Foto diproses di perangkat kamu.",
  alternates: { canonical: "/photobooth-online" },
  robots: { index: false, follow: false },
};

export default function PhotoboothOnlinePage() {
  return (
    <>
      <Header />
      <section className="gx-hero pb-hero">
        <div className="wrap">
          <span className="eyebrow">Gratis · langsung di browser</span>
          <h1 className="gx-title">
            Photobooth <span className="it">online</span> buat berdua.
          </h1>
          <p className="gx-lead">
            Empat jepretan, satu strip, nama kalian di bawahnya. Pakai kamera HP atau laptop, tanpa pasang aplikasi.
          </p>
        </div>
      </section>
      <section className="pb-sec">
        <div className="wrap">
          <Photobooth />
        </div>
      </section>
    </>
  );
}
