"""Bangun naskah Word gratis untuk artikel susunan acara (29 Des 2026):

- public/unduh/naskah-lamaran-tetra.docx                  (artikel susunan-acara-lamaran)
- public/unduh/naskah-mc-resepsi-pernikahan-tetra.docx    (artikel teks-mc-resepsi-pernikahan)
- public/unduh/naskah-perpisahan-karyawan-tetra.docx      (artikel susunan-acara-perpisahan-karyawan)
- public/unduh/naskah-perpisahan-sekolah-tetra.docx       (artikel susunan-acara-perpisahan-sekolah)
- public/unduh/naskah-wisuda-tk-tetra.docx                (artikel susunan-acara-wisuda-tk)
- public/unduh/naskah-ngunduh-mantu-tetra.docx            (artikel susunan-acara-ngunduh-mantu)
- public/unduh/naskah-sambutan-pernikahan-tetra.docx      (artikel sambutan-pernikahan)

Jalankan: ~/.local/bin/uv run --with python-docx python scripts/buat-naskah-acara-docx.py
Isi naskah = sumber kebenarannya; ubah di sini lalu jalankan ulang, jangan edit .docx langsung.
Teks [dalam kurung siku] otomatis diberi stabilo kuning = bagian yang diganti pengguna.
"""
import importlib.util
from pathlib import Path

_spec = importlib.util.spec_from_file_location("ramadan", Path(__file__).with_name("buat-naskah-ramadan-docx.py"))
_mod = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_mod)
Naskah = _mod.Naskah

KAKI = "Naskah gratis dari Tetra Photobooth · tetraphoto.com/artikel/"
LEBAR = [3, 9.4, 4.2]


def buka(slug, judul, sub, cara, isi):
    n = Naskah(KAKI + slug)
    n.judul_dokumen(judul, sub + " · Tetra Photobooth")
    n.p("Cara memakai naskah ini:", tebal=True)
    n.daftar(["Ganti semua teks yang distabilo kuning, misalnya [nama], lalu hapus stabilonya."] + cara)
    n.p("Isi naskah:", tebal=True)
    n.daftar([f"{i}. {t}" for i, t in enumerate(isi, start=1)])
    return n


def naskah(n, segmen):
    for nama, teks in segmen:
        n.p(nama, tebal=True, spasi=2)
        n.p(teks, spasi=10)


