"""Bangun naskah Word gratis untuk seri artikel Ramadan & Lebaran:

- public/unduh/naskah-halal-bihalal-keluarga-besar-tetra.docx  (artikel halal-bihalal-keluarga-besar)
- public/unduh/kit-bukber-perusahaan-tetra.docx                 (artikel bukber-perusahaan-jakarta)
- public/unduh/kit-halal-bihalal-perusahaan-tetra.docx          (artikel halal-bihalal-perusahaan-jakarta)
- public/unduh/naskah-halal-bihalal-sekolah-tetra.docx          (artikel halal-bihalal-sekolah)

Jalankan: ~/.local/bin/uv run --with python-docx python scripts/buat-naskah-ramadan-docx.py
Isi naskah = sumber kebenarannya; ubah di sini lalu jalankan ulang, jangan edit .docx langsung.
Teks [dalam kurung siku] otomatis diberi stabilo kuning = bagian yang diganti pengguna.
Sengaja tanpa tahun Masehi/Hijriah (artikel evergreen, perintah Rama 17 Des 2026).
"""
import re
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK, WD_COLOR_INDEX
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

OUT = Path(__file__).resolve().parent.parent / "public" / "unduh"
FONT = "Arial"  # ada di Windows, Mac, dan Google Docs
EMAS = RGBColor(0x8A, 0x6D, 0x3B)
ABU = RGBColor(0x6B, 0x63, 0x58)


class Naskah:
    def __init__(self, kaki):
        self.doc = Document()
        gaya = self.doc.styles["Normal"]
        gaya.font.name = FONT
        gaya.font.size = Pt(11.5)
        gaya.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
        gaya.paragraph_format.space_after = Pt(6)
        gaya.paragraph_format.line_spacing = 1.25
        for s in self.doc.sections:
            s.page_width, s.page_height = Cm(21), Cm(29.7)
            s.left_margin = s.right_margin = Cm(2.2)
            s.top_margin = s.bottom_margin = Cm(2)
            par = s.footer.paragraphs[0]
            par.alignment = WD_ALIGN_PARAGRAPH.CENTER
            r = par.add_run(kaki)
            r.font.size, r.font.color.rgb = Pt(8.5), ABU

    def _runs(self, par, teks, tebal=False, ukuran=None, warna=None, miring=False):
        for i, baris in enumerate(teks.split("\n")):
            if i:
                par.add_run().add_break(WD_BREAK.LINE)
            for bagian in re.split(r"(\*\*.+?\*\*)", baris):
                b = bagian.startswith("**")
                for isi in re.split(r"(\[[^\]]+\])", bagian.strip("*") if b else bagian):
                    if not isi:
                        continue
                    r = par.add_run(isi)
                    r.bold = tebal or b
                    r.italic = miring
                    if ukuran:
                        r.font.size = Pt(ukuran)
                    if warna:
                        r.font.color.rgb = warna
                    if isi.startswith("["):
                        r.font.highlight_color = WD_COLOR_INDEX.YELLOW

    def p(self, teks="", tebal=False, ukuran=None, warna=None, miring=False, spasi=None):
        par = self.doc.add_paragraph()
        if spasi is not None:
            par.paragraph_format.space_after = Pt(spasi)
        self._runs(par, teks, tebal, ukuran, warna, miring)
        return par

    def judul_dokumen(self, teks, sub):
        self.p(teks, tebal=True, ukuran=22, spasi=4)
        self.p(sub, ukuran=10, warna=ABU, spasi=16)

    def bagian(self, nomor, teks, baru=True):
        if baru:
            self.doc.add_page_break()
        self.p(f"{nomor} · {teks}".upper(), tebal=True, ukuran=9, warna=EMAS, spasi=4)
        self.p(teks, tebal=True, ukuran=17, spasi=10)

    def catatan(self, teks):
        self.p(teks, miring=True, ukuran=10, warna=ABU, spasi=10)

    def daftar(self, items, cek=False):
        for t in items:
            tanda = "☐  " if cek else ("" if re.match(r"\d+\. ", t) else "•  ")
            self.p(tanda + t, spasi=3)
        self.p(spasi=4)

    def tabel(self, kolom, baris, lebar):
        t = self.doc.add_table(rows=1, cols=len(kolom))
        t.style = "Table Grid"
        for i, k in enumerate(kolom):
            c = t.rows[0].cells[i]
            c.text = ""
            self._runs(c.paragraphs[0], k, tebal=True, ukuran=10)
        for row in baris:
            cells = t.add_row().cells
            for i, v in enumerate(row):
                cells[i].text = ""
                self._runs(cells[i].paragraphs[0], v, ukuran=10)
        for row in t.rows:
            for i, w in enumerate(lebar):
                row.cells[i].width = Cm(w)
        self.p(spasi=6)

    def simpan(self, nama):
        self.doc.save(OUT / nama)


