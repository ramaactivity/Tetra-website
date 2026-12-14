"""Bangun public/unduh/template-teks-undangan-pernikahan-tetra.docx (artikel undangan-pernikahan).

Jalankan: ~/.local/bin/uv run --with python-docx python scripts/buat-template-undangan-docx.py
Isi template = sumber kebenarannya; ubah di sini lalu jalankan ulang, jangan edit .docx langsung.
Teks [dalam kurung siku] otomatis diberi stabilo kuning = bagian yang diganti pengguna.
"""
import re
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK, WD_COLOR_INDEX
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

OUT = Path(__file__).resolve().parent.parent / "public" / "unduh" / "template-teks-undangan-pernikahan-tetra.docx"
FONT = "Arial"  # ada di Windows, Mac, dan Google Docs; Calibri tidak ada di Mac tanpa Office
EMAS = RGBColor(0x8A, 0x6D, 0x3B)
ABU = RGBColor(0x6B, 0x63, 0x58)
KAKI = "Template gratis dari Tetra Photobooth · tetraphoto.com/artikel/undangan-pernikahan"

AYAT_ARRUM = "وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةً ۗاِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ"
ARTI_ARRUM = (
    "“Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu "
    "dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa "
    "cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda "
    "(kebesaran Allah) bagi kaum yang berpikir.” (QS Ar-Rum: 21, terjemahan Kemenag)"
)
MATIUS = (
    "“Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan "
    "Allah, tidak boleh diceraikan manusia.” (Matius 19:6)"
)

doc = Document()
gaya = doc.styles["Normal"]
gaya.font.name = FONT
gaya.font.size = Pt(11.5)
gaya.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
gaya.paragraph_format.space_after = Pt(6)
gaya.paragraph_format.line_spacing = 1.25
for s in doc.sections:
    s.page_width, s.page_height = Cm(21), Cm(29.7)
    s.left_margin = s.right_margin = Cm(2.2)
    s.top_margin = s.bottom_margin = Cm(2)
    kaki = s.footer.paragraphs[0]
    kaki.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = kaki.add_run(KAKI)
    r.font.size, r.font.color.rgb = Pt(8.5), ABU


def p(teks="", rata="center", tebal=False, ukuran=None, warna=None, miring=False, spasi=None):
    """Satu paragraf. **tebal** di dalam teks ikut ditebalkan, [isian] diberi stabilo kuning."""
    par = doc.add_paragraph()
    par.alignment = {"center": WD_ALIGN_PARAGRAPH.CENTER, "left": WD_ALIGN_PARAGRAPH.LEFT}[rata]
    if spasi is not None:
        par.paragraph_format.space_after = Pt(spasi)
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
    return par


def label(teks):
    p(teks.upper(), rata="left", tebal=True, ukuran=9, warna=EMAS, spasi=10)


def judul(teks):
    p(teks, tebal=True, ukuran=20, spasi=14)


def halaman_baru():
    doc.add_page_break()


def arab(teks):
    par = p(teks, ukuran=18)
    par.paragraph_format.line_spacing = 1.6
    rpr = par.runs[0]._element.get_or_add_rPr()
    rpr.append(rpr.makeelement(qn("w:rtl"), {}))
    fonts = rpr.makeelement(qn("w:rFonts"), {qn("w:cs"): "Traditional Arabic", qn("w:ascii"): "Traditional Arabic", qn("w:hAnsi"): "Traditional Arabic"})
    rpr.insert(0, fonts)
    sz = rpr.makeelement(qn("w:szCs"), {qn("w:val"): "36"})
    rpr.append(sz)


# Halaman 0: cara pakai
p("Template Teks Undangan Pernikahan", rata="left", tebal=True, ukuran=22, spasi=4)
p("Tetra Photobooth · tetraphoto.com", rata="left", ukuran=10, warna=ABU, spasi=16)
p("Cara memakai template ini:", rata="left", tebal=True)
for t in [
    "1. Pilih versi yang cocok: islami, umum, Kristen, bahasa Sunda, atau bahasa Inggris. Kata-kata untuk WA ada di bagian 6.",
    "2. Ganti semua teks yang distabilo kuning, misalnya [nama mempelai wanita], lalu hapus stabilonya.",
    "3. Hapus halaman versi yang tidak dipakai.",
    "4. Salin teksnya ke desain undangan di Canva, Word, atau kirim ke percetakan.",
    "5. Cek ulang dengan daftar cek di bagian 7 sebelum naik cetak.",
]:
    p(t, rata="left")
halaman_baru()