# ============================================================== lamaran
def lamaran():
    n = buka("susunan-acara-lamaran", "Naskah Acara Lamaran", "Susunan acara, teks MC, sambutan dua keluarga, dan doa", [
        "Pilih satu versi: dengan MC (bagian 2) atau tanpa MC (bagian 5).",
        "Sepakati dulu dengan keluarga pasangan siapa yang bicara, berapa orang yang datang, dan apa saja yang dibawa.",
        "Baca naskah keras-keras satu kali sebelum hari H. Sambutan yang enak didengar biasanya dua sampai tiga menit.",
    ], ["Susunan acara", "Teks MC lengkap", "Sambutan pihak pria", "Balasan pihak wanita", "Versi tanpa MC", "Doa penutup", "Daftar cek hari H"])

    n.bagian(1, "Susunan acara")
    n.tabel(["Jam", "Acara", "Petugas"], [
        ["10.00–10.15", "Rombongan pihak pria tiba dan disambut keluarga wanita", "Penerima tamu"],
        ["10.15–10.20", "Pembukaan", "MC"],
        ["10.20–10.25", "Doa pembuka atau pembacaan ayat suci (opsional)", "[nama]"],
        ["10.25–10.35", "Sambutan pihak pria: memperkenalkan diri dan menyampaikan maksud", "[nama wakil pria]"],
        ["10.35–10.45", "Jawaban pihak wanita", "[nama wakil wanita]"],
        ["10.45–10.50", "Calon mempelai wanita masuk dan menjawab langsung", "MC"],
        ["10.50–11.05", "Penyerahan seserahan dan pemasangan cincin", "Orang tua kedua pihak"],
        ["11.05–11.20", "Perkenalan anggota keluarga", "Wakil tiap keluarga"],
        ["11.20–11.30", "Rencana tanggal akad atau pemberkatan, lalu doa penutup", "[nama]"],
        ["11.30–13.00", "Foto keluarga dan makan bersama", "Semua"],
    ], LEBAR)
    n.catatan("Untuk lamaran sore, mulai pukul 16.00 dan geser jam berikutnya. Beri jeda magrib sebelum makan malam.")

    n.bagian(2, "Teks MC lengkap")
    naskah(n, [
        ("Pembukaan (umum)", "Selamat pagi Bapak, Ibu, dan seluruh keluarga yang hadir. Selamat datang di kediaman keluarga [nama keluarga wanita]. Saya [nama MC], yang akan memandu acara lamaran [nama calon pria] dan [nama calon wanita] pagi ini."),
        ("Pembukaan (Islami)", "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, pagi ini kita dipertemukan dalam keadaan sehat untuk menyaksikan niat baik dua keluarga. Selamat datang kepada keluarga [nama keluarga pria] di kediaman keluarga [nama keluarga wanita]. Saya [nama MC] akan memandu acara khitbah [nama calon pria] dan [nama calon wanita]."),
        ("Doa pembuka", "Supaya acara berjalan lancar, kita awali dengan doa yang dipimpin oleh [nama]. Kepada [nama], kami persilakan."),
        ("Mempersilakan pihak pria", "Keluarga [nama keluarga pria] sudah menempuh perjalanan dari [kota] dan tentu ada maksud yang ingin disampaikan. Kepada [nama wakil pria], waktu dan tempat kami persilakan."),
        ("Mempersilakan pihak wanita", "Maksud baik keluarga [nama keluarga pria] sudah kita dengar bersama. Sekarang kami persilakan [nama wakil wanita], mewakili keluarga [nama keluarga wanita], untuk menyampaikan jawabannya."),
        ("Memanggil calon mempelai wanita", "Supaya jawabannya kita dengar langsung, kami undang [nama calon wanita] untuk masuk ke ruangan, didampingi [ibu / kakak / sahabat]."),
        ("Penyerahan seserahan dan cincin", "Sebagai tanda keseriusan, keluarga [nama keluarga pria] membawa [seserahan / cincin / tanda pengikat]. Kami persilakan perwakilan kedua keluarga maju ke depan. Cincin akan dipasangkan oleh [ibu calon pria / calon pria]."),
        ("Perkenalan keluarga", "Hari ini dua keluarga bertemu lengkap, jadi mari saling mengenal. Kami mulai dari keluarga [nama keluarga pria]. Mohon wakil keluarga menyebut nama dan hubungannya dengan calon mempelai."),
        ("Penutup", "Rangkaian inti sudah selesai. Kita tutup dengan doa yang dipimpin oleh [nama]. Setelah itu, keluarga inti kami minta tetap di tempat untuk foto bersama, dan tamu lainnya kami persilakan menikmati hidangan. Terima kasih, dan mohon maaf kalau ada kata yang kurang berkenan."),
    ])

    n.bagian(3, "Sambutan pihak pria")
    naskah(n, [
        ("Versi umum", "Selamat pagi Bapak [nama ayah wanita], Ibu [nama ibu wanita], dan seluruh keluarga. Terima kasih sudah menerima kami dengan hangat. Saya [nama], [paman / kakak] dari [nama calon pria], mewakili orang tuanya, Bapak [nama] dan Ibu [nama].\n\nAnak kami, [nama calon pria], sudah mengenal putri Bapak dan Ibu, [nama calon wanita], selama [lama]. Hari ini kami datang untuk menyampaikan niatnya dengan cara yang baik. Kami melamar [nama calon wanita] untuk menjadi istri [nama calon pria].\n\nBersama kami ada sedikit bawaan sebagai tanda keseriusan. Kami mohon jawaban dari Bapak, Ibu, dan keluarga. Terima kasih."),
        ("Versi Islami", "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillahi rabbil 'alamin. Bapak [nama ayah wanita] dan Ibu [nama ibu wanita] yang kami hormati, kami datang dengan niat silaturahmi, dan ada satu maksud yang ingin kami sampaikan.\n\nDengan mengucap bismillahirrahmanirrahim, kami mewakili keluarga Bapak [nama ayah pria] bermaksud mengkhitbah putri Bapak dan Ibu, [nama calon wanita], untuk putra kami, [nama calon pria]. Kalau niat baik ini diterima, kami berharap kedua keluarga dapat bersama-sama membicarakan hari akadnya.\n\nMohon maaf kalau ada tutur kata yang kurang berkenan. Wassalamu'alaikum warahmatullahi wabarakatuh."),
    ])

    n.bagian(4, "Balasan pihak wanita")
    naskah(n, [
        ("Menerima lamaran", "Selamat pagi Bapak [nama wakil pria] dan seluruh keluarga [nama keluarga pria]. Selamat datang di rumah kami. Saya [nama], mewakili Bapak [nama ayah wanita] dan Ibu [nama ibu wanita].\n\nMaksud Bapak dan Ibu sudah kami dengar dengan jelas, dan kami berterima kasih karena niat ini disampaikan langsung di hadapan keluarga. Karena yang akan menjalani adalah [nama calon wanita], kami ingin jawabannya keluar dari ia sendiri.\n\n[nama calon wanita], keluarga [nama keluarga pria] datang melamarmu untuk [nama calon pria]. Apakah kamu bersedia?"),
        ("Jawaban calon mempelai wanita", "Dengan restu Bapak dan Ibu, saya menerima lamaran [nama calon pria]."),
        ("Penutup balasan", "Jawabannya sudah kita dengar bersama. Kami sekeluarga menerima lamaran ini. Untuk tanggal dan persiapan berikutnya, kami mengusulkan pembicaraan antarorang tua setelah makan. Terima kasih."),
    ])

    n.bagian(5, "Versi tanpa MC")
    n.p("Untuk lamaran di rumah dengan tamu di bawah 30 orang, tuan rumah cukup menunjuk satu anggota keluarga wanita sebagai pemandu. Kalimatnya pendek, dan urutannya tetap sama.")
    naskah(n, [
        ("Tuan rumah membuka", "Selamat datang Bapak, Ibu, dan keluarga. Terima kasih sudah datang ke rumah kami. Sebelum mulai, kita berdoa dulu, dipimpin [nama]."),
        ("Tuan rumah mempersilakan", "Silakan Bapak [nama wakil pria], kami ingin mendengar maksud kedatangan keluarga."),
        ("Wakil pria menyampaikan maksud", "Terima kasih, Pak. Kami datang untuk melamar [nama calon wanita] untuk anak kami, [nama calon pria]."),
        ("Ayah calon wanita menjawab", "Terima kasih atas niat baiknya. Kami serahkan jawabannya ke [nama calon wanita]."),
        ("Tuan rumah menutup", "Alhamdulillah / Puji Tuhan, lamaran diterima. Kita lanjut pemasangan cincin, foto keluarga, lalu makan bersama."),
    ])

    n.bagian(6, "Doa penutup")
    naskah(n, [
        ("Doa umum", "Ya Tuhan, terima kasih atas pertemuan dua keluarga hari ini. Mudahkanlah persiapan [nama calon pria] dan [nama calon wanita] menuju hari pernikahan. Beri mereka kesabaran untuk saling memahami, dan jagalah hubungan kedua keluarga. Amin."),
        ("Doa Islami (bahasa Indonesia)", "Ya Allah, ridailah niat baik kedua keluarga ini. Mudahkan langkah [nama calon pria] dan [nama calon wanita] menuju akad, jauhkan dari hal yang Engkau larang, dan satukan dua keluarga dalam kasih sayang. Rabbana atina fid-dunya hasanah wa fil-akhirati hasanah wa qina 'adzabannar. Amin."),
    ])

    n.bagian(7, "Daftar cek hari H")
    n.daftar([
        "Jumlah rombongan pria sudah disepakati, kursi dan makanan cukup",
        "Wakil pembicara kedua keluarga sudah ditunjuk dan memegang naskah",
        "Meja untuk seserahan ada di dekat tempat duduk utama",
        "Cincin dipegang satu orang: [nama]",
        "Seserahan sudah diberi label kalau ada yang harus disimpan dingin",
        "Titik foto keluarga sudah ditentukan dan tidak membelakangi jendela",
        "Urutan foto: orang tua, saudara kandung, keluarga besar pria, keluarga besar wanita, semua",
        "Parkir rombongan sudah dibicarakan dengan tetangga",
        "Suvenir atau bingkisan balasan untuk keluarga pria sudah siap",
    ], cek=True)
    n.simpan("naskah-lamaran-tetra.docx")


