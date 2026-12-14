import Pic from "@/components/Pic";
import SwipeDots from "@/components/SwipeDots";

// HP: animasi panggung dimatikan (tanpa animasi di HP), jadi ketiga format tampil sebagai kartu geser.
// Teks sama dengan keterangan panggung desktop di bawah.
const FORMAT_HP = [
  {
    nm: "4R",
    sz: "10 × 15 cm · landscape atau portrait",
    ds: "Cetak utama, lembar utuh. Landscape pas buat foto rame-rame.",
    img: "/images/g-corp1.jpg",
    alt: "Cetak photobooth 4R landscape",
  },
  {
    nm: "2R",
    sz: "5 × 15 cm · 3 foto",
    ds: "4R portrait yang dipotong otomatis oleh mesin jadi dua strip ikonik.",
    img: "/images/g-strip2.jpg",
    alt: "Photo strip 2R hasil photobooth",
    tren: true,
  },
  {
    nm: "Polaroid",
    sz: "±7,5 × 10 cm · 1 foto",
    ds: "4R landscape dengan garis perforasi, tinggal sobek jadi dua. Satu untukmu, satu untuk temanmu.",
    img: "/images/g-wed1.jpg",
    alt: "Cetak photobooth gaya polaroid",
    tren: true,
  },
];

/** Ketiga format cetak sebagai kartu geser, khusus HP (disembunyikan di desktop lewat CSS .fmt-cards). */
export default function FormatCards({ id }: { id: string }) {
  return (
    <>
      <SwipeDots target={id} count={FORMAT_HP.length} labels={FORMAT_HP.map((f) => f.nm)} />
      <ul className="fmt-cards" id={id}>
        {FORMAT_HP.map((f) => (
          <li key={f.nm}>
            <div className="fmt-card-img">
              <Pic src={f.img} alt={f.alt} loading="lazy" />
            </div>
            <div className="fmt-card-nm">{f.nm}</div>
            <div className="fmt-card-sz">{f.sz}</div>
            <p>{f.ds}</p>
            {f.tren && <span className="fmt-card-tren">Lagi tren · lebih hemat</span>}
          </li>
        ))}
      </ul>
    </>
  );
}