# 1. Islami
label("1 · Undangan islami")
arab(AYAT_ARRUM)
p(ARTI_ARRUM, miring=True, ukuran=10, warna=ABU, spasi=16)
judul("Walimatul 'Ursy")
p("Assalamu'alaikum Warahmatullahi Wabarakatuh.")
p("Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:")
p("**[Nama lengkap mempelai wanita]**\nPutri dari Bapak [nama ayah] dan Ibu [nama ibu]")
p("dengan", miring=True)
p("**[Nama lengkap mempelai pria]**\nPutra dari Bapak [nama ayah] dan Ibu [nama ibu]", spasi=12)
p("yang insya Allah akan dilaksanakan pada:")
p("**Akad nikah**\n[Hari], [tanggal bulan tahun]\nPukul [jam] WIB\n[Nama tempat, alamat lengkap]")
p("**Resepsi**\n[Hari], [tanggal bulan tahun]\nPukul [jam] sampai [jam] WIB\n[Nama tempat, alamat lengkap]", spasi=12)
p("Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.")
p("Wassalamu'alaikum Warahmatullahi Wabarakatuh.", spasi=12)
p("Kami yang berbahagia,\n**Keluarga Bapak [nama] & Keluarga Bapak [nama]**", spasi=16)
p("Turut mengundang:", tebal=True, spasi=2)
p("Keluarga Besar Bapak [nama]\nKeluarga Besar Bapak [nama]\nKeluarga Besar Bapak [nama]", ukuran=10.5)
halaman_baru()

# 2. Umum
label("2 · Undangan umum (satu lembar)")
judul("The Wedding of")
p("**[Nama panggilan wanita] & [nama panggilan pria]**", ukuran=16, spasi=14)
p("Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di hari pernikahan kami.", spasi=12)
p("**[Hari], [tanggal bulan tahun]**\nPukul [jam] sampai [jam] WIB\n[Nama tempat]\n[Alamat lengkap]", spasi=12)
p("Kehadiran dan doa restu Bapak/Ibu/Saudara/i adalah kebahagiaan bagi kami.", spasi=12)
p("Kami yang berbahagia,\n**[Nama lengkap wanita] & [nama lengkap pria]**", spasi=16)
p("Konfirmasi kehadiran paling lambat [tanggal] ke [nama dan nomor kontak]", ukuran=10, warna=ABU)
halaman_baru()

# 3. Kristen
label("3 · Undangan Kristen")
p(MATIUS, miring=True, ukuran=10.5, warna=ABU, spasi=16)
judul("Undangan Pernikahan")
p("Dengan sukacita dan atas kasih karunia Tuhan, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam kebaktian pemberkatan nikah dan resepsi pernikahan putra-putri kami:")
p("**[Nama lengkap mempelai pria]**\nPutra dari Bapak [nama ayah] dan Ibu [nama ibu]")
p("dengan", miring=True)
p("**[Nama lengkap mempelai wanita]**\nPutri dari Bapak [nama ayah] dan Ibu [nama ibu]", spasi=12)
p("**Pemberkatan nikah**\n[Hari], [tanggal bulan tahun]\nPukul [jam] WIB\n[Nama gereja, alamat]")
p("**Resepsi**\n[Hari], [tanggal bulan tahun]\nPukul [jam] sampai [jam] WIB\n[Nama tempat, alamat]", spasi=12)
p("Merupakan sukacita bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.", spasi=12)
p("Kami yang berbahagia,\n**Keluarga Bapak [nama] & Keluarga Bapak [nama]**")
halaman_baru()

# 4. Sunda
label("4 · Uleman bahasa Sunda")
judul("Uleman Walimatul 'Ursy")
p("Assalamu'alaikum Warahmatullahi Wabarakatuh.")
p("Kalayan nyebat asma Allah SWT, sim kuring sakulawargi seja ngahaturanan uleman ka Bapa/Ibu/Saderek, kersa rawuh sareng maparin du'a restu dina walimatul 'ursy putra-putri sim kuring:")
p("**[Nami mempelai istri]**\nputra ti Bapa [nami] sareng Ibu [nami]")
p("sareng", miring=True)
p("**[Nami mempelai pameget]**\nputra ti Bapa [nami] sareng Ibu [nami]", spasi=12)
p("anu insya Allah baris dilaksanakeun dina:")
p("**Akad nikah**\nDinten/kaping: [dinten, kaping]\nWanci: tabuh [jam] WIB\nTempat: [nami tempat, alamat]")
p("**Resepsi**\nDinten/kaping: [dinten, kaping]\nWanci: tabuh [jam] dugi ka [jam] WIB\nTempat: [nami tempat, alamat]", spasi=12)
p("Kasumpingan sareng du'a restu Bapa/Ibu/Saderek mangrupi kabagjaan kanggo kulawarga kami. Hatur nuhun.")
p("Wassalamu'alaikum Warahmatullahi Wabarakatuh.", spasi=12)
p("Anu ngahaturanan,\n**Kulawarga Bapa [nami] & Kulawarga Bapa [nami]**")
halaman_baru()

