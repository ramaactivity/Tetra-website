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


def sheet_rundown(wb, nama, mulai, baris, pertama=False, slug="rundown-acara-pernikahan"):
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
    ws.cell(row=7 + len(baris), column=1, value=KAKI + slug).font = Font(color="7A7065")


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


# ---------------------------------------------------------------- kalkulator anggaran
# (pos, cara hitung, rumus estimasi atau None = diisi sendiri). M = tab "Mulai di sini".
M = "'Mulai di sini'!"
POS_ANGGARAN = [
    ("Venue", "Penawaran gedung, atau sewa tenda kalau di rumah", None),
    ("Katering", "Undangan × porsi per undangan × harga per porsi", f"={M}$B$5*{M}$B$6*{M}$B$7"),
    ("Dekorasi", "Penawaran vendor dekorasi (pelaminan, pintu masuk, meja)", None),
    ("Busana & MUA", "Rias akad dan resepsi, busana pengantin dan orang tua", None),
    ("Foto & video", "Paket dokumentasi akad dan resepsi", None),
    ("MC & hiburan", "MC, musik, sound system", None),
    ("Photobooth", "Contoh: Unlimited Photobooth 3 jam Tetra (cetak tanpa batas)", "=2500000"),
    ("Undangan", "Undangan × harga per undangan (isi 0 kalau digital)", f"={M}$B$5*{M}$B$9"),
    ("Souvenir", "Undangan + cadangan 10% × harga per buah", f"=ROUNDUP({M}$B$5*1.1,0)*{M}$B$8"),
    ("Mahar & seserahan", "Kesepakatan keluarga", None),
    ("Cincin", "Sepasang cincin nikah", None),
    ("Administrasi nikah", "Gratis di KUA jam kerja; Rp600.000 di luar KUA atau di luar jam kerja", "=600000"),
    ("Transport & akomodasi", "Keluarga dari luar kota, mobil pengantin", None),
    ("Dana darurat", "Total anggaran × persen dana darurat", f"={M}$B$4*{M}$B$10"),
]
PIHAK = ["Pihak pria", "Pihak wanita", "Bersama", "Keluarga besar"]


def buat_kalkulator():
    wb = Workbook()
    ws = wb.active
    ws.title = "Mulai di sini"
    judul(ws, "Kalkulator Anggaran Pernikahan", "Isi sel kuning dengan angkamu sendiri; angka di bawah hanya contoh.")
    masukan = [
        ("Total anggaran", 80000000, RP),
        ("Jumlah undangan", 300, "#,##0"),
        ("Porsi per undangan", 2, "0.0"),
        ("Harga katering per porsi", 35000, RP),
        ("Harga souvenir per buah", 10000, RP),
        ("Harga undangan cetak per buah", 5000, RP),
        ("Dana darurat (% dari anggaran)", 0.1, "0%"),
    ]
    for i, (label, nilai, fmt) in enumerate(masukan, start=4):
        ws[f"A{i}"], ws[f"B{i}"] = label, nilai
        ws[f"A{i}"].font = Font(bold=True)
        ws[f"B{i}"].fill, ws[f"B{i}"].number_format = INPUT_FILL, fmt
    t = len(POS_ANGGARAN) + 2
    ws["A12"], ws["B12"] = "Total estimasi", f"=Anggaran!C{t}"
    ws["A13"], ws["B13"] = "Sisa anggaran", "=B4-B12"
    ws["A14"], ws["B14"] = "Status", '=IF(B13<0,"Melebihi anggaran","Masih dalam anggaran")'
    for r in (12, 13, 14):
        ws[f"A{r}"].font = Font(bold=True)
    ws["B12"].number_format = ws["B13"].number_format = RP
    ws.conditional_formatting.add("B13:B14", FormulaRule(formula=["$B$13<0"], font=Font(color="B42318", bold=True)))
    ws["A16"] = "Tab Anggaran: isi estimasi pos yang masih kosong, lalu biaya aktual setelah bayar. Pos berwarna merah melebihi estimasinya."
    ws["A17"] = "Tab Ditanggung siapa: pilih pihak di kolom G tab Anggaran; total per pihak dihitung otomatis."
    ws["A18"] = "Tab Cheat sheet: rumus cepat menghitung katering, souvenir, dana darurat, dan biaya KUA."
    ws["A20"] = KAKI + "rincian-biaya-pernikahan"
    ws["A20"].font = Font(color="7A7065")
    ws.column_dimensions["A"].width = 34
    ws.column_dimensions["B"].width = 22

    a = wb.create_sheet("Anggaran")
    header(a, 1, ["Pos", "Cara menghitung", "Estimasi", "Aktual", "Selisih", "% anggaran", "Ditanggung oleh", "Catatan"],
           [22, 52, 16, 16, 15, 11, 16, 26])
    for i, (pos, cara, rumus) in enumerate(POS_ANGGARAN, start=2):
        a.append([pos, cara, rumus, None, f'=IF(D{i}="","",C{i}-D{i})', f"=IF({M}$B$4=0,0,C{i}/{M}$B$4)", "", ""])
        if rumus is None:
            a[f"C{i}"].fill = INPUT_FILL
        a[f"D{i}"].fill = INPUT_FILL
        for cell in a[i]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    a.append(["TOTAL", "", f"=SUM(C2:C{t-1})", f"=SUM(D2:D{t-1})", f"=C{t}-D{t}", f"=IF({M}$B$4=0,0,C{t}/{M}$B$4)", "", ""])
    for row in a.iter_rows(min_row=2, max_row=t, min_col=3, max_col=5):
        for cell in row:
            cell.number_format = RP
    for r in range(2, t + 1):
        a[f"F{r}"].number_format = "0%"
    for cell in a[t]:
        cell.font = Font(bold=True)
    a.conditional_formatting.add(f"A2:H{t-1}", FormulaRule(formula=['AND($D2<>"",$D2>$C2)'], font=Font(color="B42318", bold=True)))
    a.conditional_formatting.add(f"C{t}", FormulaRule(formula=[f"$C${t}>{M}$B$4"], font=Font(color="B42318", bold=True)))
    dropdown(a, f"G2:G{t-1}", PIHAK)

    d = wb.create_sheet("Ditanggung siapa")
    judul(d, "Pembagian Biaya per Pihak", "Diisi otomatis dari kolom Ditanggung oleh di tab Anggaran.")
    header(d, 4, ["Pihak", "Estimasi", "Aktual"], [22, 18, 18])
    d.freeze_panes = None
    for i, p in enumerate(PIHAK + ["Belum ditentukan"], start=5):
        kunci = '""' if p == "Belum ditentukan" else f'"{p}"'
        d.append([p, f"=SUMIF(Anggaran!$G$2:$G${t-1},{kunci},Anggaran!$C$2:$C${t-1})",
                  f"=SUMIF(Anggaran!$G$2:$G${t-1},{kunci},Anggaran!$D$2:$D${t-1})"])
        d[f"B{i}"].number_format = d[f"C{i}"].number_format = RP

    c = wb.create_sheet("Cheat sheet")
    judul(c, "Cheat Sheet Anggaran Pernikahan", "Rumus cepat. Harga vendor berubah; selalu minta penawaran tertulis.")
    header(c, 4, ["Hal", "Rumus atau patokan"], [30, 90])
    c.freeze_panes = None
    for baris in [
        ("Porsi katering", "Undangan × 2 porsi (satu undangan biasanya datang berdua), lalu × harga per porsi"),
        ("Souvenir", "Satu per undangan + cadangan 10%"),
        ("Dana darurat", "5-10% dari total anggaran, dipisah sejak awal"),
        ("Katering + venue", "Biasanya pos terbesar; sering lebih dari separuh total anggaran"),
        ("Biaya nikah di KUA", "Gratis di KUA pada jam kerja; Rp600.000 (PNBP) di luar KUA atau di luar jam kerja"),
        ("Daftar nikah", "Paling lambat 10 hari kerja sebelum akad, di KUA atau lewat SIMKAH"),
        ("Photobooth", "Satu booth melayani sekitar 200 orang dalam 3 jam; booking bersama vendor hiburan (H-6 bulan)"),
        ("Cara memangkas", "Kurangi undangan dulu: katering, souvenir, dan undangan semuanya dikali jumlah undangan"),
    ]:
        c.append(list(baris))
        for cell in c[c.max_row]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    return wb


# ---------------------------------------------------------------- adat Sunda
# Urutan upacara sesudah akad mengikuti Popbela (Agu 2026); sumber lain menukar beberapa
# urutan (lihat artikel susunan-acara-pernikahan-adat-sunda). Durasi = perkiraan.
RUNDOWN_SUNDA = [
    ("Rias pengantin dan keluarga inti", 120, "MUA", "Ruang rias"),
    ("Keluarga dan tamu akad tiba", 30, "Koordinator keluarga", "Area akad"),
    ("Mapag panganten: rombongan pria disambut Lengser, payung, dan tari", 20, "Lengser / MC", "Pintu masuk"),
    ("Ngabageakeun: ibu pengantin wanita mengalungkan melati", 5, "MC", "Pintu masuk"),
    ("Pembukaan dan pembacaan ayat suci", 15, "MC", "Area akad"),
    ("Akad nikah (ijab kabul) dan doa", 30, "Penghulu", "Area akad"),
    ("Penyerahan mahar dan sungkeman", 20, "MC", "Area akad"),
    ("Sawer panganten", 20, "Juru sawer", "Area adat"),
    ("Meuleum harupat", 5, "Juru sawer", "Area adat"),
    ("Muka panto (buka pintu, berbalas pantun)", 10, "Juru sawer", "Area adat"),
    ("Nincak endog", 10, "Juru sawer", "Area adat"),
    ("Huap lingkung", 10, "Juru sawer", "Area adat"),
    ("Ngaleupaskeun japati", 5, "Juru sawer", "Area adat"),
    ("Pabetot bakakak hayam", 5, "Juru sawer", "Area adat"),
    ("Foto keluarga", 30, "Fotografer", "Pelaminan"),
    ("Jeda: makan keluarga, ganti busana, touch up", 60, "MUA", "Ruang rias"),
    ("Pintu resepsi dibuka, tamu datang, photobooth mulai", 15, "Penerima tamu", "Lobi"),
    ("Kirab pengantin masuk diiringi tari atau degung", 15, "MC", "Ballroom"),
    ("Sambutan keluarga dan doa", 15, "MC", "Panggung"),
    ("Makan dan salaman tamu, degung atau musik, photobooth berjalan", 120, "MC", "Ballroom"),
    ("Foto bersama keluarga besar dan sahabat", 15, "Fotografer", "Pelaminan"),
    ("Penutupan", 15, "MC", "Panggung"),
]
PRA_SUNDA = [
    ("Neundeun omong", "Beberapa bulan sebelum", "Keluarga pria berkunjung menyampaikan niat"),
    ("Narosan (lamaran)", "Beberapa bulan sebelum", "Lamaran resmi; bahas tanggal, tempat, biaya"),
    ("Seserahan (nyandakeun)", "7 sampai 1 hari sebelum", "Keluarga pria menyerahkan seserahan"),
    ("Pengajian", "Beberapa hari sebelum", "Doa bersama keluarga"),
    ("Ngecagkeun aisan", "Sehari sebelum atau pagi siraman", "Lambang orang tua melepas tanggung jawab"),
    ("Ngaras", "Sebelum siraman", "Pengantin membasuh kaki orang tua"),
    ("Siraman (ngibakan)", "1 sampai 3 hari sebelum", "Mandi air kembang tujuh rupa"),
    ("Ngerik", "Setelah siraman", "Merapikan rambut halus pengantin wanita"),
    ("Ngeuyeuk seureuh", "Malam sebelum akad", "Restu orang tua di depan keluarga"),
]
PERLENGKAPAN_SUNDA = [
    ("Sawer", "Beras, koin, permen, kunyit; payung; wadah sawer"),
    ("Meuleum harupat", "Batang harupat (lidi enau) dan pemantik"),
    ("Muka panto", "Pintu atau penyekat yang bisa diketuk"),
    ("Nincak endog", "Telur ayam, papan atau golodog, kendi berisi air, handuk kecil"),
    ("Huap lingkung", "Nasi kuning dan lauk di piring kecil"),
    ("Ngaleupaskeun japati", "Sepasang burung merpati dalam sangkar"),
    ("Pabetot bakakak hayam", "Satu ayam bakar utuh (bakakak)"),
    ("Ngabageakeun", "Kalung melati untuk pengantin pria"),
    ("Mapag panganten", "Lengser, penari, payung, umbul-umbul (dari sanggar)"),
]
MC_SUNDA = [
    ("Mapag panganten", "Umumkan kedatangan rombongan pengantin pria; minta keluarga wanita bersiap di pintu."),
    ("Akad nikah", "Persilakan penghulu memimpin; minta tamu tenang dan HP dalam mode senyap."),
    ("Sungkeman", "Undang orang tua kedua pihak duduk; beri waktu tanpa musik keras."),
    ("Upacara adat", "Serahkan acara ke juru sawer; umumkan nama tiap upacara supaya tamu bisa mengikuti."),
    ("Foto keluarga", "Panggil keluarga per kelompok sesuai daftar dari koordinator."),
    ("Resepsi dibuka", "Sambut tamu; sebut lokasi photobooth dan meja hidangan."),
    ("Penutupan", "Ucapkan terima kasih atas nama dua keluarga; ingatkan barang bawaan."),
]


def buat_sunda():
    wb = Workbook()
    sheet_rundown(wb, "Hari H adat Sunda", time(6, 0), RUNDOWN_SUNDA, pertama=True,
                  slug="susunan-acara-pernikahan-adat-sunda")
    pra = wb.create_sheet("Sebelum hari H")
    judul(pra, "Prosesi Sebelum Hari H", "Waktu umumnya berbeda antar keluarga; sesuaikan dengan sesepuh atau pemandu adat.")
    header(pra, 4, ["Prosesi", "Kapan (umumnya)", "Isi", "Tanggal", "Status"], [24, 26, 46, 14, 11])
    for pros, kapan, isi in PRA_SUNDA:
        pra.append([pros, kapan, isi, None, "Belum"])
        pra[f"D{pra.max_row}"].number_format = "d mmm yyyy"
    dropdown(pra, "E5:E40", ["Belum", "Proses", "Selesai", "Dilewati"])
    alat = wb.create_sheet("Perlengkapan adat")
    judul(alat, "Perlengkapan Upacara Adat", "Tanyakan ke sanggar atau juru sawer: mana yang mereka bawa, mana yang disiapkan keluarga.")
    header(alat, 4, ["Upacara", "Perlengkapan", "Disiapkan oleh", "Status"], [24, 56, 20, 11])
    for up, isi in PERLENGKAPAN_SUNDA:
        alat.append([up, isi, "", "Belum"])
    dropdown(alat, "C5:C40", ["Keluarga", "Sanggar / juru sawer", "WO", "Katering"])
    dropdown(alat, "D5:D40", ["Belum", "Siap"])
    mc = wb.create_sheet("Panduan MC")
    judul(mc, "Panduan Panggilan MC", "Isi naskah lengkap bersama MC; MC adat biasanya membawakan bagian upacara dalam bahasa Sunda.")
    header(mc, 4, ["Bagian", "Yang diumumkan MC"], [22, 90])
    for bag, isi in MC_SUNDA:
        mc.append([bag, isi])
        for cell in mc[mc.max_row]:
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    return wb


# ---------------------------------------------------------------- pembanding vendor
KATEGORI_VENDOR = ["Venue", "Katering", "Dekorasi", "Busana & MUA", "Foto & video", "MC & hiburan",
                   "Photobooth", "Undangan", "Souvenir", "Wedding organizer"]