# ============================================================== halal bihalal keluarga besar
def halal_bihalal():
    n = Naskah("Naskah gratis dari Tetra Photobooth · tetraphoto.com/artikel/halal-bihalal-keluarga-besar")
    n.judul_dokumen("Naskah Halal Bihalal Keluarga Besar", "Susunan acara, teks MC, sambutan, ikrar, doa, dan undangan · Tetra Photobooth")
    n.p("Cara memakai naskah ini:", tebal=True)
    n.daftar([
        "Ganti semua teks yang distabilo kuning, misalnya [nama keluarga besar], lalu hapus stabilonya.",
        "Sesuaikan jam di susunan acara dengan waktu acaramu. Contoh di sini untuk acara pukul 10.00 sampai 13.00.",
        "Bagian yang tidak dipakai (misalnya santunan atau arisan) cukup dihapus dari susunan acara dan teks MC.",
        "Kirim teks undangan (bagian 6) paling lambat dua minggu sebelum acara, karena di bulan Syawal jadwal keluarga cepat penuh.",
    ])
    n.p("Isi naskah:", tebal=True)
    n.daftar([
        "1. Susunan acara",
        "2. Teks MC lengkap",
        "3. Sambutan tuan rumah atau ketua panitia keluarga",
        "4. Sambutan sesepuh keluarga",
        "5. Ikrar halal bihalal dan doa penutup",
        "6. Teks undangan WhatsApp",
        "7. Pembagian tugas panitia keluarga",
        "8. Urutan foto per keluarga",
    ])

    n.bagian(1, "Susunan acara")
    n.tabel(["Jam", "Acara", "Petugas"], [
        ["09.30–10.00", "Kedatangan keluarga, isi buku tamu, foto per keluarga dibuka", "Penerima tamu"],
        ["10.00–10.10", "Pembukaan oleh MC", "MC"],
        ["10.10–10.20", "Pembacaan ayat suci Al-Qur'an", "[nama]"],
        ["10.20–10.35", "Sambutan tuan rumah atau ketua panitia", "[nama]"],
        ["10.35–10.45", "Sambutan sesepuh keluarga", "[nama]"],
        ["10.45–11.05", "Tausiyah atau hikmah halal bihalal (opsional)", "[nama]"],
        ["11.05–11.10", "Ikrar halal bihalal", "[nama]"],
        ["11.10–11.40", "Salam-salaman, dimulai dari sesepuh", "MC"],
        ["11.40–11.45", "Doa penutup", "[nama]"],
        ["11.45–12.15", "Foto keluarga besar (satu foto bersama semua)", "Fotografer"],
        ["12.15–13.00", "Makan siang, ramah tamah, perkenalan anggota keluarga baru, arisan atau santunan", "MC"],
    ], [3, 10, 3.6])
    n.catatan("Kalau acaranya siang, letakkan zuhur berjamaah sebelum makan siang dan geser jam berikutnya.")

    n.bagian(2, "Teks MC lengkap")
    n.p("**Pembukaan**")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh.\n"
        "Bismillahirrahmanirrahim. Alhamdulillah, segala puji bagi Allah SWT yang masih memberi kita umur dan kesehatan "
        "sehingga keluarga besar [nama keluarga besar] bisa berkumpul lagi di bulan Syawal ini. Shalawat dan salam "
        "kita sampaikan kepada Nabi Muhammad SAW.")
    n.p("Yang kami hormati para sesepuh keluarga, [nama sesepuh], para orang tua, kakak dan adik, serta anak cucu "
        "keluarga besar [nama keluarga besar] yang kami sayangi. Terima kasih kepada keluarga [nama tuan rumah] yang "
        "sudah menyediakan tempat untuk acara hari ini.")
    n.p("Acara halal bihalal hari ini akan berlangsung kurang lebih tiga jam. Susunannya: pembacaan ayat suci, sambutan "
        "tuan rumah, sambutan sesepuh, [tausiyah], ikrar halal bihalal, salam-salaman, doa, foto keluarga besar, lalu "
        "makan siang bersama. Untuk keluarga yang baru datang, silakan foto per keluarga di [lokasi photobooth] sambil "
        "menunggu acara dimulai.")
    n.p("**Pembacaan ayat suci**")
    n.p("Untuk membuka acara, kita dengarkan pembacaan ayat suci Al-Qur'an oleh [nama]. Kepada [nama], kami persilakan.")
    n.p("**Sambutan tuan rumah**")
    n.p("Terima kasih kepada [nama] atas bacaannya. Acara berikutnya adalah sambutan dari tuan rumah sekaligus ketua "
        "panitia keluarga, [nama]. Kami persilakan.")
    n.p("**Sambutan sesepuh**")
    n.p("Selanjutnya, sambutan dan nasihat dari sesepuh keluarga besar kita, [nama]. Kepada [panggilan, misalnya Aki/Eyang/Opa], kami persilakan.")
    n.p("**Tausiyah (opsional)**")
    n.p("Kita akan mendengarkan hikmah halal bihalal dari [nama ustaz atau anggota keluarga]. Kami persilakan.")
    n.p("**Ikrar halal bihalal**")
    n.p("Sekarang kita masuk ke inti acara. Ikrar halal bihalal akan dibacakan oleh [nama], dan mohon seluruh keluarga "
        "menirukan kalimat demi kalimat. Kepada [nama], kami persilakan.")
    n.p("**Salam-salaman**")
    n.p("Mari kita saling bermaaf-maafan. Supaya tertib, para sesepuh dan orang tua kami persilakan berdiri berjajar di "
        "[lokasi]. Keluarga yang lain bergerak satu arah, dimulai dari keluarga [nama cabang keluarga pertama], lalu "
        "[nama cabang keluarga berikutnya]. Setelah bersalaman dengan sesepuh, silakan bersalaman dengan anggota "
        "keluarga yang lain.")
    n.p("**Doa penutup**")
    n.p("Untuk menutup rangkaian inti, doa akan dipimpin oleh [nama]. Kami persilakan.")
    n.p("**Foto keluarga besar**")
    n.p("Sebelum makan, kita ambil satu foto keluarga besar bersama. Para sesepuh di kursi depan, anak-anak duduk di "
        "depan kursi, yang lain berdiri di belakang. Setelah itu foto per keluarga tetap dibuka sampai acara selesai.")
    n.p("**Ramah tamah dan penutup**")
    n.p("Hidangan sudah siap. Silakan menikmati makan siang. Sambil makan, kami perkenalkan anggota keluarga baru tahun "
        "ini: [nama menantu baru atau bayi yang baru lahir]. [Setelah makan ada arisan atau santunan.]")
    n.p("Demikian acara halal bihalal keluarga besar [nama keluarga besar]. Mohon maaf atas segala kekurangan dalam "
        "penyelenggaraan. Sampai bertemu di halal bihalal berikutnya.\n"
        "Wassalamu'alaikum warahmatullahi wabarakatuh.")

    n.bagian(3, "Sambutan tuan rumah atau ketua panitia keluarga")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh.")
    n.p("Alhamdulillah, puji syukur kepada Allah SWT. Kita sudah melewati Ramadan dan merayakan Idul Fitri, dan hari "
        "ini keluarga besar [nama keluarga besar] bisa berkumpul lagi.")
    n.p("Yang saya hormati [nama sesepuh], para orang tua, serta seluruh keluarga yang sudah datang dari [nama kota]. "
        "Atas nama keluarga [nama tuan rumah], saya mengucapkan terima kasih sudah meluangkan waktu. Kami tahu sebagian "
        "keluarga baru saja pulang mudik dan harus menempuh perjalanan lagi untuk datang ke sini.")
    n.p("Halal bihalal ini kita adakan supaya kita bisa saling memaafkan secara langsung, berkenalan dengan anggota "
        "keluarga yang baru, dan mengenalkan anak cucu kepada saudara-saudaranya. Tahun ini keluarga kita bertambah: "
        "[sebutkan pernikahan atau kelahiran]. Kita juga mendoakan anggota keluarga yang sudah mendahului kita: [nama].")
    n.p("Kalau dalam setahun ini ada perkataan atau sikap kami yang menyakiti, kami mohon maaf lahir dan batin. "
        "Mohon maaf juga kalau tempat dan hidangannya sederhana.")
    n.p("Selamat Idul Fitri. Taqabbalallahu minna wa minkum.\n"
        "Wassalamu'alaikum warahmatullahi wabarakatuh.")

    n.bagian(4, "Sambutan sesepuh keluarga")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh.")
    n.p("Alhamdulillah, saya senang sekali bisa melihat anak, cucu, dan [cicit] berkumpul di sini. Setiap tahun "
        "keluarga kita bertambah, dan setiap tahun pula ada yang sudah tidak bersama kita lagi. Karena itu saya selalu "
        "menunggu hari seperti ini.")
    n.p("Pesan saya singkat saja. Pertama, jaga silaturahmi. Kalau ada saudara yang sedang kesulitan, bantu. Kedua, "
        "kalau ada salah paham di antara kalian, selesaikan hari ini, jangan dibawa sampai tahun depan. Ketiga, "
        "kenalkan anak-anak kalian kepada sepupu-sepupunya supaya mereka tetap saling kenal.")
    n.p("Saya pribadi mohon maaf lahir dan batin kepada semuanya.\n"
        "Wassalamu'alaikum warahmatullahi wabarakatuh.")
    n.catatan("Sambutan sesepuh paling baik diucapkan dengan kata-kata beliau sendiri. Teks ini hanya pegangan kalau beliau minta dibantu.")

    n.bagian(5, "Ikrar halal bihalal dan doa penutup")
    n.p("**Ikrar halal bihalal keluarga besar [nama keluarga besar]**", spasi=10)
    n.p("Bismillahirrahmanirrahim.\n"
        "Kami, keluarga besar [nama keluarga besar],\n"
        "dengan hati yang tulus dan ikhlas,\n"
        "di hari yang fitri ini,\n"
        "saling memaafkan segala kesalahan dan kekhilafan,\n"
        "baik yang disengaja maupun yang tidak disengaja,\n"
        "baik lewat perkataan maupun perbuatan.\n"
        "Kami berjanji untuk menjaga silaturahmi,\n"
        "saling menolong dalam kebaikan,\n"
        "dan menjaga nama baik keluarga.\n"
        "Taqabbalallahu minna wa minkum.\n"
        "Mohon maaf lahir dan batin.", spasi=14)
    n.p("**Doa penutup (bahasa Indonesia)**", spasi=6)
    n.p("Ya Allah, terimalah puasa, salat, dan amal kami selama Ramadan. Ampunilah dosa kami, dosa kedua orang tua kami, "
        "dan dosa seluruh keluarga besar kami. Ampuni dan rahmati anggota keluarga kami yang sudah mendahului kami. "
        "Jagalah silaturahmi di antara kami, satukan hati kami, dan berikan kesehatan serta rezeki yang berkah kepada "
        "kami semua. Pertemukan kami lagi dengan Ramadan dan Idul Fitri berikutnya dalam keadaan sehat dan lengkap. "
        "Rabbana atina fid-dunya hasanah, wa fil-akhirati hasanah, wa qina 'adzaban-nar. Aamiin.")
    n.catatan("Kalau ada anggota keluarga yang biasa memimpin doa dalam bahasa Arab, persilakan beliau memakai doanya sendiri.")

    n.bagian(6, "Teks undangan WhatsApp")
    n.p("**Versi lengkap**")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh.\n\n"
        "Mengharap kehadiran Bapak/Ibu/Saudara/i sekeluarga di acara\n"
        "*Halal Bihalal Keluarga Besar [nama keluarga besar]*\n\n"
        "Hari/tanggal: [hari, tanggal]\n"
        "Waktu: pukul [jam] WIB sampai selesai\n"
        "Tempat: [nama tempat]\n"
        "Lokasi: [link Google Maps]\n\n"
        "Dress code: [warna atau seragam keluarga]\n"
        "Mohon konfirmasi jumlah yang hadir ke [nama panitia] paling lambat [tanggal], untuk keperluan konsumsi.\n\n"
        "Mohon maaf lahir dan batin.\n"
        "Wassalamu'alaikum warahmatullahi wabarakatuh.\n\n"
        "Panitia: [nama] ([nomor WA])")
    n.p("**Versi singkat untuk grup keluarga**", spasi=6)
    n.p("Halal bihalal keluarga besar [nama] insyaallah [hari, tanggal], jam [jam] di [tempat]. Dress code [warna]. "
        "Yang bisa hadir tolong isi daftar di bawah ini ya, supaya konsumsinya pas:\n"
        "1. [nama] – [jumlah orang]\n2.\n3.")

    n.bagian(7, "Pembagian tugas panitia keluarga")
    n.tabel(["Tugas", "Penanggung jawab", "Catatan"], [
        ["Ketua panitia dan kontak utama", "[nama]", "Memegang anggaran dan daftar hadir"],
        ["Tempat, kursi, tenda, sound system", "[nama]", "Cek listrik untuk sound dan photobooth"],
        ["Konsumsi dan katering", "[nama]", "Hitung dari daftar hadir, tambah cadangan"],
        ["MC", "[nama]", "Pegang naskah bagian 2"],
        ["Pembaca ayat suci, doa, ikrar", "[nama]", ""],
        ["Penerima tamu dan buku tamu", "[nama]", "Catat nama keluarga dan nomor WA"],
        ["Dokumentasi dan photobooth", "[nama]", "Siapkan urutan foto di bagian 8"],
        ["Arisan, santunan, atau doorprize", "[nama]", "Opsional"],
        ["Iuran keluarga", "[nama]", "Rekap iuran per cabang keluarga"],
    ], [5.5, 4, 7.1])
    n.p("**Daftar cek H-7 sampai hari H**")
    n.daftar([
        "H-14: undangan terkirim ke semua grup keluarga",
        "H-7: rekap jumlah hadir, pesan katering",
        "H-7: kirim nama keluarga dan tanggal untuk frame foto ke vendor photobooth",
        "H-3: konfirmasi petugas: MC, pembaca ayat, ikrar, doa",
        "H-1: cetak naskah MC, siapkan kursi sesepuh di depan",
        "Hari H: siapkan area salam-salaman yang terpisah dari meja makan",
    ], cek=True)

    n.bagian(8, "Urutan foto per keluarga")
    n.p("Foto keluarga besar biasanya kacau karena semua orang berebut berfoto sekaligus. Buat urutan sebelum hari H dan "
        "minta MC memanggil per keluarga saat salam-salaman selesai.")
    n.tabel(["Urutan", "Keluarga / cabang", "Jumlah orang"], [
        ["1", "Sesepuh bersama anak-anaknya", "[ ]"],
        ["2", "Keluarga [nama anak pertama]", "[ ]"],
        ["3", "Keluarga [nama anak kedua]", "[ ]"],
        ["4", "Keluarga [nama anak ketiga]", "[ ]"],
        ["5", "Semua cucu", "[ ]"],
        ["6", "Semua menantu", "[ ]"],
        ["7", "Foto keluarga besar bersama", "[ ]"],
    ], [2, 10, 4.6])
    n.catatan("Kalau memakai photobooth dengan cetak unlimited, tiap keluarga bisa berfoto sendiri-sendiri kapan saja dan langsung membawa pulang cetakannya. "
              "Foto keluarga besar bersama tetap lebih rapi diambil fotografer di satu waktu.")
    n.simpan("naskah-halal-bihalal-keluarga-besar-tetra.docx")


