import Pic from "@/components/Pic";
import { WaButton } from "@/components/Wa";
import { KENANGAN_SHORT } from "@/lib/facts";

/** Banner besar "Khusus pernikahan" (pola kemarinphotobooth, Rama 14 Des 2026):
 *  fasilitas asli wedding Unlimited dari lib/facts, bukan promo karangan. Foto =
 *  cetakan acara pernikahan asli. Dipakai /harga-sewa-photobooth dan halaman area;
 *  `asal` membedakan sumber klik di hitungan pengunjung. */
export default function BannerWedding({ asal }: { asal: string }) {
  return (
    <section className="hbn-sec">
      <div className="wrap">
        <div className="hbn" data-rv>
          <div className="hbn-text">
            <span className="hbn-chip">Khusus pernikahan</span>
            <h2>
              Bawa pulang <span className="it">kenang-kenangan</span> dari hari kalian.
            </h2>
            <p>{KENANGAN_SHORT}, sudah termasuk di paket Unlimited Photobooth.</p>
            <WaButton label="Tanya Paket Pernikahan" asal={asal} acara="Wedding" paket="Unlimited Photobooth" />
          </div>
          <div className="hbn-art" aria-hidden="true">
            <Pic src="/images/a-wedding-cisarua.jpg" alt="" className="hbn-print hbn-print--a" loading="lazy" />
            <Pic src="/images/a-wedding-hijau.jpg" alt="" className="hbn-print hbn-print--b" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