TANYA_UMUM = [
    ("Tanggal dan jam saya masih kosong? Dikunci dengan apa?", "Tanggal baru aman setelah DP diterima dan dicatat di invoice"),
    ("Apa saja yang termasuk di harga ini, tertulis?", "Dua penawaran baru bisa dibandingkan kalau isinya sama"),
    ("Biaya apa yang bisa muncul di luar harga paket?", "Transport, overtime, charge venue, listrik, makan crew"),
    ("Berapa DP dan kapan pelunasan?", "Catat jatuh temponya; pelunasan sering menumpuk di minggu terakhir"),
    ("Bagaimana aturan pembatalan dan jadwal ulang?", "Yang tidak tertulis sulit ditagih kalau acara bergeser"),
    ("Siapa yang datang di hari H, dan siapa penggantinya kalau berhalangan?", "Penawaran sering memakai nama pemilik, hari H dikerjakan tim"),
    ("Jam berapa datang, berapa lama persiapan, dan apa yang dibutuhkan dari venue?", "Perlu masuk rundown dan dicocokkan dengan jam buka venue"),
    ("Kapan hasil atau barang diterima, dalam bentuk apa?", "Foto, video, cetakan, dan file punya waktu tunggu berbeda"),
    ("Boleh lihat hasil dari acara terbaru, bukan hanya foto pilihan di media sosial?", "Portofolio lama tidak menunjukkan kualitas tim sekarang"),
]
TANYA_PER_VENDOR = [
    ("Venue", "Kapasitas duduk dan berdiri, jam pakai termasuk loading dekorasi, charge vendor luar, daya listrik, parkir, rencana hujan untuk area terbuka"),
    ("Katering", "Jadwal tes rasa, hitungan porsi dan cadangan, jumlah pramusaji, alat saji, makan keluarga dan vendor, sisa makanan dibawa pulang atau tidak"),
    ("Dekorasi", "Ukuran pelaminan, bunga asli atau artificial, apa yang termasuk (pintu masuk, meja penerima tamu), jam pasang dan bongkar"),
    ("Busana & MUA", "Tes makeup, jumlah orang yang dirias, berapa kali ganti busana, touch up sampai jam berapa, biaya tambahan per orang"),
    ("Foto & video", "Jumlah fotografer, jumlah foto yang diedit, durasi video, kapan selesai, file mentah diberikan atau tidak, album"),
    ("MC & hiburan", "Bahasa yang dipakai, rapat teknis, daftar lagu, durasi tampil, kebutuhan panggung dan sound"),
    ("Photobooth", "Cetak terbatas atau tanpa batas, durasi, desain frame, luas area dan daya listrik, file digital dikirim kapan, transport"),
    ("Undangan & souvenir", "Minimal pesan, lama produksi, revisi desain, ongkos kirim, cadangan jumlah"),
    ("Wedding organizer", "Berapa kali rapat, jumlah crew hari H, apakah memegang rundown dan pembayaran vendor, vendor wajib dari WO atau bebas"),
]
ISI_KONTRAK = [
    "Nama pemesan, tanggal, jam mulai dan selesai acara",
    "Alamat venue",
    "Rincian layanan dan barang yang diterima",
    "Total harga, DP, sisa, dan tanggal pelunasan",
    "Biaya tambahan: transport, overtime, dan lainnya",
    "Aturan pembatalan dan pengembalian dana",
    "Aturan jadwal ulang",
    "Kapan hasil diterima dan dalam bentuk apa",
    "Nama dan nomor kontak penanggung jawab hari H",
    "Rekening tujuan atas nama usaha atau pemilik yang tercantum di invoice",
]


def buat_pembanding():
    wb = Workbook()
    b = wb.active
    b.title = "Bandingkan penawaran"
    judul(b, "Pembanding Penawaran Vendor Pernikahan",
          "Isi sel kuning dari penawaran tertulis. Total sebenarnya = harga paket + transport + biaya lain. Pilih Ya untuk vendor yang diambil.")
    header(b, 4, ["Kategori", "Nama vendor", "Harga paket", "Transport", "Biaya lain", "Total sebenarnya",
                  "DP", "Aturan batal & jadwal ulang", "Catatan", "Dipilih"],
           [20, 24, 15, 13, 13, 17, 13, 30, 28, 10])
    for kat in KATEGORI_VENDOR:
        for _ in range(3):
            r = b.max_row + 1
            b.append([kat, None, None, None, None, f'=IF(COUNT(C{r}:E{r})=0,"",SUM(C{r}:E{r}))', None, None, None, None])
            for col in "BCDEGHI":
                b[f"{col}{r}"].fill = INPUT_FILL
            for col in "CDEFG":
                b[f"{col}{r}"].number_format = RP
            for cell in b[r]:
                cell.border = GARIS
                cell.alignment = Alignment(vertical="top", wrap_text=True)
    akhir = b.max_row
    dropdown(b, f"J5:J{akhir}", ["Ya", "Tidak"])
    b.conditional_formatting.add(f"A5:J{akhir}", FormulaRule(formula=['$J5="Ya"'], font=Font(bold=True, color="1F6F43")))

    s = wb.create_sheet("Ringkasan")
    judul(s, "Ringkasan Vendor Terpilih", "Diisi otomatis dari tab Bandingkan penawaran.")
    header(s, 4, ["Kategori", "Penawaran masuk", "Total terpilih", "DP terpilih", "Cek"], [22, 16, 18, 16, 26])
    s.freeze_panes = None
    rk, rj = f"'Bandingkan penawaran'!$A$5:$A${akhir}", f"'Bandingkan penawaran'!$J$5:$J${akhir}"
    for i, kat in enumerate(KATEGORI_VENDOR, start=5):
        s.append([kat,
                  f"=SUMPRODUCT(({rk}=A{i})*(LEN('Bandingkan penawaran'!$B$5:$B${akhir})>0))",
                  f"=SUMIFS('Bandingkan penawaran'!$F$5:$F${akhir},{rk},A{i},{rj},\"Ya\")",
                  f"=SUMIFS('Bandingkan penawaran'!$G$5:$G${akhir},{rk},A{i},{rj},\"Ya\")",
                  f'=IF(COUNTIFS({rk},A{i},{rj},"Ya")>1,"Lebih dari satu dipilih",IF(COUNTIFS({rk},A{i},{rj},"Ya")=0,"Belum dipilih","OK"))'])
        s[f"C{i}"].number_format = s[f"D{i}"].number_format = RP
    t = s.max_row + 1
    s.append(["TOTAL", None, f"=SUM(C5:C{t-1})", f"=SUM(D5:D{t-1})", None])
    s[f"C{t}"].number_format = s[f"D{t}"].number_format = RP
    for cell in s[t]:
        cell.font = Font(bold=True)
    s.conditional_formatting.add(f"E5:E{t-1}", FormulaRule(formula=['$E5="Lebih dari satu dipilih"'], font=Font(color="B42318", bold=True)))
    s[f"A{t+2}"] = KAKI + "vendor-pernikahan"
    s[f"A{t+2}"].font = Font(color="7A7065")

    q = wb.create_sheet("Pertanyaan sebelum DP")
    judul(q, "Tanyakan ke Semua Vendor Sebelum DP", "Minta jawabannya tertulis di penawaran, invoice, atau chat yang bisa disimpan.")
    header(q, 4, ["Pertanyaan", "Kenapa penting"], [62, 60])
    for row in TANYA_UMUM:
        q.append(list(row))
    p = wb.create_sheet("Per vendor")
    judul(p, "Pertanyaan Khusus per Vendor", "Tambahan untuk pertanyaan umum di tab sebelumnya.")
    header(p, 4, ["Vendor", "Yang ditanyakan"], [22, 100])
    k = wb.create_sheet("Isi kontrak")
    judul(k, "Yang Harus Tertulis di Kontrak atau Invoice", "Centang per vendor sebelum membayar DP.")
    header(k, 4, ["Hal"] + KATEGORI_VENDOR, [52] + [12] * len(KATEGORI_VENDOR))
    for hal in ISI_KONTRAK:
        k.append([hal] + ["Belum"] * len(KATEGORI_VENDOR))
    dropdown(k, f"B5:{k.cell(row=4, column=len(KATEGORI_VENDOR) + 1).column_letter}{k.max_row}", ["Belum", "Ada", "Tidak perlu"])
    for row in TANYA_PER_VENDOR:
        p.append(list(row))
    for ws in (q, p, k):
        for r in ws.iter_rows(min_row=5):
            for cell in r:
                cell.alignment = Alignment(vertical="top", wrap_text=True)
                cell.border = GARIS
    return wb


# ---------------------------------------------------------------- intimate wedding
RUNDOWN_INTIMATE = [
    ("Rias pengantin dan keluarga inti", 120, "MUA", "Ruang rias"),
    ("Keluarga dan tamu tiba", 30, "Koordinator keluarga", "Pintu masuk"),
    ("Pembukaan dan pembacaan ayat suci", 10, "MC", "Area akad"),
    ("Akad nikah dan doa", 30, "Penghulu", "Area akad"),
    ("Penyerahan mahar dan sungkeman", 15, "MC", "Area akad"),
    ("Foto keluarga inti", 20, "Fotografer", "Area akad"),
    ("Tamu duduk, sambutan keluarga", 15, "MC", "Area makan"),
    ("Makan bersama, photobooth mulai", 60, "Katering", "Area makan"),
    ("Pengantin menyapa tiap meja", 30, "MC", "Area makan"),
    ("Ucapan dari sahabat dan keluarga", 20, "MC", "Area makan"),
    ("Foto bersama semua tamu", 15, "Fotografer", "Area akad"),
    ("Penutupan", 10, "MC", "Area makan"),
]
# (pos, cara hitung, per orang?, contoh harga atau None)
POS_INTIMATE = [
    ("Venue", "Sewa tempat, atau minimum belanja restoran", False, None),
    ("Katering", "Harga per orang × orang diundang", True, None),
    ("Dekorasi", "Penawaran vendor dekorasi", False, None),
    ("Busana & MUA", "Rias dan busana pengantin serta orang tua", False, None),
    ("Foto & video", "Paket dokumentasi", False, None),
    ("Photobooth", "Contoh: Unlimited Photobooth 2 jam Tetra", False, 2000000),
    ("Souvenir", "Harga per buah × orang diundang", True, None),
    ("Undangan", "Isi 0 kalau undangan digital", False, None),
    ("Administrasi nikah", "Gratis di KUA jam kerja; Rp600.000 di luar KUA atau di luar jam kerja", False, 600000),
    ("Lain-lain", "Transport keluarga, cincin, dan biaya kecil lain", False, None),
]
GRUP_TAMU = ["Keluarga inti", "Keluarga besar", "Sahabat", "Rekan kerja", "Tetangga"]


def buat_intimate():
    wb = Workbook()
    ws = wb.active
    ws.title = "Hitung biaya"
    judul(ws, "Intimate Wedding: Tamu, Biaya per Orang, dan Kapasitas",
          "Isi kapasitas venue dan harga di sel kuning. Jumlah tamu diambil otomatis dari tab Daftar tamu.")
    dt, n = "'Daftar tamu'!", 200
    baris = [
        ("Kapasitas venue (orang)", None, "#,##0"),
        ("Orang diundang", f"=SUM({dt}$D$5:$D${4 + n})", "#,##0"),
        ("Sudah konfirmasi hadir", f'=SUMIF({dt}$E$5:$E${4 + n},"Hadir",{dt}$D$5:$D${4 + n})', "#,##0"),
        ("Cek kapasitas", '=IF(OR(B4="",B5=0),"Isi kapasitas dan daftar tamu",IF(B5>B4,"Melebihi kapasitas venue","Muat di venue"))', None),
    ]
    for i, (label, nilai, fmt) in enumerate(baris, start=4):
        ws[f"A{i}"], ws[f"B{i}"] = label, nilai
        ws[f"A{i}"].font = Font(bold=True)
        if fmt:
            ws[f"B{i}"].number_format = fmt
    ws["B4"].fill = INPUT_FILL
    ws.conditional_formatting.add("B7", FormulaRule(formula=['$B$7="Melebihi kapasitas venue"'], font=Font(color="B42318", bold=True)))
    h = 9
    for i, (k, w) in enumerate(zip(["Pos", "Cara menghitung", "Harga", "Biaya"], [30, 56, 16, 16]), start=1):
        c = ws.cell(row=h, column=i, value=k)
        c.font, c.fill = HEAD, HEAD_FILL
        ws.column_dimensions[c.column_letter].width = w
    for j, (pos, cara, per_orang, contoh) in enumerate(POS_INTIMATE, start=h + 1):
        ws.append([pos, cara, contoh, f"=C{j}*$B$5" if per_orang else f"=C{j}"])
        ws[f"C{j}"].fill = INPUT_FILL
        ws[f"C{j}"].number_format = ws[f"D{j}"].number_format = RP
        for cell in ws[j]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    t = ws.max_row + 1
    ws.append(["TOTAL", "", None, f"=SUM(D{h + 1}:D{t - 1})"])
    ws.append(["Biaya per orang", "Total dibagi orang diundang", None, f'=IF($B$5=0,"",D{t}/$B$5)'])
    for r in (t, t + 1):
        ws[f"A{r}"].font = ws[f"D{r}"].font = Font(bold=True)
        ws[f"D{r}"].number_format = RP
    ws[f"A{t + 3}"] = KAKI + "intimate-wedding"
    ws[f"A{t + 3}"].font = Font(color="7A7065")

    d = wb.create_sheet("Daftar tamu")
    judul(d, "Daftar Tamu", "Satu baris per undangan. Isi jumlah orang yang datang dari undangan itu (pasangan = 2).")
    header(d, 4, ["Nama", "Pihak", "Kelompok", "Jumlah orang", "Konfirmasi", "Catatan"], [28, 16, 18, 14, 16, 30])
    for r in range(5, 5 + n):
        d.append(["", "", "", None, "Belum", ""])
    dropdown(d, f"B5:B{4 + n}", ["Pihak pria", "Pihak wanita", "Bersama"])
    dropdown(d, f"C5:C{4 + n}", GRUP_TAMU)
    dropdown(d, f"E5:E{4 + n}", ["Belum", "Hadir", "Tidak hadir"])

    sheet_rundown(wb, "Rundown intimate", time(7, 0), RUNDOWN_INTIMATE, slug="intimate-wedding")
    return wb


# ---------------------------------------------------------------- porsi katering
# (label, nilai contoh, format). Contoh = 500 undangan; asumsi bisa diubah pembaca.
INPUT_PORSI = [
    ("Undangan yang disebar", 500, "#,##0"),
    ("Orang per undangan", 2, "0.0"),
    ("Perkiraan yang hadir", 0.9, "0%"),
    ("Keluarga, panitia, dan vendor yang ikut makan", 60, "#,##0"),
    ("Cadangan porsi", 0.05, "0%"),
    ("Bagian porsi prasmanan", 0.6, "0%"),
    ("Gubukan yang dicicipi tiap tamu", 3, "0"),
    ("Harga prasmanan per porsi", None, RP),
]
GUBUKAN_CONTOH = ["Bakso", "Siomay", "Kambing guling", "Dimsum", "Es puter"]
TANYA_KATERING = [
    "Berapa minimal order, dan apakah porsi bisa ditambah atau dikurangi sampai H-berapa?",
    "Porsi gubukan dihitung per porsi atau per paket, dan berapa porsi isi satu paket?",
    "Apakah ada porsi cadangan gratis, atau semua cadangan dihitung penuh?",
    "Makan crew vendor (MUA, foto, dekorasi, photobooth) ikut paket atau dipesan terpisah?",
    "Berapa pramusaji yang dikirim, dan apakah prasmanan diisi ulang sampai acara selesai?",
    "Jam berapa makanan siap, dan berapa lama makanan dijaga tetap hangat?",
    "Apakah peralatan makan, meja, dan dekor stand gubukan sudah termasuk?",
    "Kapan tes rasa, dan menu apa yang boleh ditukar setelah tes rasa?",
    "Apa yang terjadi pada makanan sisa: boleh dibawa pulang keluarga atau tidak?",
    "Biaya tambahan apa saja: pajak, service, transport, atau overtime?",
]