# 5. Inggris
label("5 · Undangan bahasa Inggris")
p("Together with their families", miring=True, spasi=14)
p("**[Bride's full name]**", ukuran=16, spasi=2)
p("and", miring=True, spasi=2)
p("**[Groom's full name]**", ukuran=16, spasi=14)
p("request the pleasure of your company at the celebration of their marriage", spasi=14)
p("**[Day], [date month year]**\nat [time]\n[Venue name]\n[Full address]", spasi=14)
p("Your presence and blessings would mean the world to us.", spasi=14)
p("Kindly reply by [date] to [name and contact]", ukuran=10, warna=ABU)
halaman_baru()

# 6. WA
label("6 · Kata-kata undangan lewat WA")
p("Kirim satu per satu dan sebut nama penerima. Untuk orang tua, guru, dan atasan, lebih baik undangan diantar langsung atau telepon dulu sebelum mengirim pesan.", rata="left", ukuran=10.5, warna=ABU, spasi=12)
for jud, isi in [
    ("Untuk orang yang dituakan atau atasan",
     "Assalamu'alaikum, Bapak/Ibu [nama]. Mohon maaf mengganggu waktunya. Tanpa mengurangi rasa hormat, saya bermaksud mengundang Bapak/Ibu untuk hadir di pernikahan saya dengan [nama pasangan] pada [hari, tanggal], pukul [jam] WIB, di [tempat]. Undangan lengkapnya ada di tautan berikut: [tautan]. Mohon maaf undangan hanya dapat saya sampaikan melalui pesan ini. Atas kehadiran dan doa restunya, saya ucapkan terima kasih."),
    ("Untuk sahabat",
     "Halo [nama]! Aku dan [nama pasangan] mau menikah tanggal [tanggal] di [tempat]. Rasanya kurang lengkap kalau kamu nggak datang. Detail acara dan petanya ada di sini ya: [tautan]. Ditunggu kehadirannya!"),
    ("Untuk rekan kerja",
     "Selamat pagi, [nama]. Saya ingin menyampaikan bahwa saya akan menikah dengan [nama pasangan] pada [hari, tanggal], pukul [jam] WIB, di [tempat]. Saya mengundang [nama] untuk hadir. Detail acara: [tautan]. Terima kasih."),
    ("Untuk grup WA (minta izin dulu)",
     "Izin menyampaikan kabar bahagia, teman-teman. Insya Allah saya akan menikah dengan [nama pasangan] pada [hari, tanggal] di [tempat]. Tanpa mengurangi rasa hormat, saya mengundang teman-teman semua untuk hadir. Undangan lengkap: [tautan]. Terima kasih."),
    ("Bahasa Sunda untuk teman",
     "Wilujeng enjing, [nama]. Abdi sareng [nama pasangan] bade nikah dina [tanggal] di [tempat]. Mangga sumping, sareng du'akeun nya. Wartos lengkepna di dieu: [tautan]. Hatur nuhun pisan."),
    ("Pengingat H-1",
     "Halo [nama], mengingatkan acara pernikahan kami besok, [hari, tanggal], pukul [jam] di [tempat]. Peta lokasi: [tautan]. Sampai bertemu besok."),
]:
    p(jud, rata="left", tebal=True, spasi=2)
    p(isi, rata="left", spasi=12)
halaman_baru()

# 7. Daftar cek
label("7 · Daftar cek sebelum naik cetak")
for t in [
    "☐ Ejaan nama lengkap dan gelar kedua mempelai sudah dicek keluarga.",
    "☐ Nama orang tua dan sebutan Bapak, Ibu, atau almarhum sudah benar.",
    "☐ Nama hari cocok dengan tanggalnya.",
    "☐ Jam akad, pemberkatan, dan resepsi sudah dikonfirmasi ke venue.",
    "☐ Alamat lengkap dan tautan peta sudah dicoba.",
    "☐ Nama di daftar turut mengundang sudah diizinkan.",
    "☐ Batas konfirmasi kehadiran dan nomor kontak sudah ditulis.",
    "☐ Dress code dan aturan anak (kalau ada) sudah dicantumkan.",
    "☐ Jumlah cetak = jumlah undangan di daftar tamu + cadangan sekitar 10%.",
]:
    p(t, rata="left", spasi=4)
p("Jadwal kirim", rata="left", tebal=True, spasi=4).paragraph_format.space_before = Pt(14)
for t in [
    "H-3 bulan: save the date untuk tamu luar kota.",
    "H-2 sampai H-1 bulan: undangan cetak untuk keluarga besar, orang tua, dan tamu luar kota.",
    "H-1 bulan sampai H-2 minggu: teman, rekan kerja, dan undangan digital.",
    "H-1: pengingat lewat WA dengan peta lokasi.",
]:
    p(t, rata="left", spasi=4)

OUT.parent.mkdir(parents=True, exist_ok=True)
doc.save(OUT)
print("tersimpan", OUT)