# ============================================================== bukber perusahaan
def bukber_perusahaan():
    n = Naskah("Kit gratis dari Tetra Photobooth · tetraphoto.com/artikel/bukber-perusahaan-jakarta")
    n.judul_dokumen("Kit Panitia Bukber Perusahaan", "Proposal, pengumuman, teks MC, sambutan pimpinan, caption, dan daftar cek · Tetra Photobooth")
    n.p("Cara memakai kit ini:", tebal=True)
    n.daftar([
        "Ganti semua teks yang distabilo kuning, lalu hapus stabilonya.",
        "Proposal (bagian 1) untuk persetujuan anggaran ke manajemen. Ajukan sedini mungkin: venue di Jakarta untuk minggu kedua dan ketiga Ramadan cepat penuh.",
        "Semua jam di teks MC dan susunan acara memakai patokan maghrib pukul 18.00. Geser mengikuti jadwal imsakiyah di tanggal acara.",
        "Rundown lengkap dan penjelasannya ada di artikel bukber kantor di tetraphoto.com/artikel/bukber-kantor.",
    ])
    n.p("Isi kit:", tebal=True)
    n.daftar([
        "1. Proposal bukber perusahaan",
        "2. Pengumuman dan undangan internal (email dan WhatsApp)",
        "3. Teks MC",
        "4. Sambutan pimpinan",
        "5. Caption media sosial dan laporan internal",
        "6. Daftar cek panitia",
    ])

    n.bagian(1, "Proposal bukber perusahaan")
    n.p("**PROPOSAL KEGIATAN BUKA PUASA BERSAMA**\n**[NAMA PERUSAHAAN]**", spasi=12)
    n.p("**A. Latar belakang**")
    n.p("Bulan Ramadan menjadi kesempatan untuk mempererat hubungan antarkaryawan lintas divisi yang jarang bertemu "
        "dalam pekerjaan sehari-hari. [Nama perusahaan] bermaksud menyelenggarakan buka puasa bersama sebagai bentuk "
        "apresiasi kepada karyawan atas kinerja selama [periode], sekaligus [santunan kepada anak yatim / kegiatan sosial].")
    n.p("**B. Tujuan**")
    n.daftar([
        "Mempererat silaturahmi antarkaryawan dan manajemen.",
        "Memberi apresiasi kepada karyawan di bulan Ramadan.",
        "[Berbagi dengan anak yatim dari yayasan [nama yayasan].]",
        "Mendokumentasikan kegiatan untuk laporan internal dan media sosial perusahaan.",
    ])
    n.p("**C. Tema**")
    n.p("[Contoh: \"Berbagi Berkah, Satu Meja\" atau \"Ramadan Bersama [nama perusahaan]\"]")
    n.p("**D. Peserta**")
    n.p("[Jumlah] karyawan dari [divisi/cabang], [jumlah] tamu undangan, [jumlah] anak yatim dan pendamping.")
    n.p("**E. Waktu dan tempat**")
    n.p("Hari/tanggal: [hari, tanggal] (Ramadan hari ke-[ ])\nWaktu: pukul 16.30 sampai 19.45 WIB\nTempat: [nama venue], [alamat]")
    n.p("**F. Susunan acara**")
    n.tabel(["Jam", "Kegiatan", "Keterangan"], [
        ["16.30–17.15", "Registrasi", "Photobooth dibuka"],
        ["17.15–17.50", "Pembukaan, sambutan pimpinan, tausiyah singkat", ""],
        ["17.50–18.00", "Doa dan menunggu azan", ""],
        ["18.00–18.10", "Berbuka dengan takjil", ""],
        ["18.10–18.25", "Salat maghrib berjamaah", ""],
        ["18.25–19.15", "Makan besar dan ramah tamah", "[Santunan]"],
        ["19.15–19.45", "Doorprize, foto bersama, penutupan", "Sebelum isya"],
    ], [3, 8.6, 5])
    n.p("**G. Susunan panitia**")
    n.tabel(["Jabatan", "Nama", "Divisi"], [
        ["Penanggung jawab", "[nama]", "[divisi]"],
        ["Ketua panitia", "[nama]", "[divisi]"],
        ["Sekretaris dan registrasi", "[nama]", "[divisi]"],
        ["Bendahara", "[nama]", "[divisi]"],
        ["Acara (MC, tausiyah, doorprize)", "[nama]", "[divisi]"],
        ["Konsumsi dan venue", "[nama]", "[divisi]"],
        ["Dokumentasi dan photobooth", "[nama]", "[divisi]"],
    ], [6, 5.3, 5.3])
    n.p("**H. Rencana anggaran**")
    n.tabel(["Pos", "Perhitungan", "Jumlah (Rp)"], [
        ["Paket buka puasa venue", "[jumlah peserta] × [harga per orang]", "[ ]"],
        ["Sewa ruang / minimum charge", "", "[ ]"],
        ["Sound system dan dekorasi", "", "[ ]"],
        ["Penceramah", "", "[ ]"],
        ["Photobooth dan dokumentasi", "[durasi] jam", "[ ]"],
        ["Doorprize", "[jumlah hadiah]", "[ ]"],
        ["Santunan", "[jumlah anak] × [nominal]", "[ ]"],
        ["Transport dan lain-lain", "", "[ ]"],
        ["**Total**", "", "**[ ]**"],
    ], [6, 6.3, 4.3])
    n.p("**I. Penutup**")
    n.p("Demikian proposal ini kami sampaikan. Atas perhatian dan persetujuan Bapak/Ibu, kami ucapkan terima kasih.")
    n.p("[Kota], [tanggal]\n\nKetua panitia,\n\n\n[nama]\n\nMengetahui,\n\n\n[nama pimpinan]\n[jabatan]")

    n.bagian(2, "Pengumuman dan undangan internal")
    n.p("**Email**")
    n.p("Subjek: Undangan Buka Puasa Bersama [nama perusahaan], [hari, tanggal]")
    n.p("Yth. Seluruh karyawan [nama perusahaan],\n\n"
        "Dalam rangka bulan Ramadan, manajemen mengundang Bapak/Ibu untuk hadir di acara buka puasa bersama:\n\n"
        "Hari/tanggal: [hari, tanggal]\n"
        "Waktu: registrasi mulai pukul 16.30 WIB\n"
        "Tempat: [nama venue], [alamat] ([link Google Maps])\n"
        "Dress code: [busana muslim / batik / warna]\n\n"
        "Karyawan diizinkan meninggalkan kantor pukul [jam] untuk menghindari kemacetan menjelang berbuka. "
        "[Transportasi bersama berangkat dari lobi pukul [jam].]\n\n"
        "Mohon konfirmasi kehadiran melalui [link formulir] paling lambat [tanggal].\n\n"
        "Terima kasih,\nPanitia Buka Puasa Bersama [nama perusahaan]")
    n.p("**Pengingat WhatsApp H-1**", spasi=6)
    n.p("Pengingat: besok [hari] bukber [nama perusahaan] di [venue]. Registrasi mulai 16.30, acara inti 17.15. "
        "Berangkat lebih awal ya, jalan menjelang maghrib biasanya padat. Sampai ketemu!")

    n.bagian(3, "Teks MC")
    n.p("**Pembukaan (17.15)**")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh. Selamat sore, Bapak dan Ibu sekalian.\n"
        "Alhamdulillah, kita masih diberi kesempatan untuk menjalankan ibadah puasa dan sore ini berkumpul di acara buka "
        "puasa bersama [nama perusahaan]. Yang kami hormati [nama dan jabatan pimpinan], jajaran manajemen, rekan-rekan "
        "karyawan, [anak-anak dari yayasan [nama] beserta pengurus], dan seluruh tamu undangan.")
    n.p("Acara sore ini: sambutan pimpinan, tausiyah singkat, doa, berbuka, salat maghrib berjamaah, makan malam, lalu "
        "doorprize dan foto bersama. Kami usahakan acara selesai sebelum isya supaya Bapak dan Ibu bisa tarawih di "
        "tempat masing-masing.")
    n.p("**Sambutan pimpinan**")
    n.p("Acara pertama, sambutan dari [jabatan], Bapak/Ibu [nama]. Kepada Bapak/Ibu, kami persilakan.")
    n.p("**Tausiyah**")
    n.p("Terima kasih, Bapak/Ibu [nama]. Sambil menunggu waktu berbuka, kita dengarkan tausiyah singkat dari [nama ustaz]. Kami persilakan.")
    n.p("**Doa menjelang berbuka (17.50)**")
    n.p("Waktu berbuka tinggal beberapa menit lagi. Doa akan dipimpin oleh [nama]. Setelah azan, silakan berbuka dengan "
        "takjil yang sudah tersedia di meja.")
    n.p("**Setelah berbuka (18.10)**")
    n.p("Alhamdulillah, selamat berbuka puasa. Salat maghrib berjamaah akan dimulai lima menit lagi di [lokasi musala], "
        "diimami oleh [nama]. Setelah salat, hidangan utama sudah siap.")
    n.p("**Makan dan ramah tamah (18.25)**")
    n.p("Silakan menikmati makan malam. Untuk foto, photobooth sudah dibuka di [lokasi]. Cetakannya langsung jadi dan "
        "boleh dibawa pulang. Silakan bergantian per divisi. [Setelah ini ada penyerahan santunan.]")
    n.p("**Doorprize dan penutup (19.15)**")
    n.p("Kita masuk ke sesi yang ditunggu: doorprize. Nomor diundi dari kartu registrasi, jadi pastikan kartunya masih "
        "dipegang. [Undian.]")
    n.p("Sebelum pulang, kita foto bersama seluruh peserta di [lokasi]. Terima kasih atas kehadiran Bapak dan Ibu. "
        "Mohon maaf atas segala kekurangan. Selamat melanjutkan ibadah, hati-hati di jalan.\n"
        "Wassalamu'alaikum warahmatullahi wabarakatuh.")

    n.bagian(4, "Sambutan pimpinan")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh.\nSelamat sore, Bapak dan Ibu sekalian.")
    n.p("Alhamdulillah, kita sudah sampai di hari ke-[ ] Ramadan. Terima kasih sudah menyempatkan datang ke sini setelah "
        "seharian bekerja sambil berpuasa, apalagi dengan lalu lintas Jakarta menjelang maghrib.")
    n.p("Sepanjang [periode], tim kita [satu atau dua capaian nyata, misalnya: membuka cabang baru, menyelesaikan proyek "
        "X]. Itu hasil kerja semua divisi, termasuk yang jarang terlihat. Sore ini saya ingin mengucapkan terima kasih "
        "secara langsung.")
    n.p("[Sore ini kita juga ditemani adik-adik dari [nama yayasan]. Terima kasih kepada pengurus yang sudah mengantar "
        "mereka.]")
    n.p("Saya tidak ingin berlama-lama, karena waktu berbuka sudah dekat. Selamat menunaikan ibadah puasa. Atas nama "
        "manajemen, kami mohon maaf kalau ada kebijakan atau sikap yang kurang berkenan.\n"
        "Wassalamu'alaikum warahmatullahi wabarakatuh.")

    n.bagian(5, "Caption media sosial dan laporan internal")
    n.p("**Caption Instagram / LinkedIn**")
    n.p("1. Satu meja, satu waktu berbuka. Terima kasih seluruh tim [nama perusahaan] yang sore ini berkumpul di buka "
        "puasa bersama. Selamat menjalankan ibadah puasa. #[hashtagperusahaan]")
    n.p("2. Ramadan di [nama perusahaan] tahun ini kami tutup dengan buka puasa bersama [dan berbagi dengan adik-adik "
        "dari [nama yayasan]]. Terima kasih untuk kerja kerasnya, tim!")
    n.p("3. Dari registrasi sampai doorprize: rangkuman bukber [nama perusahaan] di [venue]. Geser untuk melihat "
        "foto per divisi.")
    n.p("**Paragraf laporan internal**", spasi=6)
    n.p("Buka puasa bersama [nama perusahaan] diselenggarakan pada [hari, tanggal] di [venue] dan dihadiri [jumlah] "
        "karyawan [serta [jumlah] anak dari [nama yayasan]]. Rangkaian acara meliputi sambutan [jabatan], tausiyah oleh "
        "[nama], berbuka dan salat maghrib berjamaah, makan malam, [santunan,] dan doorprize. Dokumentasi lengkap "
        "tersedia di [link galeri].")

    n.bagian(6, "Daftar cek panitia")
    n.daftar([
        "Proposal disetujui dan anggaran turun",
        "Venue dikunci: ruang privat, musala atau ruang salat yang cukup, parkir, akses lift",
        "Menu: takjil tersaji di meja sebelum azan, makan besar siap setelah maghrib",
        "Izin pulang lebih awal untuk karyawan disetujui HR",
        "Undangan internal terkirim dan formulir konfirmasi dibuka",
        "Penceramah, imam, MC, dan pembaca doa dikonfirmasi",
        "Vendor photobooth: tanggal dikunci, logo dan tema frame dikirim, rundown dikirim (jeda salat)",
        "Santunan: koordinasi dengan yayasan, izin memotret anak-anak ditanyakan ke pengurus",
        "Doorprize dibeli dan nomor registrasi dicetak",
        "Hari H: cek sound, kursi pimpinan, meja registrasi, takjil, area salat",
    ], cek=True)
    n.simpan("kit-bukber-perusahaan-tetra.docx")


