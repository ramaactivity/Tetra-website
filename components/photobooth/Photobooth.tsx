"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { WaButton } from "@/components/Wa";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/site";
import {
  FILTER,
  JUMLAH_FOTO,
  TEMA,
  bacaFont,
  bacaKontak,
  jepret,
  susunStory,
  susunStrip,
  tanggalHariIni,
  type FilterId,
  type Kontak,
  type TemaId,
} from "@/lib/photobooth";

type Fase = "mati" | "nyala" | "jepret" | "jadi";
type Jenis = "strip" | "story";

const ACARA = ["Nikah", "Lamaran", "Wisuda", "Ulang tahun", "Lainnya"];
const KUNCI_KONTAK = "tetra_pb_kontak";
const tunggu = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Browser bawaan aplikasi (IG, TikTok, FB, LINE) sering memblokir kamera.
const DALAM_APLIKASI = /Instagram|FBAN|FBAV|TikTok|musical_ly|Bytedance|Line\//i;

function pesanKamera(e: unknown): string {
  const n = e instanceof DOMException ? e.name : "";
  if (n === "NotAllowedError")
    return "Izin kamera ditolak. Ketuk ikon gembok di samping alamat situs, izinkan Kamera, lalu coba lagi.";
  if (n === "NotFoundError") return "Kamera tidak ditemukan di perangkat ini.";
  if (n === "NotReadableError")
    return "Kamera sedang dipakai aplikasi lain (Zoom, Meet, dll). Tutup dulu aplikasinya, lalu coba lagi.";
  return "Kamera gagal dinyalakan. Coba buka halaman ini di Chrome atau Safari.";
}

