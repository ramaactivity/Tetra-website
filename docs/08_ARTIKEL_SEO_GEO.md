# 08 — Artikel SEO & GEO (tetraphoto.com/artikel)

Dibuat 4 Des 2026. Pola diambil dari tiskacatering.com (playbook SEO/GEO Tiska, Des 2026),
disesuaikan untuk Tetra.

## Cara kerja

- Isi artikel = file TypeScript di `content/artikel/<slug>.ts`, didaftarkan di
  `content/artikel/index.ts`. Tidak ada database.
- Satu pintu baca: `lib/artikel` (`artikelTayang`, `artikelBySlug`). Halaman, sitemap,
  llms.txt, dan API Tetra Ops semuanya lewat sini — jangan memfilter artikel di tempat lain.
- **Terbit otomatis**: artikel tayang saat tanggal `terbit` (WIB) tiba. Halaman `/artikel`,
  `/artikel/[slug]`, `sitemap.xml`, dan `llms.txt` memakai ISR 1 jam; cron Vercel
  `5 17 * * *` (00.05 WIB) memanggil `/api/cron/artikel` untuk revalidate + ping IndexNow
  (Bing/Yandex) bagi artikel yang terbit hari itu.
- Menahan artikel: majukan `terbit` atau hapus dari registri, lalu push. (Belum ada tombol
  "tahan" seperti Tiska — perlu penyimpanan; ditunda.)
- Tetra Ops membaca daftar artikel lewat `GET /api/artikel` dengan header
  `x-ops-secret` = env `OPS_SECRET` (di Ops: `WEBSITE_OPS_SECRET`).

## Env di Vercel (production, terpasang 4 Des 2026 lewat API)

| Env | Untuk |
|---|---|
| `CRON_SECRET` | Mengamankan `/api/cron/artikel` (Vercel mengirimnya otomatis ke cron) |
| `OPS_SECRET` | Jembatan ke Tetra Ops (`/api/artikel`); nilainya sama dengan `WEBSITE_OPS_SECRET` di proyek Vercel `tetra-ops` |

Nilai acak (64 karakter hex), tipe *sensitive*: tidak bisa dibaca ulang di dashboard. Salinan ada di
`.env.local` website & Tetra Ops. Kalau diganti, ganti di dua proyek sekaligus lalu deploy ulang keduanya.

## Aturan isi (dicek `npm run cek-artikel`)

- `judul` ≤ 70 karakter, `ringkasan` 90–160 karakter.
- `jawaban` 35–75 kata, berdiri sendiri, langsung menjawab keyword (untuk AI Overview / ChatGPT).
- Isi ≥ 800 kata, ≥ 3 H2 (sebagian besar berupa pertanyaan, kalimat pertama langsung menjawab),
  tabel ≤ 4 kolom, ≥ 3 tautan internal termasuk ≥ 1 landing page (harga/acara/area), ≥ 3 FAQ.
- Tautan ke artikel lain hanya ke artikel yang terbit di tanggal sama atau lebih awal.
- Setiap "Rp" harus persis ada di `lib/pricelist.ts` / `lib/facts.ts`. Format "1,5 juta" / "500rb" dilarang.
- Kata terlarang: hype (terbaik, termurah, dijamin, …), klise AI (menghadirkan, momen berharga,
  bukan sekadar, …), dan nama pesaing.
- Sampul = foto cetakan dari `public/images` (lihat `lib/gallery.ts` untuk judul acaranya);
  `sampulAlt` menggambarkan cetakannya, bukan adegan yang tidak ada di foto.

## Aturan fakta (tidak dicek otomatis — wajib dibaca)

- Sumber fakta hanya `lib/facts.ts`, `lib/pricelist.ts`, `lib/events.ts`, dan halaman legal.
- Jangan tulis "semua paket cetak unlimited": 360° Spin, Photo Stage Only, Magazine Box Only
  tanpa cetakan fisik (`TANPA_CETAK`). Magazine Box tidak termasuk transport gratis.
- Kapasitas: 1 booth ≈ 200 orang / 3 jam; di atas itu dan tamu datang serentak → 2 titik booth
  (ketersediaan & biaya dikonfirmasi admin).
- Jangan klaim riwayat klien ("paling sering dipilih") atau mekanisme alat yang tidak tertulis.
- Tidak pernah menayangkan nomor rekening atau alamat rumah.

## Jadwal