# ============================================================== MC resepsi
def resepsi():
    n = buka("teks-mc-resepsi-pernikahan", "Naskah MC Resepsi Pernikahan", "Versi umum, Islami, Kristen, dan singkat", [
        "Pilih satu pembukaan dan satu penutup (umum, Islami, atau Kristen), lalu pakai bagian tengah yang sama.",
        "Tanyakan cara membaca nama pengantin dan orang tua, termasuk gelar, lalu tulis cara bacanya di lembar data.",
        "Cocokkan urutan dengan WO, katering, dan operator musik sebelum hari H.",
    ], ["Lembar data yang harus diisi", "Teks MC lengkap", "Pembukaan dan penutup versi Islami", "Pembukaan dan penutup versi Kristen", "Versi singkat untuk resepsi kecil", "Pengumuman siap pakai"])

    n.bagian(1, "Lembar data yang harus diisi")
    n.tabel(["Data", "Isi", "Cara baca"], [
        ["Pengantin pria", "[nama lengkap dan gelar]", "[cara baca]"],
        ["Pengantin wanita", "[nama lengkap dan gelar]", "[cara baca]"],
        ["Orang tua pria", "[nama bapak dan ibu]", "[cara baca]"],
        ["Orang tua wanita", "[nama bapak dan ibu]", "[cara baca]"],
        ["Wakil keluarga yang memberi sambutan", "[nama dan hubungan]", "[cara baca]"],
        ["Pembaca doa", "[nama]", "[cara baca]"],
        ["Tamu yang perlu disebut", "[nama dan jabatan]", "[cara baca]"],
        ["Jam selesai gedung", "[jam]", ""],
    ], [5, 7.4, 4.2])
    n.catatan("Nama orang tua yang sudah wafat biasanya disebut dengan awalan almarhum atau almarhumah. Pastikan ke keluarga.")

    n.bagian(2, "Teks MC lengkap")
    naskah(n, [
        ("Sebelum acara (tamu mulai masuk)", "Selamat datang Bapak, Ibu, dan Saudara sekalian di resepsi pernikahan [nama pria] dan [nama wanita]. Sambil menunggu pengantin memasuki ruangan, silakan mengisi buku tamu dan mengambil tempat yang nyaman."),
        ("Pembukaan", "Selamat [pagi / siang / malam] Bapak, Ibu, dan tamu undangan yang kami hormati. Saya [nama MC], mewakili keluarga Bapak [nama ayah pria] dan keluarga Bapak [nama ayah wanita], mengucapkan terima kasih atas kehadiran Anda di resepsi pernikahan [nama pria] dan [nama wanita]."),
        ("Kirab pengantin", "Bapak dan Ibu, sebentar lagi kedua pengantin memasuki ruangan. Kami mohon hadirin berdiri dan memberi jalan di sepanjang karpet. Kita sambut, [nama pria] dan [nama wanita]!"),
        ("Pengantin di pelaminan", "Kedua pengantin sudah berada di pelaminan, didampingi orang tua dari kedua keluarga. Hadirin kami persilakan duduk kembali."),
        ("Sambutan keluarga", "Selanjutnya, sambutan dari keluarga yang diwakili oleh [nama], [hubungan] dari [nama pengantin]. Kepada Bapak [nama], kami persilakan."),
        ("Doa", "Terima kasih, Bapak [nama]. Kita lanjutkan dengan doa untuk kedua pengantin, dipimpin oleh [nama]. Hadirin kami mohon tenang sejenak."),
        ("Potong kue atau tuang minuman (opsional)", "Pengantin akan memotong kue pernikahan dan saling menyuapkan potongan pertama. Fotografer, silakan mengambil posisi."),
        ("Makan dan salaman", "Bapak dan Ibu, hidangan sudah siap di [letak prasmanan]. Tamu yang ingin memberi selamat bisa naik ke pelaminan dari sisi [kiri / kanan] dan turun dari sisi sebaliknya. Kami dahulukan tamu lansia dan yang membawa anak kecil."),
        ("Pengumuman photobooth", "Di [letak booth] sudah ada photobooth. Silakan datang bersama keluarga atau teman, berpose, lalu cetakannya langsung bisa dibawa pulang. File fotonya bisa diunduh lewat kode QR di cetakan."),
        ("Foto bersama", "Kami panggil keluarga besar [nama ayah pria] untuk foto bersama di pelaminan. Setelah itu berturut-turut keluarga besar [nama ayah wanita], teman kantor, dan teman sekolah. Mohon bersiap di sisi [kiri / kanan] panggung."),
        ("Lempar bunga (opsional)", "Tamu yang belum menikah, silakan berkumpul di depan pelaminan. [nama wanita] akan melempar buket pada hitungan ketiga. Satu, dua, tiga!"),
        ("Menjelang selesai", "Sekitar 15 menit lagi acara akan kami tutup. Tamu yang belum berfoto atau mengambil suvenir di meja depan, silakan sekarang."),
        ("Penutup", "Atas nama kedua keluarga, kami berterima kasih atas kehadiran, doa, dan hadiah dari Bapak, Ibu, dan Saudara. Mohon maaf kalau ada penyambutan atau tempat yang kurang berkenan. Saya [nama MC], selamat [siang / malam], dan hati-hati di perjalanan pulang."),
    ])

    n.bagian(3, "Pembukaan dan penutup versi Islami")
    naskah(n, [
        ("Pembukaan", "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillahi rabbil 'alamin, washshalatu wassalamu 'ala asyrafil anbiya-i wal mursalin, wa 'ala alihi wa shahbihi ajma'in. Bapak, Ibu, dan tamu undangan yang dirahmati Allah, puji syukur kita panjatkan karena hari ini kita dapat hadir di walimatul 'ursy [nama pria] dan [nama wanita]. Saya [nama MC] akan memandu acara sampai selesai."),
        ("Pembacaan ayat suci", "Acara kita buka dengan pembacaan ayat suci Al-Qur'an, surah Ar-Rum ayat 21, oleh [nama]. Kepada [nama], kami persilakan."),
        ("Doa untuk pengantin", "Untuk kedua pengantin, kita ucapkan doa: Barakallahu laka wa baraka 'alaika wa jama'a bainakuma fi khair. Artinya, semoga Allah memberkahimu, melimpahkan keberkahan atasmu, dan mengumpulkan kalian berdua dalam kebaikan."),
        ("Penutup", "Bapak dan Ibu, rangkaian walimah sudah selesai. Terima kasih atas doa dan kehadirannya. Kita tutup dengan membaca hamdalah bersama-sama. Alhamdulillahi rabbil 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh."),
    ])

    n.bagian(4, "Pembukaan dan penutup versi Kristen")
    naskah(n, [
        ("Pembukaan", "Shalom, selamat [siang / malam] Bapak, Ibu, dan Saudara sekalian. Puji Tuhan, [nama pria] dan [nama wanita] sudah menerima pemberkatan nikah di [nama gereja]. Sekarang kita berkumpul untuk merayakannya bersama. Saya [nama MC] akan memandu acara sampai selesai."),
        ("Doa pembuka", "Sebelum acara dilanjutkan, kita bersatu dalam doa yang dipimpin oleh [Bapak Pendeta / Pastor / Penatua] [nama]. Kami persilakan."),
        ("Doa makan", "Hidangan sudah siap. Sebelum makan, kita berdoa bersama dipimpin oleh [nama]."),
        ("Penutup", "Terima kasih atas doa dan kehadiran Bapak, Ibu, dan Saudara. Kiranya Tuhan memberkati rumah tangga [nama pria] dan [nama wanita], juga perjalanan pulang kita semua. Tuhan memberkati."),
    ])

    n.bagian(5, "Versi singkat untuk resepsi kecil")
    n.p("Untuk intimate wedding di bawah 100 tamu, lima pengumuman ini biasanya cukup. MC-nya boleh teman atau saudara.")
    naskah(n, [
        ("1. Pembukaan", "Selamat datang, semuanya. Terima kasih sudah datang untuk [nama pria] dan [nama wanita]. Saya [nama], [hubungan] mereka."),
        ("2. Pengantin masuk", "Ini yang kita tunggu. Tolong berdiri, kita sambut [nama pria] dan [nama wanita]!"),
        ("3. Sambutan dan doa", "Ada beberapa kata dari [nama], lalu kita doakan mereka bersama-sama."),
        ("4. Makan dan foto", "Makanan sudah siap. Sambil makan, silakan bergantian foto di [letak booth]. Cetakannya langsung jadi."),
        ("5. Penutup", "Terima kasih sudah jadi bagian dari hari ini. Jangan lupa foto bersama semua tamu sebelum pulang."),
    ])

    n.bagian(6, "Pengumuman siap pakai")
    naskah(n, [
        ("Mobil menghalangi", "Kepada pemilik mobil [merek dan warna] dengan nomor polisi [nomor], mohon ke area parkir sebentar."),
        ("Anak terpisah dari orang tua", "Seorang anak berbaju [warna] bernama [nama] menunggu orang tuanya di meja penerima tamu."),
        ("Antrean pelaminan panjang", "Antrean salaman sedang ramai. Silakan makan atau berfoto di photobooth lebih dulu, nanti kami umumkan kalau antreannya sudah pendek."),
        ("Acara mundur", "Pengantin sedang bersiap dan akan masuk sekitar [jumlah] menit lagi. Silakan mengambil minuman di [letak]."),
    ])
    n.simpan("naskah-mc-resepsi-pernikahan-tetra.docx")