export default function Photobooth() {
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const foto = useRef<HTMLCanvasElement[]>([]);
  const logo = useRef<HTMLImageElement | null>(null);
  const batal = useRef(false);

  const [fase, setFase] = useState<Fase>("mati");
  const [galat, setGalat] = useState("");
  const [dalamApp, setDalamApp] = useState(false);
  const [tersalin, setTersalin] = useState(false);
  const [hitung, setHitung] = useState(0);
  const [kilat, setKilat] = useState(false);
  const [thumbs, setThumbs] = useState<string[]>([]);

  const [tema, setTema] = useState<TemaId>("emas");
  const [filter, setFilter] = useState<FilterId>("asli");
  const [judul, setJudul] = useState("");
  const [sub, setSub] = useState<string | null>(null); // null = tanggal hari ini
  // Berkas disiapkan begitu strip jadi: navigator.share harus dipanggil langsung dari ketukan,
  // tanpa menunggu proses async dulu (iPhone membatalkan izinnya).
  const [strip, setStrip] = useState<{ url: string; berkas: Record<Jenis, File> } | null>(null);
  const urutan = useRef(0);

  // gerbang kontak
  const [kontak, setKontak] = useState<Kontak | null>(null);
  const [minta, setMinta] = useState<Jenis | null>(null);
  const [isian, setIsian] = useState("");
  const [isianGalat, setIsianGalat] = useState("");
  const [tertarik, setTertarik] = useState(false);
  const [acara, setAcara] = useState("");
  const [tersimpan, setTersimpan] = useState(false);

  useEffect(() => {
    batal.current = false; // StrictMode dev memasang efek dua kali
    const img = new Image();
    img.src = "/images/word-white.png";
    logo.current = img;
    return () => {
      batal.current = true;
      stream.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const matikan = () => {
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
  };

  const salinLink = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      setTersalin(true);
    } catch {}
  };

  const nyalakan = async () => {
    setGalat("");
    const app = DALAM_APLIKASI.test(navigator.userAgent);
    setDalamApp(app);
    if (!navigator.mediaDevices?.getUserMedia) {
      setGalat("Browser ini belum mendukung kamera. Coba buka di Chrome atau Safari.");
      return;
    }
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      stream.current = s;
      setFase("nyala");
    } catch (e) {
      setGalat(
        app
          ? "Kamera diblokir browser bawaan aplikasi ini. Buka halaman ini di Chrome atau Safari: ketuk ⋯ di pojok kanan atas, lalu pilih Buka di browser."
          : pesanKamera(e),
      );
    }
  };

  // srcObject dipasang setelah <video> ada di DOM.
  useEffect(() => {
    if ((fase === "nyala" || fase === "jepret") && video.current && stream.current) {
      if (video.current.srcObject !== stream.current) video.current.srcObject = stream.current;
      video.current.play().catch(() => {});
    }
  }, [fase]);

  const susun = useCallback(async () => {
    if (foto.current.length < JUMLAH_FOTO || !logo.current) return;
    const ke = ++urutan.current;
    const fontJudul = bacaFont("--disp");
    const fontSub = bacaFont("--sans");
    await Promise.all([
      document.fonts.load(`84px ${fontJudul}`),
      document.fonts.load(`28px ${fontSub}`),
      logo.current.decode().catch(() => {}),
    ]);
    const t = TEMA.find((x) => x.id === tema)!;
    const c = susunStrip(foto.current, {
      tema: t,
      filter,
      judul: judul.trim() || "Kita Berdua",
      sub: (sub ?? tanggalHariIni()).trim(),
      fontJudul,
      fontSub,
      logo: logo.current,
    });
    const jpg = (k: HTMLCanvasElement) => new Promise<Blob | null>((r) => k.toBlob(r, "image/jpeg", 0.92));
    const [bStrip, bStory] = await Promise.all([jpg(c), jpg(susunStory(c, t))]);
    if (!bStrip || !bStory || ke !== urutan.current) return; // ada susunan yang lebih baru
    const file = (b: Blob, j: Jenis) => new File([b], `tetra-photobooth-${j}.jpg`, { type: "image/jpeg" });
    setStrip((lama) => {
      if (lama) URL.revokeObjectURL(lama.url);
      return { url: URL.createObjectURL(bStrip), berkas: { strip: file(bStrip, "strip"), story: file(bStory, "story") } };
    });
  }, [tema, filter, judul, sub]);

  // Ganti frame / filter / tulisan setelah memotret → strip disusun ulang di tempat.
  useEffect(() => {
    if (fase !== "jadi") return;
    const t = setTimeout(susun, 180);
    return () => clearTimeout(t);
  }, [fase, susun]);

  const mulai = async () => {
    if (!video.current) return;
    foto.current = [];
    setThumbs([]);
    setFase("jepret");
    for (let i = 0; i < JUMLAH_FOTO; i++) {
      for (let n = 3; n > 0; n--) {
        setHitung(n);
        await tunggu(1000);
        if (batal.current) return;
      }
      setHitung(0);
      const c = jepret(video.current);
      foto.current.push(c);
      setThumbs((x) => [...x, c.toDataURL("image/jpeg", 0.6)]);
      setKilat(true);
      setTimeout(() => setKilat(false), 140);
      await tunggu(700);
    }
    matikan();
    setFase("jadi");
  };

  const ulang = async () => {
    setStrip(null);
    setTersimpan(false);
    setThumbs([]);
    await nyalakan();
  };

  const pilihTema = (id: TemaId) => {
    setTema(id);
    setFilter(TEMA.find((t) => t.id === id)!.filter);
  };

  const unduh = async (jenis: Jenis) => {
    const f = strip?.berkas[jenis];
    if (!f) return;
    // HP: lembar bagikan bawaan (ada "Simpan Gambar", IG, WA). Laptop: unduh biasa.
    const sentuh = matchMedia("(pointer: coarse)").matches;
    if (sentuh && navigator.canShare?.({ files: [f] })) {
      try {
        await navigator.share({ files: [f] });
        setTersimpan(true);
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    const url = URL.createObjectURL(f);
    const a = document.createElement("a");
    a.href = url;
    a.download = f.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    setTersimpan(true);
  };

  const simpan = (jenis: Jenis) => {
    if (kontak) return unduh(jenis);
    try {
      const k = sessionStorage.getItem(KUNCI_KONTAK); // sudah mengisi di foto sebelumnya
      if (k) {
        setKontak(JSON.parse(k));
        return unduh(jenis);
      }
    } catch {}
    setMinta(jenis);
  };

  const kirimKontak = (e: React.FormEvent) => {
    e.preventDefault();
    const k = bacaKontak(isian);
    if (!k) {
      setIsianGalat("Tulis nomor WhatsApp (0812…) atau username Instagram (@nama).");
      return;
    }
    // DEMO: kontak belum dikirim ke mana pun. Saat tayang → POST ke Tetra Ops
    // (pola /api/kunjungan) beserta tertarik + acara + tema yang dipilih.
    setKontak(k);
    try {
      sessionStorage.setItem(KUNCI_KONTAK, JSON.stringify(k));
    } catch {}
    const jenis = minta!;
    setMinta(null);
    unduh(jenis);
  };

  const filterCss = FILTER.find((f) => f.id === filter)!.css;

  return (
    <div className="pb" data-fase={fase}>
      <div className="pb-stage">
        {fase === "jadi" ? (
          <div className="pb-hasil">
            {strip ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={strip.url} alt="Strip foto hasil photobooth" className="pb-strip" />
            ) : (
              <div className="pb-strip pb-strip-tunggu" aria-hidden />
            )}
          </div>
        ) : (
          <div className="pb-view">
            {fase === "mati" ? (
              <div className="pb-kosong">
                <p className="pb-kosong-judul">Kamera belum nyala</p>
                <p className="pb-kosong-teks">
                  Foto diproses di perangkat kamu dan tidak dikirim ke server mana pun.
                </p>
                <button type="button" className="btn fill pb-cta" onClick={nyalakan}>
                  Nyalakan kamera
                </button>
                {galat && (
                  <p className="pb-galat" role="alert">
                    {galat}
                  </p>
                )}
                {galat && dalamApp && (
                  <button type="button" className="btn" onClick={salinLink}>
                    {tersalin ? "Link tersalin" : "Salin link halaman"}
                  </button>
                )}
              </div>
            ) : (
              <>
                <video ref={video} className="pb-video" playsInline muted autoPlay style={{ filter: filterCss }} />
                {hitung > 0 && (
                  <span className="pb-hitung" aria-live="assertive">
                    {hitung}
                  </span>
                )}
                {fase === "jepret" && (
                  <span className="pb-ke">
                    Foto {Math.min(thumbs.length + 1, JUMLAH_FOTO)} dari {JUMLAH_FOTO}
                  </span>
                )}
                <span className={`pb-kilat${kilat ? " on" : ""}`} aria-hidden />
              </>
            )}
          </div>
        )}

        {fase !== "mati" && fase !== "jadi" && (
          <div className="pb-thumbs" aria-label="Foto yang sudah diambil">
            {Array.from({ length: JUMLAH_FOTO }, (_, i) =>
              thumbs[i] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={thumbs[i]} alt={`Foto ${i + 1}`} style={{ filter: filterCss }} />
              ) : (
                <span key={i} />
              ),
            )}
          </div>
        )}

        {fase !== "jadi" && (
          <div className="pb-kendali">
            <FilterChips filter={filter} setFilter={setFilter} />
            <button type="button" className="btn fill pb-mulai" onClick={mulai} disabled={fase !== "nyala"}>
              {fase === "jepret" ? "Lagi memotret…" : "Mulai foto"}
            </button>
          </div>
        )}
      </div>

      <div className="pb-panel">
        {fase === "jadi" ? (
          <>
            <div className="pb-grup">
              <span className="wa-label">Frame</span>
              <div className="wa-chips">
                {TEMA.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`wa-chip pb-tema${tema === t.id ? " on" : ""}`}
                    aria-pressed={tema === t.id}
                    onClick={() => pilihTema(t.id)}
                  >
                    <i style={{ background: t.bg }} aria-hidden />
                    {t.nama}
                  </button>
                ))}
              </div>
            </div>
            <FilterChips filter={filter} setFilter={setFilter} />
            <div className="pb-grup">
              <label className="wa-label" htmlFor="pb-judul">
                Nama kalian
              </label>
              <input
                id="pb-judul"
                className="wa-input"
                value={judul}
                maxLength={32}
                placeholder="Rama & Sinta"
                onChange={(e) => setJudul(e.target.value)}
              />
            </div>
            <div className="pb-grup">
              <label className="wa-label" htmlFor="pb-sub">
                Tulisan kecil
              </label>
              <input
                id="pb-sub"
                className="wa-input"
                value={sub ?? tanggalHariIni()}
                maxLength={40}
                placeholder="Hari jadi ke-1"
                onChange={(e) => setSub(e.target.value)}
              />
            </div>

            {minta ? (
              <form className="pb-gerbang" onSubmit={kirimKontak} noValidate>
                <p className="pb-gerbang-judul">Satu langkah lagi sebelum disimpan</p>
                <label className="wa-label" htmlFor="pb-kontak">
                  WhatsApp atau Instagram
                </label>
                <input
                  id="pb-kontak"
                  className="wa-input"
                  value={isian}
                  autoComplete="tel"
                  placeholder="0812… atau @username"
                  onChange={(e) => {
                    setIsian(e.target.value);
                    setIsianGalat("");
                  }}
                  aria-invalid={!!isianGalat}
                  aria-describedby="pb-kontak-ket"
                  autoFocus
                />
                {isianGalat && (
                  <p className="pb-galat" role="alert">
                    {isianGalat}
                  </p>
                )}
                <button
                  type="button"
                  role="switch"
                  aria-checked={tertarik}
                  className="wa-toggle"
                  onClick={() => setTertarik((x) => !x)}
                >
                  <span className="wa-switch" aria-hidden />
                  Kami tertarik pakai photobooth cetak beneran di acara kami
                </button>
                {tertarik && (
                  <div className="wa-chips pb-acara">
                    {ACARA.map((a) => (
                      <button
                        key={a}
                        type="button"
                        className={`wa-chip${acara === a ? " on" : ""}`}
                        aria-pressed={acara === a}
                        onClick={() => setAcara(acara === a ? "" : a)}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                )}
                <p className="pb-ket" id="pb-kontak-ket">
                  Kontak ini kami simpan untuk mengirim info &amp; promo Tetra Photobooth. Bisa minta berhenti kapan
                  saja. <Link href="/privasi">Kebijakan privasi</Link>
                </p>
                <p className="pb-ket pb-demo">Mode demo: kontak belum disimpan ke mana pun.</p>
                <div className="pb-aksi">
                  <button type="submit" className="btn fill">
                    Simpan {minta === "story" ? "versi story" : "strip"}
                  </button>
                  <button type="button" className="btn" onClick={() => setMinta(null)}>
                    Batal
                  </button>
                </div>
              </form>
            ) : (
              <div className="pb-aksi">
                <button type="button" className="btn fill" onClick={() => simpan("strip")} disabled={!strip}>
                  Simpan strip
                </button>
                <button type="button" className="btn" onClick={() => simpan("story")} disabled={!strip}>
                  Versi story IG
                </button>
                <button type="button" className="btn pb-ulang" onClick={ulang}>
                  Foto ulang
                </button>
              </div>
            )}

            {tersimpan && (
              <div className="pb-lanjut">
                <p className="pb-lanjut-judul">Pamerin ke story kamu</p>
                <p className="pb-lanjut-teks">
                  Unggah versi story ke Instagram atau TikTok, lalu tag{" "}
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                    {INSTAGRAM_HANDLE}
                  </a>{" "}
                  biar kami bisa lihat.
                </p>
                <hr />
                <p className="pb-lanjut-judul">
                  Nanti pas nikah, photobooth-nya yang <span className="it">beneran</span> aja.
                </p>
                <p className="pb-lanjut-teks">Cetak instan di acara, tamu bawa pulang strip-nya.</p>
                <div className="pb-aksi">
                  <WaButton label="Tanya photobooth nikah" asal="photobooth-online" acara="Wedding" />
                  <Link href="/photobooth/wedding" className="btn">
                    Lihat contohnya
                  </Link>
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <ol className="pb-langkah">
              <li>Nyalakan kamera dan atur posisi berdua.</li>
              <li>Tekan mulai. Ada hitung mundur 3 detik sebelum tiap foto, total {JUMLAH_FOTO} foto.</li>
              <li>Pilih frame, tulis nama kalian, lalu simpan strip-nya.</li>
            </ol>
            <p className="pb-ket">
              Foto tidak diunggah ke server mana pun. Kami hanya meminta nomor WhatsApp atau Instagram saat kamu
              menyimpan hasilnya.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

function FilterChips({ filter, setFilter }: { filter: FilterId; setFilter: (f: FilterId) => void }) {
  return (
    <div className="pb-grup">
      <span className="wa-label">Filter</span>
      <div className="wa-chips">
        {FILTER.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`wa-chip${filter === f.id ? " on" : ""}`}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.nama}
          </button>
        ))}
      </div>
    </div>
  );
}