def buat_porsi():
    wb = Workbook()
    ws = wb.active
    ws.title = "Hitung porsi"
    judul(ws, "Kalkulator Porsi Katering Pernikahan",
          "Ubah sel kuning sesuai acaramu. Angka contoh = 500 undangan; semua hasil menghitung sendiri.")
    ws.column_dimensions["A"].width = 46
    ws.column_dimensions["B"].width = 18
    ws.column_dimensions["C"].width = 58
    for i, (label, nilai, fmt) in enumerate(INPUT_PORSI, start=4):
        ws[f"A{i}"], ws[f"B{i}"] = label, nilai
        ws[f"A{i}"].font = Font(bold=True)
        ws[f"B{i}"].fill, ws[f"B{i}"].number_format = INPUT_FILL, fmt
    ws["C5"] = "Pasangan suami istri = 2. Undangan keluarga dengan anak bisa 3."
    ws["C6"] = "Sumber berbeda pakai 80 sampai 100 persen. Pilih yang paling cocok dengan keluargamu."
    ws["C8"] = "Untuk tamu tak terduga. Lima sampai sepuluh persen sudah umum."
    ws["C9"] = "Sisanya untuk gubukan. Rasio 60:40 paling sering dipakai."
    ws["C10"] = "Tamu jarang mencicipi semua gubukan. Tiga adalah asumsi yang umum."
    for c in ("C5", "C6", "C8", "C9", "C10"):
        ws[c].font = Font(italic=True, color="7A7065")
        ws[c].alignment = Alignment(wrap_text=True, vertical="top")
    g = "'Daftar gubukan'!"
    hasil = [
        ("Tamu diperkirakan hadir", "=ROUND(B4*B5*B6,0)", "#,##0"),
        ("Total orang makan", "=B14+B7", "#,##0"),
        ("Total porsi dengan cadangan", "=ROUNDUP(B15*(1+B8),0)", "#,##0"),
        ("Porsi prasmanan", "=ROUNDUP(B16*B9,0)", "#,##0"),
        ("Jumlah gubukan", f'=COUNTA({g}$A$5:$A$14)', "0"),
        ("Porsi per gubukan", '=IF(B18=0,"",ROUNDUP((B16-B17)*B10/B18,0))', "#,##0"),
        ("Biaya prasmanan", "=B17*B11", RP),
        ("Biaya gubukan", f"=SUM({g}$D$5:$D$14)", RP),
        ("TOTAL KATERING", "=B20+B21", RP),
        ("Biaya per undangan", '=IF(B4=0,"",B22/B4)', RP),
    ]
    ws["A13"] = "Hasil"
    ws["A13"].font = Font(bold=True, size=13, color=EMAS)
    for i, (label, rumus, fmt) in enumerate(hasil, start=14):
        ws[f"A{i}"], ws[f"B{i}"] = label, rumus
        ws[f"A{i}"].font = ws[f"B{i}"].font = Font(bold=label.isupper() or i in (16, 17, 19))
        ws[f"B{i}"].number_format = fmt
        for col in "AB":
            ws[f"{col}{i}"].border = GARIS
    ws["C19"] = "Tiap gubukan menyiapkan porsi ini. Isi nama gubukan di tab Daftar gubukan."
    ws["C19"].font = Font(italic=True, color="7A7065")
    ws["A26"] = KAKI + "cara-menghitung-porsi-katering-pernikahan"
    ws["A26"].font = Font(color="7A7065")

    d = wb.create_sheet("Daftar gubukan")
    judul(d, "Daftar Gubukan", "Isi nama dan harga per porsi. Porsi tiap gubukan diambil dari tab Hitung porsi.")
    header(d, 4, ["Gubukan", "Porsi", "Harga per porsi", "Biaya"], [28, 12, 18, 18])
    for r in range(5, 15):
        nama = GUBUKAN_CONTOH[r - 5] if r - 5 < len(GUBUKAN_CONTOH) else ""
        d.append([nama, f"=IF(A{r}=\"\",\"\",'Hitung porsi'!$B$19)", None, f'=IF(OR(B{r}="",C{r}=""),0,B{r}*C{r})'])
        d[f"A{r}"].fill = d[f"C{r}"].fill = INPUT_FILL
        d[f"C{r}"].number_format = d[f"D{r}"].number_format = RP
        d[f"B{r}"].number_format = "#,##0"
        for cell in d[r]:
            cell.border = GARIS

    t = wb.create_sheet("Pertanyaan ke katering")
    judul(t, "Pertanyaan Sebelum Tanda Tangan Katering", "Tandai jawabannya supaya tidak ada biaya kejutan.")
    header(t, 4, ["Pertanyaan", "Status", "Jawaban katering"], [70, 14, 40])
    for q in TANYA_KATERING:
        t.append([q, "Belum", ""])
        r = t.max_row
        t[f"A{r}"].alignment = Alignment(wrap_text=True, vertical="top")
        for cell in t[r]:
            cell.border = GARIS
    dropdown(t, f"B5:B{4 + len(TANYA_KATERING)}", ["Belum", "Sudah", "Perlu dicek"])
    return wb


# ---------------------------------------------------------------- seserahan
# (untuk, kategori, barang). Tanpa harga contoh: harga seserahan sangat bergantung merek, jadi diisi sendiri.
SESERAHAN = [
    ("Wanita", "Perlengkapan ibadah", "Mukena"),
    ("Wanita", "Perlengkapan ibadah", "Sajadah"),
    ("Wanita", "Perlengkapan ibadah", "Al-Qur'an"),
    ("Wanita", "Perlengkapan ibadah", "Tasbih"),
    ("Wanita", "Pakaian", "Gamis atau dress"),
    ("Wanita", "Pakaian", "Kebaya atau baju pesta"),
    ("Wanita", "Pakaian", "Baju kerja"),
    ("Wanita", "Pakaian", "Piyama"),
    ("Wanita", "Pakaian dalam", "Set pakaian dalam"),
    ("Wanita", "Pakaian dalam", "Kaus kaki"),
    ("Wanita", "Alat mandi", "Handuk"),
    ("Wanita", "Alat mandi", "Sabun dan sampo"),
    ("Wanita", "Alat mandi", "Sikat gigi dan pasta gigi"),
    ("Wanita", "Skincare", "Pembersih wajah"),
    ("Wanita", "Skincare", "Pelembap"),
    ("Wanita", "Skincare", "Sunscreen"),
    ("Wanita", "Skincare", "Serum atau toner"),
    ("Wanita", "Skincare", "Body lotion"),
    ("Wanita", "Makeup", "Bedak dan foundation"),
    ("Wanita", "Makeup", "Lipstik"),
    ("Wanita", "Makeup", "Pensil alis dan maskara"),
    ("Wanita", "Tas dan sepatu", "Tas"),
    ("Wanita", "Tas dan sepatu", "Sepatu"),
    ("Wanita", "Tas dan sepatu", "Sandal"),
    ("Wanita", "Perhiasan", "Kalung, gelang, atau anting"),
    ("Wanita", "Parfum", "Parfum"),
    ("Wanita", "Makanan", "Kue tradisional atau bolu"),
    ("Wanita", "Buah", "Buah segar"),
    ("Pria", "Perlengkapan ibadah", "Sarung, sajadah, atau peci"),
    ("Pria", "Pakaian", "Kemeja, batik, atau baju koko"),
    ("Pria", "Perawatan", "Parfum dan perlengkapan cukur"),
    ("Pria", "Tas dan sepatu", "Sepatu, ikat pinggang, atau dompet"),
    ("Pria", "Makanan", "Kue untuk keluarga pria"),
]

TANYA_SELERA = [
    ("Ukuran baju (S/M/L atau lingkar dada)", "Pakaian"),
    ("Model baju yang sering dipakai", "Pakaian"),
    ("Ukuran pakaian dalam", "Pakaian dalam"),
    ("Nomor sepatu dan sandal", "Tas dan sepatu"),
    ("Tinggi hak yang nyaman", "Tas dan sepatu"),
    ("Tas yang paling dibutuhkan (kerja, harian, pesta)", "Tas dan sepatu"),
    ("Jenis kulit wajah (kering, berminyak, kombinasi, sensitif)", "Skincare"),
    ("Merek skincare yang sudah cocok", "Skincare"),
    ("Bahan yang membuat kulit iritasi", "Skincare"),
    ("Shade foundation atau bedak yang dipakai sekarang", "Makeup"),
    ("Warna lipstik favorit", "Makeup"),
    ("Aroma parfum yang disukai", "Parfum"),
    ("Ukuran cincin dan lingkar pergelangan", "Perhiasan"),
    ("Kadar dan warna emas yang disukai", "Perhiasan"),
    ("Warna mukena dan bahan yang nyaman", "Perlengkapan ibadah"),
    ("Warna favorit untuk tema kotak", "Kotak"),
    ("Alergi makanan di keluarga penerima", "Makanan"),
    ("Barang yang sudah punya dan tidak perlu dibelikan", "Semua"),
]


def buat_seserahan():
    wb = Workbook()
    d = wb.active
    d.title = "Daftar seserahan"
    judul(d, "List Seserahan Pernikahan",
          "Isi sel kuning. Hapus barang yang tidak dipakai, tambah barang lain di baris kosong. Total di kanan dihitung otomatis.")
    header(d, 4, ["Untuk", "Kategori", "Barang", "Ukuran / merek / shade", "Anggaran", "Harga aktual", "Kotak ke-", "Status", "Catatan"],
           [10, 20, 32, 26, 15, 15, 9, 11, 26])
    for untuk, kat, barang in SESERAHAN:
        d.append([untuk, kat, barang, None, None, None, None, "Belum", None])
    akhir = d.max_row + 20
    for r in range(5, akhir + 1):
        for col in "DEFGI":
            d[f"{col}{r}"].fill = INPUT_FILL
        for col in "EF":
            d[f"{col}{r}"].number_format = RP
        for cell in d[r][:9]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    dropdown(d, f"A5:A{akhir}", ["Wanita", "Pria"])
    dropdown(d, f"H5:H{akhir}", ["Belum", "Dibeli", "Dikemas"])
    d.conditional_formatting.add(f"A5:I{akhir}", FormulaRule(formula=['$H5="Dikemas"'], fill=PatternFill("solid", fgColor="E3F1E0")))
    d.conditional_formatting.add(f"A5:I{akhir}", FormulaRule(formula=['AND($E5<>"",$F5<>"",$F5>$E5)'], font=Font(color="B42318", bold=True)))
    ringkas = [
        ("Total anggaran", f"=SUM(E5:E{akhir})", RP),
        ("Total belanja", f"=SUM(F5:F{akhir})", RP),
        ("Sisa anggaran", "=L5-L6", RP),
        ("Barang", f'=COUNTA(C5:C{akhir})', "0"),
        ("Sudah dibeli / dikemas", f'=COUNTIF(H5:H{akhir},"Dibeli")+COUNTIF(H5:H{akhir},"Dikemas")', "0"),
        ("Jumlah kotak", f'=SUMPRODUCT((G5:G{akhir}<>"")/COUNTIF(G5:G{akhir},G5:G{akhir}&""))', "0"),
    ]
    for i, (lbl, rumus, fmt) in enumerate(ringkas, start=5):
        d[f"K{i}"], d[f"L{i}"] = lbl, rumus
        d[f"K{i}"].font = Font(bold=True)
        d[f"L{i}"].number_format = fmt
    d.column_dimensions["K"].width = 24
    d.column_dimensions["L"].width = 16
    d["K12"] = "Harga aktual merah = melebihi anggaran barang itu."
    d["K12"].font = Font(italic=True, color="7A7065")
    d["K14"] = KAKI + "seserahan-pernikahan"
    d["K14"].font = Font(color="7A7065")

    u = wb.create_sheet("Ukuran & selera")
    judul(u, "Tanyakan Sebelum Belanja", "Jawab bersama calon pengantin, atau tanyakan lewat keluarga kalau ingin tetap jadi kejutan.")
    header(u, 4, ["Pertanyaan", "Untuk kotak", "Jawaban"], [52, 20, 40])
    for q, kat in TANYA_SELERA:
        r = u.max_row + 1
        u.append([q, kat, None])
        u[f"C{r}"].fill = INPUT_FILL
        for cell in u[r]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)

    k = wb.create_sheet("Kotak & pembawa")
    judul(k, "Kotak dan Pembawa Seserahan",
          "Jumlah barang dan anggaran per kotak diambil dari kolom Kotak ke- di tab Daftar seserahan. Urutan baris = urutan masuk rombongan.")
    header(k, 4, ["Kotak ke-", "Isi utama", "Model kotak", "Pembawa", "Jumlah barang", "Anggaran", "Catatan"],
           [9, 30, 16, 24, 13, 15, 28])
    rg, re_ = f"'Daftar seserahan'!$G$5:$G${akhir}", f"'Daftar seserahan'!$E$5:$E${akhir}"
    for n in range(1, 12):
        r = k.max_row + 1
        k.append([n, None, None, None, f"=COUNTIF({rg},A{r})", f"=SUMIF({rg},A{r},{re_})", None])
        k[f"F{r}"].number_format = RP
        for col in "BCDG":
            k[f"{col}{r}"].fill = INPUT_FILL
        for cell in k[r]:
            cell.border = GARIS
    dropdown(k, f"C5:C{k.max_row}", ["Terbuka (kaca/akrilik)", "Hidden (tertutup)", "Keranjang", "Lainnya"])
    return wb


# ---------------------------------------------------------------- family gathering
# Sama dengan tabel di artikel family-gathering; tanpa harga contoh (diisi dari penawaran).
FG_1HARI = [
    ("Registrasi, pembagian kaos dan kelompok, sarapan", 60, "Panitia registrasi", "Meja registrasi"),
    ("Pembukaan, doa, dan sambutan", 30, "MC", "Panggung"),
    ("Ice breaking", 30, "MC", "Lapangan"),
    ("Games kelompok dan lomba anak (area terpisah)", 120, "Koordinator games", "Lapangan"),
    ("Ishoma: makan siang dan salat", 90, "Konsumsi", "Area makan"),
    ("Hiburan dan kuis keluarga", 60, "MC", "Panggung"),
    ("Doorprize dan pengumuman pemenang", 60, "MC", "Panggung"),
    ("Foto bersama per divisi atau keluarga, penutupan", 30, "Fotografer", "Panggung"),
]
FG_HARI1 = [
    ("Kumpul, absensi, berangkat, tiba di lokasi", 180, "Koordinator transport", "Titik kumpul"),
    ("Pembukaan, makan siang, pembagian kamar", 120, "MC", "Area makan"),
    ("Waktu bebas: kolam renang atau istirahat", 120, "Panitia", "Villa / hotel"),
    ("Games kelompok dan lomba anak", 150, "Koordinator games", "Lapangan"),
    ("Mandi, salat, persiapan makan malam", 90, "Panitia", "Kamar"),
    ("Makan malam, BBQ, hiburan, doorprize", 180, "MC", "Area makan"),
]
FG_HARI2 = [
    ("Senam pagi atau jalan santai, sarapan", 90, "Panitia", "Lapangan"),
    ("Games antargenerasi atau outbound ringan", 120, "Koordinator games", "Lapangan"),
    ("Pengumuman pemenang, foto bersama, penutupan", 90, "MC", "Panggung"),
    ("Check-out dan pulang", 60, "Koordinator transport", "Lobi"),
]
FG_GAMES = [
    ("Bakiak atau terompah panjang", "Outdoor, tim dewasa dan remaja", "Bakiak 3 sampai 5 orang"),
    ("Estafet karet dengan sedotan", "Indoor dan outdoor, semua umur", "Karet gelang, sedotan"),
    ("Pipa bocor", "Outdoor, tim campuran", "Pipa berlubang, ember, bola pingpong"),
    ("Tarik tambang", "Outdoor, antardivisi atau antarkeluarga", "Tambang"),
    ("Kuis keluarga", "Indoor, semua umur", "Daftar pertanyaan, bel"),
    ("Tebak gaya", "Indoor, semua umur", "Kartu kata"),
    ("Treasure hunt", "Venue luas, tim campuran", "Petunjuk dan hadiah"),
    ("Estafet kelereng dengan sendok", "Anak-anak", "Kelereng, sendok"),
    ("Lomba mewarnai", "Anak kecil, di tempat teduh", "Kertas gambar, krayon"),
]
FG_POS = ["Venue atau tiket masuk", "Transport (bus, tol, parkir)", "Konsumsi", "Kaos dan spanduk", "MC dan hiburan",
          "Sound system", "Games dan hadiah lomba", "Doorprize", "Dokumentasi (foto, video)", "Photobooth",
          "Penginapan (kalau menginap)", "P3K", "Dana cadangan"]