# ============================================================== perpisahan karyawan
def perpisahan_karyawan():
    n = buka("susunan-acara-perpisahan-karyawan", "Naskah Perpisahan Karyawan", "Pensiun, resign, dan mutasi: susunan acara, teks MC, sambutan, dan doa", [
        "Pakai susunan acara dua jam untuk pensiun, atau versi 45 menit untuk resign dan mutasi.",
        "Tanyakan dulu ke rekan yang berpisah: apakah ia nyaman ada pidato, video, atau cukup makan bersama.",
        "Isi sambutan dengan satu cerita nyata. Satu cerita lebih diingat daripada daftar pujian.",
    ], ["Susunan acara pensiun (2 jam)", "Susunan acara singkat (45 menit)", "Teks MC", "Sambutan pimpinan", "Sambutan rekan kerja", "Kata perpisahan dari yang berpisah", "Doa", "Daftar cek panitia"])

    n.bagian(1, "Susunan acara pensiun (2 jam)")
    n.tabel(["Jam", "Acara", "Petugas"], [
        ["15.00–15.15", "Tamu datang, photobooth dan buku pesan dibuka", "Panitia"],
        ["15.15–15.20", "Pembukaan", "MC"],
        ["15.20–15.25", "Doa pembuka", "[nama]"],
        ["15.25–15.35", "Sambutan pimpinan", "[nama]"],
        ["15.35–15.45", "Video atau foto perjalanan karier", "Panitia"],
        ["15.45–15.55", "Sambutan rekan kerja (satu atau dua orang)", "[nama]"],
        ["15.55–16.05", "Kata perpisahan dari yang pensiun", "[nama]"],
        ["16.05–16.15", "Penyerahan kenang-kenangan dan buku pesan", "Pimpinan"],
        ["16.15–16.20", "Doa penutup", "[nama]"],
        ["16.20–17.00", "Foto bersama dan makan", "Semua"],
    ], LEBAR)

    n.bagian(2, "Susunan acara singkat (45 menit)")
    n.tabel(["Menit", "Acara", "Petugas"], [
        ["0–5", "Pembukaan", "Atasan langsung"],
        ["5–15", "Sambutan atasan dan satu rekan", "[nama]"],
        ["15–20", "Kata dari yang berpisah", "[nama]"],
        ["20–25", "Penyerahan kenang-kenangan", "Tim"],
        ["25–45", "Makan dan foto bersama", "Semua"],
    ], LEBAR)

    n.bagian(3, "Teks MC")
    naskah(n, [
        ("Pembukaan (pensiun)", "Selamat sore Bapak, Ibu, dan rekan-rekan. Terima kasih sudah meluangkan waktu. Sore ini kita berkumpul untuk melepas [Bapak / Ibu] [nama], yang memasuki masa pensiun setelah [jumlah] tahun bekerja di [nama perusahaan]."),
        ("Pembukaan (resign atau mutasi)", "Selamat sore, teman-teman. Hari ini kita kumpul sebentar untuk [nama], yang mulai [tanggal] akan [melanjutkan pekerjaan di tempat baru / pindah tugas ke kota]."),
        ("Mempersilakan pimpinan", "Untuk sambutan pertama, kami persilakan [nama dan jabatan]."),
        ("Memutar video", "Kita lihat sebentar perjalanan [Bapak / Ibu] [nama] di perusahaan ini. Fotonya dikumpulkan dari rekan-rekan di beberapa bagian."),
        ("Mempersilakan yang berpisah", "Sekarang giliran yang kita lepas hari ini. [Bapak / Ibu] [nama], kami persilakan."),
        ("Penyerahan kenang-kenangan", "Kenang-kenangan ini dari seluruh tim, disertai buku berisi foto dan pesan yang ditulis sore ini. Akan diserahkan oleh [nama]."),
        ("Penutup", "Terima kasih, semuanya. Sebelum makan, kita foto bersama satu kali dalam rombongan lengkap, lalu per bagian. Buku pesan masih terbuka untuk yang belum menulis."),
    ])

    n.bagian(4, "Sambutan pimpinan")
    naskah(n, [
        ("Untuk yang pensiun", "Selamat sore, rekan-rekan. [Bapak / Ibu] [nama] mulai bekerja di sini pada [tahun atau masa], waktu [keadaan perusahaan saat itu, misalnya kantor kita masih satu lantai].\n\nSaya ingat [satu kejadian nyata: proyek, kebiasaan, atau keputusan]. Dari situ saya belajar [satu hal].\n\nBanyak cara kerja yang kita pakai sekarang dimulai oleh [Bapak / Ibu] [nama], misalnya [contoh]. Atas nama perusahaan, saya berterima kasih atas [jumlah] tahun kerjanya. Pintu kantor ini tetap terbuka, dan kami menunggu kabarnya."),
        ("Untuk yang resign", "[nama] bekerja bersama kita selama [lama]. Selama itu, [satu hasil kerja yang jelas]. Kami kehilangan rekan yang [sifat, dengan contoh], dan kami ikut senang dengan langkah berikutnya. Terima kasih, [nama]. Kabari kami dari tempat baru."),
    ])

    n.bagian(5, "Sambutan rekan kerja")
    n.p("Saya [nama], satu meja dengan [Bapak / Ibu] [nama] selama [lama]. Yang paling saya ingat: [kebiasaan kecil yang dikenal semua orang].\n\nWaktu saya baru masuk, [cerita singkat saat dibantu]. Mungkin [ia / Bapak / Ibu] sendiri sudah lupa, tapi saya tidak.\n\nTerima kasih sudah mengajari kami [hal]. Jangan lupa, grup WhatsApp ini tidak boleh ditinggalkan.")

    n.bagian(6, "Kata perpisahan dari yang berpisah")
    naskah(n, [
        ("Pensiun", "Terima kasih, Bapak, Ibu, dan teman-teman. [jumlah] tahun terasa sebentar kalau dilihat dari hari ini. Saya datang ke sini sebagai [jabatan pertama], dan banyak yang mengajari saya, terutama [nama].\n\nKalau selama bekerja ada kata atau sikap saya yang kurang berkenan, saya mohon maaf. Pekerjaan di [bagian] saya titipkan ke [nama]. Saya percaya ia bisa.\n\nSetelah ini saya ingin [rencana]. Silakan mampir ke rumah. Terima kasih."),
        ("Resign atau mutasi", "Terima kasih untuk [lama] ini. Saya belajar banyak, terutama tentang [hal]. Pekerjaan yang masih berjalan sudah saya serahkan ke [nama], dan saya masih bisa dihubungi kalau ada yang perlu ditanyakan sampai [tanggal]. Maaf untuk semua kekurangan saya, dan sampai bertemu lagi."),
    ])

    n.bagian(7, "Doa")
    n.p("Ya Tuhan, terima kasih atas tahun-tahun kerja yang sudah dilalui [Bapak / Ibu] [nama] bersama kami. Berilah [Bapak / Ibu] [nama] kesehatan dan ketenangan bersama keluarga. Bimbing kami yang melanjutkan pekerjaannya, dan jagalah silaturahmi di antara kami. Amin.")

    n.bagian(8, "Daftar cek panitia")
    n.daftar([
        "Tanggal disepakati dengan yang berpisah, tidak bentrok dengan tutup buku atau dinas luar",
        "Keluarga diundang (untuk pensiun)",
        "Pengisi sambutan diberi tahu dan dibatasi tiga sampai lima menit",
        "Foto lama dikumpulkan dari rekan, HR, dan keluarga",
        "Kenang-kenangan dipesan, ukiran nama dan ejaan dicek dua kali",
        "Buku pesan, pulpen, dan lem atau selotip foto tersedia",
        "Urusan administrasi (hak pensiun, surat keterangan kerja) dibereskan HR di luar acara",
        "Foto bersama dijadwalkan sebelum makan, bukan setelahnya",
    ], cek=True)
    n.simpan("naskah-perpisahan-karyawan-tetra.docx")


