"""Bangun template gratis untuk artikel: public/unduh/*.xlsx.

Jalankan: python3 scripts/buat-template-unduhan.py  (butuh openpyxl)
Isi template = sumber kebenarannya; ubah di sini lalu jalankan ulang, jangan edit .xlsx langsung.
"""
from datetime import date, time
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent.parent / "public" / "unduh"
EMAS = "B8945A"
GELAP = "1C1916"
KREM = "F6F1E8"
HEAD = Font(bold=True, color="FFFFFF")
HEAD_FILL = PatternFill("solid", fgColor=GELAP)
INPUT_FILL = PatternFill("solid", fgColor="FFF4D6")
GARIS = Border(bottom=Side(style="thin", color="DDD5C7"))
RP = '"Rp" #,##0;[Red]-"Rp" #,##0'


def judul(ws, teks, sub):
    ws["A1"] = teks
    ws["A1"].font = Font(bold=True, size=16, color=GELAP)
    ws["A2"] = sub
    ws["A2"].font = Font(italic=True, color="7A7065")


def header(ws, row, kolom, lebar):
    for i, (k, w) in enumerate(zip(kolom, lebar), start=1):
        c = ws.cell(row=row, column=i, value=k)
        c.font, c.fill = HEAD, HEAD_FILL
        c.alignment = Alignment(vertical="center", wrap_text=True)
        ws.column_dimensions[c.column_letter].width = w
    ws.freeze_panes = f"A{row + 1}"


def dropdown(ws, rng, pilihan):
    dv = DataValidation(type="list", formula1='"' + ",".join(pilihan) + '"', allow_blank=True)
    ws.add_data_validation(dv)
    dv.add(rng)


KAKI = "Template gratis dari Tetra Photobooth · tetraphoto.com/artikel/"

# ---------------------------------------------------------------- checklist
CHECKLIST = [
    ("H-12 bulan", 365, [
        ("Sepakati tanggal, konsep, dan skala acara dengan kedua keluarga", "Keluarga"),
        ("Tentukan total anggaran dan siapa menanggung apa", "Keuangan"),
        ("Buat daftar tamu kasar per pihak", "Tamu"),
        ("Putuskan memakai wedding organizer atau panitia keluarga", "Vendor"),
        ("Survei lalu booking venue resepsi", "Vendor"),
    ]),
    ("H-9 bulan", 270, [
        ("Booking katering dan jadwalkan tes rasa", "Vendor"),
        ("Booking dekorasi", "Vendor"),
        ("Booking MUA dan busana pengantin", "Busana"),
        ("Booking foto dan video", "Vendor"),
        ("Tentukan tema dan palet warna", "Acara"),
    ]),
    ("H-6 bulan", 180, [
        ("Booking MC dan hiburan (musik, photobooth)", "Vendor"),
        ("Pesan souvenir (produksi custom butuh waktu)", "Vendor"),
        ("Pesan cincin", "Busana"),
        ("Susun daftar seserahan dan mahar", "Keluarga"),
        ("Cari tahu syarat pemeriksaan kesehatan pranikah di daerahmu", "Administrasi KUA"),
    ]),
    ("H-3 bulan", 90, [
        ("Kumpulkan dokumen nikah: surat pengantar kelurahan, KTP, KK, akta lahir, pas foto", "Administrasi KUA"),
        ("Desain undangan cetak atau digital", "Tamu"),
        ("Finalisasi daftar tamu", "Tamu"),
        ("Fitting busana pertama", "Busana"),
        ("Rancang rundown kasar akad dan resepsi", "Acara"),
    ]),
    ("H-2 bulan", 60, [
        ("Daftar nikah ke KUA atau lewat SIMKAH (batas akhir 10 hari kerja sebelum akad)", "Administrasi KUA"),
        ("Bayar PNBP lewat kode billing bila akad di luar KUA atau di luar jam kerja", "Administrasi KUA"),
        ("Ikuti bimbingan perkawinan sesuai jadwal KUA", "Administrasi KUA"),
        ("Kirim undangan", "Tamu"),
    ]),
    ("H-1 bulan", 30, [
        ("Fitting busana final", "Busana"),
        ("Tes makeup", "Busana"),
        ("Konfirmasi semua vendor: jam datang dan kontak di hari H", "Vendor"),
        ("Finalisasi rundown dan bagikan ke semua vendor", "Acara"),
    ]),
    ("H-2 minggu", 14, [
        ("Lunasi vendor sesuai jatuh tempo masing-masing", "Keuangan"),
        ("Konfirmasi jumlah porsi katering", "Vendor"),
        ("Rapat teknis dengan WO atau panitia", "Acara"),
    ]),
    ("H-1 minggu", 7, [
        ("Tinjau venue dan alur masuk tamu", "Acara"),
        ("Kemas seserahan", "Keluarga"),
        ("Bagikan daftar kontak hari H ke koordinator", "Acara"),
    ]),
    ("H-1", 1, [
        ("Serahkan dokumen, cincin, dan mahar ke penanggung jawab", "Keluarga"),
        ("Lunasi vendor yang jatuh temponya H-1", "Keuangan"),
        ("Cek ulang busana dan perlengkapan", "Busana"),
        ("Istirahat cukup", "Keluarga"),
    ]),
]