def buat_family_gathering():
    wb = Workbook()
    slug = "family-gathering"
    sheet_rundown(wb, "Rundown 1 hari", time(7, 30), FG_1HARI, pertama=True, slug=slug)
    sheet_rundown(wb, "2H1M hari 1", time(8, 0), FG_HARI1, slug=slug)
    sheet_rundown(wb, "2H1M hari 2", time(6, 0), FG_HARI2, slug=slug)

    g = wb.create_sheet("Games")
    judul(g, "Daftar Games Family Gathering", "Batasi tiap games 15 sampai 20 menit. Siapkan cadangan indoor kalau hujan.")
    header(g, 4, ["Games", "Cocok untuk", "Alat", "Penanggung jawab", "Status alat", "Catatan"], [30, 34, 34, 20, 13, 28])
    for row in FG_GAMES:
        r = g.max_row + 1
        g.append(list(row) + [None, "Belum", None])
        for cell in g[r]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    dropdown(g, f"E5:E{g.max_row + 15}", ["Belum", "Dibeli", "Siap"])

    a = wb.create_sheet("Anggaran")
    judul(a, "Anggaran Family Gathering", "Isi jumlah peserta dan harga dari penawaran di sel kuning. Total dan biaya per peserta dihitung otomatis.")
    for i, (lbl, v) in enumerate([("Peserta dewasa", None), ("Peserta anak", None), ("Total peserta", "=B4+B5")], start=4):
        a[f"A{i}"], a[f"B{i}"] = lbl, v
        a[f"A{i}"].font = Font(bold=True)
    a["B4"].fill = a["B5"].fill = INPUT_FILL
    h = 8
    for i, (k, w) in enumerate(zip(["Pos", "Jumlah", "Harga satuan", "Total", "Catatan"], [32, 10, 16, 16, 34]), start=1):
        c = a.cell(row=h, column=i, value=k)
        c.font, c.fill = HEAD, HEAD_FILL
        a.column_dimensions[c.column_letter].width = w
    for j, pos in enumerate(FG_POS, start=h + 1):
        a.append([pos, None, None, f'=IF(OR(B{j}="",C{j}=""),"",B{j}*C{j})', None])
        a[f"B{j}"].fill = a[f"C{j}"].fill = INPUT_FILL
        a[f"C{j}"].number_format = a[f"D{j}"].number_format = RP
        for cell in a[j]:
            cell.border = GARIS
    t = a.max_row + 1
    a.append(["TOTAL", None, None, f"=SUM(D{h + 1}:D{t - 1})", None])
    a.append(["Biaya per peserta", None, None, f'=IF(N(B6)=0,"",D{t}/B6)', "Total dibagi total peserta"])
    for r in (t, t + 1):
        a[f"A{r}"].font = a[f"D{r}"].font = Font(bold=True)
        a[f"D{r}"].number_format = RP
    a[f"A{t + 3}"] = KAKI + slug
    a[f"A{t + 3}"].font = Font(color="7A7065")
    return wb


# ---------------------------------------------------------------- bukber alumni/komunitas
# Patokan maghrib 18.00 (Jabodetabek 17.45–18.15 tergantung musim); pengguna menggeser jam mulai.
BUKBER_RUNDOWN = [
    ("Peserta datang, registrasi dan bayar iuran, photobooth dibuka", 45, "Bendahara", "Meja registrasi"),
    ("Pembukaan, sambutan ketua, perkenalan singkat", 20, "MC", "Ruang acara"),
    ("Kultum atau tausiyah singkat", 15, "Pengisi kultum", "Ruang acara"),
    ("Doa dan menunggu azan", 10, "MC", "Ruang acara"),
    ("Berbuka dengan takjil", 10, "Konsumsi", "Meja"),
    ("Salat maghrib berjamaah (photobooth dijeda)", 15, "Imam", "Musala"),
    ("Makan besar dan ngobrol", 40, "Konsumsi", "Meja"),
    ("Games, kuis angkatan, atau santunan", 25, "Koordinator acara", "Ruang acara"),
    ("Doorprize, foto bersama angkatan, penutupan sebelum isya", 20, "MC", "Ruang acara"),
]
BUKBER_POS = [
    ("Paket bukber per orang (resto/hotel)", True),
    ("Minimum charge atau sewa ruang privat", False),
    ("Photobooth", False),
    ("Doorprize", False),
    ("Banner, name tag, cetak", False),
    ("Santunan (kalau ada)", False),
    ("Cadangan tak terduga", False),
]
BUKBER_TUGAS = [
    ("Ketua", "Tentukan tanggal, kontak utama ke venue dan vendor"),
    ("Bendahara", "Pegang iuran, catat yang sudah bayar, bayar DP venue"),
    ("Humas", "Sebar undangan, rekap konfirmasi hadir, grup WA"),
    ("Acara", "MC, kultum, games, doorprize"),
    ("Konsumsi dan venue", "Menu, takjil siap sebelum azan, musala, parkir"),
    ("Dokumentasi", "Photobooth, foto bersama angkatan, unggah galeri"),
]
BUKBER_GAMES = [
    ("Tebak foto lama", "Tampilkan foto masa sekolah/awal komunitas, tebak siapa", "Proyektor atau layar TV"),
    ("Kuis angkatan", "Pertanyaan soal guru, kejadian, atau tempat nongkrong dulu", "Kertas jawaban"),
    ("Tebak lagu religi", "Putar intro lagu Ramadan, tebak judulnya", "Speaker"),
    ("Sambung ayat atau doa harian", "Untuk organisasi atau komunitas keagamaan", "-"),
    ("Undian doorprize", "Nomor dari kartu registrasi, diundi setelah makan", "Kartu nomor, toples"),
]


def buat_bukber():
    wb = Workbook()
    slug = "acara-bukber"
    sheet_rundown(wb, "Bukber", time(16, 30), BUKBER_RUNDOWN, pertama=True, slug=slug)
    wb.active["A2"] = "Patokan maghrib 18.00. Ubah jam mulai di sel kuning mengikuti jadwal imsakiyah di tanggal acara."

    a = wb.create_sheet("Iuran")
    judul(a, "Kalkulator Iuran Bukber", "Isi sel kuning. Iuran per orang dibulatkan ke atas ke ribuan terdekat.")
    a["A4"], a["B4"] = "Jumlah peserta yang sudah konfirmasi", None
    a["A4"].font = Font(bold=True)
    a["B4"].fill = INPUT_FILL
    h = 6
    for i, (k, w) in enumerate(zip(["Pos", "Per orang?", "Harga", "Total", "Catatan"], [40, 11, 16, 16, 34]), start=1):
        c = a.cell(row=h, column=i, value=k)
        c.font, c.fill = HEAD, HEAD_FILL
        a.column_dimensions[c.column_letter].width = w
    for j, (pos, per) in enumerate(BUKBER_POS, start=h + 1):
        a.append([pos, "Ya" if per else "Tidak", None, f'=IF(C{j}="","",IF(B{j}="Ya",C{j}*$B$4,C{j}))', None])
        a[f"B{j}"].fill = a[f"C{j}"].fill = INPUT_FILL
        a[f"C{j}"].number_format = a[f"D{j}"].number_format = RP
        for cell in a[j]:
            cell.border = GARIS
    dropdown(a, f"B{h + 1}:B{h + 15}", ["Ya", "Tidak"])
    t = a.max_row + 1
    a.append(["TOTAL", None, None, f"=SUM(D{h + 1}:D{t - 1})", None])
    a.append(["Iuran per orang", None, None, f'=IF(N(B4)=0,"",ROUNDUP(D{t}/B4,-3))', "Total dibagi peserta, dibulatkan ke atas"])
    for r in (t, t + 1):
        a[f"A{r}"].font = a[f"D{r}"].font = Font(bold=True)
        a[f"D{r}"].number_format = RP
    a[f"A{t + 3}"] = "Isi harga dari penawaran venue dan vendor. Pos yang tidak dipakai biarkan kosong."
    a[f"A{t + 4}"] = KAKI + slug
    a[f"A{t + 4}"].font = Font(color="7A7065")

    ps = wb.create_sheet("Peserta")
    judul(ps, "Daftar Peserta dan Iuran", "Status hadir dan bayar memakai pilihan; rekap di kanan dihitung otomatis.")
    header(ps, 4, ["No", "Nama", "Kelas / divisi", "No. WA", "Hadir", "Sudah bayar", "Catatan"], [5, 28, 16, 16, 12, 13, 26])
    for i in range(1, 101):
        ps.append([i, None, None, None, None, None, None])
        for cell in ps[4 + i]:
            cell.border = GARIS
    dropdown(ps, "E5:E104", ["Ya", "Mungkin", "Tidak"])
    dropdown(ps, "F5:F104", ["Sudah", "Belum"])
    for r, (lbl, f) in enumerate([("Konfirmasi hadir", '=COUNTIF(E5:E104,"Ya")'), ("Masih ragu", '=COUNTIF(E5:E104,"Mungkin")'),
                                  ("Sudah bayar", '=COUNTIF(F5:F104,"Sudah")'), ("Belum bayar (hadir)", '=COUNTIFS(E5:E104,"Ya",F5:F104,"Belum")')], start=4):
        ps[f"I{r}"], ps[f"J{r}"] = lbl, f
        ps[f"I{r}"].font = Font(bold=True)
    ps.column_dimensions["I"].width = 20

    pn = wb.create_sheet("Panitia & games")
    judul(pn, "Pembagian Tugas dan Ide Games", "Satu orang bisa memegang dua tugas kalau panitianya kecil.")
    header(pn, 4, ["Tugas", "Isi pekerjaan", "Nama", "Status"], [20, 52, 20, 12])
    for tugas, isi in BUKBER_TUGAS:
        pn.append([tugas, isi, None, "Belum"])
    dropdown(pn, "D5:D20", ["Belum", "Jalan", "Beres"])
    g0 = pn.max_row + 2
    for i, k in enumerate(["Games", "Cara main", "Alat"], start=1):
        c = pn.cell(row=g0, column=i, value=k)
        c.font, c.fill = HEAD, HEAD_FILL
    for row in BUKBER_GAMES:
        pn.append(list(row))
    for row in pn.iter_rows(min_row=5, max_row=pn.max_row):
        for cell in row:
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    pn.cell(row=pn.max_row + 2, column=1, value=KAKI + slug).font = Font(color="7A7065")
    return wb


# ---------------------------------------------------------------- Imlek (keluarga)
IMLEK_CHECKLIST = [
    ("H-4 minggu", 28, [
        ("Sepakati kumpul keluarga: di rumah siapa, malam Imlek atau hari pertama", "Keluarga"),
        ("Pesan meja restoran untuk makan malam keluarga (malam Imlek cepat penuh)", "Makan"),
        ("Booking photobooth atau fotografer kalau ada open house", "Foto"),
    ]),
    ("H-3 minggu", 21, [
        ("Pesan kue keranjang dan kue kering", "Makan"),
        ("Pesan hampers untuk relasi dan kerabat jauh", "Hadiah"),
        ("Beli atau jahit baju baru (warna cerah, hindari dominan hitam/putih)", "Busana"),
    ]),
    ("H-2 minggu", 14, [
        ("Tukar uang baru di bank untuk angpao", "Angpao"),
        ("Beli amplop angpao merah", "Angpao"),
        ("Susun daftar penerima angpao di tab Angpao", "Angpao"),
        ("Kirim hampers ke luar kota", "Hadiah"),
    ]),
    ("H-1 minggu", 7, [
        ("Bersih-bersih rumah menyeluruh, termasuk buang barang rusak", "Rumah"),
        ("Pasang lampion, chunlian di pintu, dan aksara Fu", "Rumah"),
        ("Potong rambut", "Busana"),
        ("Beli jeruk mandarin, bunga, dan bahan masakan", "Makan"),
    ]),
    ("H-1 (malam Imlek)", 1, [
        ("Siapkan meja sembahyang leluhur (bagi keluarga yang menjalankan)", "Ibadah"),
        ("Isi semua amplop angpao", "Angpao"),
        ("Makan malam keluarga", "Makan"),
        ("Sapu dan buang sampah terakhir sebelum tengah malam", "Rumah"),
    ]),
    ("Hari pertama", 0, [
        ("Ibadah sesuai keyakinan: klenteng, vihara, atau gereja", "Ibadah"),
        ("Kunjungi orang tua dan kerabat tertua lebih dulu", "Keluarga"),
        ("Foto keluarga lengkap selagi semua berkumpul", "Foto"),
        ("Bagikan angpao", "Angpao"),
    ]),
    ("Cap Go Meh (hari ke-15)", -14, [
        ("Kumpul dan makan lontong Cap Go Meh", "Makan"),
        ("Turunkan dekorasi Imlek", "Rumah"),
    ]),
]


def buat_persiapan_imlek():
    wb = Workbook()
    ws = wb.active
    ws.title = "Mulai di sini"
    slug = "persiapan-imlek"
    judul(ws, "Checklist Persiapan Imlek", "Isi tanggal Imlek tahun ini di sel kuning; tenggat di tab Checklist dihitung otomatis.")
    ws["A4"], ws["B4"] = "Tanggal Imlek", date(2027, 2, 6)
    ws["B4"].number_format = "dddd, d mmmm yyyy"
    ws["B4"].fill = INPUT_FILL
    ws["A4"].font = Font(bold=True)
    ws["A6"] = "Tab Checklist: ubah status Belum / Proses / Selesai. Tugas lewat tenggat yang belum selesai berwarna merah."
    ws["A7"] = "Tab Angpao: daftar penerima, nominal, dan status amplop. Total dihitung otomatis."
    ws["A8"] = "Tab Belanja: kue, buah, dekorasi, dan hampers beserta anggarannya."
    ws["A10"] = KAKI + slug
    ws["A10"].font = Font(color="7A7065")
    ws.column_dimensions["A"].width = 22
    ws.column_dimensions["B"].width = 34

    c = wb.create_sheet("Checklist")
    header(c, 1, ["Tahap", "Tugas", "Kategori", "Penanggung jawab", "Hari sebelum Imlek", "Tenggat", "Status", "Catatan"],
           [20, 62, 12, 18, 11, 20, 11, 28])
    r = 2
    for tahap, hari, tugas in IMLEK_CHECKLIST:
        for t, kat in tugas:
            c.append([tahap, t, kat, "", hari, f"='Mulai di sini'!$B$4-E{r}", "Belum", ""])
            c[f"F{r}"].number_format = "ddd, d mmm yyyy"
            for cell in c[r]:
                cell.border = GARIS
                cell.alignment = Alignment(vertical="top", wrap_text=True)
            r += 1
    akhir = r + 30
    dropdown(c, f"G2:G{akhir}", ["Belum", "Proses", "Selesai"])
    dropdown(c, f"C2:C{akhir}", ["Keluarga", "Rumah", "Makan", "Busana", "Angpao", "Hadiah", "Ibadah", "Foto"])
    c.conditional_formatting.add(f"A2:H{akhir}", FormulaRule(formula=['$G2="Selesai"'], fill=PatternFill("solid", fgColor="E3F1E0")))
    c.conditional_formatting.add(f"A2:H{akhir}", FormulaRule(formula=['AND($F2<>"",$F2<TODAY(),$G2<>"Selesai")'], font=Font(color="B42318", bold=True)))

    a = wb.create_sheet("Angpao")
    judul(a, "Daftar Angpao", "Nominal genap, hindari angka 4. Isi sel kuning; total di bawah dihitung otomatis.")
    header(a, 4, ["No", "Nama penerima", "Hubungan", "Nominal", "Amplop sudah diisi", "Sudah diberikan"], [5, 28, 18, 16, 16, 16])
    for i in range(1, 51):
        a.append([i, None, None, None, None, None])
        a[f"D{4 + i}"].number_format = RP
        for col in "BCD":
            a[f"{col}{4 + i}"].fill = INPUT_FILL
        for cell in a[4 + i]:
            cell.border = GARIS
    dropdown(a, "C5:C54", ["Anak", "Keponakan", "Cucu", "Orang tua", "Kakek/nenek", "Karyawan/ART", "Lainnya"])
    dropdown(a, "E5:F54", ["Belum", "Sudah"])
    a["H4"], a["I4"] = "Total angpao", "=SUM(D5:D54)"
    a["H5"], a["I5"] = "Jumlah penerima", "=COUNTA(B5:B54)"
    a["H6"], a["I6"] = "Amplop belum diisi", '=COUNTIF(E5:E54,"Belum")'
    a["I4"].number_format = RP
    for rr in (4, 5, 6):
        a[f"H{rr}"].font = Font(bold=True)
    a.column_dimensions["H"].width = 20
    a.column_dimensions["I"].width = 16

    b = wb.create_sheet("Belanja")
    judul(b, "Belanja Imlek", "Isi jumlah dan harga satuan; subtotal dan total dihitung otomatis.")
    header(b, 4, ["Barang", "Kelompok", "Jumlah", "Harga satuan", "Subtotal", "Sudah dibeli"], [34, 14, 10, 16, 16, 13])
    barang = [("Kue keranjang", "Makanan"), ("Kue kering", "Makanan"), ("Jeruk mandarin", "Makanan"),
              ("Bahan makan malam Imlek", "Makanan"), ("Lampion", "Dekorasi"), ("Chunlian (kertas harapan pintu)", "Dekorasi"),
              ("Aksara Fu", "Dekorasi"), ("Bunga", "Dekorasi"), ("Amplop angpao", "Angpao"), ("Hampers relasi", "Hadiah"),
              ("Baju baru", "Busana"), ("Photobooth / fotografer", "Foto")]
    for i, (n, k) in enumerate(barang, start=5):
        b.append([n, k, None, None, f'=IF(C{i}="","",C{i}*D{i})', "Belum"])
        b[f"D{i}"].number_format = b[f"E{i}"].number_format = RP
        b[f"C{i}"].fill = b[f"D{i}"].fill = INPUT_FILL
        for cell in b[i]:
            cell.border = GARIS
    for i in range(5 + len(barang), 30):
        b.append([None, None, None, None, f'=IF(C{i}="","",C{i}*D{i})', None])
        b[f"D{i}"].number_format = b[f"E{i}"].number_format = RP
    dropdown(b, "F5:F29", ["Belum", "Sudah"])
    b["A31"], b["E31"] = "TOTAL", "=SUM(E5:E29)"
    b["A31"].font = b["E31"].font = Font(bold=True)
    b["E31"].number_format = RP
    b["A33"] = KAKI + slug
    b["A33"].font = Font(color="7A7065")
    return wb