# ============================================================== halal bihalal perusahaan
TEMA_HBH = [
    "Kembali Fitri, Kembali Berkarya",
    "Saling Memaafkan, Satu Tujuan",
    "Merajut Silaturahmi, Menguatkan Sinergi",
    "Bersih Hati, Kuat Bersama",
    "Fitri Bersama [nama perusahaan]",
    "Satu Keluarga, Satu Langkah",
    "Silaturahmi Hari Ini, Kolaborasi Esok Hari",
    "Memaafkan untuk Melangkah Lebih Jauh",
]


def halal_bihalal_perusahaan():
    n = Naskah("Kit gratis dari Tetra Photobooth · tetraphoto.com/artikel/halal-bihalal-perusahaan-jakarta")
    n.judul_dokumen("Kit Panitia Halal Bihalal Perusahaan", "Proposal, undangan, teks MC, sambutan direksi, ikrar, doa, tema, caption, dan daftar cek · Tetra Photobooth")
    n.p("Cara memakai kit ini:", tebal=True)
    n.daftar([
        "Ganti semua teks yang distabilo kuning, lalu hapus stabilonya.",
        "Contoh jam memakai acara pukul 09.00 sampai 12.00 di hari kerja. Geser sesuai jadwal kantor.",
        "Ajukan proposal (bagian 1) sebelum Ramadan selesai: venue dan vendor di pekan-pekan awal Syawal cepat penuh.",
        "Susunan acara dan penjelasannya ada juga di tetraphoto.com/artikel/halal-bihalal-kantor.",
    ])
    n.p("Isi kit:", tebal=True)
    n.daftar([
        "1. Proposal halal bihalal perusahaan",
        "2. Undangan internal (email dan WhatsApp)",
        "3. Teks MC",
        "4. Sambutan direksi",
        "5. Ikrar halal bihalal perusahaan dan doa",
        "6. Pilihan tema",
        "7. Caption media sosial dan laporan internal",
        "8. Daftar cek panitia",
    ])

    n.bagian(1, "Proposal halal bihalal perusahaan")
    n.p("**PROPOSAL KEGIATAN HALAL BIHALAL**\n**[NAMA PERUSAHAAN]**", spasi=12)
    n.p("**A. Latar belakang**")
    n.p("Setelah libur Idul Fitri dan cuti bersama, karyawan kembali bekerja dari berbagai kota. [Nama perusahaan] "
        "bermaksud mengadakan halal bihalal sebagai sarana saling memaafkan antara manajemen dan karyawan, mempererat "
        "hubungan lintas divisi, dan membuka kembali semangat kerja setelah libur panjang.")
    n.p("**B. Tujuan**")
    n.daftar([
        "Saling memaafkan antara manajemen dan seluruh karyawan.",
        "Mempererat silaturahmi lintas divisi dan cabang.",
        "Menyampaikan arah kerja perusahaan untuk sisa tahun ini.",
        "Mendokumentasikan kegiatan untuk laporan internal dan media sosial.",
    ])
    n.p("**C. Tema**")
    n.p("[Pilih dari bagian 6, misalnya \"Kembali Fitri, Kembali Berkarya\"]")
    n.p("**D. Peserta**")
    n.p("[Jumlah] karyawan dari [divisi/cabang], [jumlah] direksi dan komisaris, [jumlah] tamu undangan.")
    n.p("**E. Waktu dan tempat**")
    n.p("Hari/tanggal: [hari, tanggal]\nWaktu: pukul 09.00 sampai 12.00 WIB\nTempat: [nama venue / aula kantor], [alamat]")
    n.p("**F. Susunan acara**")
    n.tabel(["Jam", "Kegiatan", "Keterangan"], [
        ["08.30–09.00", "Registrasi", "Photobooth dibuka"],
        ["09.00–09.15", "Pembukaan dan pembacaan ayat suci Al-Qur'an", ""],
        ["09.15–09.35", "Sambutan direksi", ""],
        ["09.35–10.05", "Hikmah halal bihalal", "Penceramah"],
        ["10.05–10.10", "Ikrar halal bihalal", "Perwakilan karyawan"],
        ["10.10–10.50", "Salam-salaman", "Direksi berjajar, karyawan per divisi"],
        ["10.50–11.00", "Doa dan foto bersama direksi", ""],
        ["11.00–12.00", "Ramah tamah, makan siang, doorprize", "Jam ramai photobooth"],
    ], [3, 8.6, 5])
    n.p("**G. Susunan panitia**")
    n.tabel(["Jabatan", "Nama", "Divisi"], [
        ["Penanggung jawab", "[nama]", "[divisi]"],
        ["Ketua panitia", "[nama]", "[divisi]"],
        ["Sekretaris dan registrasi", "[nama]", "[divisi]"],
        ["Bendahara", "[nama]", "[divisi]"],
        ["Acara (MC, penceramah, ikrar, doorprize)", "[nama]", "[divisi]"],
        ["Konsumsi dan venue", "[nama]", "[divisi]"],
        ["Dokumentasi dan photobooth", "[nama]", "[divisi]"],
    ], [6, 5.3, 5.3])
    n.p("**H. Rencana anggaran**")
    n.tabel(["Pos", "Perhitungan", "Jumlah (Rp)"], [
        ["Katering atau paket venue", "[jumlah peserta] × [harga per orang]", "[ ]"],
        ["Sewa ruang / minimum charge", "", "[ ]"],
        ["Sound system, panggung, dekorasi", "", "[ ]"],
        ["Penceramah", "", "[ ]"],
        ["Photobooth dan dokumentasi", "[durasi] jam", "[ ]"],
        ["Doorprize", "[jumlah hadiah]", "[ ]"],
        ["Transport dan lain-lain", "", "[ ]"],
        ["**Total**", "", "**[ ]**"],
    ], [6, 6.3, 4.3])
    n.p("**I. Penutup**")
    n.p("Demikian proposal ini kami sampaikan. Atas perhatian dan persetujuan Bapak/Ibu, kami ucapkan terima kasih.")
    n.p("[Kota], [tanggal]\n\nKetua panitia,\n\n\n[nama]\n\nMengetahui,\n\n\n[nama direksi]\n[jabatan]")

    n.bagian(2, "Undangan internal")
    n.p("**Email**")
    n.p("Subjek: Undangan Halal Bihalal [nama perusahaan], [hari, tanggal]")
    n.p("Yth. Seluruh karyawan [nama perusahaan],\n\n"
        "Dalam rangka Idul Fitri, manajemen mengundang Bapak/Ibu untuk hadir di acara halal bihalal:\n\n"
        "Hari/tanggal: [hari, tanggal]\n"
        "Waktu: registrasi mulai pukul 08.30 WIB\n"
        "Tempat: [nama venue], [alamat] ([link Google Maps])\n"
        "Dress code: [busana muslim / batik / warna]\n\n"
        "Karyawan cabang [nama cabang] dapat mengikuti secara daring melalui [tautan rapat].\n"
        "Mohon konfirmasi kehadiran melalui [link formulir] paling lambat [tanggal].\n\n"
        "Mohon maaf lahir dan batin.\nPanitia Halal Bihalal [nama perusahaan]")
    n.p("**Pengingat WhatsApp H-1**", spasi=6)
    n.p("Pengingat: besok [hari] halal bihalal [nama perusahaan] di [venue]. Registrasi mulai 08.30, dress code [warna]. "
        "Sampai ketemu, mohon maaf lahir dan batin!")

    n.bagian(3, "Teks MC")
    n.p("**Pembukaan**")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh. Selamat pagi, Bapak dan Ibu sekalian.\n"
        "Alhamdulillah, setelah libur Idul Fitri kita bisa berkumpul lagi dalam keadaan sehat di acara halal bihalal "
        "[nama perusahaan] dengan tema \"[tema]\". Yang kami hormati jajaran direksi, [nama dan jabatan], para kepala "
        "divisi, rekan-rekan karyawan, dan tamu undangan.")
    n.p("Acara kita pagi ini: pembacaan ayat suci, sambutan direksi, hikmah halal bihalal, ikrar, salam-salaman, doa, "
        "foto bersama, lalu makan siang dan doorprize. Photobooth sudah dibuka di [lokasi]; cetakannya langsung jadi "
        "dan boleh dibawa pulang.")
    n.p("**Pembacaan ayat suci**")
    n.p("Untuk membuka acara, kita dengarkan pembacaan ayat suci Al-Qur'an oleh [nama]. Kami persilakan.")
    n.p("**Sambutan direksi**")
    n.p("Acara berikutnya, sambutan dari [jabatan], Bapak/Ibu [nama]. Kami persilakan.")
    n.p("**Hikmah halal bihalal**")
    n.p("Terima kasih, Bapak/Ibu [nama]. Selanjutnya hikmah halal bihalal oleh [nama penceramah]. Kami persilakan.")
    n.p("**Ikrar**")
    n.p("Kita masuk ke inti acara. Ikrar halal bihalal akan dibacakan oleh [nama], perwakilan karyawan. Mohon seluruh "
        "hadirin berdiri dan menirukan kalimat demi kalimat.")
    n.p("**Salam-salaman**")
    n.p("Mari kita saling bermaaf-maafan. Jajaran direksi kami persilakan berdiri berjajar di [lokasi]. Karyawan bergerak "
        "satu arah per divisi, dimulai dari [divisi pertama], lalu [divisi berikutnya]. Setelah bersalaman dengan direksi, "
        "silakan langsung menuju area ramah tamah.")
    n.p("**Doa dan foto bersama**")
    n.p("Doa akan dipimpin oleh [nama]. Setelah itu kita foto bersama direksi per divisi di [lokasi], dipanggil satu per satu.")
    n.p("**Ramah tamah dan penutup**")
    n.p("Silakan menikmati hidangan. Doorprize akan diundi pukul [jam], jadi kartu registrasinya disimpan baik-baik. "
        "[Undian.] Terima kasih atas kehadiran Bapak dan Ibu. Mohon maaf atas segala kekurangan. Selamat kembali bekerja.\n"
        "Wassalamu'alaikum warahmatullahi wabarakatuh.")

    n.bagian(4, "Sambutan direksi")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh.\nSelamat pagi, Bapak dan Ibu sekalian.")
    n.p("Alhamdulillah, kita sudah melewati Ramadan dan merayakan Idul Fitri. Selamat datang kembali, terutama untuk "
        "rekan-rekan yang baru pulang dari kampung halaman.")
    n.p("Halal bihalal ini kesempatan kita untuk saling memaafkan. Dalam setahun bekerja bersama, tentu ada keputusan, "
        "target, atau sikap kami yang memberatkan. Atas nama direksi, saya mohon maaf lahir dan batin.")
    n.p("Sepanjang [periode], kita [satu atau dua capaian nyata]. Untuk sisa tahun ini, fokus kita adalah [satu atau dua "
        "prioritas]. Saya percaya kita bisa mencapainya kalau semua divisi tetap saling mendukung seperti selama ini.")
    n.p("Terima kasih kepada panitia yang sudah menyiapkan acara ini. Selamat Idul Fitri, taqabbalallahu minna wa minkum.\n"
        "Wassalamu'alaikum warahmatullahi wabarakatuh.")

    n.bagian(5, "Ikrar halal bihalal perusahaan dan doa")
    n.p("**Ikrar halal bihalal keluarga besar [nama perusahaan]**", spasi=10)
    n.p("Bismillahirrahmanirrahim.\n"
        "Kami, keluarga besar [nama perusahaan],\n"
        "di hari yang fitri ini,\n"
        "dengan tulus dan ikhlas saling memaafkan\n"
        "segala kesalahan dan kekhilafan,\n"
        "baik dalam perkataan, perbuatan, maupun pekerjaan.\n"
        "Kami berjanji untuk menjaga silaturahmi,\n"
        "bekerja dengan jujur dan bertanggung jawab,\n"
        "saling mendukung antardivisi,\n"
        "dan menjaga nama baik perusahaan.\n"
        "Taqabbalallahu minna wa minkum.\n"
        "Mohon maaf lahir dan batin.", spasi=14)
    n.p("**Doa (bahasa Indonesia)**", spasi=6)
    n.p("Ya Allah, terimalah puasa dan amal kami selama Ramadan. Ampunilah dosa kami dan dosa kedua orang tua kami. "
        "Bersihkan hati kami dari prasangka dan dendam, satukan kami dalam kebaikan, dan jadikan pekerjaan kami bernilai "
        "ibadah. Berikan kesehatan, keselamatan, dan rezeki yang berkah kepada seluruh keluarga besar [nama perusahaan]. "
        "Rabbana atina fid-dunya hasanah, wa fil-akhirati hasanah, wa qina 'adzaban-nar. Aamiin.")

    n.bagian(6, "Pilihan tema")
    n.daftar(TEMA_HBH)
    n.catatan("Tema dipakai di undangan, backdrop, dan frame foto. Pilih yang pendek supaya terbaca di cetakan foto.")

    n.bagian(7, "Caption media sosial dan laporan internal")
    n.p("1. Kembali fitri, kembali berkarya. Terima kasih seluruh keluarga besar [nama perusahaan] yang hadir di halal bihalal hari ini. Mohon maaf lahir dan batin.")
    n.p("2. Satu barisan salam-salaman, dari direksi sampai tim lapangan. Selamat Idul Fitri dari kami semua di [nama perusahaan].")
    n.p("3. Rangkuman halal bihalal [nama perusahaan]: ikrar, salam-salaman, dan foto per divisi. Geser untuk menemukan timmu.")
    n.p("**Paragraf laporan internal**", spasi=6)
    n.p("Halal bihalal [nama perusahaan] diselenggarakan pada [hari, tanggal] di [venue] dan dihadiri [jumlah] karyawan. "
        "Rangkaian acara meliputi sambutan [jabatan], hikmah halal bihalal oleh [nama], ikrar yang dibacakan [nama], "
        "salam-salaman, makan siang, dan doorprize. Dokumentasi lengkap tersedia di [link galeri].")

    n.bagian(8, "Daftar cek panitia")
    n.daftar([
        "Proposal disetujui sebelum libur Lebaran",
        "Venue dikunci: kapasitas, ruang salat, parkir atau akses transportasi umum, lift",
        "Undangan internal terkirim setelah cuti bersama selesai, formulir konfirmasi dibuka",
        "Penceramah, MC, pembaca ayat, pembaca ikrar, dan pemimpin doa dikonfirmasi",
        "Vendor photobooth: tanggal dikunci, logo dan tema frame dikirim, urutan foto per divisi disiapkan",
        "Area salam-salaman terpisah dari meja makan",
        "Daftar urutan divisi untuk salam-salaman dan foto bersama direksi",
        "Doorprize dibeli dan nomor registrasi dicetak",
        "Tautan daring untuk karyawan cabang (kalau ada)",
    ], cek=True)
    n.simpan("kit-halal-bihalal-perusahaan-tetra.docx")