# ============================================================== perpisahan sekolah
def perpisahan_sekolah():
    n = buka("susunan-acara-perpisahan-sekolah", "Naskah Perpisahan Sekolah", "SD kelas 6, SMP kelas 9, dan SMA/SMK kelas 12", [
        "Pilih susunan acara sesuai jenjang, lalu sesuaikan jamnya dengan jadwal sekolah.",
        "Sebelum rapat panitia, baca surat edaran dinas pendidikan daerahmu tentang perpisahan. Aturannya berbeda di tiap daerah dan bisa berubah.",
        "Bagian ucapan siswa boleh dibacakan dua siswa bergantian supaya tidak terlalu panjang.",
    ], ["Susunan acara sederhana di sekolah", "Susunan acara SMP dan SMA/SMK", "Teks MC", "Sambutan ketua panitia", "Sambutan kepala sekolah", "Kesan dan pesan siswa", "Doa", "Daftar cek panitia"])

    n.bagian(1, "Susunan acara sederhana di sekolah")
    n.tabel(["Jam", "Acara", "Petugas"], [
        ["07.30–08.00", "Siswa dan orang tua datang", "Penerima tamu"],
        ["08.00–08.10", "Pembukaan dan doa", "MC"],
        ["08.10–08.15", "Lagu Indonesia Raya", "Semua"],
        ["08.15–08.35", "Sambutan kepala sekolah dan komite", "[nama]"],
        ["08.35–08.50", "Penampilan adik kelas", "Kelas [kelas]"],
        ["08.50–09.05", "Kesan dan pesan siswa", "[nama]"],
        ["09.05–09.45", "Penyerahan kenang-kenangan, dipanggil per kelas", "Wali kelas"],
        ["09.45–10.00", "Persembahan untuk guru dan salaman", "Siswa"],
        ["10.00–10.10", "Doa penutup", "[nama]"],
        ["10.10–11.30", "Foto per kelas, makan bekal bersama", "Semua"],
    ], LEBAR)

    n.bagian(2, "Susunan acara SMP dan SMA/SMK")
    n.tabel(["Jam", "Acara", "Petugas"], [
        ["07.00–08.00", "Registrasi, foto per kelas", "OSIS"],
        ["08.00–08.15", "Pembukaan, Indonesia Raya, doa", "MC"],
        ["08.15–08.45", "Sambutan ketua panitia, kepala sekolah, dan komite", "[nama]"],
        ["08.45–09.30", "Prosesi pelepasan per kelas", "Wali kelas"],
        ["09.30–09.45", "Penghargaan siswa berprestasi", "[nama]"],
        ["09.45–10.00", "Kesan dan pesan siswa", "[nama]"],
        ["10.00–10.30", "Penampilan seni", "OSIS"],
        ["10.30–10.45", "Persembahan untuk guru", "Siswa"],
        ["10.45–10.55", "Doa penutup", "[nama]"],
        ["10.55–12.00", "Foto angkatan dan ramah tamah", "Semua"],
    ], LEBAR)

    n.bagian(3, "Teks MC")
    naskah(n, [
        ("Pembukaan", "Selamat pagi Bapak dan Ibu Guru, orang tua, serta teman-teman kelas [kelas]. Selamat datang di acara perpisahan [nama sekolah]. Kami, [nama MC 1] dan [nama MC 2], akan memandu acara pagi ini."),
        ("Pembukaan (Islami)", "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, pagi ini kita dapat berkumpul dalam acara pelepasan siswa kelas [kelas] [nama sekolah]. Kami, [nama MC 1] dan [nama MC 2], akan memandu acara sampai selesai."),
        ("Indonesia Raya", "Hadirin kami mohon berdiri. Kita nyanyikan lagu Indonesia Raya bersama-sama, dipimpin oleh [nama]."),
        ("Prosesi pelepasan", "Kita masuk ke acara inti. Kami panggil kelas [kelas], didampingi wali kelas [nama]. Mohon berbaris sesuai urutan, dan orang tua yang ingin mengambil foto dipersilakan di sisi [kiri / kanan] panggung."),
        ("Kesan dan pesan", "Mewakili teman-teman kelas [kelas], [nama siswa] akan menyampaikan kesan dan pesan untuk guru, orang tua, dan adik kelas."),
        ("Persembahan guru", "Untuk Bapak dan Ibu Guru, siswa kelas [kelas] sudah menyiapkan persembahan kecil. Kami undang para guru berdiri di depan panggung."),
        ("Penutup", "Acara resmi sudah selesai. Setelah ini foto per kelas dimulai dari kelas [kelas] di [tempat]. Terima kasih kepada orang tua, guru, dan panitia. Sampai bertemu lagi."),
    ])

    n.bagian(4, "Sambutan ketua panitia")
    n.p("Selamat pagi [Bapak / Ibu] Kepala Sekolah, guru, orang tua, dan teman-teman. Saya [nama], ketua panitia. Acara ini disiapkan oleh [jumlah] siswa bersama komite sekolah sejak [bulan]. Terima kasih kepada orang tua yang ikut membantu dengan tenaga, makanan, dan peralatan. Kalau ada kekurangan, itu tanggung jawab kami dan kami mohon maaf. Selamat mengikuti acara.")

    n.bagian(5, "Sambutan kepala sekolah")
    n.p("Selamat pagi, anak-anak kelas [kelas], Bapak, Ibu, dan rekan guru. Waktu kalian pertama masuk sekolah ini, [satu kenangan nyata tentang angkatan ini]. Hari ini kalian berdiri di depan kami sebagai lulusan.\n\nSaya titip tiga hal. Tetap hormati orang tua. Jangan malu bertanya kalau tidak tahu. Dan sesekali, mampirlah ke sekolah ini.\n\nKepada orang tua, terima kasih sudah mempercayakan putra-putrinya kepada kami. Kalau selama [jumlah] tahun ini ada yang kurang dari pelayanan kami, saya mewakili sekolah memohon maaf.")

    n.bagian(6, "Kesan dan pesan siswa")
    naskah(n, [
        ("SD kelas 6", "Bapak dan Ibu Guru, enam tahun lalu kami masuk sekolah ini belum bisa mengikat tali sepatu. Sekarang kami sudah bisa membaca, berhitung, dan bekerja sama. Terima kasih karena sabar mengajari kami. Maaf kalau kami sering ribut di kelas. Untuk adik-adik, jaga kelas kami, ya."),
        ("SMP dan SMA/SMK", "Bapak dan Ibu Guru, terima kasih untuk [jumlah] tahun ini. Kami ingat [satu kejadian lucu atau berkesan yang dikenal angkatan]. Kami juga ingat waktu kami bikin Bapak dan Ibu kesal, dan untuk itu kami minta maaf.\n\nUntuk teman-teman, setelah ini jalan kita berbeda. Ada yang lanjut sekolah, ada yang bekerja. Kalau nanti bertemu lagi, jangan pura-pura lupa.\n\nUntuk orang tua kami, terima kasih sudah membangunkan kami setiap pagi."),
    ])

    n.bagian(7, "Doa")
    n.p("Ya Tuhan, terima kasih atas ilmu dan pertemanan yang kami dapat di sekolah ini. Balaslah kebaikan guru dan orang tua kami. Bimbing kami di sekolah atau pekerjaan berikutnya, dan jagalah kami supaya tetap rendah hati. Amin.")

    n.bagian(8, "Daftar cek panitia")
    n.daftar([
        "Surat edaran dinas pendidikan tentang perpisahan sudah dibaca bersama kepala sekolah",
        "Acara dibahas dalam rapat komite dan orang tua, notulennya disimpan",
        "Tidak ada siswa yang ditinggal karena biaya",
        "Tempat: aula, lapangan beratap, atau halaman sekolah, dengan rencana cadangan hujan",
        "Daftar nama siswa per kelas dicek ejaannya sebelum kenang-kenangan dicetak",
        "Listrik panggung, sound, dan photobooth memakai jalur berbeda",
        "Titik foto per kelas dan jadwalnya diumumkan sebelum acara",
        "Petugas kebersihan dan pengaturan parkir sudah ditunjuk",
    ], cek=True)
    n.simpan("naskah-perpisahan-sekolah-tetra.docx")