def buat_checklist():
    wb = Workbook()
    ws = wb.active
    ws.title = "Mulai di sini"
    judul(ws, "Checklist Persiapan Pernikahan", "Isi tanggal akad di sel kuning; tenggat di tab Checklist dihitung otomatis.")
    ws["A4"], ws["B4"] = "Tanggal akad", date(2027, 6, 12)
    ws["B4"].number_format = "dddd, d mmmm yyyy"
    ws["B4"].fill = INPUT_FILL
    ws["A4"].font = Font(bold=True)
    ws["A6"] = "Tab Checklist: ubah status lewat pilihan Belum / Proses / Selesai. Tugas lewat tenggat yang belum selesai berwarna merah."
    ws["A7"] = "Tab Anggaran, Vendor, dan Tamu: isi sesuai keadaanmu; total dihitung otomatis."
    ws["A9"] = KAKI + "checklist-persiapan-pernikahan"
    ws["A9"].font = Font(color="7A7065")
    ws.column_dimensions["A"].width = 22
    ws.column_dimensions["B"].width = 34

    c = wb.create_sheet("Checklist")
    kol = ["Tahap", "Tugas", "Kategori", "Penanggung jawab", "Hari sebelum akad", "Tenggat", "Status", "Catatan"]
    header(c, 1, kol, [13, 62, 18, 18, 11, 20, 11, 30])
    r = 2
    for tahap, hari, tugas in CHECKLIST:
        for t, kat in tugas:
            c.append([tahap, t, kat, "", hari, f"='Mulai di sini'!$B$4-E{r}", "Belum", ""])
            c[f"F{r}"].number_format = "ddd, d mmm yyyy"
            for cell in c[r]:
                cell.border = GARIS
                cell.alignment = Alignment(vertical="top", wrap_text=True)
            r += 1
    akhir = r + 30
    dropdown(c, f"G2:G{akhir}", ["Belum", "Proses", "Selesai"])
    dropdown(c, f"C2:C{akhir}", ["Keluarga", "Keuangan", "Vendor", "Busana", "Administrasi KUA", "Tamu", "Acara"])
    c.conditional_formatting.add(f"A2:H{akhir}", FormulaRule(formula=['$G2="Selesai"'], fill=PatternFill("solid", fgColor="E3F1E0")))
    c.conditional_formatting.add(f"A2:H{akhir}", FormulaRule(formula=['AND($F2<>"",$F2<TODAY(),$G2<>"Selesai")'], font=Font(color="B42318", bold=True)))

    a = wb.create_sheet("Anggaran")
    header(a, 1, ["Kategori", "Estimasi", "Aktual", "Selisih", "Catatan"], [26, 16, 16, 16, 34])
    kategori = ["Venue", "Katering", "Dekorasi", "Busana & MUA", "Foto & video", "MC & hiburan", "Photobooth",
                "Undangan", "Souvenir", "Seserahan & mahar", "Cincin", "Administrasi nikah", "Transport & akomodasi",
                "Dana darurat"]
    for i, k in enumerate(kategori, start=2):
        a.append([k, None, None, f"=B{i}-C{i}", ""])
    t = len(kategori) + 2
    a.append(["TOTAL", f"=SUM(B2:B{t-1})", f"=SUM(C2:C{t-1})", f"=B{t}-C{t}", ""])
    for row in a.iter_rows(min_row=2, max_row=t, min_col=2, max_col=4):
        for cell in row:
            cell.number_format = RP
    for cell in a[t]:
        cell.font = Font(bold=True)

    v = wb.create_sheet("Vendor")
    header(v, 1, ["Vendor", "Nama & kontak", "Total harga", "DP", "Tanggal DP", "Sisa", "Jatuh tempo pelunasan", "Kontrak", "Catatan"],
           [18, 28, 15, 15, 14, 15, 16, 10, 28])
    for i, k in enumerate(["Venue", "Katering", "Dekorasi", "MUA", "Busana", "Foto & video", "MC", "Musik", "Photobooth", "Undangan", "Souvenir"], start=2):
        v.append([k, "", None, None, None, f'=IF(C{i}="","",C{i}-D{i})', None, "Belum", ""])
        for col in "CDF":
            v[f"{col}{i}"].number_format = RP
        for col in "EG":
            v[f"{col}{i}"].number_format = "d mmm yyyy"
    dropdown(v, "H2:H60", ["Belum", "Ya"])

    g = wb.create_sheet("Tamu")
    header(g, 1, ["Nama", "Pihak", "Jumlah orang", "Undangan terkirim", "Konfirmasi hadir", "Catatan"], [30, 12, 12, 14, 14, 30])
    dropdown(g, "B2:B1000", ["Pria", "Wanita", "Bersama"])
    dropdown(g, "D2:D1000", ["Belum", "Sudah"])
    dropdown(g, "E2:E1000", ["Belum", "Hadir", "Tidak hadir"])
    g["H1"], g["I1"] = "Total orang diundang", "=SUM(C2:C1000)"
    g["H2"], g["I2"] = "Konfirmasi hadir (orang)", '=SUMIF(E2:E1000,"Hadir",C2:C1000)'
    g.column_dimensions["H"].width = 26
    return wb