| Terbit | Slug | Keyword |
|---|---|---|
| Jum 4 Des 2026 | beda-photobooth-dan-photobox | photobooth dan photobox |
| Jum 4 Des 2026 | berapa-jam-sewa-photobooth | berapa jam sewa photobooth |
| Jum 4 Des 2026 | photobooth-untuk-natal | photobooth untuk natal |
| Sel 8 Des 2026 | ukuran-area-photobooth | ukuran area photobooth |
| Jum 11 Des 2026 | photobooth-untuk-perpisahan-sekolah | photobooth untuk perpisahan |
| Jum 11 Des 2026 | photobooth-murah-bogor | photobooth murah bogor |
| Jum 11 Des 2026 | photobooth-wedding-bogor | photobooth wedding bogor |
| Jum 11 Des 2026 | photobox-bogor | photobox bogor |
| Jum 11 Des 2026 | vendor-photobooth-bogor | vendor photobooth bogor |
| Jum 11 Des 2026 | photobooth-gratis-bogor | photobooth gratis bogor |
| Jum 11 Des 2026 | photobooth-gathering-sentul | photobooth gathering sentul |
| Jum 11 Des 2026 | outing-kantor-sentul | outing kantor sentul |
| Jum 11 Des 2026 | acara-natal-kantor | acara natal kantor |
| Jum 11 Des 2026 | acara-tahun-baru-kantor | acara tahun baru kantor |
| Jum 11 Des 2026 | bukber-kantor | bukber kantor |
| Jum 11 Des 2026 | halal-bihalal-kantor | halal bihalal kantor |
| Jum 11 Des 2026 | photobooth-lebaran | photobooth lebaran → backdrop halal bihalal (retarget 17 Des) |
| Jum 11 Des 2026 | mingle-photobooth | mingle photobooth |
| Jum 11 Des 2026 | mingle-photobooth-vs-photobooth | mingle photobooth vs photobooth |
| Jum 11 Des 2026 | harga-photobooth-wedding | harga photobooth wedding |
| Jum 11 Des 2026 | photobooth-wisuda | photobooth wisuda |
| Jum 11 Des 2026 | photobooth-acara-kantor | photobooth acara kantor (hub) |
| Jum 11 Des 2026 | photobooth-ulang-tahun-anak | photobooth ulang tahun anak |
| Jum 11 Des 2026 | photobooth-sweet-seventeen | photobooth sweet seventeen |
| Jum 11 Des 2026 | sewa-360-video-booth | sewa 360 video booth |
| Jum 11 Des 2026 | magazine-box-photobooth | magazine box photobooth |
| Jum 11 Des 2026 | ukuran-frame-photobooth | ukuran frame photobooth |
| Jum 11 Des 2026 | photobooth-unlimited | photobooth unlimited |
| Jum 11 Des 2026 | photobooth-lamaran | photobooth lamaran |
| Jum 11 Des 2026 | sewa-photobooth-jabodetabek | sewa photobooth jabodetabek (hub area) |
| Jum 11 Des 2026 | venue-pernikahan-bogor | venue pernikahan bogor |
| Jum 11 Des 2026 | gathering-ciapus | gathering ciapus |
| Jum 11 Des 2026 | venue-gathering-ciawi | venue gathering ciawi |
| Jum 11 Des 2026 | gathering-kantor-puncak | gathering kantor di puncak |
| Jum 11 Des 2026 | photobooth-acara-kantor-jakarta | photobooth event kantor jakarta |
| Jum 11 Des 2026 | sewa-photobooth-cikarang | sewa photobooth cikarang |
| Jum 11 Des 2026 | sewa-photobooth-sukabumi | sewa photobooth sukabumi |
| Jum 11 Des 2026 | photobooth-nikahan-di-rumah | photobooth nikahan di rumah |
| Jum 11 Des 2026 | photobooth-outdoor | photobooth outdoor |
| Sen 14 Des 2026 | photobooth-brand-activation | photobooth brand activation |
| Sen 14 Des 2026 | photobooth-reuni | photobooth reuni (+ acara komunitas) |
| Sen 14 Des 2026 | photobooth-event-olahraga | photobooth event olahraga (hub) |
| Sen 14 Des 2026 | photobooth-padel | photobooth padel |
| Sen 14 Des 2026 | photobooth-turnamen-futsal-voli-basket | photobooth turnamen futsal (+ voli, basket) |
| Sen 14 Des 2026 | photobooth-acara-motor | photobooth motor (+ 360 photobooth motor) |
| Sen 14 Des 2026 | photobooth-acara-mobil | photo booth komunitas mobil (+ showroom; "photobooth mobil" = photobox di dalam mobil, bukan layanan Tetra) |
| Sen 14 Des 2026 | photobooth-sepeda-jalan-sehat | photobooth jalan sehat (+ desain photo booth jalan sehat, fun bike, sepeda santai; semua kata kunci sepeda kosong di autocomplete) |
| Sen 14 Des 2026 | rundown-acara-pernikahan | rundown acara pernikahan (+ akad/resepsi jam berapa; template /unduh) |
| Sen 14 Des 2026 | checklist-persiapan-pernikahan | checklist persiapan pernikahan (+ timeline, apa saja; template /unduh) |
| Sen 14 Des 2026 | souvenir-pernikahan-unik | souvenir pernikahan unik (+ bermanfaat, murah tapi mewah) |
| Sen 14 Des 2026 | hiburan-pernikahan | hiburan pernikahan (+ selain dangdut, islami) |
| Sen 14 Des 2026 | buku-tamu-pernikahan | buku tamu pernikahan (+ isi berapa lembar, digital QR, unik) |
| Sen 14 Des 2026 | rincian-biaya-pernikahan | rincian biaya pernikahan (+ 2026, 50 juta, KUA, ditanggung siapa) + kalkulator xlsx |
| Sen 14 Des 2026 | susunan-acara-pernikahan-adat-sunda | susunan acara pernikahan adat sunda (+ mc, prosesi, huap lingkung, mapag panganten) + template rundown adat Sunda xlsx |
| Sen 14 Des 2026 | vendor-pernikahan | vendor pernikahan apa saja (+ artinya, beda WO/WP, pertanyaan sebelum DP, kontrak vendor) + template pembanding vendor xlsx |
| Sen 14 Des 2026 | intimate-wedding | intimate wedding (+ berapa orang, semi intimate, intimate mingle, biaya per tamu, bogor, rundown) + template intimate wedding xlsx |
| Sen 14 Des 2026 | cara-menghitung-porsi-katering-pernikahan | cara menghitung catering pernikahan (+ porsi 200/300/500 undangan, porsi gubukan, prasmanan 60:40, jumlah tamu ideal Jakpat) + kalkulator porsi katering xlsx |
| Sen 14 Des 2026 | seserahan-pernikahan | seserahan pernikahan apa saja (+ wajib dalam islam, beda mahar, berapa kotak, dari siapa, untuk pria, lamaran vs nikah, hidden seserahan, sederhana) + list seserahan xlsx |
| Sel 15 Des 2026 | family-gathering | family gathering (+ adalah/artinya, contoh acara, rundown 1 hari & 2H1M, games indoor/outdoor, tema, anggaran; hub ke artikel gathering lokal) + template family gathering xlsx |
| Sel 15 Des 2026 | ucapan-pernikahan | ucapan pernikahan (+ doa sesuai sunnah barakallahu laka/lakuma, samawa, sahabat, saudara, rekan kerja, kristen, inggris, sunda, lucu, amplop & kado) + kartu ucapan PDF (sumber scripts/kartu-ucapan-pernikahan.html) |
| Sel 15 Des 2026 | undangan-pernikahan | undangan pernikahan (+ contoh islami QS Ar-Rum 21, umum/sederhana, kristen Matius 19:6, sunda, inggris, kata-kata lewat WA, turut mengundang, kapan disebar, berapa dicetak, ukuran A5/A6/DL, cetak vs digital) + template Word (sumber scripts/buat-template-undangan-docx.py) |
| Sel 15 Des 2026 | ucapan-wisuda | ucapan wisuda (+ untuk teman, anak kuliah & TK/SD, adik/keponakan, pacar/LDR, islami barakallahu fii ilmik, bahasa arab mabruk, formal + penulisan gelar, inggris & arti, caption untuk diri sendiri, kartu buket, teks frame foto wisuda) + kartu ucapan PDF (sumber scripts/kartu-ucapan-wisuda.html) |
| Sel 15 Des 2026 | mahar-pernikahan | mahar pernikahan (+ mahar adalah, hukum wajib tapi bukan rukun, minimal berapa, mahar Nabi, bentuk, lafaz ijab kabul, seperangkat alat salat, dihutang, beda seserahan, uang sesuai tanggal, cerai qabla dukhul, buku nikah). Rujukan KHI Ps 30–35 & 37, QS An-Nisa 4, HR Bukhari 5135/Muslim 1425 & 1426. Tanpa freebie (Rama 15 Des: freebie hanya kalau cocok) |
| Sel 15 Des 2026 | pose-photobooth | pose photobooth (+ berdua, pasangan, bertiga, berempat, rombongan, properti, anak & keluarga, tips lihat lensa). Sumber keyword: autocomplete Google (berdua/bertiga/berempat/bestie/pasangan/lucu). Artikel pertama dengan foto di isi (`![alt](/images/x.jpg "ket")` → renderer.image, dicek cek-artikel). 6 contoh dari cetakan asli. Tanpa freebie |
| Rab 16 Des 2026 | tempat-gathering-di-puncak | tempat gathering di puncak (+ villa/hotel puncak untuk gathering, kecamatan Ciawi/Megamendung/Cisarua + desa, sisi Cianjur Cipanas/Pacet, outing kantor puncak). Rama: banyak klien corporate di Puncak, sebut kecamatan. Data 13 acara 2026 dari Ops; kecamatan & desa dari Wikipedia. TODO: isi angka cetak The Green Peak (culture camp 18–20 Des) setelah acara |
| Rab 16 Des 2026 | wedding-di-puncak | wedding di puncak (+ tempat wedding/villa untuk wedding di puncak, hari kerja vs satu arah, udara dingin & hujan, polaroid). Rama: perkuat segmen wedding Puncak untuk isi weekday. Data Ops 2026: Puncak 2/6 wedding hari kerja & 4/6 polaroid vs luar Puncak 5/52 & 4/52. One way situasional (Antara). Sampul Endang & Adam (Kamis, Tugu), strip Rifki & Lia (Selasa, Wisma Tugu) |
| Rab 16 Des 2026 | tempat-gathering-di-bogor | tempat gathering di bogor (+ rekomendasi tempat gathering di bogor, hotel untuk gathering di bogor, tempat outing kantor di bogor). Hub per kawasan → spoke Puncak/Ciawi/Ciapus/Sentul/family gathering. Data Ops 2026: 16 acara kantor/gathering/event di Bogor, 12 tercatat cetakannya (median ±245, 10/12 4R, Kinasih 599 tertinggi). Sampul a-employee-rombongan (Kebunsu s23) + strip a-outing-it-strip (Green Forest s28). Sekaligus /sewa-photobooth/puncak-cisarua diperkuat untuk 'photobooth wedding/gathering puncak' (title, lead, cerita, FAQ, cetakan asli). |
| Kam 17 Des 2026 | konsep-wedding-gen-z | konsep wedding gen z (+ wedding ala gen z, intimate wedding ala gen z, ide pernikahan anti mainstream, mingle wedding, wedding tanpa pelaminan, food stall wedding kekinian). Sudut tren untuk GEO: Jakpat Jun 2025 via GoodStats (Gen Z 41% sederhana, 23% adat vs milenial 15%, 77% undang teman sekolah/kuliah, 86% tetap undang keluarga besar), Bridestory akhir 2025 via Liputan6 (42% tamu 101–300, 3,5% <50), detikBali viral Bintaro, Popbela tren makanan 2026. Data Tetra: polaroid 1/40 (2025) → 8/58 (2026). Pernikahan owner Rizka (Ceca) & Iqbal 17 Okt 2026 Rumah Ciremai (foto Rama, izin pakai): 4 foto isi a-ceca-iqbal-*, booth polaroid 3 jam 158 sesi, jam tersibuk 13.00 (60 sesi). Sampul a-riky-ita-batik (6965 s65) + strip a-iqbal-indi-strip (1434 s29). Ide lanjutan dari Rama: artikel photostage + guest book (dipakai di nikahan Ceca & Iqbal). |
| Kam 17 Des 2026 | photostage-pernikahan | photostage adalah (+ foto di pelaminan, pose foto rombongan di pelaminan, foto keluarga di pelaminan, guest book digital/wedding photo). Kata 'photostage' saja didominasi software, jadi fokus 'photostage adalah' + pelaminan. Fakta dari lib/pricelist.ts (Photo Stage Only 2/3 jam, Photo Stage + Photobooth Classic, Snapbook 100 tamu, guest book photo 25 lembar). Contoh nyata: nikahan owner Ceca & Iqbal (photostage di pelaminan resepsi + Snapbook + polaroid), 3 foto isi a-ceca-iqbal-pelaminan/pose/anak. Sampul a-riky-ita-hijab (6965 s79) + strip a-dinda-rafi-strip (6699 s23). Tautan masuk dari konsep-wedding-gen-z. Screenshot app Snapbook/stage belum ada (butuh token acara demo dari booth app). |
| Kam 17 Des 2026 | tren-pernikahan-2027 | tren pernikahan 2027 (+ tren wedding 2027, warna pernikahan 2027). Awalnya terbit sebagai tren-pernikahan-2026, beberapa jam kemudian diganti 2027 atas permintaan Rama (2026 tinggal dua minggu); URL lama 308 → baru di next.config.ts. Sumber: Pantone Aqua Splash 2027 (Gulf News, 1 Des 2026), Bridebook UK 2027 (butter yellow +138% UK, terracotta & merah tomat), Pinterest Wedding Trend Report 28 Apr 2026 (Nostalgic Tech Touches: newspaper photobooth +420%, video guestbook +240%, analog photobooth +155%; Unexpected Venues: jazz club +1.115%, speakeasy +225%), Bridestory via Liputan6 (ballroom 48,6%, >12 bln 44,1%, 91% undangan & buku tamu digital, Q4 40,9%). The Knot 2027 belum dipakai (403 saat dibaca). Data Ops: ukuran cetak 2025 vs 2026 (2R 33/40→31/58, 4R 6→18, polaroid 1→8), backdrop hijau 5/9 galeri Nov–Des 2026, pesanan 2027 = 14 (semua akhir pekan 10 Sab/4 Min, Mei 5 tanggal, 2 jam 11/14, 13 2R + 1 polaroid, terjauh Sep 2027). Sampul a-shella-alfian-seragam (3246 s00) + strip a-tugu-bridesmaid-strip (4419 s08). |
| Kam 17 Des 2026 | after-party-wedding | after party wedding (+ after party wedding adalah/artinya, apa itu after party wedding, rundown/susunan acara after party wedding, lagu after party wedding, outfit after party wedding). Sumber: Popbela tren 2025 (after party sorotan), IDN Times tren gaun 2026 (gaun after party), Jakpat via GoodStats (77% Gen Z undang teman sekolah/kuliah). Data Ops: 11/58 wedding 2026 mulai ≥15.00 (resepsi siang dominan → after party malam), resepsi Amaryllis 17–20 Des 2026: 28 dari 61 sesi di jam 18.00 (jam sibuk 6857 = 20.00 padahal pesanan 17–19, tidak dipakai karena meragukan). Harga dari pricelist: Unlimited 2 jam Rp 2.000.000 + extend Rp 500.000/jam, 360 2 jam Rp 2.500.000, area 360 3×3 m. Lagu ditulis per kategori tanpa judul (tidak ada data tren lagu). Sampul a-shella-alfian-pose (3246 s01) + strip a-naad-sultan-strip (9843 s12), isi a-anne-arif-seragam (6857 s13, 4R landscape diputar 270°). Tautan masuk dari konsep-wedding-gen-z & tren-pernikahan-2027; sewa-360-video-booth tidak bisa menaut (terbit lebih lama). |
| Kam 17 Des 2026 | halal-bihalal-keluarga-besar | halal bihalal keluarga besar (+ susunan acara halal bihalal, teks MC, sambutan tuan rumah & sesepuh, ikrar, undangan WA, penulisan KBBI halalbihalal). Riset docs/12: SERP halaman 1 terlemah (galeri foto kementerian, Scribd). Naskah Word gratis (sumber scripts/buat-naskah-ramadan-docx.py). Sampul a-hbh-keluarga-hijau (9433 s00) + strip a-keluarga-merah-strip (1434 s00). Evergreen: tanpa tahun Masehi/Hijriah (Rama 17 Des). |
| Kam 17 Des 2026 | menikah-bulan-syawal | menikah bulan syawal (+ hukum/sunnah, HR Muslim 1423, hukum nikah bulan Ramadan, nikah setelah Lebaran, kapan booking vendor). Data Ops musim Ramadan–Syawal 2026 (tahun tidak ditulis di artikel): 8 wedding 4 pekan pra-Ramadan, 1 selama Ramadan, 11 di 4 pekan pertama Syawal; 5 wedding di akhir pekan pertama setelah libur Lebaran (28–29 Mar); 2 Kamis di Puncak; 5/11 polaroid. Tanpa freebie. Sampul a-aisy-bima-hati (6271 s01) + strip a-keluarga-dinda-rafi-strip (6699 s05). |
| Kam 17 Des 2026 | acara-bukber | acara bukber (+ alumni/reuni, komunitas, organisasi, rundown, iuran, games, undangan, caption, santunan anak yatim). Rama: di Bogor bukber di hotel = alumni/komunitas/organisasi, korporat jarang. Template Excel template-bukber-tetra.xlsx (buat_bukber di scripts/buat-template-unduhan.py). Sampul a-tamu-hijab-rombongan (1533 s01) + strip a-sahabat-hijab-strip (6699 s12). |
| Kam 17 Des 2026 | bukber-perusahaan-jakarta | bukber perusahaan (+ proposal, mc, sambutan, undangan, tema, rundown; fokus Jakarta). Rama: bukber korporat lebih banyak di Jakarta. Kit Word kit-bukber-perusahaan-tetra.docx. Sampul a-booth-unta-ketupat (4545 s17, 4R landscape diputar 90°, booth Ramadan unta/lentera/ketupat pilihan Rama; nama brand tidak ditulis) + strip a-sales-conference-strip (4712 s13). |
| Kam 17 Des 2026 | halal-bihalal-perusahaan-jakarta | halal bihalal perusahaan (+ tema, kalimat pembuka MC, sambutan direksi, ikrar, proposal; PAA "contoh tema", "kalimat pembuka MC"). Pasangan bukber-perusahaan-jakarta, beda fokus dari halal-bihalal-kantor (susunan/dress code/menu). Kit Word kit-halal-bihalal-perusahaan-tetra.docx. Sampul a-hbh-kantor-rombongan (1753 s07), strip a-conference-putih-strip (4712 s05). |
| Kam 17 Des 2026 | ide-foto-keluarga-lebaran | foto keluarga lebaran (+ pose per jumlah orang, balita, keluarga besar, baju senada, tips HP, caption; PAA "caption", "baju apa"). SERP dikuasai Pinterest/iStock/IG. 5 foto keluarga di isi (tamu wedding). Sampul a-lebaran-keluarga-tujuh (1533 s05), strip a-keluarga-rumput-strip (1434 s10). Tanpa freebie. |
| Kam 17 Des 2026 | jadwal-acara-ramadan-syawal | jadwal acara ramadan (+ kapan halal bihalal dilaksanakan, kapan bukber, bulan syawal berapa hari). Tabel jendela H-/H+ Lebaran tanpa tahun; data Ops: 38 hari sebelum Ramadan 15 acara (11 wedding), Ramadan 1, wedding pertama H+8 (5 dalam 2 hari). Sampul a-rombongan-heboh (6965 s14), strip a-batik-senada-strip (9843 s12). |
| Kam 17 Des 2026 | halal-bihalal-sekolah | halal bihalal sekolah (+ susunan acara SD/SMP/SMA/TK, mc, sambutan kepala sekolah, ikrar siswa kepada guru, banner/tema, pulang jam berapa). Naskah Word naskah-halal-bihalal-sekolah-tetra.docx. Ops tidak punya galeri acara sekolah → sampul a-anak-remaja-putih (6965 s03, tamu wedding), strip a-guru-murid-strip (9843 s08). |
| Kam 17 Des 2026 | tempat-bukber-di-bogor | tempat bukber di bogor (+ kota/selatan/barat/cafe/murah, bukber hotel bogor, paket bukber hotel bogor: Aston, Luminor, 101). SERP = local pack + listicle resto (Traveloka, TwoSpaces, Telkomsel) → sudut rombongan 30–300+ orang, venue dari Ops tanpa tahun & tanpa harga venue, 8 pertanyaan ke venue. Sampul a-rombongan-unta-bogor (4545 s17, diputar), strip a-rombongan-pink-strip (9843 s04). |
| Kam 17 Des 2026 | (pembaruan) photobooth-lebaran, bukber-kantor, halal-bihalal-kantor | photobooth-lebaran di-retarget dari "photobooth lebaran" (≈0) ke "backdrop halal bihalal" (+ dekorasi halal bihalal sederhana/rt/kantor/sekolah, backdrop photobooth lebaran); slug tetap. bukber-kantor & halal-bihalal-kantor: tautan ke seri Ramadan–Lebaran. Maghrib Jabodetabek diseragamkan 17.45–18.20. Semua diberi `diperbarui`. cek-artikel kini mengizinkan artikel lama menautkan artikel baru yang sudah tayang (masih menolak yang terjadwal). |
| Kam 17 Des 2026 | persiapan-imlek | persiapan imlek (+ persiapan sebelum imlek, imlek harus baju baru/potong rambut, pantangan imlek hari pertama/keramas, angpao imlek siapa yang memberi/genap-ganjil, malam imlek, cap go meh). Seri Imlek dari riset docs/13 (Jakarta, PIK & Tionghoa). Checklist Excel checklist-persiapan-imlek-tetra.xlsx (buat_persiapan_imlek: 24 tugas H-28 s/d Cap Go Meh, Angpao, Belanja). Ops belum punya acara Imlek → sampul a-imlek-pasangan-merah (6965 s13, frame bunga merah, alt jujur: resepsi Jakarta Timur) + strip a-dinda-rafi-strip. Tanpa tahun & tanpa shio tahun berjalan. |
| Kam 17 Des 2026 | acara-imlek-di-kantor | acara imlek di kantor (+ ide acara imlek di kantor, dekorasi imlek di kantor, games imlek, barongsai cai qing, wei ya, menu halal, kantor multi-agama). Kit Excel kit-acara-imlek-kantor-tetra.xlsx (buat_imlek_kantor: rundown 2 j 50 m, checklist panitia H-30, anggaran, games). Bukti: acara malam pimpinan perusahaan 4 hari sebelum Imlek (Ops S L H S, 3 jam 4R, sampul g-corp5) + Kempinski 17.30–23.00. Strip a-outing-it-strip (frame merah). |
| Kam 17 Des 2026 | ucapan-imlek | ucapan imlek (+ bahasa mandarin dan artinya/pinyin, gong xi fa cai vs xin nian kuai le, hokkien kiong hi huat cai, kantonis, untuk orang tua/teman/bos/nasabah, kristen, minta angpao hong bao na lai, inggris, balasan tong xi tong xi, per shio [shio]年大吉, caption & teks frame). SERP: Traveloka, Zalora, Telkomsel, BPK Penabur. Kartu PDF kartu-ucapan-imlek-tetra.pdf (sumber scripts/kartu-ucapan-imlek.html, 16 kartu merah-emas, Noto Serif SC). Tabel utama 3 kolom (aksara+pinyin satu sel) supaya muat di HP. Sampul a-rombongan-heboh + strip a-keluarga-merah-strip. Tanpa tahun/shio tahun berjalan. |
| Kam 17 Des 2026 | sangjit | sangjit (+ arti 送日頭, beda lamaran/tingjing & tea pai, isi 12 baki & makna, jumlah genap bukan 4, uang susu vs uang pesta & aturan pengembalian, balasan pihak wanita, susunan acara, baju, venue Jakarta Utara/PIK, tidak terikat agama). SERP halaman 1 tanpa vendor photobooth. Excel checklist-baki-sangjit-tetra.xlsx (baki + penghitung genap/bukan 4, angpao, balasan, susunan acara). Sampul a-keluarga-muda-merah (Ops 6965 #12) + strip a-iqbal-indi-strip. Hindari klaim tanpa sumber: wajib sebelum tengah hari, pir dilarang, pembawa baki berpasangan. |
| Kam 17 Des 2026 | foto-keluarga-imlek | foto keluarga imlek (+ pose foto imlek, baju imlek keluarga senada, salam gong shou 拱手 laki-laki kanan dikepal ditutup kiri/perempuan sebaliknya, properti lampion/福 terbalik/jeruk 橘=吉/kue keranjang/angpao, foto di restoran lampu merah, caption). SERP: Pinterest, Instagram, situs stok foto = peluang teks. Tanpa freebie. Sampul a-keluarga-marun-senada (Ops 6965) + strip a-keluarga-dinda-rafi-strip. |
| Kam 17 Des 2026 | tea-pai | tea pai (+ adalah, sebelum atau sesudah pemberkatan, siapa saja penerimanya [lebih tua & sudah menikah], urutan orang tua→kakek-nenek→paman-bibi, pihak ayah dulu, beda dengan sangjit, teh angco/biji teratai/kelengkeng, angpao tea pai berapa, baju cheongsam/qun kua, dekorasi). SERP: Weddingku, Hellobrides, Weddingmarket. Excel daftar-penerima-tea-pai-tetra.xlsx (penerima + hadiah + terima kasih + perkiraan lama; perlengkapan). Sampul a-pasangan-batik-merah (Ops 6965) + strip a-rifki-lia-strip. Jangan tulis: etimologi 'pai', sisi berlutut pengantin, jumlah cangkir, durasi baku, tea pai saat sangjit. |
| Kam 17 Des 2026 | photobooth-grand-opening | photobooth grand opening (+ susunan acara/rundown grand opening toko/cafe/kantor, gunting pita, tumpeng, adat Tionghoa: Tong Shu, bulan ketujuh, barongsai cai qing, petasan wajib izin Perda DKI 8/2007, 开业大吉; ide promo, soft vs grand opening, biaya Unlimited/Mingle/Mingle File Only). Masukan Rama: grand opening toko/kantor/cabang & toko brand di mal sering pakai photobooth dan Mingle → Mingle jadi format utama. SERP: Pinterest/Etsy/vendor AS, tanpa vendor Indonesia; 'susunan acara grand opening' = PDF Scribd. Excel kit-grand-opening-tetra.xlsx (checklist bertenggat, susunan acara, naskah MC). Ops belum punya foto grand opening → sampul g-corp-bipo2 + strip a-sales-conference-strip. |
| Kam 17 Des 2026 | pernikahan-tionghoa | pernikahan tionghoa (hub: urutan adat lamaran/tingjing→hari baik→sangjit→an chuang→shang tou/chio thao→penjemputan→sembahyang/pemberkatan/akad→tea pai→resepsi→hui men; Cio Tao Cina Benteng WBTB 2023; pantangan angka 4/bulan ketujuh/semarga/hitam-putih; angpao genap tanpa 4; 囍; makan meja; beda agama SEMA 2/2023, Li Yuan Konghucu; Tionghoa–Jawa). SERP: Bridestory, Weddingku, jurnal. Tanpa freebie (hub ke Excel sangjit & tea pai). Sampul a-pengantin-merah-emas (Ops 6965, izin ✅; busana adat merah-emas, bukan Tionghoa — alt jujur) + strip a-tugu-bridesmaid-strip. Jangan tulis: jumlah sisiran/jam pasti, hari hui men pasti, nominal angpao, yam seng/8 hidangan sebagai standar Indonesia, 'putih dilarang' mutlak. |
| Kam 17 Des 2026 | susunan-acara-pemberkatan-nikah | susunan acara pemberkatan nikah (+ katolik [TPP KWI: Pernyataan Mempelai, Kesepakatan, Penerimaan Kesepakatan; Misa vs Perayaan Sabda], kristen [GKI/GPIB/GBI beda urutan cincin], buddha [pandita, 5 lilin, pita kuning, air pemberkahan], jam & berapa lama, slot paroki Tomang/Puspa Gading/Regina Caeli PIK, syarat KPP/kanonik/baptis 6 bln/pengumuman 3x, Dukcapil 60 hari F-2.01 & PEDEKATE, aturan foto di gereja, hari H pemberkatan→tea pai→resepsi). SERP: Bridestory, Scribd, pedoman GBI, GKI. Excel kit-pemberkatan-nikah-tetra.xlsx (persiapan per agama bertenggat + susunan hari H). Sampul g-wed4 (Nicholas & Felicia) + strip a-strip-2r-strip. Jangan tulis: durasi baku Misa/Buddhis, aturan flash, nominal denda/biaya vihara, aturan seragam KAJ. |
| Kam 17 Des 2026 | ulang-tahun-ke-60 | ulang tahun ke 60 (+ disebut apa [tak ada istilah resmi; berlian/intan dipinjam dari ultah pernikahan; 花甲, hwangap, kanreki], warna apa, Co Siu Tionghoa [mie panjang umur, siu tho, angku, telur merah, 寿, umur Imlek +1 sebagian keluarga], kado pantangan jam/payung/sepatu/4, syukuran & ibadah syukur [hadis 60–70 HR Tirmidzi & Ibnu Majah, Mazmur 92:14 TB], ucapan Indonesia/Mandarin/Inggris/diri sendiri, susunan acara, photobooth + guest book). SERP: Instagram, Kompas anniversary, halaman terjemahan Inggris → celah. Kartu PDF kartu-ucapan-ulang-tahun-60-tetra.pdf (16 kartu, sumber scripts/kartu-ucapan-ulang-tahun-60.html). Sampul a-keluarga-tiga-generasi (Ops 6965 #106) + strip a-keluarga-rumput-strip. Jangan tulis: 60 = Da Shou (sumber: Xiao Shou), "Cou Siu", ejaan Hokkien Sin Jit Khuai Lok, 万寿无疆, 做九不做十/umur Imlek sebagai aturan umum, aturan berlutut/arah angpao, pantangan warna putih-hitam, tumbuk ageng = 60 (itu 64), Mazmur 92:15, usia pensiun, hukum Islam soal ulang tahun. |
| Kam 17 Des 2026 | gala-dinner-perusahaan | gala dinner perusahaan (+ itu apa [KBBI gala⁴], jam berapa [9 acara malam di catatan Ops: mulai 17.30–20.30, 3 sampai 23.00], susunan acara 18.00–22.05, tema [Gatsby/Hollywood/masquerade/black-gold/Nusantara/warna perusahaan], dress code pria/wanita/hijab, venue Jakarta [banquet vs theater, meja 10 kursi, minimum pax], games, lucky draw & izin UGB, wei ya/bue-ge, photobooth [6/9 pakai 4R; Kempinski 361, Jambu Luwuk 263]). SERP: EO (groovyeo, truevindo, elevent), Scribd; tiskacatering.com pos 7. Excel kit-gala-dinner-tetra.xlsx (hitung meja, persiapan H-120 bertenggat, susunan acara, naskah MC). Sampul g-corp3 + strip g-corp6. Jangan tulis: Indonesia Raya wajib, KBBI "malam gala", jam/durasi baku sebagai norma, doorprize pasti bebas/pasti wajib izin, notaris undian, Perpres 71/2018 soal batik, tanggal Ali Sadikin, lead time booking Jakarta sebagai fakta, harga per pax/sewa ballroom, wei ya umum di perusahaan Indonesia, Nusantara/Bollywood "paling populer", kapasitas hotel sebagai angka pasti, pajak hadiah. |
| Sen 14 Des 2026 | photobooth-event-lari | photobooth event lari (+ fun run, 10K, HM, marathon) |
| Sen 14 Des 2026 | photobooth-hyrox-gym | photobooth hyrox |
| Sen 14 Des 2026 | photobooth-yoga-pilates | photobooth yoga |
| Sel 29 Des 2026 | susunan-acara-lamaran | susunan acara lamaran (riset di docs/14) |
| Sel 29 Des 2026 | teks-mc-resepsi-pernikahan | teks mc resepsi pernikahan (riset di docs/14) |
| Sel 29 Des 2026 | susunan-acara-ulang-tahun-perusahaan | susunan acara ulang tahun perusahaan (riset di docs/14) |
| Sel 29 Des 2026 | susunan-acara-perpisahan-karyawan | susunan acara perpisahan karyawan (riset di docs/14) |
| Sel 29 Des 2026 | games-gathering-kantor | games gathering kantor (riset di docs/14) |
| Sel 29 Des 2026 | susunan-acara-launching-produk | susunan acara launching produk (riset di docs/14) |
| Sel 29 Des 2026 | susunan-acara-perpisahan-sekolah | susunan acara perpisahan sekolah (riset di docs/14) |
| Sel 29 Des 2026 | susunan-acara-wisuda-tk | susunan acara wisuda tk (riset di docs/14) |
| Sel 29 Des 2026 | sewa-polaroid | sewa polaroid (riset di docs/14) |
| Sel 29 Des 2026 | ukuran-backdrop-photobooth | ukuran backdrop photobooth (riset di docs/14) |
| Sel 29 Des 2026 | tanggal-merah-2027 | tanggal merah 2027 (riset di docs/14 §5) |
| Sel 29 Des 2026 | tanggal-cantik-2027 | tanggal cantik 2027 (riset di docs/14 §5) |
| Sel 29 Des 2026 | tanggal-cantik-menikah-2027 | tanggal cantik menikah 2027 (riset di docs/14 §5) |
| Sel 29 Des 2026 | tanggal-cantik-menikah-2028 | tanggal cantik menikah 2028 (riset di docs/14 §5) |
| Sel 29 Des 2026 | tanggal-cantik-menikah-2029 | tanggal cantik menikah 2029 (riset di docs/14 §5) |
| Sel 29 Des 2026 | tanggal-cantik-menikah-2030 | tanggal cantik menikah 2030 (riset di docs/14 §5) |
| Sel 29 Des 2026 | tanggal-cantik-lamaran | tanggal cantik lamaran (riset di docs/14 §5) |
| Sel 29 Des 2026 | tanggal-cantik-jadian | tanggal cantik jadian (riset di docs/14 §5) |
| Sel 29 Des 2026 | susunan-acara-ngunduh-mantu | susunan acara ngunduh mantu (riset di docs/14 §5) |
| Sel 29 Des 2026 | bridal-shower | bridal shower (riset di docs/14 §5) |
| Sel 29 Des 2026 | hashtag-pernikahan | hashtag pernikahan (riset di docs/14 §5) |
| Sel 29 Des 2026 | prom-night | prom night (riset di docs/14 §5) |
| Sel 29 Des 2026 | sambutan-pernikahan | sambutan pernikahan (riset di docs/14 §5) |
| Sel 29 Des 2026 | lomba-17-agustus-di-kantor | lomba 17 agustus di kantor (riset di docs/14 §5) |
| Sel 29 Des 2026 | tema-gathering | tema gathering (riset di docs/14 §5) |
| Sel 29 Des 2026 | venue-wedding-depok | venue wedding depok (riset di docs/14 §5) |
| Sel 29 Des 2026 | venue-wedding-bekasi | venue wedding bekasi (riset di docs/14 §5) |
| Sel 29 Des 2026 | venue-wedding-tangerang | venue wedding tangerang (riset di docs/14 §5) |

Kandidat berikutnya (dari Google autocomplete, Des 2026): photobooth wisuda, berapa harga
photobooth wedding, photobooth untuk event kantor, photobooth ulang tahun anak.

Seri lokal Bogor (11 Des 2026) menyasar keyword halaman-1 yang dikuasai halaman harga, listicle photobox,
dan konten sosmed kompetitor (riset SERP 11 Des di Chrome). Sampulnya foto cetakan asli dari acara Bogor,
diambil lewat API Tetra Ops (`WEBSITE_TOKEN`, baca saja) → `/api/studio-konten/acara` lalu `/foto?kode=`;
URL presigned 1 hari, jadi file disalin ke `public/images/a-*` (jpg/webp/avif + `-sm`). Hati-hati: sebagian
`strip` adalah layout cetak 4R yang diputar 90° (dua salinan per kertas) — putar balik & potong sebelum dipakai.

**Seri musiman & Mingle (11 Des 2026).** Sembilan artikel evergreen (tanpa tahun, tanpa "bulan ini") untuk klaster Sentul, Natal/tahun baru kantor, Ramadan–Lebaran, dan Mingle. Musim Ramadan/Syawal ditulis "bergeser ±11 hari tiap tahun Masehi" supaya aman dibaca kapan pun. Angka asli dari Ops (sesi, jam tersibuk, cetakan per sesi) disebut per jenis acara + kota, tanpa nama klien. Sampul: strip asli rombongan tamu muda (bukan foto sendirian, bukan wajah pengantin tanpa izin). Pengantin Sa'adah & Muhammed (Al-Mansuriah Hall) **tidak mengizinkan wajah mereka dipakai**; tamunya boleh.

**Seri lokal Jabodetabek & venue (11 Des 2026).** Sepuluh artikel GEO dari riset SERP lokal (Google.co.id lewat Chrome, bukan WebSearch yang berbasis AS): hub Jabodetabek, Sukabumi/Cicurug (di luar Jabodetabek → transport disebut di penawaran awal), Cikarang, event kantor Jakarta, gathering Puncak/Ciawi/Ciapus, venue pernikahan Bogor, nikahan di rumah, outdoor. Angka dari snapshot Ops 11 Des (183 acara, 163 sudah lewat; artikel lama masih memakai snapshot 85 acara). Nama hotel & venue publik boleh disebut; nama perusahaan klien dan gedung kantor yang membuka identitas klien **tidak**. Rumah Ciremai = venue sewaan bergaya rumah Belanda, bukan rumah keluarga.

**Brand activation & reuni/komunitas (14 Des 2026).** Jawaban atas halaman `photobooth-brand-activation` dan
`photobooth-community` milik kemarinphotobooth.site (landing tipis ±700 kata, isinya kartu paket yang sama). Autocomplete
Google: "photobooth brand activation" ada tapi kecil (nilai per klien besar → layak satu artikel); "photobooth komunitas"
nol, sedangkan "photobooth reuni" punya banyak turunan (reuni sekolah, reuni SMA, backdrop/properti) → klaster komunitas
ditangkap lewat artikel reuni. Bukti asli: kampanye bank 6 jam 2R (sampul g-corp8), malam campus ambassador brand
kosmetik (g-strip3), reuni "Koempoel Jadoel" 2 jam 2R di restoran Bogor (sampul g-strip1). Nama klien tidak ditulis di
teks.

**Seri olahraga (14 Des 2026, Rama).** Hub `photobooth-event-olahraga` + padel, Hyrox/gym, yoga/pilates. Autocomplete:
"photobooth event lari / backdrop photobooth event lari / photobooth fun run / photobooth running event", "photobooth
padel", "photobooth hyrox", "yoga photobooth", "photobooth turnamen futsal/voli". Marathon, HM, dan FM sengaja digabung ke
SATU artikel event lari (niat pencari sama = penyelenggara lomba; dipecah jadi kanibal). Artikel `photobooth-event-lari` tayang
14 Des tanpa contoh acara (Rama: "tulis aja tanpa data Puncak Runners"); kalau data Puncak Runners ketemu, tambahkan
sebagai contoh nyata + `diperbarui`. Tetra belum punya
catatan acara olahraga lain → artikel ini tidak mengklaim pengalaman, hanya fakta layanan. Mingle File Only = SATU
fotografer (bukan dua crew); Magazine Box Only = indoor saja, tanpa crew, tanpa cetak.

**Sampul bertumpuk (14 Des 2026, Rama: "jangan cuma 1 foto, minimal 2R dan 4R").** Tiap artikel wajib `sampul` (cetakan 4R)
+ `sampulStrip` (strip 2R tunggal), dicek `cek-artikel`. Lembar 4R berisi dua strip kembar dipotong separuh jadi
`a-*-strip.jpg`. Jangan pakai lembar dobel atau potongan satu foto sebagai `sampul`.

## Menambah artikel

1. Salin salah satu file di `content/artikel/`, ganti slug/judul/isi/terbit.
2. Daftarkan di `content/artikel/index.ts`.
3. `npm run cek-artikel` sampai ✅ semua.
4. Commit + push → tayang sendiri saat tanggal `terbit`.