# ============================================================== wisuda TK
def wisuda_tk():
    n = buka("susunan-acara-wisuda-tk", "Naskah Wisuda dan Pelepasan TK", "Untuk TK, RA, PAUD, dan kelompok bermain", [
        "Anak usia lima sampai enam tahun cepat lelah. Jaga acara inti tetap di bawah 90 menit.",
        "Pakai istilah yang dipilih sekolah: wisuda, pelepasan, tasyakuran, atau akhirussanah.",
        "Naskah MC ditulis untuk guru sebagai pembawa acara, dengan kalimat pendek supaya anak ikut menjawab.",
    ], ["Susunan acara", "Teks MC", "Sambutan kepala TK", "Sambutan wakil orang tua", "Janji anak dan ucapan anak", "Doa", "Daftar cek guru"])

    n.bagian(1, "Susunan acara")
    n.tabel(["Jam", "Acara", "Petugas"], [
        ["07.30–08.00", "Anak dan orang tua datang, pakai toga, foto keluarga", "Guru kelas"],
        ["08.00–08.05", "Pembukaan", "MC"],
        ["08.05–08.10", "Doa atau hafalan surat pendek", "Anak"],
        ["08.10–08.15", "Lagu Indonesia Raya", "Semua"],
        ["08.15–08.25", "Sambutan kepala TK dan wakil orang tua", "[nama]"],
        ["08.25–08.45", "Penampilan tari dan lagu", "Anak"],
        ["08.45–09.15", "Prosesi: nama dipanggil satu per satu", "Kepala TK"],
        ["09.15–09.20", "Janji anak dan ucapan untuk guru", "Anak"],
        ["09.20–09.25", "Doa penutup", "[nama]"],
        ["09.25–10.30", "Foto keluarga, foto kelas, makan ringan", "Semua"],
    ], LEBAR)
    n.catatan("Hitungan prosesi: sekitar 40 detik per anak. Untuk 45 anak, sediakan 30 menit.")

    n.bagian(2, "Teks MC")
    naskah(n, [
        ("Pembukaan", "Selamat pagi, anak-anak! Selamat pagi, Ayah dan Bunda! Hari ini hari istimewa untuk kelas [kelas] [nama TK]. Siapa yang sudah siap naik panggung? Coba angkat tangannya!"),
        ("Pembukaan (Islami)", "Assalamu'alaikum warahmatullahi wabarakatuh. Selamat pagi, anak-anak saleh dan salihah! Selamat datang, Ayah dan Bunda, di acara akhirussanah [nama TK / RA]. Kita mulai dengan membaca basmalah bersama-sama."),
        ("Penampilan", "Sekarang giliran kelompok [nama kelompok] menari [judul]. Ayah dan Bunda boleh mengambil foto dari sisi [kiri / kanan], dan tetap duduk supaya semua kelihatan."),
        ("Prosesi", "Kita sampai di acara yang ditunggu. Ibu guru akan memanggil nama satu per satu. Kalau namamu dipanggil, jalan ke panggung, salaman dengan Ibu Kepala TK, lalu senyum ke kamera, ya. Yang pertama, [nama lengkap anak]!"),
        ("Kalau anak menangis atau malu", "Tidak apa-apa, [nama] boleh ditemani Bunda. Kita beri tepuk tangan dulu untuk [nama]!"),
        ("Penutup", "Anak-anak, kalian hebat hari ini. Ayah dan Bunda, foto keluarga dimulai sekarang di [tempat]. Foto satu kelas kita ambil dulu supaya anak-anak belum lelah. Terima kasih, dan sampai bertemu lagi."),
    ])

    n.bagian(3, "Sambutan kepala TK")
    n.p("Selamat pagi, Ayah, Bunda, dan anak-anak. Waktu pertama masuk, ada yang menangis di gerbang dan ada yang tidak mau melepas tangan Bunda. Hari ini mereka berani berdiri di panggung.\n\nTerima kasih sudah mempercayakan [jumlah] anak kepada kami selama [lama]. Mereka sudah belajar antre, berbagi, dan membereskan mainan sendiri. Tolong kebiasaan itu dilanjutkan di rumah.\n\nAnak-anak, di sekolah baru nanti, sapalah teman lebih dulu. Kalau kangen, main ke sini, ya.")

    n.bagian(4, "Sambutan wakil orang tua")
    n.p("Selamat pagi, Ibu Kepala TK dan para guru. Saya [nama], orang tua dari [nama anak], mewakili orang tua kelas [kelas]. Anak saya dulu [satu kebiasaan awal]. Sekarang ia [perubahan nyata]. Kami tahu itu hasil kesabaran para guru setiap hari. Terima kasih, dan mohon maaf kalau kami sering terlambat menjemput.")

    n.bagian(5, "Janji anak dan ucapan anak")
    naskah(n, [
        ("Janji anak (dipandu guru, anak menirukan)", "Kami anak [nama TK]. Kami sayang Tuhan. Kami sayang Ayah dan Bunda. Kami hormat kepada guru. Kami mau rajin belajar. Kami mau berbagi dengan teman."),
        ("Ucapan untuk guru (satu anak)", "Terima kasih, Ibu Guru. Ibu Guru sudah mengajari kami menyanyi, membaca, dan berdoa. Kami sayang Ibu Guru."),
        ("Pantun pendek", "Pagi-pagi pergi ke taman,\nmelihat kupu di atas bunga.\nTerima kasih guru dan teman,\nsekarang kami masuk SD juga."),
    ])

    n.bagian(6, "Doa")
    n.p("Ya Tuhan, terima kasih atas guru, teman, dan sekolah kami. Jagalah Ayah, Bunda, dan Ibu Guru. Jadikan kami anak yang jujur, sehat, dan suka menolong. Amin.")

    n.bagian(7, "Daftar cek guru")
    n.daftar([
        "Surat edaran dinas pendidikan tentang wisuda PAUD sudah dibaca, dan acara disepakati dengan orang tua",
        "Pilihan pakaian yang tidak mewajibkan beli: seragam, baju daerah pinjaman, atau toga sekolah",
        "Daftar nama lengkap anak dicek orang tua sebelum sertifikat dicetak",
        "Urutan panggilan sudah dilatih dua kali di tempat acara",
        "Air minum, tisu, dan baju ganti tersedia di belakang panggung",
        "Satu guru pendamping untuk setiap 8 sampai 10 anak",
        "Foto kelas diambil sebelum foto keluarga",
        "Izin orang tua untuk mengunggah foto anak ke media sosial sekolah sudah dicatat",
    ], cek=True)
    n.simpan("naskah-wisuda-tk-tetra.docx")


