import Pic from "@/components/Pic";
import { artikelTayang, KATEGORI_ARTIKEL, menitBaca, pathArtikel, tanggalPanjang, type Artikel } from "@/lib/artikel";

// Section artikel di beranda, setelah FAQ (Rama 14 Des 2026). Utama = artikel terbaru yang
// menawarkan unduhan gratis; daftar = artikel terbaru dari tiap kategori lain, supaya
// beranda tidak hanya berisi wedding. Otomatis ikut berganti saat artikel baru tayang.
// Hanya artikel yang judulnya menawarkan unduhannya sendiri; artikel yang sekadar menautkan
// template artikel lain tidak diberi lencana.
const adaTemplate = (p: Artikel) => /template|kalkulator|excel/i.test(p.judul);

function Lencana() {
  return <span className="ha-lencana">Template gratis</span>;
}

export default function ArtikelBeranda() {
  const semua = artikelTayang();
  const utama = semua.find(adaTemplate) ?? semua[0];
  if (!utama) return null;
  const lain = KATEGORI_ARTIKEL.filter((k) => k !== utama.kategori)
    .map((k) => semua.find((p) => p.kategori === k))
    .filter((p): p is Artikel => !!p);

  return (
    <section className="home-artikel" id="artikel">
      <div className="wrap">
        <h2 className="sec-title" data-rv>
          Panduan sebelum <span className="it">hari H</span>.
        </h2>
        <p className="lead ha-lead" data-rv>
          Harga, rundown, checklist, dan template gratis untuk menyiapkan acaramu.
        </p>

        <div className="ha-grid">
          <a className="ha-utama" href={pathArtikel(utama.slug)} data-rv>
            <span className="artikel-kartu-img ha-utama-img">
              <Pic src={utama.sampul} alt={utama.sampulAlt} loading="lazy" />
            </span>
            <span className="artikel-kartu-teks">
              {adaTemplate(utama) && <Lencana />}
              <span className="artikel-kartu-judul ha-utama-judul">{utama.judul}</span>
              <span className="artikel-kartu-ring">{utama.ringkasan}</span>
              <span className="artikel-kartu-meta">
                {tanggalPanjang(utama.terbit)} · {menitBaca(utama.isi)} menit baca
              </span>
            </span>
          </a>

          <ul className="ha-daftar" data-rv>
            {lain.map((p) => (
              <li key={p.slug}>
                <a href={pathArtikel(p.slug)}>
                  <span className="artikel-kartu-meta">{p.kategori}</span>
                  <span className="artikel-kartu-judul">{p.judul}</span>
                  {adaTemplate(p) && <Lencana />}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="ha-aksi" data-rv>
          <a className="btn" href="/artikel">
            Semua artikel
          </a>
        </div>
      </div>
    </section>
  );
}