# ---------------------------------------------------------------- Imlek (kantor)
IMLEK_KANTOR_RUNDOWN = [
    ("Karyawan datang, registrasi, photobooth dibuka", 30, "Panitia", "Lobi"),
    ("Pembukaan oleh MC, sambutan pimpinan", 15, "MC", "Ruang acara"),
    ("Pertunjukan barongsai dan petik angpao (cai qing)", 20, "Koordinator barongsai", "Lobi / halaman"),
    ("Makan bersama menu Imlek", 40, "Katering", "Ruang acara"),
    ("Games: teka-teki lampion, lomba sumpit, tebak shio", 30, "Koordinator acara", "Ruang acara"),
    ("Lucky draw angpao", 15, "MC", "Panggung"),
    ("Foto bersama per divisi, penutupan", 20, "Fotografer", "Area foto"),
]
IMLEK_KANTOR_CHECKLIST = [
    (30, "Ajukan proposal dan anggaran ke manajemen", "Panitia"),
    (28, "Kunci tanggal, venue, dan jumlah peserta", "Panitia"),
    (25, "Booking barongsai (pekan Imlek sampai Cap Go Meh paling padat)", "Hiburan"),
    (25, "Booking photobooth dan kirim logo untuk frame", "Dokumentasi"),
    (21, "Pilih katering; pastikan menu halal bila ada karyawan muslim", "Konsumsi"),
    (14, "Kirim undangan dan dress code", "Panitia"),
    (14, "Siapkan hadiah lucky draw dan amplop angpao", "Hadiah"),
    (10, "Pesan dekorasi: lampion, chunlian, pohon angpao, area foto", "Dekorasi"),
    (7, "Susun teka-teki lampion dan perlengkapan games", "Acara"),
    (3, "Pasang dekorasi di lobi dan ruang acara", "Dekorasi"),
    (1, "Rapat teknis dengan vendor, cek listrik untuk photobooth", "Panitia"),
]
IMLEK_KANTOR_GAMES = [
    ("Teka-teki lampion", "Teka-teki ditempel di lampion; yang menjawab benar mengambil angpao kecil", "Lampion, kertas teka-teki, angpao"),
    ("Lomba sumpit", "Pindahkan kacang atau kelereng dari satu mangkuk ke mangkuk lain dengan sumpit dalam 1 menit", "Sumpit, mangkuk, kacang"),
    ("Tebak shio", "Peserta menebak shio rekan kerja dari tahun lahir yang dibacakan", "Tabel shio"),
    ("Estafet jeruk", "Jeruk dioper tanpa tangan, dijepit dagu, antarbaris per divisi", "Jeruk mandarin"),
    ("Lomba kostum", "Penilaian busana bertema Imlek; pemenang dapat angpao", "Kertas nilai"),
]


def buat_imlek_kantor():
    wb = Workbook()
    slug = "acara-imlek-di-kantor"
    sheet_rundown(wb, "Acara Imlek kantor", time(15, 0), IMLEK_KANTOR_RUNDOWN, pertama=True, slug=slug)

    c = wb.create_sheet("Checklist panitia")
    judul(c, "Checklist Panitia Imlek Kantor", "Isi tanggal acara di sel kuning; tenggat dihitung otomatis.")
    c["A3"], c["B3"] = "Tanggal acara", date(2027, 2, 4)
    c["B3"].number_format = "dddd, d mmmm yyyy"
    c["B3"].fill = INPUT_FILL
    c["A3"].font = Font(bold=True)
    header(c, 5, ["Hari sebelum acara", "Tugas", "Bagian", "Tenggat", "Nama", "Status"], [11, 60, 14, 18, 18, 11])
    for i, (hari, tugas, bagian) in enumerate(IMLEK_KANTOR_CHECKLIST, start=6):
        c.append([hari, tugas, bagian, f"=$B$3-A{i}", None, "Belum"])
        c[f"D{i}"].number_format = "ddd, d mmm yyyy"
        for cell in c[i]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    akhir = 6 + len(IMLEK_KANTOR_CHECKLIST) + 10
    dropdown(c, f"F6:F{akhir}", ["Belum", "Jalan", "Beres"])
    c.conditional_formatting.add(f"A6:F{akhir}", FormulaRule(formula=['$F6="Beres"'], fill=PatternFill("solid", fgColor="E3F1E0")))
    c.conditional_formatting.add(f"A6:F{akhir}", FormulaRule(formula=['AND($D6<>"",$D6<TODAY(),$F6<>"Beres")'], font=Font(color="B42318", bold=True)))

    a = wb.create_sheet("Anggaran")
    judul(a, "Anggaran Acara Imlek Kantor", "Isi sel kuning dari penawaran vendor; total dan biaya per orang dihitung otomatis.")
    a["A3"], a["B3"] = "Jumlah peserta", None
    a["A3"].font = Font(bold=True)
    a["B3"].fill = INPUT_FILL
    header(a, 5, ["Pos", "Biaya", "Catatan"], [36, 16, 40])
    pos = ["Venue / sewa ruang", "Katering", "Dekorasi", "Barongsai", "Photobooth", "Hadiah lucky draw", "Angpao games",
           "Sound system & MC", "Dokumentasi foto/video", "Lain-lain"]
    for i, p in enumerate(pos, start=6):
        a.append([p, None, None])
        a[f"B{i}"].number_format = RP
        a[f"B{i}"].fill = INPUT_FILL
        for cell in a[i]:
            cell.border = GARIS
    t = 6 + len(pos)
    a.append(["TOTAL", f"=SUM(B6:B{t - 1})", None])
    a.append(["Biaya per orang", f'=IF(N(B3)=0,"",B{t}/B3)', None])
    for rr in (t, t + 1):
        a[f"A{rr}"].font = a[f"B{rr}"].font = Font(bold=True)
        a[f"B{rr}"].number_format = RP

    g = wb.create_sheet("Ide games")
    judul(g, "Ide Games Imlek di Kantor", "Pilih dua atau tiga; satu games cukup 10 menit.")
    header(g, 4, ["Games", "Cara main", "Alat"], [20, 64, 30])
    for row in IMLEK_KANTOR_GAMES:
        g.append(list(row))
    for row in g.iter_rows(min_row=5, max_row=g.max_row):
        for cell in row:
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    g.cell(row=g.max_row + 2, column=1, value=KAKI + slug).font = Font(color="7A7065")
    return wb


# ---------------------------------------------------------------- sangjit
# (baki, isi, makna, yang dikembalikan ke pihak pria). Sumber: Popbela, IDN Times, Hipwee, WeddingMarket (cek 17 Des 2026).
SANGJIT_BAKI = [
    ("Angpao uang susu", "Amplop merah untuk orang tua mempelai wanita", "Terima kasih telah membesarkan mempelai wanita", "Boleh diambil seluruhnya"),
    ("Angpao uang pesta", "Amplop merah, nominal sering mengikuti usia mempelai wanita", "Modal resepsi", "Sebagian, aturannya tergantung keluarga"),
    ("Perhiasan", "Kalung (wajib), cincin, anting, gelang; berat tanpa angka 4", "Ikatan", "Tidak"),
    ("Kain atau pakaian", "Bahan pakaian", "Pria mencukupi sandang istrinya", "Tidak"),
    ("Tas dan sepatu", "Pelengkap baki pakaian", "Pria mencukupi sandang istrinya", "Tidak"),
    ("Kosmetik", "Kosmetik dan perlengkapan mandi", "", "Tidak"),
    ("Buah", "12 atau 18 buah: apel, jeruk, anggur", "Kedamaian dan rezeki", "Separuh"),
    ("Kue", "Kue mangkuk merah, kue keranjang, pia, kue wijen", "Pernikahan harmonis dan berlimpah", "Separuh"),
    ("Lilin naga & burung hong", "2 pasang lilin merah berpita merah", "Perlindungan", "Sepasang (satu pasang disimpan)"),
    ("Kaki babi atau makanan kaleng", "Sepasang kaki babi, atau 8–12 kaleng lengkeng/leci dan kacang polong", "Keselamatan", "Separuh"),
    ("Arak atau wine", "2 botol arak, sampanye, atau wine merah", "", "Ditukar 2 botol sirup merah"),
    ("Pelengkap", "Cermin, pita 囍, koin bertulisan 福", "", "Tidak"),
]
SANGJIT_BALASAN = ["Kemeja", "Celana", "Ikat pinggang", "Dompet", "Jam tangan", "Parfum", "Sepatu", "Pakaian dalam dan saputangan",
                   "Permen atau cokelat", "Angpao untuk setiap pembawa baki"]
SANGJIT_RUNDOWN = [
    ("Wakil keluarga wanita yang sudah menikah menunggu di pintu", 10, "Keluarga wanita", "Pintu masuk"),
    ("Rombongan pria tiba; baki dibawa kerabat yang belum menikah", 15, "Keluarga pria", "Pintu masuk"),
    ("Penyerahan baki: orang tua, lalu mempelai, lalu keluarga lain", 20, "MC / sesepuh", "Ruang tamu"),
    ("Baki dibawa ke kamar; keluarga wanita mengambil bagiannya", 15, "Keluarga wanita", "Kamar"),
    ("Ramah tamah, foto keluarga, dan makan siang", 60, "Keluarga wanita", "Ruang makan"),
    ("Penyerahan barang kembalian, balasan, dan angpao pembawa baki", 15, "Keluarga wanita", "Ruang tamu"),
]


def buat_sangjit():
    wb = Workbook()
    slug = "sangjit"
    ws = wb.active
    ws.title = "Baki seserahan"
    judul(ws, "Daftar Baki Sangjit", "Jumlah baki genap dan bukan 4. Hapus baris yang tidak dipakai keluargamu.")
    header(ws, 4, ["No", "Baki", "Isi", "Makna", "Dikembalikan ke pihak pria", "Sudah siap"], [5, 26, 46, 30, 26, 12])
    for i, (b, isi, makna, kembali) in enumerate(SANGJIT_BAKI, start=1):
        ws.append([i, b, isi, makna, kembali, "Belum"])
        for cell in ws[4 + i]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    akhir = 4 + len(SANGJIT_BAKI)
    dropdown(ws, f"F5:F{akhir + 10}", ["Belum", "Sudah"])
    ws[f"H4"], ws["I4"] = "Jumlah baki terisi", f"=COUNTA(B5:B{akhir + 10})"
    ws["H5"], ws["I5"] = "Genap dan bukan 4?", f'=IF(AND(MOD(I4,2)=0,I4<>4),"Ya","Ubah jumlah baki")'
    ws["H6"], ws["I6"] = "Baki sudah siap", f'=COUNTIF(F5:F{akhir + 10},"Sudah")'
    for r in (4, 5, 6):
        ws[f"H{r}"].font = Font(bold=True)
    ws.column_dimensions["H"].width = 22
    ws.column_dimensions["I"].width = 18
    ws.cell(row=akhir + 12, column=1, value="Aturan pengembalian berbeda antarkeluarga; sepakati dengan keluarga wanita sebelum hari H.")
    ws.cell(row=akhir + 13, column=1, value=KAKI + slug).font = Font(color="7A7065")

    a = wb.create_sheet("Angpao")
    judul(a, "Angpao Sangjit", "Isi nominal di sel kuning. Uang popok dan uang saudara hanya kalau adat keluarga memakainya.")
    header(a, 4, ["Angpao", "Dari", "Untuk", "Nominal", "Catatan"], [22, 16, 32, 16, 34])
    for row in [("Uang susu", "Pihak pria", "Orang tua mempelai wanita", None, "Boleh diambil seluruhnya"),
                ("Uang pesta", "Pihak pria", "Keluarga mempelai wanita", None, "Sebagian dikembalikan; tanda pembagian biaya resepsi"),
                ("Uang popok", "Pihak pria", "Sesuai adat keluarga", None, "Opsional"),
                ("Uang saudara", "Pihak pria", "Sesuai adat keluarga", None, "Opsional"),
                ("Angpao pembawa baki", "Pihak wanita", "Setiap pembawa baki", None, "Jumlah = jumlah pembawa")]:
        a.append(list(row))
    for r in range(5, 10):
        a[f"D{r}"].number_format = RP
        a[f"D{r}"].fill = INPUT_FILL
        for cell in a[r]:
            cell.border = GARIS
    a["A11"], a["D11"] = "TOTAL", "=SUM(D5:D9)"
    a["A11"].font = a["D11"].font = Font(bold=True)
    a["D11"].number_format = RP

    b = wb.create_sheet("Balasan pihak wanita")
    judul(b, "Balasan untuk Pihak Pria", "Disiapkan keluarga wanita dan diserahkan di akhir acara.")
    header(b, 4, ["Barang", "Keterangan", "Sudah siap"], [32, 40, 12])
    for x in SANGJIT_BALASAN:
        b.append([x, None, "Belum"])
    dropdown(b, "C5:C30", ["Belum", "Sudah"])

    sheet_rundown(wb, "Susunan acara", time(10, 30), SANGJIT_RUNDOWN, slug=slug)
    return wb


TEA_PAI_PERLENGKAPAN = [
    "Teko", "Cangkir", "Nampan", "Teh hitam atau teh merah", "Angco (kurma merah)", "Biji teratai", "Kelengkeng", "Gula",
    "Kursi untuk penerima", "Bantal untuk berlutut", "Wadah angpao", "Kotak perhiasan", "Tisu dan lap",
]