# ============================================================== ngunduh mantu
def ngunduh_mantu():
    n = buka("susunan-acara-ngunduh-mantu", "Naskah Ngunduh Mantu", "Susunan acara, teks pemandu, penyerahan, dan penerimaan", [
        "Pilih satu susunan acara: adat Jawa, Islami, atau sederhana di rumah.",
        "Cocokkan urutan adat dengan sesepuh atau pranatacara, karena tiap daerah berbeda.",
        "Sepakati dengan keluarga besan siapa yang bicara dan jam berapa rombongan tiba.",
    ], ["Susunan acara", "Teks pemandu acara", "Penyerahan dari keluarga wanita", "Penerimaan dari keluarga pria", "Doa penutup", "Daftar cek hari H"])

    n.bagian(1, "Susunan acara")
    n.p("Adat Jawa", tebal=True)
    n.tabel(["Jam", "Acara", "Petugas"], [
        ["10.00", "Rombongan pengantin dan keluarga wanita tiba", "Penerima tamu"],
        ["10.10", "Iring-iringan menuju lokasi", "Pengantin, orang tua wanita"],
        ["10.20", "Imbal wicara: penyerahan dan penerimaan", "[dua juru bicara]"],
        ["10.35", "Minum air putih", "Orang tua pria"],
        ["10.40", "Sindur dibentangkan, pengantin ke pelaminan", "Orang tua pria"],
        ["10.50", "Sungkeman", "Pengantin"],
        ["11.00", "Sambutan tuan rumah dan doa", "[nama]"],
        ["11.15", "Makan dan foto bersama", "Semua"],
    ], LEBAR)
    n.p("Islami", tebal=True)
    n.daftar(["Pembukaan dan salam", "Pembacaan ayat suci Al-Qur'an (5 menit)", "Penyerahan dari keluarga wanita", "Penerimaan dari keluarga pria", "Tausiah singkat (maksimal 15 menit)", "Doa", "Ramah tamah dan foto keluarga"])
    n.p("Sederhana di rumah (40 menit)", tebal=True)
    n.daftar(["Penyambutan di pintu", "Penyerahan", "Penerimaan", "Doa", "Makan bersama"])

    n.bagian(2, "Teks pemandu acara")
    naskah(n, [
        ("Rombongan tiba", "Bapak, Ibu, dan para tamu, rombongan pengantin beserta keluarga [nama keluarga wanita] sudah tiba. Kami mohon hadirin berdiri untuk menyambut."),
        ("Pembukaan", "Selamat datang di acara ngunduh mantu keluarga [nama keluarga pria]. Hari ini kita menyambut [nama pengantin wanita] sebagai anggota keluarga, sekaligus mendoakan pernikahannya dengan [nama pengantin pria]. Saya [nama pemandu]."),
        ("Mempersilakan penyerahan", "Kepada [nama wakil wanita], mewakili keluarga [nama keluarga wanita], waktu kami persilakan."),
        ("Mempersilakan penerimaan", "Selanjutnya [nama wakil pria] akan menyampaikan penerimaan dari keluarga [nama keluarga pria]."),
        ("Sungkeman", "Pengantin akan memohon doa restu kepada orang tua kedua pihak. Hadirin kami mohon tenang sebentar."),
        ("Doa", "Kita doakan bersama kedua pengantin, dipimpin oleh [nama]."),
        ("Penutup", "Acara inti sudah selesai. Kami persilakan hadirin menikmati hidangan. Keluarga [nama keluarga pria] dan [nama keluarga wanita] kami minta tetap di depan untuk foto bersama."),
    ])

    n.bagian(3, "Penyerahan dari keluarga wanita")
    naskah(n, [
        ("Versi umum", "Bapak, Ibu, dan keluarga besar yang kami hormati. Hari ini kami mengantar [nama pengantin wanita] dan suaminya, [nama pengantin pria], ke rumah ini. Sejak akad, [nama pengantin wanita] sudah menjadi bagian dari keluarga Bapak dan Ibu. Kami titipkan ia untuk dibimbing seperti anak sendiri. Kalau masih ada yang kurang, tolong diingatkan dengan sabar. Terima kasih atas sambutannya, dan mohon maaf kalau ada sikap rombongan kami yang kurang berkenan."),
        ("Versi Islami", "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, kami dapat mengantar putri kami, [nama pengantin wanita], ke tengah keluarga suaminya. Kami serahkan ia untuk dibimbing dalam kebaikan dan ketaatan. Mohon doa agar rumah tangga keduanya sakinah, mawaddah, wa rahmah. Mohon maaf atas segala kekurangan. Wassalamu'alaikum warahmatullahi wabarakatuh."),
    ])

    n.bagian(4, "Penerimaan dari keluarga pria")
    naskah(n, [
        ("Versi umum", "Terima kasih sudah mengantar anak kami. [nama pengantin wanita] kami terima dengan bahagia, sebagai anak dan bukan sebagai tamu. Rumah ini juga rumahnya. Kepada Bapak dan Ibu, pintu kami terbuka kapan pun ingin berkunjung. Kepada para tamu, terima kasih atas kehadiran dan doanya."),
        ("Versi Islami", "Wa'alaikumussalam warahmatullahi wabarakatuh. Amanah dari Bapak dan Ibu kami terima dengan senang hati. Insyaallah [nama pengantin wanita] kami sayangi seperti anak sendiri. Kami mohon doa dari seluruh hadirin untuk kedua pengantin. Mohon maaf kalau penyambutan kami masih kurang."),
    ])

    n.bagian(5, "Doa penutup")
    naskah(n, [
        ("Doa umum", "Ya Tuhan, terima kasih atas pertemuan dua keluarga hari ini. Berkati rumah tangga [nama pengantin pria] dan [nama pengantin wanita]. Beri mereka kesabaran, kesehatan, dan rezeki yang cukup. Jaga orang tua dan keluarga kami. Amin."),
        ("Doa untuk pengantin (Islami)", "Barakallahu laka, wa baraka 'alaika, wa jama'a bainakuma fi khair. Artinya: semoga Allah memberkahimu dan mempersatukan kalian berdua dalam kebaikan."),
    ])

    n.bagian(6, "Daftar cek hari H")
    n.daftar([
        "Jam tiba rombongan dan nomor kontak satu orang di dalam kendaraan",
        "Tempat transit pengantin untuk merapikan baju",
        "Air putih dan gelas, kain sindur, kursi sungkeman",
        "Mikrofon dan baterai cadangan",
        "Kursi depan untuk orang tua dan sesepuh kedua keluarga",
        "Daftar urutan foto per keluarga",
        "Izin RT untuk tenda dan parkir kalau acaranya di rumah",
    ], cek=True)
    n.simpan("naskah-ngunduh-mantu-tetra.docx")


