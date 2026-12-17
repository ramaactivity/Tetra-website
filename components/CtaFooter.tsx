/* eslint-disable @next/next/no-img-element */
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, TIKTOK_HANDLE, TIKTOK_URL, THREADS_HANDLE, THREADS_URL, EMAIL, LEGAL } from "@/lib/site";
import { SocialLinks } from "./SocialIcons";
import { WaButton } from "./Wa";
import Pic from "./Pic";
import Link from "next/link";
import { AREAS } from "@/lib/areas";
import { EVENTS } from "@/lib/events";
import LipatFooter from "./LipatFooter";
import KartuIkon from "./KartuIkon";
import { TRANSPORT_FREE } from "@/lib/facts";
import { Pita } from "./HeroDinding";

// CTA + Footer. The prototype's "Preview situs" toast and the footer's preview
// fine-print are intentionally removed for production.
export default function CtaFooter() {
  return (
    <>
      {/* Pita penutup sebelum CTA (Rama 17 Des 2026): pasangan pita di dasar hero,
          arahnya dibalik supaya halaman dibuka & ditutup dengan bingkai yang sama. */}
      <Pita className="pita--penutup" />
      <section className="cta" id="kontak">
        <div className="wrap">
          {/* Five scattered prints — a different set from the hero stack
              (hero uses bday1/corp1/strip2/strip3/wed1). */}
          <div className="cfan" data-rv>
            <div className="pcard c1" data-float>
              <Pic src="/images/g-grad2.jpg" alt="Cetakan photobooth acara wisuda" loading="lazy" />
            </div>
            <div className="pcard c2" data-float>
              <Pic src="/images/g-grad1.jpg" alt="Hasil photobooth wisuda sekolah" loading="lazy" />
            </div>
            <div className="pcard c3" data-float>
              <Pic src="/images/g-strip1.jpg" alt="Photo strip 2R acara reuni" loading="lazy" />
            </div>
            <div className="pcard c4" data-float>
              <Pic src="/images/g-wed2.jpg" alt="Cetakan polaroid photobooth pernikahan" loading="lazy" />
            </div>
            <div className="pcard c5" data-float>
              <Pic src="/images/g-corp2.jpg" alt="Hasil photobooth corporate event" loading="lazy" />
            </div>
          </div>
          <h2 data-split>
            Udah punya tanggal acara? Yuk bikin lebih seru bareng{" "}
            <span className="it">Tetra</span>!
          </h2>
          <p className="sub" data-rv>
            Yuk amankan tanggalmu dan konsultasikan dengan admin.
          </p>
          <div data-rv>
            <WaButton
              label="Cek Jadwal & Harga"
              asal="penutup"
              className="btn fill wa-cta-lg"
            />
          </div>
        </div>
      </section>

      <footer>
        <LipatFooter />
        <div className="wrap">
          {/* Atas: identitas di kiri, tiga kelompok tautan di kanan. Kelompok = <details>
              supaya di HP jadi akordeon (LipatFooter); di desktop selalu terbuka. */}
          <div className="ftr-top">
            <div className="ftr-brand">
              <img src="/images/word-white.png" alt="Tetra Photobooth" width={140} height={34} />
              <p>Sewa photobooth premium dari Bogor. Melayani Jakarta, Bogor, Depok, Tangerang &amp; Bekasi.</p>
              <SocialLinks className="ftr-socials" threads />
            </div>
            <details className="col" open>
              <summary>
                <h3>Kontak</h3>
              </summary>
              <WaButton label="Chat Admin (WhatsApp)" asal="kontak-footer" className="" />
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                Instagram {INSTAGRAM_HANDLE}
              </a>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
                TikTok {TIKTOK_HANDLE}
              </a>
              <a href={THREADS_URL} target="_blank" rel="noopener noreferrer">
                Threads {THREADS_HANDLE}
              </a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </details>
            <details className="col" open>
              <summary>
                <h3>Jelajah</h3>
              </summary>
              <a href="/galeri">Galeri</a>
              <a href="/harga-sewa-photobooth">Harga</a>
              <Link href="/artikel">Artikel</Link>
              <a href="/#format" data-scroll="#format">Format</a>
              <a href="/#cara" data-scroll="#cara">Cara Kerja</a>
              {/* Satu-satunya tautan dari situs ini ke Tetra Visual. Tanpanya
                  Google menemukan 119 halaman visual.tetraphoto.com dari
                  sitemap saja dan menundanya berbulan-bulan (GSC, Des 2026). */}
              <a href="https://visual.tetraphoto.com/">Jasa Foto &amp; Video Dokumentasi</a>
              <a href="https://visual.tetraphoto.com/work/">Portofolio Tetra Visual</a>
            </details>
            <details className="col" open>
              <summary>
                <h3>Jenis Acara</h3>
              </summary>
              {EVENTS.map((e) => (
                <a key={e.slug} href={`/photobooth/${e.slug}`}>
                  Photobooth {e.name}
                </a>
              ))}
            </details>
          </div>

          {/* Area layanan: satu panel, satu kolom per kota, sub-area tersusun ke bawah
              (Rama 17 Des 2026: versi berderet "seperti tumpukan teks"). Semua halaman
              area tetap ditaut dari sini supaya tidak bergantung pada halaman hub. */}
          <details className="col ftr-areas" open>
            <summary>
              <h3>
                <KartuIkon ikon="pin" />
                Area layanan
              </h3>
              {/* pill emas (Rama 17 Des 2026: biar lebih ke-highlight) */}
              <span className="ftr-areas-note">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                {TRANSPORT_FREE}
              </span>
            </summary>
            <div className="ftr-areas-grid">
              {AREAS.filter((a) => !a.parent).map((kota) => (
                <div className="ftr-kota" key={kota.slug}>
                  <a className="ftr-kota-link" href={`/sewa-photobooth/${kota.slug}`}>
                    <span className="ftr-kota-pre">Sewa Photobooth</span> {kota.name}
                  </a>
                  {AREAS.filter((s) => s.parent === kota.slug).map((sub) => (
                    <a className="ftr-sub" key={sub.slug} href={`/sewa-photobooth/${sub.slug}`}>
                      {sub.name}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </details>

          <div className="ftr-bottom">
            <span>
              © 2026 Tetra Photobooth · {LEGAL.owner} · NIB {LEGAL.nib}
            </span>
            <nav aria-label="Legal">
              <a href="/syarat-ketentuan">Syarat &amp; Ketentuan</a>
              <a href="/kebijakan-refund">Kebijakan Refund</a>
              <a href="/privasi">Kebijakan Privasi</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