def buat_tea_pai():
    wb = Workbook()
    slug = "tea-pai"
    ws = wb.active
    ws.title = "Penerima"
    judul(ws, "Daftar Penerima Tea Pai", "Penerima = kerabat yang lebih tua dan sudah menikah. Urutkan sesuai kesepakatan kedua keluarga.")
    header(ws, 4, ["Urutan", "Pihak", "Nama", "Hubungan", "Hadiah yang diterima", "Ucapan terima kasih"], [8, 18, 28, 22, 34, 18])
    contoh = [("Keluarga wanita", "Orang tua"), ("Keluarga wanita", "Kakek dan nenek"), ("Keluarga wanita", "Paman dan bibi"),
              ("Keluarga pria", "Orang tua"), ("Keluarga pria", "Kakek dan nenek"), ("Keluarga pria", "Paman dan bibi")]
    for i in range(1, 41):
        pihak, hub = contoh[i - 1] if i <= len(contoh) else (None, None)
        ws.append([i, pihak, None, hub, None, "Belum"])
        for cell in ws[4 + i]:
            cell.border = GARIS
    dropdown(ws, "B5:B44", ["Keluarga wanita", "Keluarga pria"])
    dropdown(ws, "F5:F44", ["Belum", "Sudah"])
    ws["H4"], ws["I4"] = "Penerima keluarga wanita", '=SUMPRODUCT((B5:B44="Keluarga wanita")*(C5:C44<>""))'
    ws["H5"], ws["I5"] = "Penerima keluarga pria", '=SUMPRODUCT((B5:B44="Keluarga pria")*(C5:C44<>""))'
    ws["H6"], ws["I6"] = "Menit per penerima (ubah)", 3
    ws["I6"].fill = INPUT_FILL
    ws["H7"], ws["I7"] = "Perkiraan lama (menit)", "=(I4+I5)*I6"
    ws["H8"], ws["I8"] = "Terima kasih belum dikirim", '=SUMPRODUCT((C5:C44<>"")*(F5:F44="Belum"))'
    for r in range(4, 9):
        ws[f"H{r}"].font = Font(bold=True)
    ws.column_dimensions["H"].width = 28
    ws.column_dimensions["I"].width = 12
    ws.cell(row=46, column=1, value="Isi nama dulu; baris tanpa nama tidak dihitung. Pasangan suami istri boleh ditulis di satu baris.")
    ws.cell(row=47, column=1, value=KAKI + slug).font = Font(color="7A7065")

    p = wb.create_sheet("Perlengkapan")
    judul(p, "Perlengkapan Tea Pai", "Set teh idealnya merah bermotif 囍.")
    header(p, 4, ["Barang", "Jumlah", "Penanggung jawab", "Sudah siap"], [30, 10, 24, 12])
    for x in TEA_PAI_PERLENGKAPAN:
        p.append([x, None, None, "Belum"])
    dropdown(p, "D5:D30", ["Belum", "Sudah"])
    return wb


GO_RUNDOWN = [
    ("Briefing tim, cek photobooth, sound, dan stok", 60, "Manajer toko", "Toko"),
    ("Tamu undangan datang, welcome drink, photobooth mulai", 30, "Tim toko", "Pintu masuk"),
    ("MC membuka acara", 5, "MC", "Depan toko"),
    ("Sambutan pemilik (maksimal 5 menit)", 5, "Pemilik", "Depan toko"),
    ("Doa, gunting pita atau potong tumpeng", 15, "Pemilik / tokoh agama", "Depan toko"),
    ("Foto bersama pemilik dan tamu undangan", 5, "Fotografer", "Depan toko"),
    ("Barongsai dan petik angpao (opsional; konfirmasi durasi ke sanggar)", 15, "Sanggar barongsai", "Depan toko"),
    ("Pintu dibuka untuk umum: promo, hiburan, cicip produk", 105, "Tim toko", "Toko"),
    ("Door prize", 30, "MC", "Depan toko"),
]
GO_CHECKLIST = [
    ("H-4 minggu", 28, [
        ("Tentukan tanggal; cek hari baik kalau keluarga memakai Tong Shu", "Konsep"),
        ("Tentukan konsep, target tamu undangan, dan anggaran", "Konsep"),
        ("Pesan photobooth atau Mingle Photobooth, MC, dan katering atau tumpeng", "Vendor"),
        ("Pesan barongsai kalau dipakai; tanyakan durasi dan perlengkapan yang perlu disiapkan", "Vendor"),
        ("Tanyakan aturan pengelola mal atau gedung: izin acara, area, jam loading", "Izin"),
    ]),
    ("H-3 minggu", 21, [
        ("Desain frame photobooth: logo, nama toko, tanggal, akun media sosial, hashtag", "Promosi"),
        ("Rancang promo hari pembukaan lengkap dengan kuota", "Promosi"),
        ("Siapkan voucher kunjungan kedua", "Promosi"),
        ("Kirim undangan: relasi, tokoh setempat, pelanggan lama", "Tamu"),
    ]),
    ("H-2 minggu", 14, [
        ("Soft opening: uji coba layanan untuk tamu terbatas", "Operasional"),
        ("Mulai teaser dan hitung mundur di media sosial", "Promosi"),
        ("Siapkan pita, gunting besar, dan door prize", "Perlengkapan"),
    ]),
    ("H-1 minggu", 7, [
        ("Simulasi jam sibuk bersama seluruh tim", "Operasional"),
        ("Konfirmasi ulang semua vendor dan jam kedatangan", "Vendor"),
        ("Finalkan susunan acara dan naskah MC", "Acara"),
        ("Cetak materi promo dan papan nama acara", "Promosi"),
        ("Siapkan angpao dan selada untuk barongsai sesuai arahan sanggar", "Perlengkapan"),
    ]),
    ("H-1", 1, [
        ("Cek area photobooth: sekitar 3 x 4 meter, 1 meja, 2 kursi, listrik sekitar 500 watt", "Perlengkapan"),
        ("Cek stok produk untuk kuota promo", "Operasional"),
    ]),
    ("Hari H", 0, [
        ("Briefing tim 60 menit sebelum tamu datang", "Operasional"),
        ("Tunjuk satu orang untuk dokumentasi momen gunting pita", "Acara"),
        ("Minta izin sebelum memakai ulang foto pengunjung di akun toko", "Promosi"),
    ]),
]
GO_NASKAH = [
    ("Pembukaan", "Selamat pagi Bapak, Ibu, dan rekan-rekan sekalian. Terima kasih sudah hadir di grand opening [nama toko] di [alamat]. Saya [nama MC], yang akan memandu acara hari ini."),
    ("Sambutan", "Untuk membuka acara, kami persilakan [nama dan jabatan] menyampaikan sambutan."),
    ("Doa", "Supaya usaha ini diberkahi, kita berdoa menurut agama dan kepercayaan masing-masing. Doa akan dipimpin oleh [nama]. Berdoa, dimulai."),
    ("Gunting pita", "Kita sampai di acara utama. Kami persilakan [nama] untuk menggunting pita, tanda resminya [nama toko] dibuka. Kita hitung bersama: tiga, dua, satu!"),
    ("Foto bersama", "Untuk mengabadikan momen ini, kami persilakan [nama] dan para tamu undangan berfoto bersama di depan toko."),
    ("Barongsai (opsional)", "Sebagai doa supaya usaha ini ramai dan membawa rezeki, mari kita sambut barongsai dari [nama sanggar]!"),
    ("Dibuka untuk umum", "[Nama toko] resmi dibuka untuk umum! Promo hari ini: [isi promo], untuk [kuota] pembeli pertama. Jangan lupa berfoto di photobooth dan bawa pulang cetakannya."),
    ("Door prize", "Saatnya door prize. Siapkan kupon Anda; nomor yang disebut silakan maju ke depan."),
    ("Penutup", "Terima kasih atas kehadiran Bapak dan Ibu. Sampai jumpa lagi di [nama toko]."),
]


def buat_grand_opening():
    wb = Workbook()
    slug = "photobooth-grand-opening"
    ws = wb.active
    ws.title = "Mulai di sini"
    judul(ws, "Kit Grand Opening", "Isi tanggal grand opening di sel kuning; tenggat di tab Checklist dihitung otomatis.")
    ws["A4"], ws["B4"] = "Tanggal grand opening", date(2027, 3, 6)
    ws["B4"].number_format = "dddd, d mmmm yyyy"
    ws["B4"].fill = INPUT_FILL
    ws["A4"].font = Font(bold=True)
    ws["A6"] = "Tab Checklist: ubah status Belum / Proses / Selesai. Tugas lewat tenggat yang belum selesai berwarna merah."
    ws["A7"] = "Tab Susunan acara: ubah jam mulai dan durasi; jam lainnya menyesuaikan. Hapus barongsai kalau tidak dipakai."
    ws["A8"] = "Tab Naskah MC: ganti teks dalam kurung siku."
    ws["A10"] = KAKI + slug
    ws["A10"].font = Font(color="7A7065")
    ws.column_dimensions["A"].width = 24
    ws.column_dimensions["B"].width = 34

    c = wb.create_sheet("Checklist")
    header(c, 1, ["Tahap", "Tugas", "Kategori", "Penanggung jawab", "Hari sebelum acara", "Tenggat", "Status", "Catatan"],
           [14, 62, 13, 18, 11, 20, 11, 28])
    r = 2
    for tahap, hari, tugas in GO_CHECKLIST:
        for t, kat in tugas:
            c.append([tahap, t, kat, "", hari, f"='Mulai di sini'!$B$4-E{r}", "Belum", ""])
            c[f"F{r}"].number_format = "ddd, d mmm yyyy"
            for cell in c[r]:
                cell.border = GARIS
                cell.alignment = Alignment(vertical="top", wrap_text=True)
            r += 1
    akhir = r + 30
    dropdown(c, f"G2:G{akhir}", ["Belum", "Proses", "Selesai"])
    c.conditional_formatting.add(f"A2:H{akhir}", FormulaRule(formula=['$G2="Selesai"'], fill=PatternFill("solid", fgColor="E3F1E0")))
    c.conditional_formatting.add(f"A2:H{akhir}", FormulaRule(formula=['AND($F2<>"",$F2<TODAY(),$G2<>"Selesai")'], font=Font(color="B42318", bold=True)))

    sheet_rundown(wb, "Susunan acara", time(9, 30), GO_RUNDOWN, slug=slug)

    n = wb.create_sheet("Naskah MC")
    judul(n, "Naskah MC Grand Opening", "Ganti teks dalam kurung siku. Sambutan pemilik idealnya tidak lebih dari 5 menit.")
    header(n, 4, ["Segmen", "Naskah"], [20, 100])
    for seg, teks in GO_NASKAH:
        n.append([seg, teks])
        for cell in n[n.max_row]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    return wb


GALA_RUNDOWN = [
    ("Registrasi, welcome drink, photobooth dibuka", 60, "Panitia", "Foyer"),
    ("MC membuka acara", 5, "MC", "Panggung"),
    ("Indonesia Raya (opsional) dan doa", 10, "MC", "Panggung"),
    ("Sambutan pimpinan (maksimal 10 menit)", 10, "Direksi", "Panggung"),
    ("Opening performance", 10, "Penampil", "Panggung"),
    ("Makan malam dengan musik pengiring; foto per meja sebelum dessert", 60, "Banquet / band", "Ballroom"),
    ("Awarding karyawan", 30, "MC / HR", "Panggung"),
    ("Hiburan utama", 30, "Band / penampil", "Panggung"),
    ("Lucky draw hadiah utama", 20, "MC", "Panggung"),
    ("Penutup dan foto bersama", 10, "MC / fotografer", "Panggung"),
]
GALA_CHECKLIST = [
    ("H-4 bulan", 120, [
        ("Tentukan tujuan acara, tanggal, perkiraan jumlah tamu, dan anggaran", "Konsep"),
        ("Survei 2-3 venue; tanyakan kapasitas banquet (meja bundar), bukan kapasitas theater", "Venue"),
        ("Booking venue; Desember termasuk musim ramai acara akhir tahun", "Venue"),
    ]),
    ("H-3 bulan", 90, [
        ("Tentukan tema dan dress code", "Konsep"),
        ("Pesan vendor: MC, hiburan, dekorasi, fotografer, photobooth", "Vendor"),
        ("Tentukan kategori awarding dan cara penilaiannya", "Acara"),
    ]),
    ("H-2 bulan", 60, [
        ("Kirim save the date ke peserta", "Tamu"),
        ("Siapkan hadiah lucky draw; untuk hadiah besar atau peserta dari luar perusahaan, tanyakan ke bagian legal", "Hadiah"),
        ("Kumpulkan data peserta: kehadiran dan pantangan makanan", "Tamu"),
    ]),
    ("H-1 bulan", 30, [
        ("Susun draft susunan acara dan naskah MC", "Acara"),
        ("Desain frame photobooth: logo, tema, nama acara, tanggal", "Vendor"),
        ("Produksi video awarding dan materi layar", "Acara"),
        ("Kirim undangan resmi beserta dress code dan contohnya", "Tamu"),
    ]),
    ("H-2 minggu", 14, [
        ("Technical meeting dengan venue: layout, menu, jam loading vendor", "Venue"),
        ("Konfirmasi jumlah pax final ke venue", "Venue"),
        ("Susun denah meja, termasuk meja VIP", "Tamu"),
    ]),
    ("H-1 minggu", 7, [
        ("Konfirmasi ulang semua vendor dan jam kedatangan", "Vendor"),
        ("Cetak name tag, nomor meja, sertifikat, atau piala", "Perlengkapan"),
        ("Siapkan daftar pemenang awarding dan urutan pemanggilan", "Acara"),
    ]),
    ("H-1", 1, [
        ("Gladi resik bersama MC, operator sound, dan pemberi penghargaan", "Acara"),
        ("Cek area photobooth: sekitar 3 x 4 meter, 1 meja, 2 kursi, listrik sekitar 500 watt", "Perlengkapan"),
    ]),
    ("Hari H", 0, [
        ("Tes sound dan layar sebelum registrasi dibuka", "Acara"),
        ("Tunjuk satu PIC per segmen dan satu PIC untuk semua vendor", "Acara"),
        ("Foto per meja sebelum dessert, sebelum tamu mulai pulang", "Dokumentasi"),
    ]),
]
GALA_NASKAH = [
    ("Pembukaan", "Selamat malam Bapak, Ibu, dan rekan-rekan sekalian. Selamat datang di [nama acara] [nama perusahaan]. Saya [nama MC], yang akan memandu acara malam ini."),
    ("Indonesia Raya (opsional)", "Sebelum acara dimulai, hadirin dimohon berdiri untuk bersama-sama menyanyikan lagu kebangsaan Indonesia Raya."),
    ("Doa", "Supaya acara malam ini berjalan lancar, kita berdoa menurut agama dan kepercayaan masing-masing. Doa akan dipimpin oleh [nama]. Berdoa, dimulai."),
    ("Sambutan", "Untuk membuka acara secara resmi, kami persilakan [nama dan jabatan] menyampaikan sambutan."),
    ("Makan malam", "Hidangan makan malam sudah siap. Silakan menikmati makan malam bersama rekan semeja. Sambil makan, tim fotografer akan berkeliling untuk foto per meja."),
    ("Awarding", "Kita sampai di acara yang paling ditunggu: [nama penghargaan]. Untuk kategori [nama kategori], penghargaan diberikan kepada... [nama pemenang]! Kami persilakan maju ke panggung, dan penghargaan akan diserahkan oleh [nama]."),
    ("Lucky draw", "Saatnya lucky draw. Siapkan nomor undian Anda. Hadiah berikutnya adalah [hadiah], dan pemenangnya adalah nomor... [nomor]!"),
    ("Penutup", "Terima kasih atas kerja keras dan kebersamaan selama [tahun ini / periode]. Sebelum pulang, jangan lupa berfoto di photobooth dan membawa pulang cetakannya. Selamat malam."),
]