# ============================================================== sambutan pernikahan
def sambutan():
    n = buka("sambutan-pernikahan", "Naskah Sambutan Pernikahan", "8 contoh sambutan mewakili keluarga, tinggal ganti nama", [
        "Pilih satu sambutan, lalu cetak halaman itu saja dengan huruf besar.",
        "Ganti satu kalimat tentang kebiasaan pengantin dengan cerita keluargamu sendiri.",
        "Latih dua kali sambil berdiri. Targetnya dua sampai tiga menit.",
    ], ["Resepsi: keluarga wanita", "Resepsi: keluarga pria", "Sebelum akad: penyerahan dan penerimaan", "Versi singkat", "Versi Kristen", "Versi bahasa Sunda", "Versi bahasa Jawa", "Pantun penutup dan daftar cek"])

    n.bagian(1, "Resepsi: keluarga mempelai wanita")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh. Selamat [pagi / siang / malam], Bapak, Ibu, dan saudara sekalian.\n\nSaya [nama], [hubungan] dari [nama pengantin wanita], mewakili orang tuanya, Bapak [nama] dan Ibu [nama]. Terima kasih sudah meluangkan waktu hadir di hari ini. Sebagian dari Bapak dan Ibu datang dari jauh, dan bagi kami itu berarti sekali.\n\n[nama pengantin wanita] anak yang [satu kebiasaan kecil, misalnya selalu menelepon rumah setiap malam]. Mulai hari ini ada yang menemaninya, dan kami ikut bahagia. [nama pengantin pria], kami titip [nama pengantin wanita]. Dengarkan ceritanya sampai selesai, walaupun panjang.\n\nKepada keluarga besar [nama pengantin pria], terima kasih sudah menerima anak kami dengan hangat. Kalau dalam penyambutan ini ada yang kurang, kami mohon maaf. Silakan menikmati hidangan. Wassalamu'alaikum warahmatullahi wabarakatuh.")
    n.bagian(2, "Resepsi: keluarga mempelai pria")
    n.p("Selamat [pagi / siang / malam], Bapak, Ibu, dan keluarga besar [nama pengantin wanita] yang kami hormati.\n\nSaya [nama], [hubungan] dari [nama pengantin pria]. Atas nama keluarga, terima kasih karena sudah mempercayakan [nama pengantin wanita] kepada kami. Sejak hari ini ia anak kami juga.\n\n[nama pengantin pria], menjadi suami itu pekerjaan sehari-hari. Hadirlah untuk istrimu. Pulanglah tepat waktu, dan kalau terlambat, kabari.\n\nKepada para tamu, terima kasih atas kehadiran dan doanya. Mohon maaf kalau ada sikap kami yang kurang berkenan. Mohon doakan keduanya rukun dan sehat. Terima kasih.")
    n.bagian(3, "Sebelum akad: penyerahan dan penerimaan")
    naskah(n, [
        ("Penyerahan dari pihak pria", "Assalamu'alaikum warahmatullahi wabarakatuh. Kami, keluarga [nama pengantin pria], datang mengantar putra kami untuk melaksanakan akad nikah dengan putri Bapak dan Ibu. Bersama ini kami serahkan [nama pengantin pria], juga seserahan sebagai tanda kasih. Mohon diterima, dan mohon maaf atas segala kekurangan kami."),
        ("Penerimaan dari pihak wanita", "Wa'alaikumussalam warahmatullahi wabarakatuh. Dengan senang hati kami terima kedatangan [nama pengantin pria] dan keluarga. Seserahannya kami terima dengan terima kasih. Silakan menempati tempat yang sudah disediakan, dan akad nikah kita mulai."),
    ])
    n.bagian(4, "Versi singkat (di bawah satu menit)")
    n.p("Bapak, Ibu, dan teman-teman, terima kasih sudah datang dan mendoakan [nama pengantin wanita] dan [nama pengantin pria]. Hari ini dua keluarga jadi satu, dan kami bahagia sekali. Mohon maaf kalau ada yang kurang dalam jamuan kami. Silakan menikmati hidangan, dan jangan pulang sebelum foto bersama pengantin.")
    n.bagian(5, "Versi Kristen")
    n.p("Salam sejahtera untuk kita semua. Puji syukur kepada Tuhan, karena oleh kasih-Nya [nama pengantin pria] dan [nama pengantin wanita] dipersatukan hari ini. Mewakili kedua keluarga, saya berterima kasih kepada [Bapak Pendeta / Romo], [majelis / panitia gereja], dan semua yang hadir. [nama pengantin pria] dan [nama pengantin wanita], rumah tangga kalian akan melewati hari cerah dan hari hujan. Doakan satu sama lain di keduanya. Mohon maaf atas segala kekurangan, dan Tuhan memberkati.")
    n.bagian(6, "Versi bahasa Sunda")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh. Hatur nuhun ka sadaya tamu anu parantos sumping. Abdi ngawakilan kulawargi [nama], ngahaturkeun panuhun kana kasumpingan sareng pidu'a. Hapunten bilih aya kakirangan dina panyambutan. Mugia [nama pengantin wanita] sareng [nama pengantin pria] sing runtut raut, sauyunan, salawasna.")
    n.bagian(7, "Versi bahasa Jawa")
    n.p("Assalamu'alaikum warahmatullahi wabarakatuh. Matur nuwun dhumateng para rawuh ingkang sampun kersa ngrawuhi. Kula makili kulawarga [nama] ngaturaken panuwun awit saking rawuh saha donga pangestunipun. Nyuwun pangapunten menawi wonten kekirangan. Mugi [nama pengantin wanita] lan [nama pengantin pria] tansah rukun, ayem, lan tentrem.")
    n.catatan("Tingkat kehalusan bahasa daerah berbeda di tiap tempat. Minta satu sesepuh membacanya sebelum dipakai.")
    n.bagian(8, "Pantun penutup dan daftar cek")
    n.p("Pergi ke Puncak membeli talas,\ntalasnya manis dibawa pulang.\nDoa dari kami tulus dan ikhlas,\nhidup rukun sampai rambut beruban.")
    n.daftar([
        "Nama besan dan pengantin sudah benar, termasuk cara membacanya",
        "MC tahu nama dan hubungan pemberi sambutan",
        "Naskah dicetak di kertas dengan huruf besar",
        "Sudah dilatih dengan penghitung waktu, maksimal tiga menit",
        "Tahu kapan dipanggil dan di mana mikrofonnya",
    ], cek=True)
    n.simpan("naskah-sambutan-pernikahan-tetra.docx")


if __name__ == "__main__":
    lamaran()
    resepsi()
    perpisahan_karyawan()
    perpisahan_sekolah()
    wisuda_tk()
    ngunduh_mantu()
    sambutan()
    print("ok")