# ============================================================== halal bihalal sekolah
def halal_bihalal_sekolah():
    n = Naskah("Naskah gratis dari Tetra Photobooth · tetraphoto.com/artikel/halal-bihalal-sekolah")
    n.judul_dokumen("Naskah Halal Bihalal Sekolah",
                    "Susunan acara, teks MC, sambutan kepala sekolah, ikrar siswa kepada guru, doa, surat pemberitahuan, berita, dan daftar cek · Tetra Photobooth")
    n.p("Cara memakai naskah ini:", tebal=True)
    n.daftar([
        "Ganti semua teks yang distabilo kuning, lalu hapus stabilonya.",
        "Contoh jam memakai acara pagi pukul 07.30 sampai 10.30 di hari sekolah. Geser sesuai jadwal sekolah.",
        "Untuk TK dan SD kelas rendah, pakai susunan singkat dan ikrar versi anak (bagian 4).",
        "Penjelasan tiap bagian ada di tetraphoto.com/artikel/halal-bihalal-sekolah.",
    ])
    n.p("Isi naskah:", tebal=True)
    n.daftar([
        "1. Susunan acara (SD/SMP/SMA dan versi singkat TK)",
        "2. Teks MC",
        "3. Sambutan kepala sekolah",
        "4. Ikrar siswa kepada guru (versi SMP/SMA dan versi anak) dan doa",
        "5. Surat pemberitahuan untuk orang tua",
        "6. Berita sekolah dan caption media sosial",
        "7. Daftar cek panitia",
    ])

    n.bagian(1, "Susunan acara")
    n.p("**SD, SMP, SMA**")
    n.tabel(["Jam", "Kegiatan", "Petugas"], [
        ["07.30–07.45", "Siswa berbaris per kelas di lapangan atau aula", "Wali kelas"],
        ["07.45–07.55", "Pembukaan dan pembacaan ayat suci Al-Qur'an", "MC, siswa"],
        ["07.55–08.10", "Sambutan kepala sekolah", "Kepala sekolah"],
        ["08.10–08.15", "Sambutan ketua komite (kalau hadir)", "Ketua komite"],
        ["08.15–08.35", "Hikmah halal bihalal", "Guru agama / penceramah"],
        ["08.35–08.40", "Ikrar siswa kepada guru", "Perwakilan OSIS"],
        ["08.40–09.30", "Salam-salaman per kelas", "Guru berjajar"],
        ["09.30–09.40", "Doa penutup", "Guru agama"],
        ["09.40–10.30", "Makan bersama di kelas dan foto per kelas", "Wali kelas"],
    ], [3, 8.6, 5])
    n.p("**Versi singkat TK dan SD kelas rendah (sekitar satu jam)**")
    n.tabel(["Jam", "Kegiatan"], [
        ["08.00–08.10", "Pembukaan, salam, dan bernyanyi bersama"],
        ["08.10–08.20", "Cerita singkat tentang saling memaafkan"],
        ["08.20–08.25", "Ikrar versi anak, ditirukan bersama"],
        ["08.25–08.45", "Salam-salaman dengan guru dan teman"],
        ["08.45–09.00", "Makan kue Lebaran bersama dan foto kelas"],
    ], [3, 13.6])

    n.bagian(2, "Teks MC")
    n.p("**Pembukaan**")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh. Selamat pagi, Bapak dan Ibu guru, dan teman-teman semua.\n"
        "Alhamdulillah, setelah libur Idul Fitri kita bisa kembali ke sekolah dalam keadaan sehat. Pagi ini kita "
        "mengadakan halal bihalal keluarga besar [nama sekolah]. Yang kami hormati Bapak/Ibu kepala sekolah, "
        "[nama], Bapak/Ibu ketua komite, Bapak dan Ibu guru serta staf, dan teman-teman siswa yang kami banggakan.")
    n.p("Acara kita pagi ini: pembacaan ayat suci, sambutan kepala sekolah, sambutan ketua komite, hikmah halal "
        "bihalal, ikrar, salam-salaman, doa, lalu makan bersama dan foto per kelas.")
    n.p("**Pembacaan ayat suci**")
    n.p("Untuk membuka acara, kita dengarkan pembacaan ayat suci Al-Qur'an oleh [nama siswa], dari kelas [kelas]. Kami persilakan.")
    n.p("**Sambutan**")
    n.p("Acara berikutnya, sambutan dari kepala [nama sekolah], Bapak/Ibu [nama]. Kami persilakan.")
    n.p("Terima kasih, Bapak/Ibu. Selanjutnya sambutan dari ketua komite sekolah, Bapak/Ibu [nama]. Kami persilakan.")
    n.p("**Hikmah halal bihalal**")
    n.p("Selanjutnya hikmah halal bihalal yang akan disampaikan oleh [nama guru agama / penceramah]. Kami persilakan.")
    n.p("**Ikrar**")
    n.p("Kita masuk ke acara inti. Ikrar siswa kepada guru akan dibacakan oleh [nama], ketua OSIS. Teman-teman semua, "
        "mohon berdiri dan tirukan kalimat demi kalimat.")
    n.p("**Salam-salaman**")
    n.p("Bapak dan Ibu guru kami persilakan berdiri berjajar di [lokasi]. Teman-teman bergerak per kelas, dimulai dari "
        "kelas [kelas pertama], dipimpin wali kelas masing-masing. Setelah bersalaman, langsung kembali ke kelas.")
    n.p("**Doa dan penutup**")
    n.p("Doa penutup akan dipimpin oleh [nama]. [Doa.] Demikian acara halal bihalal pagi ini. Silakan kembali ke kelas "
        "masing-masing untuk makan bersama dan foto kelas. Mohon maaf atas segala kekurangan.\n"
        "Wassalamu'alaikum warahmatullahi wabarakatuh.")

    n.bagian(3, "Sambutan kepala sekolah")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh.\nSelamat pagi, Bapak dan Ibu guru, staf, dan anak-anakku sekalian.")
    n.p("Alhamdulillah, kita sudah menyelesaikan puasa Ramadan dan merayakan Idul Fitri. Selamat datang kembali di "
        "sekolah. Ibu/Bapak senang melihat kalian sehat dan bersemangat lagi pagi ini.")
    n.p("Halal bihalal adalah waktu kita untuk saling memaafkan. Dalam satu tahun belajar bersama, tentu ada guru yang "
        "pernah terlalu keras, ada siswa yang pernah membantah atau lupa tugas, dan ada teman yang pernah saling "
        "menyakiti. Pagi ini semuanya kita maafkan. Atas nama seluruh guru dan staf, Ibu/Bapak mohon maaf lahir dan batin.")
    n.p("Setelah libur ini, [satu atau dua agenda nyata, misalnya: kelas enam, sembilan, dan dua belas segera menghadapi "
        "ujian akhir]. Mari kita mulai lagi dengan hati yang bersih dan semangat belajar yang baru.")
    n.p("Terima kasih kepada panitia, OSIS, dan orang tua yang sudah membantu acara ini. Taqabbalallahu minna wa minkum.\n"
        "Wassalamu'alaikum warahmatullahi wabarakatuh.")
    n.catatan("Panjang ideal tiga sampai lima menit. Siswa berdiri di lapangan, jadi sambutan yang singkat lebih didengar.")

    n.bagian(4, "Ikrar siswa kepada guru dan doa")
    n.p("**Ikrar siswa [nama sekolah] (SMP/SMA)**", spasi=10)
    n.p("Bismillahirrahmanirrahim.\n"
        "Kami, siswa-siswi [nama sekolah],\n"
        "di hari yang fitri ini,\n"
        "dengan tulus memohon maaf kepada Bapak dan Ibu guru serta staf\n"
        "atas segala kesalahan kami,\n"
        "baik dalam perkataan, sikap, maupun perbuatan.\n"
        "Kami juga saling memaafkan sesama teman.\n"
        "Kami berjanji untuk menghormati guru,\n"
        "belajar dengan sungguh-sungguh,\n"
        "menjaga persahabatan,\n"
        "dan menjaga nama baik sekolah.\n"
        "Taqabbalallahu minna wa minkum.\n"
        "Mohon maaf lahir dan batin.", spasi=14)
    n.p("**Ikrar versi anak (TK dan SD kelas rendah)**", spasi=10)
    n.p("Bismillah.\n"
        "Bu Guru, Pak Guru,\n"
        "kami minta maaf kalau nakal dan tidak mendengar.\n"
        "Teman-teman, kami juga minta maaf.\n"
        "Kami mau jadi anak baik,\n"
        "rajin belajar, dan saling menyayangi.\n"
        "Mohon maaf lahir dan batin.", spasi=14)
    n.p("**Doa penutup (bahasa Indonesia)**", spasi=6)
    n.p("Ya Allah, terimalah puasa dan amal kami selama Ramadan. Ampunilah dosa kami, dosa guru-guru kami, dan dosa "
        "kedua orang tua kami. Bersihkan hati kami dari rasa kesal dan dendam, jadikan ilmu yang kami pelajari bermanfaat, "
        "dan lindungilah seluruh keluarga besar [nama sekolah]. Rabbana atina fid-dunya hasanah, wa fil-akhirati hasanah, "
        "wa qina 'adzaban-nar. Aamiin.")

    n.bagian(5, "Surat pemberitahuan untuk orang tua")
    n.p("Yth. Bapak/Ibu orang tua/wali siswa [nama sekolah],\n\n"
        "Dalam rangka Idul Fitri, sekolah mengadakan halal bihalal keluarga besar [nama sekolah] pada:\n\n"
        "Hari/tanggal: [hari, tanggal]\n"
        "Waktu: pukul 07.30 sampai [jam pulang] WIB\n"
        "Tempat: [lapangan / aula sekolah]\n"
        "Pakaian: [baju muslim / seragam / bebas rapi]\n"
        "Membawa: [makanan untuk dimakan bersama di kelas, misalnya kue Lebaran atau nasi kotak]\n\n"
        "Siswa pulang pukul [jam], lebih awal dari biasanya. [Orang tua dipersilakan hadir / Kegiatan khusus siswa, guru, dan staf.]\n\n"
        "Atas perhatian Bapak/Ibu, kami ucapkan terima kasih. Mohon maaf lahir dan batin.\n\n"
        "[Kota], [tanggal]\nKepala [nama sekolah],\n\n\n[nama]")

    n.bagian(6, "Berita sekolah dan caption media sosial")
    n.p("**Berita untuk situs atau buletin sekolah**")
    n.p("[Nama sekolah] mengadakan halal bihalal pada [hari, tanggal] di [lokasi]. Acara diikuti [jumlah] siswa, "
        "[jumlah] guru dan staf, [serta komite sekolah]. Dalam sambutannya, kepala sekolah [nama] mengajak seluruh warga "
        "sekolah memulai kembali kegiatan belajar dengan hati yang bersih. Ikrar dibacakan oleh ketua OSIS, [nama], "
        "dilanjutkan salam-salaman per kelas, makan bersama, dan foto kelas.")
    n.p("**Caption**", spasi=6)
    n.p("1. Kembali ke sekolah, kembali fitri. Mohon maaf lahir dan batin dari keluarga besar [nama sekolah].")
    n.p("2. Satu barisan panjang salam-salaman, dari kelas [kelas terendah] sampai kelas [kelas tertinggi]. Selamat Idul Fitri.")
    n.p("3. Foto kelas edisi halal bihalal. Geser untuk menemukan kelasmu.")

    n.bagian(7, "Daftar cek panitia")
    n.daftar([
        "Tanggal disepakati rapat guru sebelum libur Lebaran",
        "Surat pemberitahuan dibagikan ke orang tua sebelum libur atau di hari pertama masuk",
        "Petugas dikonfirmasi: MC, pembaca ayat, pembaca ikrar, penceramah, pemimpin doa",
        "Sound system dan mikrofon dicoba sehari sebelumnya",
        "Urutan kelas untuk salam-salaman dibagikan ke wali kelas",
        "Tenda atau tempat teduh kalau acara di lapangan",
        "Makanan per kelas dikoordinasi wali kelas dan paguyuban orang tua",
        "Jadwal foto per kelas (dan photobooth kalau ada) dibagikan",
        "Petugas dokumentasi untuk berita sekolah",
    ], cek=True)
    n.simpan("naskah-halal-bihalal-sekolah-tetra.docx")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    halal_bihalal()
    bukber_perusahaan()
    halal_bihalal_perusahaan()
    halal_bihalal_sekolah()
    print("ok", sorted(p.name for p in OUT.glob("*.docx")))