def buat_gala_dinner():
    wb = Workbook()
    slug = "gala-dinner-perusahaan"
    ws = wb.active
    ws.title = "Mulai di sini"
    judul(ws, "Kit Gala Dinner Perusahaan", "Isi sel kuning; tenggat di tab Persiapan dan jumlah meja dihitung otomatis.")
    isian = [("Tanggal gala dinner", date(2027, 12, 4), "dddd, d mmmm yyyy"), ("Jumlah tamu", 200, "0"), ("Kursi per meja bundar", 10, "0")]
    for i, (label, nilai, fmt) in enumerate(isian, start=4):
        ws[f"A{i}"], ws[f"B{i}"] = label, nilai
        ws[f"B{i}"].number_format = fmt
        ws[f"B{i}"].fill = INPUT_FILL
        ws[f"A{i}"].font = Font(bold=True)
    ws["A7"], ws["B7"] = "Jumlah meja", "=IF(B6>0,ROUNDUP(B5/B6,0),0)"
    ws["A7"].font = Font(bold=True)
    ws["A9"] = "Tab Persiapan: ubah status Belum / Proses / Selesai. Tugas lewat tenggat yang belum selesai berwarna merah."
    ws["A10"] = "Tab Susunan acara: ubah jam mulai dan durasi; jam lainnya menyesuaikan."
    ws["A11"] = "Tab Naskah MC: ganti teks dalam kurung siku."
    ws["A13"] = KAKI + slug
    ws["A13"].font = Font(color="7A7065")
    ws.column_dimensions["A"].width = 24
    ws.column_dimensions["B"].width = 34

    c = wb.create_sheet("Persiapan")
    header(c, 1, ["Tahap", "Tugas", "Kategori", "Penanggung jawab", "Hari sebelum acara", "Tenggat", "Status", "Catatan"],
           [14, 62, 13, 18, 11, 20, 11, 28])
    r = 2
    for tahap, hari, tugas in GALA_CHECKLIST:
        for t, kat in tugas:
            c.append([tahap, t, kat, "", hari, f"='Mulai di sini'!$B$4-E{r}", "Belum", ""])
            c[f"F{r}"].number_format = "ddd, d mmm yyyy"
            for cell in c[r]:
                cell.border = GARIS
                cell.alignment = Alignment(vertical="top", wrap_text=True)
            r += 1
    akhir = r + 30
    dropdown(c, f"G2:G{akhir}", ["Belum", "Proses", "Selesai"])
    c.conditional_formatting.add(f"A2:H{akhir}", FormulaRule(formula=['$G2="Selesai"'], fill=PatternFill("solid", fgColor="E3F1E0")))
    c.conditional_formatting.add(f"A2:H{akhir}", FormulaRule(formula=['AND($F2<>"",$F2<TODAY(),$G2<>"Selesai")'], font=Font(color="B42318", bold=True)))
    c.auto_filter.ref = f"A1:H{r - 1}"

    sheet_rundown(wb, "Susunan acara", time(18, 0), GALA_RUNDOWN, slug=slug)

    n = wb.create_sheet("Naskah MC")
    judul(n, "Naskah MC Gala Dinner", "Ganti teks dalam kurung siku. Sambutan pimpinan idealnya tidak lebih dari 10 menit.")
    header(n, 4, ["Segmen", "Naskah"], [22, 100])
    for seg, teks in GALA_NASKAH:
        n.append([seg, teks])
        for cell in n[n.max_row]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    return wb


PEMBERKATAN_CHECKLIST = [
    ("Katolik", 180, "Daftar ke paroki dan pilih slot pemberkatan (beberapa paroki minta 6-12 bulan sebelumnya)"),
    ("Katolik", 150, "Ikut Kursus Persiapan Perkawinan (KPP/MRT); jadwalnya hanya di bulan tertentu"),
    ("Katolik", 120, "Minta surat baptis terbaru (umumnya maksimal 6 bulan) dari paroki tempat baptis"),
    ("Katolik", 90, "Penyelidikan kanonik bersama pastor paroki"),
    ("Katolik", 75, "Urus dispensasi atau izin kalau pasangan beda gereja atau beda agama"),
    ("Katolik", 35, "Pengumuman perkawinan 3 kali di paroki domisili"),
    ("Katolik", 30, "Tentukan 2 saksi perkawinan sesuai aturan paroki"),
    ("Kristen", 120, "Ikut bina pranikah atau katekisasi pernikahan; jadwalnya hanya di bulan tertentu"),
    ("Kristen", 90, "Daftar ke gereja (umumnya minimal 3 bulan sebelumnya)"),
    ("Kristen", 90, "Siapkan surat baptis dan/atau sidi"),
    ("Kristen", 28, "Pewartaan di warta jemaat 3 Minggu berturut-turut"),
    ("Buddha", 60, "Hubungi vihara dan pandita, tanyakan hari dan syaratnya"),
    ("Buddha", 30, "Lengkapi berkas ke vihara"),
    ("Buddha", 30, "Tentukan saksi sesuai aturan vihara"),
    ("Semua", 60, "Tanyakan apakah pencatatan sipil bisa dilakukan di gereja atau vihara pada hari H"),
    ("Semua", 30, "Brief fotografer: aturan foto di gereja atau vihara, momen penting, posisi"),
    ("Semua", 14, "Siapkan dokumen Dukcapil: formulir F-2.01, KTP-el, KK, pas foto berwarna suami-istri"),
    ("Semua", -60, "Batas lapor perkawinan ke Dukcapil: 60 hari sejak tanggal perkawinan"),
]
PEMBERKATAN_HARI_H = [
    ("Rias pengantin dan keluarga", 150, "MUA", "Rumah / hotel"),
    ("Berangkat ke gereja atau vihara", 30, "Keluarga", "Perjalanan"),
    ("Tiba, brief fotografer dan petugas", 30, "WO", "Gereja / vihara"),
    ("Pemberkatan (sesuaikan dengan slot dari gereja atau vihara)", 90, "Pastor / pendeta / pandita", "Gereja / vihara"),
    ("Foto bersama keluarga dan tamu", 30, "Fotografer", "Gereja / vihara"),
    ("Perjalanan dan makan siang", 60, "Keluarga", ""),
    ("Tea pai (kalau keluarga menjalankan)", 60, "Keluarga", "Rumah / hotel"),
    ("Istirahat, ganti busana, rias ulang", 180, "MUA", "Hotel"),
    ("Persiapan resepsi, photobooth siap", 60, "WO / vendor", "Venue resepsi"),
    ("Resepsi", 180, "MC", "Venue resepsi"),
]


def buat_pemberkatan():
    wb = Workbook()
    slug = "susunan-acara-pemberkatan-nikah"
    ws = wb.active
    ws.title = "Mulai di sini"
    judul(ws, "Kit Pemberkatan Nikah", "Isi tanggal pernikahan di sel kuning; tenggat di tab Persiapan dihitung otomatis.")
    ws["A4"], ws["B4"] = "Tanggal pernikahan", date(2027, 6, 5)
    ws["B4"].number_format = "dddd, d mmmm yyyy"
    ws["B4"].fill = INPUT_FILL
    ws["A4"].font = Font(bold=True)
    ws["A6"] = "Tab Persiapan: saring kolom Agama sesuai gereja atau vihara kalian. Aturan tiap paroki, gereja, dan vihara berbeda; ubah hari sebelumnya sesuai info dari sana."
    ws["A7"] = "Tab Susunan hari H: ubah jam mulai dan durasi; jam lainnya menyesuaikan. Hapus tea pai kalau tidak dijalankan."
    ws["A9"] = KAKI + slug
    ws["A9"].font = Font(color="7A7065")
    ws.column_dimensions["A"].width = 22
    ws.column_dimensions["B"].width = 34

    c = wb.create_sheet("Persiapan")
    header(c, 1, ["Agama", "Tugas", "Hari sebelum (minus = sesudah)", "Tenggat", "Status", "Catatan"], [11, 70, 14, 20, 11, 28])
    for i, (agama, hari, tugas) in enumerate(PEMBERKATAN_CHECKLIST, start=2):
        c.append([agama, tugas, hari, f"='Mulai di sini'!$B$4-C{i}", "Belum", ""])
        c[f"D{i}"].number_format = "ddd, d mmm yyyy"
        for cell in c[i]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    akhir = len(PEMBERKATAN_CHECKLIST) + 31
    dropdown(c, f"E2:E{akhir}", ["Belum", "Proses", "Selesai"])
    dropdown(c, f"A2:A{akhir}", ["Katolik", "Kristen", "Buddha", "Semua"])
    c.auto_filter.ref = f"A1:F{akhir}"
    c.conditional_formatting.add(f"A2:F{akhir}", FormulaRule(formula=['$E2="Selesai"'], fill=PatternFill("solid", fgColor="E3F1E0")))
    c.conditional_formatting.add(f"A2:F{akhir}", FormulaRule(formula=['AND($D2<>"",$D2<TODAY(),$E2<>"Selesai")'], font=Font(color="B42318", bold=True)))

    sheet_rundown(wb, "Susunan hari H", time(6, 30), PEMBERKATAN_HARI_H, slug=slug)
    return wb


def buat_kit(slug, nama, isian, hitung, checklist, mulai, rundown, naskah, sub_naskah):
    """Kit acara: Mulai di sini, Persiapan (tenggat otomatis), Susunan acara, Naskah MC. Tanggal acara selalu di B4."""
    wb = Workbook()
    ws = wb.active
    ws.title = "Mulai di sini"
    judul(ws, f"Kit {nama}", "Isi sel kuning; tenggat di tab Persiapan dihitung otomatis dari tanggal acara.")
    for i, (label, nilai, fmt) in enumerate(isian, start=4):
        ws[f"A{i}"], ws[f"B{i}"] = label, nilai
        ws[f"B{i}"].number_format = fmt
        ws[f"B{i}"].fill = INPUT_FILL
        ws[f"A{i}"].font = Font(bold=True)
    r = 4 + len(isian)
    for label, rumus in hitung:
        ws[f"A{r}"], ws[f"B{r}"] = label, rumus
        ws[f"A{r}"].font = Font(bold=True)
        r += 1
    for i, teks in enumerate([
        "Tab Persiapan: ubah status Belum / Proses / Selesai. Tugas lewat tenggat yang belum selesai berwarna merah.",
        "Tab Susunan acara: ubah jam mulai dan durasi; jam lainnya menyesuaikan.",
        "Tab Naskah MC: ganti teks dalam kurung siku.",
    ], start=r + 1):
        ws[f"A{i}"] = teks
    ws[f"A{r + 5}"] = KAKI + slug
    ws[f"A{r + 5}"].font = Font(color="7A7065")
    ws.column_dimensions["A"].width = 30
    ws.column_dimensions["B"].width = 34

    c = wb.create_sheet("Persiapan")
    header(c, 1, ["Tahap", "Tugas", "Kategori", "Penanggung jawab", "Hari sebelum acara", "Tenggat", "Status", "Catatan"],
           [14, 62, 13, 18, 11, 20, 11, 28])
    r = 2
    for tahap, hari, tugas in checklist:
        for t, kat in tugas:
            c.append([tahap, t, kat, "", hari, f"='Mulai di sini'!$B$4-E{r}", "Belum", ""])
            c[f"F{r}"].number_format = "ddd, d mmm yyyy"
            for cell in c[r]:
                cell.border = GARIS
                cell.alignment = Alignment(vertical="top", wrap_text=True)
            r += 1
    akhir = r + 30
    dropdown(c, f"G2:G{akhir}", ["Belum", "Proses", "Selesai"])
    c.conditional_formatting.add(f"A2:H{akhir}", FormulaRule(formula=['$G2="Selesai"'], fill=PatternFill("solid", fgColor="E3F1E0")))
    c.conditional_formatting.add(f"A2:H{akhir}", FormulaRule(formula=['AND($F2<>"",$F2<TODAY(),$G2<>"Selesai")'], font=Font(color="B42318", bold=True)))
    c.auto_filter.ref = f"A1:H{r - 1}"

    sheet_rundown(wb, "Susunan acara", mulai, rundown, slug=slug)

    n = wb.create_sheet("Naskah MC")
    judul(n, f"Naskah {nama}", sub_naskah)
    header(n, 4, ["Segmen", "Naskah"], [24, 100])
    for seg, teks in naskah:
        n.append([seg, teks])
        for cell in n[n.max_row]:
            cell.border = GARIS
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    return wb


HUT_CHECKLIST = [
    ("H-3 bulan", 90, [
        ("Tentukan tujuan, tanggal, perkiraan peserta, dan anggaran", "Konsep"),
        ("Putuskan bentuk acara: syukuran di kantor, gathering, atau gala dinner", "Konsep"),
        ("Booking tempat kalau acaranya di luar kantor", "Tempat"),
    ]),
    ("H-2 bulan", 60, [
        ("Tentukan tema, warna, dan dress code", "Konsep"),
        ("Pesan vendor: katering, sound, MC, dokumentasi, photobooth", "Vendor"),
        ("Tentukan penghargaan masa kerja dan minta data tanggal masuk dari HR", "Acara"),
        ("Kumpulkan foto lama perusahaan untuk video dan pameran foto", "Acara"),
    ]),
    ("H-1 bulan", 30, [
        ("Susun susunan acara dan naskah MC", "Acara"),
        ("Produksi video perjalanan perusahaan, maksimal lima menit", "Acara"),
        ("Pesan tumpeng, kue, plakat, dan suvenir", "Perlengkapan"),
        ("Desain backdrop dan frame photobooth: logo, angka usia, tema", "Vendor"),
        ("Undang tamu dari luar: mitra, pelanggan lama, pendiri", "Tamu"),
    ]),
    ("H-2 minggu", 14, [
        ("Konfirmasi jumlah peserta dan pantangan makanan", "Tamu"),
        ("Latihan penampilan antardivisi", "Acara"),
        ("Cek ejaan nama di plakat dan sertifikat", "Perlengkapan"),
    ]),
    ("H-3 hari", 3, [
        ("Konfirmasi jam kedatangan semua vendor", "Vendor"),
        ("Kirim susunan acara ke pengisi sambutan, dengan batas waktu bicara", "Acara"),
        ("Atur jadwal jaga untuk bagian yang tetap melayani pelanggan", "Tamu"),
    ]),
    ("H-1", 1, [
        ("Gladi: urutan naik panggung, video, mikrofon", "Acara"),
        ("Siapkan area photobooth: sekitar 3 x 4 meter, 1 meja, 2 kursi, listrik sekitar 500 watt", "Perlengkapan"),
    ]),
    ("Hari H", 0, [
        ("Foto bersama seluruh karyawan sebelum makan", "Dokumentasi"),
        ("Tunjuk satu orang pemegang waktu yang duduk di dekat MC", "Acara"),
    ]),
]
HUT_RUNDOWN = [
    ("Registrasi, photobooth dibuka", 30, "Panitia", "Lobi"),
    ("Pembukaan MC", 5, "MC", "Panggung"),
    ("Indonesia Raya (opsional) dan doa", 10, "MC", "Panggung"),
    ("Sambutan pimpinan", 10, "Pimpinan", "Panggung"),
    ("Video perjalanan perusahaan", 5, "Operator", "Layar"),
    ("Penghargaan masa kerja", 25, "HR", "Panggung"),
    ("Potong tumpeng dan tiup lilin", 10, "Pimpinan", "Panggung"),
    ("Foto bersama seluruh karyawan", 10, "Fotografer", "Panggung"),
    ("Makan bersama", 45, "Katering", "Area makan"),
    ("Penampilan antardivisi dan games", 35, "MC", "Panggung"),
    ("Doorprize", 15, "MC", "Panggung"),
    ("Penutup", 5, "MC", "Panggung"),
]
HUT_NASKAH = [
    ("Pembukaan", "Selamat siang Bapak, Ibu, dan rekan-rekan. Selamat datang di perayaan ulang tahun ke-[usia] [nama perusahaan]. Saya [nama MC] dari [divisi], dan saya akan memandu acara hari ini."),
    ("Doa", "Sebelum acara inti, kita berdoa menurut agama dan kepercayaan masing-masing, dipimpin oleh [nama]. Berdoa, dimulai."),
    ("Mempersilakan pimpinan", "Untuk sambutan, kami persilakan [nama dan jabatan]."),
    ("Contoh sambutan pimpinan", "Selamat siang, rekan-rekan. [usia] tahun lalu perusahaan ini mulai dengan [jumlah] orang di [tempat]. Tahun ini kita sudah [satu pencapaian nyata]. Ada juga yang belum beres, yaitu [satu hal yang diakui]. Tahun depan kita akan fokus ke [satu prioritas]. Terima kasih kepada rekan-rekan dan keluarga di rumah yang ikut menanggung jam kerja kita."),
    ("Video", "Kita lihat sebentar perjalanan [nama perusahaan] dari tahun ke tahun. Kalau menemukan wajah Anda di foto lama, silakan angkat tangan."),
    ("Penghargaan masa kerja", "Berikutnya, penghargaan untuk rekan yang sudah bekerja [lama] tahun. Kami panggil [nama], [jabatan], bergabung sejak [tahun]."),
    ("Potong tumpeng", "Kami undang [nama pimpinan] untuk memotong tumpeng. Potongan pertama akan diberikan kepada [karyawan dengan masa kerja terlama / termuda]."),
    ("Foto bersama", "Sebelum makan, seluruh karyawan kami minta naik ke depan panggung untuk satu foto lengkap. Yang tinggi di belakang, ya."),
    ("Doa ulang tahun perusahaan", "Ya Tuhan, terima kasih atas [usia] tahun perjalanan perusahaan ini. Jagalah kesehatan karyawan dan keluarganya, beri pimpinan kebijaksanaan, dan jadikan pekerjaan kami bermanfaat bagi orang lain. Amin."),
    ("Penutup", "Terima kasih, rekan-rekan. Photobooth di [letak] masih buka sampai [jam]. Selamat ulang tahun, [nama perusahaan]!"),
]


