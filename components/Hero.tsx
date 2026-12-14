import { ACARA_TERLAKSANA } from "@/lib/facts";
import { GBP_COUNT, GBP_RATING } from "@/lib/reviews";
import { BookingLink } from "./BookingLink";
import { WaButton } from "./Wa";
import FluidBg from "./hero/FluidBg";
import PrintStack from "./hero/PrintStack";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <FluidBg />
      <div className="hero-bgword" id="bgword">
        kenangan.
      </div>
      <div className="wrap">
        <div className="hero-copy">
          {/* H1 = baris kata kunci (yang dibaca Google & AI); kalimat puitis di bawahnya
              tetap judul visual, tapi berupa <p>. Harga "mulai Rp2 juta" sengaja tidak
              tampil di hero (Rama 11 Des 2026: kurang suka) — cukup di judul tab/Google. */}
          <h1 className="eyebrow" id="he">
            Sewa Photobooth Bogor &amp; Jabodetabek
          </h1>
          <p className="hero-title" id="h1">
            {/* br-m forces the same 3-line break on mobile as desktop wraps to
                naturally; hidden on desktop so the desktop layout is unchanged. */}
            Sesuatu untuk{" "}
            <br className="br-m" />
            <span className="it">dipegang</span>, abadi{" "}
            <br className="br-m" />
            <span className="nbk">
              untuk <span className="it">dikenang</span>.
            </span>
          </p>
          <p className="sub" id="hs">
            Photobooth yang mengubah experience acaramu menjadi souvenir cetak
            instan. Memori nyata yang beneran disimpan para tamu.
          </p>
          <div className="cta" id="hc">
            <WaButton label="Cek Jadwal & Harga" asal="hero" />
            {/* DR-091 (Tetra Ops): yang sudah tahu tanggalnya bisa langsung booking sendiri; galeri tetap di menu & beberapa bagian di bawah. */}
            <BookingLink asal="hero" className="btn">
              Booking Online
            </BookingLink>
          </div>
          <div className="trust" id="ht">
            <span className="stars">★★★★★</span>
            <span>
              <b>
                {GBP_RATING} dari {GBP_COUNT} ulasan Google · {ACARA_TERLAKSANA} acara
              </b>
            </span>
            {/* nbsp sebelum titik: kalau baris patah, "·" ikut kata sebelumnya */}
            <span className="ev">
              {["Pernikahan", "Ulang Tahun", "Acara Kantor", "Wisuda", "Gathering", "Konser & Festival"].join(
                "\u00a0· "
              )}
            </span>
          </div>
        </div>
        <PrintStack />
      </div>
      <div className="scrollcue">
        <span className="ln" />
        Scroll
      </div>
    </section>
  );
}
