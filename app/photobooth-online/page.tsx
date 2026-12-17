import type { Metadata } from "next";
import Header from "@/components/Header";
import Photobooth from "@/components/photobooth/Photobooth";
import HeroDinding, { Remah } from "@/components/HeroDinding";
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
      <HeroDinding kunci="photobooth-online" pendek>
        <Remah items={[{ href: "/", label: "Beranda" }, { label: "Photobooth Online" }]} />
        <h1 className="ahero-title">
          Photobooth <span className="it">online</span> buat berdua.
        </h1>
        <p className="ahero-lead">
          Empat jepretan, satu strip, nama kalian di bawahnya. Pakai kamera HP atau laptop, tanpa pasang aplikasi.
        </p>
        {/* hero tinggi mendorong alatnya ke bawah: satu tombol langsung ke kamera */}
        <div className="ahero-cta">
          <a className="btn fill" href="#mulai">
            Coba Sekarang
          </a>
        </div>
      </HeroDinding>
      <section className="pb-sec" id="mulai">
        <div className="wrap">
          <Photobooth />
        </div>
      </section>
    </>
  );
}