def buat_hut_perusahaan():
    return buat_kit(
        "susunan-acara-ulang-tahun-perusahaan", "Ulang Tahun Perusahaan",
        [("Tanggal acara", date(2027, 6, 18), "dddd, d mmmm yyyy"), ("Tahun perusahaan berdiri", 2017, "0"), ("Jumlah peserta", 150, "0")],
        [("Ulang tahun ke-", '=IF(B5>0,YEAR(B4)-B5,"")')],
        HUT_CHECKLIST, time(13, 30), HUT_RUNDOWN, HUT_NASKAH,
        "Ganti teks dalam kurung siku. Sambutan pimpinan sebaiknya tidak lebih dari 10 menit.")


LAUNCHING_CHECKLIST = [
    ("H-2 bulan", 60, [
        ("Tulis satu kalimat pesan utama produk; semua materi mengikuti kalimat ini", "Konsep"),
        ("Tentukan tamu utama: pelanggan, media, mitra, atau pengunjung umum", "Konsep"),
        ("Tentukan ukuran berhasil: jumlah tamu, pesanan, liputan, atau kontak calon pembeli", "Konsep"),
        ("Booking tempat dan cek izin keramaian atau aturan pengelola mal", "Tempat"),
    ]),
    ("H-6 minggu", 42, [
        ("Pesan MC, sound, layar, dokumentasi, dan photobooth", "Vendor"),
        ("Pastikan izin edar, label, atau sertifikat produk sudah terbit kalau diwajibkan", "Produk"),
        ("Susun daftar undangan media dan pembuat konten", "Tamu"),
    ]),
    ("H-1 bulan", 30, [
        ("Kirim undangan dengan jam acara inti yang jelas", "Tamu"),
        ("Siapkan siaran pers dan foto produk resolusi tinggi", "Materi"),
        ("Desain backdrop, booth demo, dan frame photobooth", "Materi"),
        ("Tentukan promo khusus hari peluncuran dan batas waktunya", "Produk"),
    ]),
    ("H-2 minggu", 14, [
        ("Latihan demo produk dengan orang yang akan membawakannya", "Acara"),
        ("Siapkan unit cadangan untuk demo", "Produk"),
        ("Konfirmasi ulang kehadiran media", "Tamu"),
    ]),
    ("H-3 hari", 3, [
        ("Kirim susunan acara dan peta lokasi ke semua vendor", "Vendor"),
        ("Uji halaman pemesanan, QR, dan mesin kasir", "Produk"),
    ]),
    ("H-1", 1, [
        ("Gladi lengkap: masuk panggung, pembukaan selubung, demo, tanya jawab", "Acara"),
        ("Siapkan area photobooth: sekitar 3 x 4 meter, 1 meja, 2 kursi, listrik sekitar 500 watt", "Perlengkapan"),
    ]),
    ("Hari H", 0, [
        ("Tunjuk satu juru bicara untuk pertanyaan media", "Acara"),
        ("Foto produk dan pimpinan sebelum tamu datang", "Dokumentasi"),
    ]),
    ("H+1", -1, [
        ("Kirim siaran pers dan tautan foto ke media yang hadir", "Materi"),
        ("Hubungi tamu yang meninggalkan kontak", "Tamu"),
        ("Catat hasil dibanding ukuran berhasil yang ditetapkan", "Konsep"),
    ]),
]
LAUNCHING_RUNDOWN = [
    ("Registrasi, welcome drink, photobooth dibuka", 30, "Penerima tamu", "Lobi"),
    ("Pembukaan MC", 5, "MC", "Panggung"),
    ("Sambutan pimpinan", 5, "Pimpinan", "Panggung"),
    ("Cerita masalah yang diselesaikan produk", 10, "Tim produk", "Panggung"),
    ("Pembukaan selubung produk", 5, "Pimpinan", "Panggung"),
    ("Demo produk", 15, "Tim produk", "Panggung"),
    ("Harga, promo, dan cara membeli", 5, "Tim penjualan", "Panggung"),
    ("Tanya jawab", 15, "MC", "Panggung"),
    ("Foto bersama dan sesi media", 10, "Fotografer", "Panggung"),
    ("Mencoba produk, makan ringan, photobooth", 45, "Tim produk", "Area demo"),
    ("Penutup dan pembagian suvenir", 5, "MC", "Panggung"),
]
LAUNCHING_NASKAH = [
    ("Pembukaan", "Selamat [pagi / siang / malam] Bapak, Ibu, dan rekan media. Selamat datang di peluncuran [nama produk] dari [nama perusahaan]. Saya [nama MC]. Acara inti berlangsung sekitar satu jam, setelah itu Anda bisa mencoba produknya langsung."),
    ("Mempersilakan pimpinan", "Untuk membuka acara, kami undang [nama dan jabatan]."),
    ("Contoh sambutan pimpinan", "Terima kasih sudah datang. [Jumlah] bulan lalu pelanggan kami mengeluhkan [satu masalah nyata]. Tim kami mencoba [jumlah] versi sebelum sampai ke produk yang Anda lihat hari ini. Saya tidak akan bicara lama, karena tim yang membuatnya lebih pantas menjelaskan. Silakan, [nama]."),
    ("Menuju pembukaan produk", "Kita sampai di bagian yang ditunggu. Kamera silakan bersiap. Kami undang [nama] dan [nama] ke panggung. Kita hitung bersama: tiga, dua, satu! Inilah [nama produk]!"),
    ("Demo", "Cara kerjanya akan ditunjukkan langsung oleh [nama]. Kalau ada yang ingin mencoba di panggung, silakan angkat tangan."),
    ("Harga dan promo", "[nama produk] mulai dijual hari ini dengan harga [harga]. Untuk pembelian sampai [tanggal], ada [promo]. Pemesanan bisa lewat [cara]."),
    ("Tanya jawab", "Kami buka tanya jawab untuk [jumlah] penanya. Mohon sebutkan nama dan asal media atau perusahaan."),
    ("Kalau pertanyaan belum bisa dijawab", "Pertanyaan yang baik. Datanya belum bisa kami sampaikan sekarang, tetapi kami catat dan akan kami kirim jawabannya ke [kontak] paling lambat [waktu]."),
    ("Penutup", "Terima kasih atas kehadirannya. Produk bisa dicoba di [letak], dan photobooth ada di [letak]. Suvenir bisa diambil di meja registrasi."),
]


def buat_launching():
    return buat_kit(
        "susunan-acara-launching-produk", "Launching Produk",
        [("Tanggal peluncuran", date(2027, 5, 20), "dddd, d mmmm yyyy"), ("Nama produk", "[nama produk]", "@"),
         ("Undangan disebar", 150, "0"), ("Perkiraan yang hadir (%)", 0.6, "0%")],
        [("Perkiraan tamu hadir", "=ROUND(B6*B7,0)")],
        LAUNCHING_CHECKLIST, time(10, 0), LAUNCHING_RUNDOWN, LAUNCHING_NASKAH,
        "Ganti teks dalam kurung siku. Acara inti di panggung sebaiknya di bawah 75 menit.")


AGUSTUS_CHECKLIST = [
    ("H-6 minggu", 42, [
        ("Tentukan tanggal: hari kerja terdekat atau tepat 17 Agustus", "Konsep"),
        ("Hitung perkiraan peserta dan ajukan anggaran ke pimpinan", "Konsep"),
        ("Bentuk panitia: ketua, acara, perlengkapan, konsumsi, dokumentasi", "Konsep"),
        ("Pesan photobooth, sound, dan tenda kalau dipakai", "Vendor"),
    ]),
    ("H-1 bulan", 30, [
        ("Pilih 4 sampai 5 lomba: dua sambil duduk, dua lomba tim, satu lomba besar", "Acara"),
        ("Izin pengelola gedung untuk halaman, parkiran, dan pengeras suara", "Tempat"),
        ("Desain spanduk dan frame bernuansa merah putih, tanpa menimpa gambar bendera dengan logo", "Perlengkapan"),
    ]),
    ("H-2 minggu", 14, [
        ("Tulis aturan tiap lomba dalam tiga kalimat", "Acara"),
        ("Bagi tim lintas divisi dan umumkan dress code", "Acara"),
        ("Belanja hadiah dan bungkus", "Hadiah"),
        ("Tanyakan siapa yang tidak bisa ikut lomba fisik, siapkan peran lain", "Peserta"),
    ]),
    ("H-1 minggu", 7, [
        ("Belanja alat lomba dan siapkan cadangan", "Perlengkapan"),
        ("Pesan jajanan pasar, tumpeng, dan makan siang", "Konsumsi"),
        ("Cek bendera: bersih, tidak robek, 100 x 150 cm untuk ruangan atau 120 x 180 cm untuk lapangan umum", "Upacara"),
    ]),
    ("H-1", 1, [
        ("Uji coba semua alat dan ukur waktu tiap lomba", "Acara"),
        ("Tandai area lomba, pasang kerucut di akses kendaraan", "Tempat"),
        ("Siapkan area photobooth: sekitar 3 x 4 meter, 1 meja, 2 kursi, listrik sekitar 500 watt", "Perlengkapan"),
    ]),
    ("Hari H", 0, [
        ("Cek lantai licin, P3K, dan air minum", "Keselamatan"),
        ("Foto seluruh karyawan sebelum lomba yang kotor dimulai", "Dokumentasi"),
    ]),
    ("H+1", -1, [
        ("Bagikan foto dan umumkan pemenang di grup kantor", "Dokumentasi"),
        ("Catat lomba yang paling ramai dan yang terlalu lama untuk panitia tahun depan", "Konsep"),
    ]),
]
AGUSTUS_RUNDOWN = [
    ("Kumpul, pembagian tim dan pita, photobooth dibuka", 20, "Panitia", "Lobi"),
    ("Pembukaan, Indonesia Raya, mengheningkan cipta", 15, "MC", "Area utama"),
    ("Sambutan pimpinan", 5, "Pimpinan", "Area utama"),
    ("Lomba duduk: kuis kemerdekaan dan tebak lagu", 35, "Tim acara", "Area utama"),
    ("Lomba tim: menara gelas dan estafet kelereng", 40, "Tim acara", "Area utama"),
    ("Istirahat dan jajanan pasar", 20, "Konsumsi", "Area makan"),
    ("Lomba halaman: balap sarung dan tarik tambang", 45, "Tim acara", "Halaman"),
    ("Pembagian hadiah dan potong tumpeng", 20, "Pimpinan", "Area utama"),
    ("Foto bersama dan makan siang", 60, "Semua", "Area makan"),
]
AGUSTUS_NASKAH = [
    ("Pembukaan", "Selamat pagi rekan-rekan [nama perusahaan]. Merdeka! Hari ini kita memperingati kemerdekaan Indonesia yang ke-[angka]. Saya [nama MC]. Lomba pertama mulai pukul [jam], jadi sekarang silakan berkumpul dengan tim sesuai warna pita."),
    ("Indonesia Raya", "Hadirin kami mohon berdiri. Kita nyanyikan bersama lagu Indonesia Raya."),
    ("Mengheningkan cipta", "Untuk mengenang jasa para pahlawan, kita mengheningkan cipta sejenak. Mengheningkan cipta, mulai. [30 sampai 60 detik] Selesai."),
    ("Mempersilakan pimpinan", "Sambutan singkat akan disampaikan oleh [nama dan jabatan]. Kami persilakan."),
    ("Aturan umum lomba", "Aturannya tiga. Dengarkan penjelasan sebelum mulai. Keputusan juri tidak diperdebatkan. Kalau badan kurang sehat, silakan jadi suporter, karena ada hadiah untuk suporter paling heboh."),
    ("Menuju lomba halaman", "Kita pindah ke [letak]. Mohon berjalan, jangan berlari. Untuk tarik tambang, jangan melilitkan tambang ke tangan."),
    ("Pembagian hadiah", "Juara [nama lomba] adalah [nama tim]. Hadiahnya diserahkan oleh [nama]. Tim [nama tim] kami minta maju."),
    ("Penutup", "Terima kasih untuk panitia dan semua peserta. Sebelum makan siang, kita foto bersama di [letak]. Photobooth masih buka sampai pukul [jam]. Merdeka!"),
]


def buat_agustusan():
    return buat_kit(
        "lomba-17-agustus-di-kantor", "17 Agustus di Kantor",
        [("Tanggal acara", date(2027, 8, 13), "dddd, d mmmm yyyy"), ("Jumlah karyawan", 100, "0"),
         ("Perkiraan yang hadir (%)", 0.85, "0%"), ("Orang per tim", 10, "0")],
        [("Perkiraan peserta", "=ROUND(B5*B6,0)"), ("Jumlah tim", "=ROUNDUP(B8/B7,0)")],
        AGUSTUS_CHECKLIST, time(8, 30), AGUSTUS_RUNDOWN, AGUSTUS_NASKAH,
        "Ganti teks dalam kurung siku. Bacakan aturan tiap lomba sebelum mulai.")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    buat_checklist().save(OUT / "template-checklist-persiapan-pernikahan-tetra.xlsx")
    buat_rundown().save(OUT / "template-rundown-acara-pernikahan-tetra.xlsx")
    buat_kalkulator().save(OUT / "kalkulator-anggaran-pernikahan-tetra.xlsx")
    buat_sunda().save(OUT / "template-rundown-adat-sunda-tetra.xlsx")
    buat_pembanding().save(OUT / "template-pembanding-vendor-pernikahan-tetra.xlsx")
    buat_intimate().save(OUT / "template-intimate-wedding-tetra.xlsx")
    buat_porsi().save(OUT / "kalkulator-porsi-katering-tetra.xlsx")
    buat_seserahan().save(OUT / "list-seserahan-pernikahan-tetra.xlsx")
    buat_family_gathering().save(OUT / "template-family-gathering-tetra.xlsx")
    buat_bukber().save(OUT / "template-bukber-tetra.xlsx")
    buat_persiapan_imlek().save(OUT / "checklist-persiapan-imlek-tetra.xlsx")
    buat_imlek_kantor().save(OUT / "kit-acara-imlek-kantor-tetra.xlsx")
    buat_sangjit().save(OUT / "checklist-baki-sangjit-tetra.xlsx")
    buat_tea_pai().save(OUT / "daftar-penerima-tea-pai-tetra.xlsx")
    buat_grand_opening().save(OUT / "kit-grand-opening-tetra.xlsx")
    buat_pemberkatan().save(OUT / "kit-pemberkatan-nikah-tetra.xlsx")
    buat_gala_dinner().save(OUT / "kit-gala-dinner-tetra.xlsx")
    buat_hut_perusahaan().save(OUT / "kit-ulang-tahun-perusahaan-tetra.xlsx")
    buat_launching().save(OUT / "kit-launching-produk-tetra.xlsx")
    buat_agustusan().save(OUT / "kit-17-agustus-kantor-tetra.xlsx")
    print("ok", sorted(p.name for p in OUT.iterdir()))
