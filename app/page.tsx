import type { Metadata } from "next";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import TrustedBy from "@/components/TrustedBy";
import Gallery from "@/components/Gallery";
import WhyTetra from "@/components/WhyTetra";
import FormatScrolly from "@/components/FormatScrolly";
import Package from "@/components/Package";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import CtaFooter from "@/components/CtaFooter";
import Divider from "@/components/Divider";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Story arc: Hook → bukti cepat → lihat hasil → kenapa beda → bentuknya →
// apa yang didapat → semudah ini → objeksi → aksi.
// Testimoni dicabut 4 Des 2026: kutipannya placeholder (salah satunya memakai
// nama klien asli). Pasang lagi hanya dengan ulasan asli (mis. dari GBP).
export default function Home() {
  return (
    <>
      <JsonLd />
      <Header />
      <Hero />
      <TrustedBy />

      <Divider />

      <Manifesto />

      <Divider />

      <Gallery />

      <Divider />

      <WhyTetra />

      <Divider />

      <FormatScrolly />

      <Divider />

      <Package />
      <Process />

      <Divider />

      <Faq />
      <CtaFooter />
    </>
  );
}