# ---------------------------------------------------------------- rundown
RUNDOWN_GEDUNG = [
    ("Rias pengantin dan keluarga inti", 120, "MUA", "Ruang rias"),
    ("Keluarga dan tamu akad tiba", 30, "Koordinator keluarga", "Area akad"),
    ("Penyambutan rombongan pengantin pria", 15, "MC", "Pintu masuk"),
    ("Pembukaan dan pembacaan ayat suci", 15, "MC", "Area akad"),
    ("Akad nikah (ijab kabul) dan doa", 30, "Penghulu", "Area akad"),
    ("Penyerahan mahar dan sungkeman", 30, "MC", "Area akad"),
    ("Foto keluarga akad", 30, "Fotografer", "Pelaminan"),
    ("Jeda: makan keluarga, ganti busana, touch up", 60, "MUA", "Ruang rias"),
    ("Pintu resepsi dibuka, tamu datang, photobooth mulai", 15, "Penerima tamu", "Lobi"),
    ("Kirab atau prosesi masuk pengantin", 15, "MC", "Ballroom"),
    ("Sambutan keluarga dan doa", 15, "MC", "Panggung"),
    ("Makan dan salaman tamu, musik, photobooth berjalan", 120, "MC", "Ballroom"),
    ("Foto bersama keluarga besar dan sahabat", 15, "Fotografer", "Pelaminan"),
    ("Penutupan", 15, "MC", "Panggung"),
]
RUNDOWN_RUMAH = [
    ("Rias pengantin", 90, "MUA", "Kamar rias"),
    ("Keluarga dan tamu akad tiba", 30, "Koordinator keluarga", "Tenda"),
    ("Penyambutan rombongan pengantin pria", 15, "MC", "Halaman"),
    ("Pembukaan dan pembacaan ayat suci", 15, "MC", "Ruang akad"),
    ("Akad nikah (ijab kabul) dan doa", 30, "Penghulu", "Ruang akad"),
    ("Penyerahan mahar dan sungkeman", 30, "MC", "Ruang akad"),
    ("Ramah tamah, makan, photobooth mulai", 30, "Katering", "Tenda"),
    ("Tamu resepsi datang, salaman, musik, photobooth berjalan", 150, "MC", "Tenda"),
    ("Foto bersama keluarga besar", 15, "Fotografer", "Pelaminan"),
    ("Penutupan", 15, "MC", "Tenda"),
]


def sheet_rundown(wb, nama, mulai, baris, pertama=False):
    ws = wb.active if pertama else wb.create_sheet(nama)
    ws.title = nama
    judul(ws, f"Rundown Hari H · {nama}", "Ubah jam mulai di sel kuning dan durasi per segmen; jam lainnya menyesuaikan.")
    ws["A3"], ws["B3"] = "Jam mulai", mulai
    ws["B3"].number_format = "hh:mm"
    ws["B3"].fill = INPUT_FILL
    ws["A3"].font = Font(bold=True)
    header(ws, 5, ["No", "Segmen", "Durasi (menit)", "Mulai", "Selesai", "Penanggung jawab", "Lokasi", "Catatan"],
           [5, 52, 10, 9, 9, 20, 14, 30])
    for i, (seg, durasi, pj, lok) in enumerate(baris, start=1):
        r = 5 + i
        mulai_f = "=$B$3" if i == 1 else f"=E{r-1}"
        ws.append([i, seg, durasi, mulai_f, f"=D{r}+C{r}/1440", pj, lok, ""])
        ws[f"D{r}"].number_format = ws[f"E{r}"].number_format = "hh:mm"
        ws[f"C{r}"].fill = INPUT_FILL
        for cell in ws[r]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    ws.cell(row=7 + len(baris), column=1, value=KAKI + "rundown-acara-pernikahan").font = Font(color="7A7065")


def buat_rundown():
    wb = Workbook()
    sheet_rundown(wb, "Akad + resepsi di gedung", time(6, 0), RUNDOWN_GEDUNG, pertama=True)
    sheet_rundown(wb, "Akad + resepsi di rumah", time(6, 30), RUNDOWN_RUMAH)
    k = wb.create_sheet("Kontak hari H")
    judul(k, "Kontak Vendor Hari H", "Bagikan tab ini ke koordinator keluarga atau WO.")
    header(k, 4, ["Peran", "Nama", "No. HP", "Jam datang", "Catatan"], [24, 24, 18, 12, 32])
    for p in ["Koordinator keluarga", "Wedding organizer", "MC", "Penghulu / KUA", "Katering", "Dekorasi", "MUA",
              "Foto & video", "Photobooth", "Musik / sound", "Venue"]:
        k.append([p, "", "", None, ""])
    return wb


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    buat_checklist().save(OUT / "template-checklist-persiapan-pernikahan-tetra.xlsx")
    buat_rundown().save(OUT / "template-rundown-acara-pernikahan-tetra.xlsx")
    print("ok", sorted(p.name for p in OUT.iterdir()))
