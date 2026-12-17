// Area landing pages — satu halaman per kota layanan (SEO lokal).
// Konten tiap kota ditulis unik (bukan template ganti-nama-kota) supaya tetap
// bernilai untuk pembaca dan aman dari kebijakan doorway-page Google.
// Fakta yang dipakai di sini harus konsisten dengan klaim di homepage:
// basis Bogor, transport gratis se-Jabodetabek, setup ±1 jam sebelum acara,
// butuh listrik ±500 W + area ±3×4 m.

import { ACARA_TOTAL, AREA_CLASSIC, AREA_SPIN, LISTRIK_CLASSIC, MEJA_KURSI } from "./facts";
import { PACKAGES, fromPrice, fmtIDR } from "./pricelist";

export interface AreaFaq {
  q: string;
  a: string;
}

export interface AreaPrint {
  src: string;
  alt: string;
}

export interface Area {
  slug: string;
  /** Slug induk untuk sub-area (mis. "bogor"). Kosong = kota utama. */
  parent?: string;
  /** Nama kota untuk heading & copy */
  name: string;
  /** Meta title (template layout menambahkan "— Tetra Photobooth") */
  title: string;
  description: string;
  /** Kata bergaya italic-gold di ujung H1 */
  h1Tail: string;
  lead: string;
  story: [string, string];
  points: { h: string; p: string }[];
  prints: AreaPrint[];
  faq: AreaFaq[];
  /** Wilayah yang dicakup halaman ini (kecamatan, atau kota/kabupaten untuk kota
   *  utama). Tampil di banner, tabel ringkasan, dan areaServed JSON-LD. */
  cakupan: string[];
  /** Pengganti "seluruh {name}" di kalimat transport, kalau perlu lebih tepat. */
  cakupanLabel?: string;
  /** Acara nyata di area ini (data Tetra Ops) — tampil sebagai tabel bukti. */
  acara?: { venue: string; wilayah: string; jenis: string; hasil: string }[];
  /** Slug area bertetangga beda induk (mis. jakarta-utara ↔ pik-2) untuk tautan silang. */
  tetangga?: string[];
}

/** Harga tambah 1 jam di hari H untuk Unlimited Photobooth (tier "OTS Extend"). */
const extendUnlimited = PACKAGES.find((p) => p.id === "unlimited")!.tiers.find((t) => /extend/i.test(t.label))!.price;

export const AREAS: Area[] = [
  {
    slug: "bogor",
    name: "Bogor",
    title: "Sewa Photobooth Bogor",
    description:
      "Sewa photobooth di Bogor langsung dari basisnya: tanpa biaya transport, respon cepat, cetak instan unlimited, dan frame custom untuk wedding, wisuda, ulang tahun, sampai corporate event.",
    h1Tail: "Bogor",
    cakupan: ["Kota Bogor (6 kecamatan)", "Kabupaten Bogor (40 kecamatan)"],
    cakupanLabel: "seluruh Kota & Kabupaten Bogor",
    lead: "Basis kami memang di Bogor. Dari sinilah tim, kamera, dan printer kami berangkat ke ratusan acara, jadi untuk acaramu di kota hujan, kamilah yang paling dekat.",
    story: [
      "Sewa photobooth di Bogor bersama Tetra berarti tanpa biaya transport sama sekali, jadwal yang lebih fleksibel, dan tim yang hafal medannya: gedung pertemuan di tengah kota, aula sekolah, sampai venue ke arah Sentul dan Puncak.",
      `Paket cetak sudah lengkap: cetak unlimited sekitar 10 detik per lembar, dua kru profesional, properti, dan frame yang kami desain ulang mengikuti tema acaramu. Kamu cukup menyiapkan sumber listrik ${LISTRIK_CLASSIC} dan area sekitar ${AREA_CLASSIC}.`,
    ],
    points: [
      {
        h: "Tanpa biaya transport",
        p: "Kota maupun kabupaten Bogor, semua kami datangi tanpa biaya perjalanan. Yang kamu bayar hanya paketnya.",
      },
      {
        h: "Paling cepat sampai",
        p: "Karena berangkat dari Bogor, tim kami bisa datang lebih awal: paling lambat satu jam sebelum acara, jadi booth sudah siap sebelum tamu pertama datang.",
      },
      {
        h: "Terbiasa segala acara",
        p: "Wisuda sekolah, pernikahan keluarga, sampai gathering perusahaan di Bogor sudah jadi keseharian kami.",
      },
    ],
    prints: [
      { src: "/images/g-grad1.jpg", alt: "Cetakan photobooth 4R wisuda sekolah" },
      { src: "/images/g-corp1.jpg", alt: "Photobooth corporate event dengan cetak 4R" },
      { src: "/images/g-grad2.jpg", alt: "Hasil photobooth acara wisuda" },
    ],
    faq: [
      {
        q: "Apakah ada biaya transport untuk area Bogor?",
        a: "Tidak ada. Bogor adalah basis kami, jadi kota dan kabupaten Bogor bebas biaya perjalanan, termasuk arah Sentul, Cibinong, dan Ciawi.",
      },
      {
        q: "Bisa untuk venue ke arah Puncak?",
        a: "Bisa. Untuk venue pegunungan kami hanya minta info lokasi lebih awal supaya tim berangkat lebih pagi dan booth tetap siap sebelum acara mulai.",
      },
      {
        q: "Kapan sebaiknya booking untuk acara di Bogor?",
        a: "Idealnya dua sampai empat minggu sebelum hari-H supaya tanggalmu aman dan frame sempat kami desain sesuai tema. Tanggal mepet tetap boleh ditanyakan, siapa tahu masih kosong.",
      },
    ],
  },
  {
    slug: "jakarta",
    name: "Jakarta",
    title: "Sewa Photobooth Jakarta",
    description:
      "Jasa sewa photobooth Jakarta, transport gratis. Pernah di Kempinski, JW Marriott, Artotel Thamrin, Sea World Ancol. Cetak unlimited untuk wedding dan kantor.",
    h1Tail: "Jakarta",
    cakupan: ["Jakarta Selatan", "Jakarta Timur", "Jakarta Barat", "Jakarta Utara", "Jakarta Pusat"],
    lead: "Dari ballroom hotel di Thamrin sampai gedung pertemuan di Jakarta Timur, Jakarta adalah rute yang paling sering kami tempuh setelah Bogor. Transportnya gratis, standarnya sama persis.",
    story: [
      `Kami sudah melayani ${ACARA_TOTAL}, dan di luar Bogor, Jakarta yang paling sering kami datangi. Yang paling sering memanggil kami di sini adalah acara perusahaan, wedding, dan gathering: di Hotel Indonesia Kempinski dan Artotel Thamrin di Jakarta Pusat, JW Marriott di Jakarta Selatan, IS Plaza Ballroom di Jakarta Timur, sampai Sea World Ancol di Jakarta Utara.`,
      `Acara di Jakarta sering berjalan sampai malam. Acara perusahaan kami di Kempinski berlangsung pukul 17.30 sampai 23.00 dan mencetak 361 lembar, dan paket tersedia sampai 8 jam. Kru tiba paling lambat satu jam sebelum acara, mengikuti aturan loading dock gedung, dan tamu membawa pulang cetakan sekitar 10 detik setelah berpose.`,
    ],
    points: [
      {
        h: "Transport gratis se-DKI",
        p: "Jakarta Selatan, Pusat, Barat, Timur, maupun Utara, semua tanpa biaya perjalanan tambahan. Yang kamu bayar hanya paketnya.",
      },
      {
        h: "Terbiasa protokol gedung",
        p: "Loading dock, izin vendor, jam masuk ballroom: kru kami sudah terbiasa mengurusnya, kamu tidak perlu repot.",
      },
      {
        h: "Cocok untuk brand",
        p: "Frame, layout cetak, sampai properti bisa mengikuti identitas brand untuk activation dan gathering kantor.",
      },
    ],
    prints: [
      { src: "/images/g-corp2.jpg", alt: "Cetakan photobooth 4R acara instansi" },
      { src: "/images/g-strip3.jpg", alt: "Photo strip brand activation dengan frame custom" },
      { src: "/images/g-corp4.jpg", alt: "Cetakan photobooth malam penghargaan" },
    ],
    acara: [
      { venue: "Hotel Indonesia Kempinski", wilayah: "Jakarta Pusat", jenis: "Acara perusahaan, 17.30–23.00", hasil: "361 cetakan 4R" },
      { venue: "Artotel Thamrin Ballroom", wilayah: "Jakarta Pusat", jenis: "Acara perusahaan, 3 jam", hasil: "187 cetakan 4R" },
      { venue: "IS Plaza Ballroom", wilayah: "Jakarta Timur", jenis: "Resepsi malam, 19.00–21.00", hasil: "232 cetakan 4R" },
      { venue: "JW Marriott Hotel Jakarta", wilayah: "Jakarta Selatan", jenis: "Resepsi pernikahan, 5 jam", hasil: "Cetak 2R photostrip" },
      { venue: "Universitas Budi Luhur", wilayah: "Jakarta Selatan", jenis: "Resepsi pernikahan, 2 jam", hasil: "127 cetakan 2R" },
      { venue: "Sea World Ancol", wilayah: "Jakarta Utara", jenis: "Gathering, 3 jam", hasil: "Cetak 4R" },
    ],
    faq: [
      {
        q: "Apakah ada biaya transport untuk Jakarta?",
        a: "Tidak ada. Kelima wilayah kota Jakarta termasuk area transport gratis kami, sama seperti kota Jabodetabek lainnya.",
      },
      {
        q: "Berapa harga sewa photobooth di Jakarta?",
        a: `Sama dengan harga di Bogor, karena transport ke Jakarta gratis: Unlimited Photobooth mulai ${fmtIDR(fromPrice(PACKAGES.find((p) => p.id === "unlimited")!))} untuk 2 jam. Rincian semua paket ada di halaman harga sewa photobooth.`,
      },
      {
        q: "Bisa handle acara kantor dan brand activation?",
        a: "Sangat bisa. Frame kami desain mengikuti brand guideline, dan kru kami terbiasa dengan jadwal ketat serta protokol gedung perkantoran dan hotel.",
      },
      {
        q: "Berapa lama sebelum acara tim datang?",
        a: "Tim kami datang paling lambat satu jam sebelum acara dan setup alat sekitar 30 menit, jadi booth sudah berdiri dan diuji sebelum tamu datang. Untuk gedung dengan antrean loading dock, kami berangkat lebih awal lagi.",
      },
      {
        q: "Bisa sampai acara selesai malam?",
        a: `Bisa. Paket tersedia sampai 8 jam, dan acara perusahaan kami di Hotel Indonesia Kempinski berjalan pukul 17.30 sampai 23.00. Kalau acara molor di hari H, Unlimited Photobooth bisa ditambah per jam (${fmtIDR(extendUnlimited)}).`,
      },
      {
        q: "Melayani acara keluarga Tionghoa seperti sangjit, tea pai, atau Imlek?",
        a: "Bisa. Frame dibuat custom, jadi bisa memakai aksara Mandarin seperti 囍 untuk pernikahan atau 福 untuk Imlek, dan backdrop basic tersedia dalam warna Merah dan Gold. Untuk makan bersama di restoran, Mingle Photobooth memotret tamu langsung di meja.",
      },
    ],
  },
  {
    slug: "depok",
    name: "Depok",
    title: "Sewa Photobooth Depok",
    description:
      "Sewa photobooth di Depok tanpa biaya transport: cetak unlimited 10 detik, frame custom gratis, dan softfile realtime untuk wedding, wisuda kampus, dan ulang tahun.",
    h1Tail: "Depok",
    cakupan: ["Beji", "Bojongsari", "Cilodong", "Cimanggis", "Cinere", "Cipayung", "Limo", "Pancoran Mas", "Sawangan", "Sukmajaya", "Tapos"],
    lead: "Depok itu tetangga dekat: berangkat dari Bogor, tim kami sampai dalam hitungan menit ke Margonda maupun Sawangan. Dekat, gratis transport, dan tanpa drama.",
    story: [
      "Acara di Depok punya rentang yang luas: wisuda dan acara kampus, intimate wedding di rumah keluarga, sampai ulang tahun anak. Karena jaraknya dekat dari basis kami, jadwal sore atau malam pun tetap nyaman kami layani.",
      "Seperti di kota lain, paketnya sudah lengkap: cetak unlimited, dua kru, properti, frame custom, dan galeri digital lewat QR. Cukup siapkan meja, dua kursi, dan colokan listrik.",
    ],
    points: [
      {
        h: "Tetangga sebelah",
        p: "Margonda, Cimanggis, Cinere, sampai Sawangan semuanya dekat dari Bogor. Transport tetap gratis.",
      },
      {
        h: "Pas untuk acara kampus",
        p: "Wisuda, seminar, dan malam keakraban: format photo strip 2R yang hemat dan seru jadi favorit anak kampus.",
      },
      {
        h: "Fleksibel di rumah",
        p: `Booth kami cukup dengan area ${AREA_CLASSIC}, jadi halaman atau garasi rumah untuk acara keluarga pun muat.`,
      },
    ],
    prints: [
      { src: "/images/g-wed4.jpg", alt: "Cetakan photobooth pernikahan format 4R" },
      { src: "/images/g-bday1.jpg", alt: "Photobooth ulang tahun sweet seventeen" },
      { src: "/images/g-strip1.jpg", alt: "Photo strip acara reuni dengan frame custom" },
    ],
    faq: [
      {
        q: "Apakah Depok kena biaya transport?",
        a: "Tidak. Depok termasuk area transport gratis kami, dari ujung Margonda sampai Sawangan.",
      },
      {
        q: "Bisa untuk acara di rumah?",
        a: `Bisa sekali. Kami hanya butuh area sekitar ${AREA_CLASSIC} dekat sumber listrik, satu meja, dan dua kursi. Sisanya kami yang bawa.`,
      },
      {
        q: "Format apa yang cocok untuk wisuda?",
        a: "Photo strip 2R paling ramai dipilih karena satu sesi menghasilkan dua strip kembar, satu untuk dibawa pulang, satu untuk ditempel di album angkatan.",
      },
    ],
  },
  {
    slug: "tangerang",
    name: "Tangerang",
    title: "Sewa Photobooth Tangerang",
    description:
      "Sewa photobooth di Tangerang, BSD, Gading Serpong & Alam Sutera dengan transport gratis: cetak instan unlimited, frame custom, dan kru profesional untuk wedding dan gathering.",
    h1Tail: "Tangerang",
    cakupan: ["Kota Tangerang (13 kecamatan)", "Tangerang Selatan (7 kecamatan)", "Kabupaten Tangerang (29 kecamatan)"],
    cakupanLabel: "seluruh Tangerang Raya",
    lead: "Tangerang Raya, dari kota sampai BSD, Gading Serpong, dan Alam Sutera, semuanya masuk rute reguler kami. Jauh di peta, dekat di hati, gratis di transport.",
    story: [
      "Venue di Tangerang berkembang cepat: cluster dan clubhouse, restoran semi-outdoor, sampai ballroom baru di BSD dan Gading Serpong. Booth kami ringkas dan rapi dipasang, cocok untuk venue modern yang menjaga estetika ruangannya.",
      "Untuk wedding, frame kami desain menyatu dengan tema dekorasi. Untuk gathering kantor dan komunitas, layout cetak bisa memuat logo dan tagline acaramu. Semua tetap dengan cetak unlimited dan softfile realtime.",
    ],
    points: [
      {
        h: "Se-Tangerang Raya",
        p: "Kota Tangerang, Tangerang Selatan, BSD, Gading Serpong, Alam Sutera, sampai Bintaro, semuanya bebas biaya transport.",
      },
      {
        h: "Rapi di venue modern",
        p: "Instalasi booth kami ringkas dan bersih, menyatu dengan dekorasi tanpa kabel berantakan.",
      },
      {
        h: "Frame senada dekorasi",
        p: "Kirimkan tema dan palet warnamu, desainer kami membuat frame yang terasa satu paket dengan venue.",
      },
    ],
    prints: [
      { src: "/images/g-wed5.jpg", alt: "Cetakan photobooth wedding format 4R" },
      { src: "/images/g-wed9.jpg", alt: "Cetakan photobooth pernikahan: lima tamu muda berpose di depan dekorasi bunga biru dan putih" },
      { src: "/images/g-bday3.jpg", alt: "Photo strip 2R acara ulang tahun" },
    ],
    faq: [
      {
        q: "BSD dan Gading Serpong kena biaya transport?",
        a: "Tidak. Seluruh Tangerang Raya termasuk BSD, Gading Serpong, Alam Sutera, dan Bintaro masuk area transport gratis kami.",
      },
      {
        q: "Bisa pasang di venue semi-outdoor?",
        a: "Bisa, selama area booth terlindung dari hujan dan ada sumber listrik. Lighting kami sudah siap untuk kondisi cahaya sore sampai malam.",
      },
      {
        q: "Booking-nya berapa lama sebelum acara?",
        a: "Dua sampai empat minggu sebelumnya paling ideal, apalagi untuk tanggal akhir pekan di musim wedding. Chat admin untuk cek tanggalmu.",
      },
    ],
  },
  {
    slug: "bekasi",
    name: "Bekasi",
    title: "Sewa Photobooth Bekasi",
    description:
      "Sewa photobooth di Bekasi dan Cikarang dengan transport gratis: cetak instan unlimited, frame custom gratis, dan dua kru profesional untuk wedding, ulang tahun, dan acara kantor.",
    h1Tail: "Bekasi",
    cakupan: ["Kota Bekasi (12 kecamatan)", "Kabupaten Bekasi (23 kecamatan)"],
    cakupanLabel: "seluruh Kota & Kabupaten Bekasi",
    lead: "Kota Bekasi, kabupaten, sampai kawasan Cikarang: semua kami layani dengan paket yang sama lengkapnya dan transport yang sama gratisnya.",
    story: [
      "Di Bekasi, panggilan kami berimbang antara acara keluarga dan acara kantor: pernikahan di gedung serbaguna, ulang tahun di rumah, sampai gathering dan family day perusahaan kawasan industri Cikarang.",
      "Booth sudah berdiri sebelum acara dimulai, tamu tinggal berpose, dan cetakan keluar sekitar 10 detik dengan lapisan pelindung yang tahan air dan tidak mudah pudar. Semua softfile terkumpul rapi di galeri digital yang bisa dibagikan lewat QR.",
    ],
    points: [
      {
        h: "Sampai Cikarang",
        p: "Kota dan kabupaten Bekasi termasuk kawasan Cikarang, semuanya tanpa biaya perjalanan.",
      },
      {
        h: "Andalan family day",
        p: "Cetak unlimited artinya seluruh karyawan dan keluarganya bisa foto berkali-kali tanpa hitung-hitungan.",
      },
      {
        h: "Awet untuk kenangan",
        p: "Cetakan berlapis pelindung: tahan air, tahan sidik jari, dan warnanya bertahan bertahun-tahun.",
      },
    ],
    prints: [
      { src: "/images/g-corp3.jpg", alt: "Cetakan photobooth 4R acara perusahaan" },
      { src: "/images/g-wed8.jpg", alt: "Cetakan photobooth pernikahan dengan frame custom" },
      { src: "/images/g-corp6.jpg", alt: "Photo strip acara tahun baru hotel" },
    ],
    faq: [
      {
        q: "Cikarang termasuk area gratis transport?",
        a: "Termasuk. Kota Bekasi, kabupaten, dan kawasan Cikarang semuanya kami datangi tanpa biaya perjalanan.",
      },
      {
        q: "Bisa untuk family day perusahaan?",
        a: "Bisa dan sering. Cetak unlimited cocok untuk acara ramai, dan layout cetak bisa memuat logo perusahaan. Untuk estimasi antrean, ceritakan perkiraan jumlah tamu ke admin.",
      },
      {
        q: "Acara malam hari bisa?",
        a: "Bisa. Lighting studio kami membuat hasil foto tetap terang dan tajam meski acara berlangsung malam di dalam maupun luar ruangan yang terlindung.",
      },
    ],
  },
  {
    slug: "sentul",
    parent: "bogor",
    name: "Sentul",
    title: "Sewa Photobooth Sentul",
    description:
      "Sewa photobooth di Sentul dan Sentul City tanpa biaya transport. Cetak instan unlimited, frame custom, dan crew yang hafal venue-venue di kawasan ini.",
    h1Tail: "Sentul",
    cakupan: ["Babakan Madang", "Sentul City", "Sukaraja"],
    lead: "Sentul penuh venue dengan pemandangan bukit dan ruang terbuka yang lapang. Kami sudah sering bekerja di sana, jadi tahu di mana booth sebaiknya berdiri agar tidak kalah oleh cahaya sore.",
    story: [
      "Sentul dan Sentul City hanya sekitar setengah jam dari basis kami, jadi untuk acara di kawasan ini kami tidak menarik biaya transport sama sekali. Tim biasanya berangkat pagi dan booth sudah siap sekitar satu jam sebelum tamu pertama datang.",
      "Sebagian besar venue di Sentul memadukan ruang dalam dan luar ruangan. Kami membawa lighting studio sendiri, jadi hasil cetakan tetap terang dan tajam baik ketika booth berdiri di ballroom tertutup maupun di teras yang menghadap bukit.",
    ],
    points: [
      {
        h: "Tanpa biaya transport",
        p: "Sentul, Sentul City, dan Babakan Madang masuk area bebas biaya perjalanan karena masih wilayah Kabupaten Bogor.",
      },
      {
        h: "Siap untuk venue outdoor",
        p: "Lighting studio kami membuat cetakan tetap bersih meski booth berdiri di area semi-terbuka menjelang senja.",
      },
      {
        h: "Hafal aksesnya",
        p: "Tim kami terbiasa dengan jalur masuk kawasan Sentul City dan aturan loading venue-venue besarnya.",
      },
    ],
    prints: [
      { src: "/images/g-wed5.jpg", alt: "Cetakan photobooth pernikahan format 4R" },
      { src: "/images/g-corp2.jpg", alt: "Cetakan photobooth 4R acara instansi" },
      { src: "/images/g-wed6.jpg", alt: "Hasil cetak photobooth 2R acara pernikahan" },
    ],
    faq: [
      {
        q: "Apakah Sentul kena biaya transport?",
        a: "Tidak. Sentul dan Sentul City masih Kabupaten Bogor, jadi masuk area bebas biaya perjalanan sama seperti kota Bogor.",
      },
      {
        q: "Bisa untuk acara outdoor di area bukit?",
        a: `Bisa, selama ada sumber listrik dan area sekitar ${AREA_CLASSIC} yang terlindung dari hujan. Beri tahu kami kalau lokasinya benar-benar terbuka supaya tim membawa penutup tambahan untuk printer.`,
      },
      {
        q: "Berapa lama setup di venue Sentul?",
        a: "Sekitar satu jam sebelum acara mulai. Untuk venue dengan akses loading yang jauh dari titik booth, tim kami datang lebih awal lagi.",
      },
    ],
  },
  {
    slug: "cibinong",
    parent: "bogor",
    name: "Cibinong",
    title: "Sewa Photobooth Cibinong",
    description:
      "Sewa photobooth di Cibinong tanpa biaya transport. Cetak instan unlimited untuk resepsi gedung, wisuda sekolah, dan acara kantor pemerintahan di sekitar Cibinong.",
    h1Tail: "Cibinong",
    cakupan: ["Cibinong", "Bojonggede", "Citeureup", "Tajurhalang"],
    lead: "Cibinong sibuk oleh resepsi gedung dan acara instansi. Dua-duanya butuh booth yang cepat dan crew yang tidak perlu dipandu, dan itulah cara kami bekerja.",
    story: [
      "Cibinong dekat sekali dari basis kami, jadi tidak ada biaya transport dan jadwal kami jauh lebih fleksibel di sana, termasuk untuk permintaan yang datang mendadak. Kawasan ini juga padat gedung pertemuan, sehingga tim kami sudah hafal pola loading dan pembagian ruangnya.",
      "Banyak acara di Cibinong adalah resepsi dengan tamu yang datang bergelombang, atau kegiatan instansi dengan rundown ketat. Cetakan kami keluar sekitar sepuluh detik per lembar supaya antrean tidak pernah menahan jalannya acara, dan crew kami terbiasa menyesuaikan diri dengan panitia.",
    ],
    points: [
      {
        h: "Paling dekat dari basis",
        p: "Cibinong hanya beberapa menit dari titik berangkat kami, jadi bebas biaya transport dan mudah untuk jadwal mendadak.",
      },
      {
        h: "Terbiasa di gedung pertemuan",
        p: "Kami sudah sering bekerja di gedung serbaguna dan aula instansi di sekitar Cibinong, termasuk yang ruang boothnya terbatas.",
      },
      {
        h: "Dokumen resmi tersedia",
        p: "Untuk acara sekolah maupun instansi, penawaran tertulis dan invoice kami siapkan tanpa perlu diminta berulang.",
      },
    ],
    prints: [
      { src: "/images/g-corp4.jpg", alt: "Cetakan photobooth malam penghargaan" },
      { src: "/images/g-grad1.jpg", alt: "Cetakan photobooth wisuda sekolah" },
      { src: "/images/g-wed8.jpg", alt: "Cetakan photobooth resepsi pernikahan format 4R" },
    ],
    faq: [
      {
        q: "Apakah ada biaya transport untuk Cibinong?",
        a: "Tidak ada. Cibinong masuk Kabupaten Bogor dan merupakan salah satu area terdekat dari basis kami.",
      },
      {
        q: "Bisa dipesan mendadak untuk acara minggu ini?",
        a: "Sering bisa, justru karena jaraknya dekat. Chat admin kami dengan tanggalnya, dan kalau slotnya kosong, frame custom tetap sempat kami desain.",
      },
      {
        q: "Melayani acara dinas dan sekolah negeri?",
        a: "Ya. Kami terbiasa melengkapi penawaran tertulis, invoice, dan dokumen vendor untuk kebutuhan administrasi panitia.",
      },
    ],
  },
  {
    slug: "puncak-cisarua",
    parent: "bogor",
    name: "Puncak & Cisarua",
    title: "Sewa Photobooth Puncak untuk Wedding & Gathering",
    description:
      "Sewa photobooth wedding dan gathering di Puncak, Cisarua, dan Megamendung. Pernah di Amaryllis Resort, Wisma Tugu, dan Hotel Seruni.",
    h1Tail: "Puncak",
    cakupan: ["Cisarua", "Megamendung"],
    cakupanLabel: "seluruh Puncak & Cisarua",
    lead: "Resepsi di wisma kawasan Tugu, gathering kantor di hotel Cisarua, sampai acara kecil di villa Megamendung. Kami sudah melayani semuanya, dan tahu cara tiba tepat waktu di jalur Puncak.",
    story: [
      "Pernikahan di Puncak punya pola sendiri. Jalur Puncak bisa diberlakukan satu arah saat lalu lintas akhir pekan padat, jadi banyak keluarga memilih hari kerja: dua dari enam pernikahan Puncak yang kami layani tahun ini jatuh pada hari Selasa dan Kamis. Venue-nya beragam, dari Wisma Tugu dan Wisma Arga Mulya di kawasan Tugu sampai Gedung Wijaya Kusuma dan Amaryllis Resort di Cisarua, dan empat di antaranya memilih cetakan polaroid.",
      "Untuk gathering dan acara kantor, kami melayani Hotel Seruni di Cisarua, yang mencetak 323 lembar dalam tiga jam, dan Grand 3G Resort di Gadog, Megamendung. Tim kami berangkat jauh lebih awal dengan memperhitungkan buka-tutup jalur, jadi booth tetap siap satu jam sebelum acara dimulai.",
    ],
    points: [
      {
        h: "Wedding di hari kerja",
        p: "Senin sampai Jumat jalur Puncak lebih lengang untuk tamu dan keluarga. Tanyakan ketersediaan tanggal hari kerja lewat WhatsApp.",
      },
      {
        h: "Gathering satu tim satu lembar",
        p: "Cetakan 4R muat satu tim sekaligus, dan menjadi pilihan sebagian besar gathering kantor yang kami layani di kawasan ini.",
      },
      {
        h: "Siap untuk udara lembap",
        p: "Kertas dan perangkat kami simpan tertutup sampai menjelang dipakai, supaya cetakan tidak melengkung atau buram.",
      },
    ],
    prints: [
      {
        src: "/images/a-wedding-cisarua.jpg",
        alt: "Cetakan photobooth pernikahan di Gedung Wijaya Kusuma, Cisarua: empat orang berpose di depan dekorasi bunga dan tirai biru muda",
      },
      {
        src: "/images/a-wetwild-properti.jpg",
        alt: "Cetakan 4R gathering kantor di resort kawasan Ciawi: rombongan karyawan berpose dengan topi dan kacamata properti",
      },
      {
        src: "/images/a-pullman-rombongan-strip.jpg",
        alt: "Photostrip 2R konferensi penjualan di Pullman Ciawi Vimala Hills: rombongan peserta muda berpose bersama",
      },
    ],
    faq: [
      {
        q: "Apakah Puncak kena biaya transport?",
        a: "Puncak dan Cisarua masuk Kabupaten Bogor, jadi bebas biaya transport. Kami hanya minta info lokasi lebih awal supaya tim bisa berangkat sebelum jalur ramai.",
      },
      {
        q: "Wedding di Puncak lebih baik hari kerja atau akhir pekan?",
        a: "Keduanya bisa kami layani. Hari kerja menghindari risiko sistem satu arah yang bisa berlaku saat akhir pekan padat, sehingga tamu dari Jakarta dan Bogor lebih mudah datang tepat waktu.",
      },
      {
        q: "Venue gathering mana saja yang pernah dilayani di Puncak?",
        a: "Tahun ini antara lain Hotel Seruni di Cisarua, Grand 3G Resort di Gadog, Jambu Luwuk Resort di Ciawi, dan Pullman Ciawi Vimala Hills.",
      },
      {
        q: "Bagaimana kalau acaranya di villa tanpa ballroom?",
        a: `Tidak masalah. Booth kami hanya butuh area sekitar ${AREA_CLASSIC}, dan sering kami pasang di teras atau ruang keluarga villa.`,
      },
      {
        q: "Cetakan aman di udara dingin dan lembap?",
        a: "Aman. Bahan cetak kami simpan tertutup sampai dipakai, dan lapisan pelindung di permukaannya membuat hasilnya tahan air maupun sidik jari.",
      },
    ],
  },
  {
    slug: "cileungsi",
    parent: "bogor",
    name: "Cileungsi",
    title: "Sewa Photobooth Cileungsi",
    description:
      "Sewa photobooth di Cileungsi, Gunung Putri, dan Jonggol tanpa biaya transport. Cetak instan unlimited untuk resepsi, ulang tahun, dan acara pabrik di Bogor timur.",
    h1Tail: "Cileungsi",
    cakupan: ["Cileungsi", "Gunung Putri", "Klapanunggal", "Jonggol"],
    lead: "Cileungsi berada di perbatasan Bogor dan Bekasi, dan kami melayaninya sebagai area Bogor: tanpa biaya transport, dengan jadwal yang tetap longgar.",
    story: [
      "Bogor timur, mulai Cileungsi, Gunung Putri, sampai Jonggol, punya campuran acara yang menarik: resepsi keluarga di gedung, pesta ulang tahun di rumah, dan gathering karyawan di kawasan industri. Semuanya kami layani dari basis Bogor tanpa biaya perjalanan.",
      "Untuk acara pabrik dan kawasan industri, kami terbiasa dengan prosedur izin masuk dan jadwal loading yang lebih ketat. Sebutkan saja ketentuan venue-nya sejak awal, dan tim kami menyesuaikan waktu kedatangan supaya booth tetap siap sebelum acara dimulai.",
    ],
    points: [
      {
        h: "Dihitung sebagai area Bogor",
        p: "Meski dekat perbatasan Bekasi, Cileungsi dan sekitarnya tetap bebas biaya transport karena masih Kabupaten Bogor.",
      },
      {
        h: "Terbiasa acara kawasan industri",
        p: "Kami paham prosedur izin masuk dan jadwal loading pabrik, jadi tidak ada waktu terbuang di pos keamanan.",
      },
      {
        h: "Dari rumah sampai gedung",
        p: "Booth kami sama mudahnya dipasang di halaman rumah maupun di aula gedung pertemuan.",
      },
    ],
    prints: [
      { src: "/images/g-bday1.jpg", alt: "Cetakan photobooth pesta sweet seventeen" },
      { src: "/images/g-corp5.jpg", alt: "Cetakan photobooth 4R acara perusahaan" },
      { src: "/images/g-wed9.jpg", alt: "Cetakan photobooth pernikahan: lima tamu muda berpose di depan dekorasi bunga biru dan putih" },
    ],
    faq: [
      {
        q: "Cileungsi masuk area Bogor atau Bekasi?",
        a: "Kami menghitungnya sebagai Bogor, jadi bebas biaya transport. Begitu juga Gunung Putri, Jonggol, dan Citeureup.",
      },
      {
        q: "Bisa untuk acara di dalam kawasan pabrik?",
        a: "Bisa. Kirimkan ketentuan izin masuk dan jam loading venue-nya, lalu kami sesuaikan waktu kedatangan tim.",
      },
      {
        q: "Bisa untuk acara kecil di rumah?",
        a: `Bisa. Kami hanya butuh area sekitar ${AREA_CLASSIC} dan satu sumber listrik, dan banyak acara rumahan yang kami kerjakan berlangsung di ruang tamu atau halaman.`,
      },
    ],
  },
  {
    slug: "ciawi",
    parent: "bogor",
    name: "Ciawi",
    title: "Sewa Photobooth Ciawi & Gadog",
    description:
      "Sewa photobooth di Ciawi, Gadog, dan Cipayung tanpa biaya transport. Cetak instan unlimited untuk resepsi gedung dan acara di venue kaki gunung, dengan tim yang datang sebelum jalur ramai.",
    h1Tail: "Ciawi",
    cakupan: ["Ciawi", "Gadog", "Caringin"],
    lead: "Ciawi adalah gerbangnya. Dari sini jalur bercabang ke Puncak, ke Sukabumi, dan kembali ke kota Bogor, dan kami sudah terbiasa menghitung waktu berangkat mengikuti ritmenya.",
    story: [
      "Ciawi, Gadog, dan Cipayung punya campuran venue yang khas kaki gunung: gedung pertemuan di pinggir jalur utama, restoran dengan area terbuka, dan vila berukuran sedang untuk resepsi keluarga. Semuanya masih Kabupaten Bogor, jadi tidak ada biaya transport sama sekali.",
      "Yang paling menentukan di area ini bukan jarak, melainkan jam. Akhir pekan membuat jalur exit tol Ciawi sampai Gadog padat sejak pagi, dan sistem buka-tutup bisa menggeser perjalanan berjam-jam. Tim kami berangkat jauh lebih awal supaya booth tetap siap sekitar satu jam sebelum tamu pertama datang.",
    ],
    points: [
      {
        h: "Tanpa biaya transport",
        p: "Ciawi, Gadog, Cipayung, dan Megamendung masuk Kabupaten Bogor, jadi bebas biaya perjalanan.",
      },
      {
        h: "Berangkat sebelum jalur padat",
        p: "Kami memperhitungkan buka-tutup jalur Puncak dan keramaian exit tol Ciawi sejak jauh hari, bukan di hari-H.",
      },
      {
        h: "Siap untuk venue semi-terbuka",
        p: "Banyak venue di Ciawi punya area terbuka. Lighting studio kami menjaga cetakan tetap terang meski acara berlanjut sampai senja.",
      },
    ],
    prints: [
      { src: "/images/g-wed7.jpg", alt: "Cetakan photobooth 2R resepsi pernikahan" },
      { src: "/images/g-bday3.jpg", alt: "Photo strip 2R pesta ulang tahun" },
      { src: "/images/g-strip2.jpg", alt: "Photostrip 2R pesta ulang tahun" },
    ],
    faq: [
      {
        q: "Apakah Ciawi kena biaya transport?",
        a: "Tidak. Ciawi dan sekitarnya termasuk Gadog, Cipayung, dan Megamendung masih Kabupaten Bogor, jadi bebas biaya perjalanan.",
      },
      {
        q: "Bagaimana kalau acaranya bertepatan dengan akhir pekan yang macet?",
        a: "Justru itu yang kami antisipasi. Beri tahu jam mulai acaranya sejak awal, dan tim berangkat lebih pagi agar keterlambatan jalur tidak pernah jadi urusanmu.",
      },
      {
        q: "Bisa untuk resepsi di restoran atau vila kecil?",
        a: `Bisa. Booth kami hanya butuh area sekitar ${AREA_CLASSIC} dan satu sumber listrik, jadi muat di teras restoran maupun ruang keluarga vila.`,
      },
    ],
  },
  {
    slug: "dramaga",
    parent: "bogor",
    name: "Dramaga",
    title: "Sewa Photobooth Dramaga & Bogor Barat",
    description:
      "Sewa photobooth di Dramaga dan Bogor Barat tanpa biaya transport. Cetak instan unlimited untuk wisuda, sidang, dan acara kampus di sekitar IPB, sampai resepsi keluarga di Ciampea dan Cibungbulang.",
    h1Tail: "Dramaga",
    cakupan: ["Dramaga", "Ciampea", "Cibungbulang", "Ciomas"],
    lead: "Dramaga hidup oleh kalender kampus. Musim wisuda dan sidang membawa ratusan orang yang ingin berfoto dalam waktu yang sama sempitnya, dan booth kami memang dirancang untuk beban itu.",
    story: [
      "Kawasan Dramaga dan Bogor Barat berputar mengikuti ritme IPB. Wisuda, sidang, pelepasan angkatan, dan syukuran keluarga menumpuk di bulan-bulan tertentu, dan kami sudah terbiasa dengan pola antreannya: ramai serentak setelah prosesi, lalu mengalir sampai acara ditutup.",
      `Di luar kampus, Dramaga, Ciampea, dan Cibungbulang penuh resepsi keluarga yang berlangsung di rumah atau tenda halaman. Booth kami sama mudahnya dipasang di aula kampus maupun di halaman rumah, cukup dengan area sekitar ${AREA_CLASSIC} dan satu sumber listrik.`,
    ],
    points: [
      {
        h: "Terbiasa musim wisuda",
        p: "Satu booth sanggup melayani ratusan cetakan dalam beberapa jam, dan untuk angkatan besar kami bisa menyiapkan lebih dari satu titik.",
      },
      {
        h: "Tanpa biaya transport",
        p: "Dramaga, Ciampea, Cibungbulang, dan sekitarnya masih Kabupaten Bogor, jadi bebas biaya perjalanan.",
      },
      {
        h: "Frame bertema almamater",
        p: "Logo kampus, warna angkatan, dan nama acara masuk ke desain frame tanpa biaya tambahan.",
      },
    ],
    prints: [
      { src: "/images/g-grad2.jpg", alt: "Cetakan photobooth 4R wisuda madrasah" },
      { src: "/images/g-grad1.jpg", alt: "Hasil photobooth acara wisuda sekolah" },
      { src: "/images/g-wed2.jpg", alt: "Cetakan polaroid photobooth resepsi pernikahan" },
    ],
    faq: [
      {
        q: "Bisa untuk acara wisuda dan sidang di kampus?",
        a: "Bisa, dan itu salah satu yang paling sering kami kerjakan di area ini. Sebutkan perkiraan jumlah pesertanya supaya kami bantu hitungkan durasi dan jumlah booth yang pas.",
      },
      {
        q: "Menerima pesanan dari himpunan atau panitia mahasiswa?",
        a: "Tentu. Kami menyiapkan penawaran tertulis dan invoice untuk keperluan laporan kepanitiaan tanpa perlu diminta berkali-kali.",
      },
      {
        q: "Apakah Dramaga kena biaya transport?",
        a: "Tidak. Dramaga dan Bogor Barat masih wilayah Bogor, jadi masuk area bebas biaya perjalanan.",
      },
    ],
  },
  {
    slug: "cibubur",
    parent: "depok",
    name: "Cibubur",
    title: "Sewa Photobooth Cibubur",
    description:
      "Sewa photobooth di Cibubur, Cimanggis, dan sekitarnya. Cetak instan unlimited untuk resepsi gedung, ulang tahun di cluster, dan gathering perusahaan di kawasan Cibubur.",
    h1Tail: "Cibubur",
    cakupan: ["Cibubur (Ciracas, Jakarta Timur)", "Harjamukti (Cimanggis, Depok)", "Jatikarya (Jatisampurna, Bekasi)", "Kota Wisata & Legenda Wisata (Gunung Putri)"],
    cakupanLabel: "seluruh kawasan Cibubur",
    lead: "Cibubur duduk di pertemuan tiga wilayah sekaligus. Kami melayaninya dari sisi Bogor, jadi jaraknya dekat dan jadwal kami tetap longgar untuk acaramu di sana.",
    story: [
      "Cibubur adalah salah satu area yang paling sering ditanyakan ke kami setelah kota-kota besarnya sendiri. Wilayahnya menyambung dari Cimanggis di Depok, Jatisampurna di Bekasi, sampai Gunung Putri di Bogor, dan kami mendatanginya dari arah Bogor sehingga perjalanannya singkat.",
      "Acaranya beragam: resepsi di gedung pertemuan, ulang tahun di clubhouse cluster, arisan besar, sampai gathering kantor di kawasan perumahan. Booth kami sama mudahnya berdiri di ballroom maupun di halaman clubhouse, dengan cetakan yang keluar sekitar sepuluh detik per lembar supaya antrean tidak pernah menumpuk.",
    ],
    points: [
      {
        h: "Dekat dari arah Bogor",
        p: "Kami mendatangi Cibubur lewat sisi Gunung Putri, jadi perjalanannya pendek. Transportnya gratis.",
      },
      {
        h: "Cocok untuk acara cluster",
        p: `Clubhouse, taman perumahan, dan halaman rumah semuanya cukup, asal ada listrik dan area sekitar ${AREA_CLASSIC}.`,
      },
      {
        h: "Siap untuk gedung besar",
        p: "Untuk resepsi dengan tamu ratusan orang, cetak unlimited kami menjaga antrean tetap bergerak sepanjang acara.",
      },
    ],
    prints: [
      { src: "/images/g-bday4.jpg", alt: "Photo strip 2R pesta sweet seventeen" },
      { src: "/images/g-wed4.jpg", alt: "Cetakan photobooth pernikahan format 4R" },
      { src: "/images/g-corp7.jpg", alt: "Photo strip 2R acara festival" },
    ],
    faq: [
      {
        q: "Cibubur dihitung area mana?",
        a: "Cibubur menyambung ke empat wilayah: Jakarta Timur, Depok, Kota Bekasi, dan Kabupaten Bogor. Semuanya masuk Jabodetabek, jadi di sisi mana pun venue-nya, transport gratis dan harganya sama.",
      },
      {
        q: "Bisa untuk acara di clubhouse perumahan?",
        a: `Bisa, dan cukup sering kami kerjakan. Kami hanya butuh area sekitar ${AREA_CLASSIC} dekat sumber listrik.`,
      },
      {
        q: "Melayani juga Cimanggis dan Jatisampurna?",
        a: "Ya. Seluruh kawasan Cibubur yang menyambung ke Cimanggis, Jatisampurna, dan Gunung Putri kami layani dengan paket yang sama.",
      },
    ],
  },
  {
    slug: "margonda",
    parent: "depok",
    name: "Margonda",
    title: "Sewa Photobooth Margonda & Depok Kota",
    description:
      "Sewa photobooth di Margonda, Beji, dan pusat kota Depok. Cetak instan unlimited untuk wisuda dan acara kampus di sekitar UI, seminar, sampai resepsi di hotel sepanjang Margonda.",
    h1Tail: "Margonda",
    cakupan: ["Beji", "Pancoran Mas", "Cipayung"],
    cakupanLabel: "seluruh Margonda & Depok kota",
    lead: "Sepanjang Margonda berjejer kampus, hotel, dan gedung pertemuan. Acaranya jarang santai: rundown ketat, tamu banyak, dan waktu bongkar pasang yang sempit.",
    story: [
      "Pusat kota Depok berputar di sekitar Margonda dan Beji, dengan Universitas Indonesia sebagai magnetnya. Wisuda, seminar, pelepasan angkatan, dan job fair membawa ratusan orang yang semuanya ingin berfoto dalam jendela waktu yang sama, dan cetakan kami yang keluar sekitar sepuluh detik per lembar dibuat persis untuk beban itu.",
      "Di luar kampus, hotel dan gedung pertemuan sepanjang Margonda ramai oleh resepsi dan acara perusahaan. Tim kami terbiasa dengan aturan loading gedung dan jadwal bongkar pasang yang ketat, jadi booth tetap siap sekitar satu jam sebelum acara tanpa mengganggu vendor lain.",
    ],
    points: [
      {
        h: "Dirancang untuk antrean kampus",
        p: "Wisuda dan acara angkatan dengan ratusan peserta sudah jadi keseharian kami, termasuk penambahan titik booth kalau dibutuhkan.",
      },
      {
        h: "Terbiasa aturan gedung",
        p: "Jadwal loading, akses lift barang, dan waktu bongkar yang ketat kami ikuti tanpa perlu diingatkan panitia.",
      },
      {
        h: "Dokumen administrasi lengkap",
        p: "Penawaran tertulis dan invoice untuk kampus maupun perusahaan kami siapkan sejak awal.",
      },
    ],
    prints: [
      { src: "/images/g-grad1.jpg", alt: "Cetakan photobooth 4R wisuda sekolah" },
      { src: "/images/g-corp3.jpg", alt: "Cetakan photobooth 4R acara perusahaan" },
      { src: "/images/g-wed1.jpg", alt: "Cetakan polaroid photobooth resepsi pernikahan" },
    ],
    faq: [
      {
        q: "Bisa untuk wisuda dan acara kampus di sekitar UI?",
        a: "Bisa, dan itu salah satu jenis acara yang paling sering kami kerjakan. Sebutkan jumlah pesertanya supaya kami bantu tentukan durasi dan jumlah booth yang pas.",
      },
      {
        q: "Bagaimana dengan waktu setup di gedung yang padat jadwal?",
        a: "Kami butuh sekitar satu jam. Kalau gedung memberi jendela bongkar pasang yang lebih sempit, sebutkan sejak awal dan tim datang lebih pagi.",
      },
      {
        q: "Berapa biaya transport ke Depok?",
        a: "Gratis. Seluruh Depok, termasuk Margonda, Beji, dan Pancoran Mas, masuk area bebas biaya transport kami.",
      },
    ],
  },
  {
    slug: "sawangan",
    parent: "depok",
    name: "Sawangan",
    title: "Sewa Photobooth Sawangan & Depok Selatan",
    description:
      "Sewa photobooth di Sawangan, Bojongsari, dan Depok selatan tanpa biaya transport. Cetak instan unlimited untuk resepsi rumahan, ulang tahun, dan acara di gedung serbaguna.",
    h1Tail: "Sawangan",
    cakupan: ["Sawangan", "Bojongsari"],
    cakupanLabel: "Sawangan & Bojongsari",
    lead: "Depok selatan adalah wilayah resepsi rumahan: tenda di halaman, tetangga yang datang berombongan, dan suasana yang lebih hangat daripada ballroom manapun.",
    story: [
      "Sawangan dan Bojongsari adalah sisi Depok yang paling dekat dari basis kami di Bogor, jadi jadwal kami lebih longgar untuk permintaan yang datang agak mendadak. Transportnya gratis, sama seperti seluruh Depok.",
      "Sebagian besar acara di sini berlangsung di rumah atau gedung serbaguna berukuran sedang, dengan tamu yang datang bergelombang sepanjang hari. Cetak unlimited membuat setiap rombongan tetap dapat lembarannya sendiri, dan dua crew kami menjaga alur booth tanpa perlu dipandu tuan rumah.",
    ],
    points: [
      {
        h: "Sisi Depok terdekat",
        p: "Dari Bogor, Sawangan dan Bojongsari adalah pintu masuk Depok paling dekat, jadi tim sampai lebih cepat.",
      },
      {
        h: "Siap untuk resepsi rumahan",
        p: `Booth kami muat di tenda halaman maupun ruang tamu, cukup dengan area sekitar ${AREA_CLASSIC} dan satu sumber listrik.`,
      },
      {
        h: "Tetap jalan meski tamu bergelombang",
        p: "Cetakan unlimited berarti rombongan yang datang siang maupun sore sama-sama pulang membawa hasilnya.",
      },
    ],
    prints: [
      { src: "/images/g-wed9.jpg", alt: "Cetakan photobooth pernikahan: lima tamu muda berpose di depan dekorasi bunga biru dan putih" },
      { src: "/images/g-bday2.jpg", alt: "Cetakan photobooth 4R pesta ulang tahun" },
      { src: "/images/g-strip3.jpg", alt: "Photo strip brand activation dengan frame custom" },
    ],
    faq: [
      {
        q: "Bisa untuk resepsi di rumah dengan tenda halaman?",
        a: `Bisa, dan itu yang paling sering kami kerjakan di area ini. Kami hanya butuh area sekitar ${AREA_CLASSIC} yang terlindung dan satu sumber listrik.`,
      },
      {
        q: "Berapa biaya transport ke Sawangan?",
        a: "Gratis, sama seperti seluruh Depok. Bedanya hanya jarak: Sawangan paling dekat dari basis kami, jadi jadwal mendadak lebih mudah kami terima.",
      },
      {
        q: "Melayani Cinere dan Limo juga?",
        a: "Melayani. Cinere dan Limo punya halaman sendiri, dengan paket dan harga yang sama seperti Sawangan dan Bojongsari.",
      },
    ],
  },
  {
    slug: "jakarta-selatan",
    parent: "jakarta",
    name: "Jakarta Selatan",
    title: "Sewa Photobooth Jakarta Selatan",
    description:
      "Sewa photobooth di Jakarta Selatan: Kemang, Senayan, Pondok Indah, sampai TB Simatupang. Cetak instan unlimited dan frame custom untuk wedding, brand activation, dan acara kantor.",
    h1Tail: "Jakarta Selatan",
    cakupan: ["Cilandak", "Jagakarsa", "Kebayoran Baru", "Kebayoran Lama", "Mampang Prapatan", "Pancoran", "Pasar Minggu", "Pesanggrahan", "Setiabudi", "Tebet"],
    lead: "Jakarta Selatan menuntut booth yang tampilannya sebersih venue-nya. Kami datang dengan setup yang rapi, crew yang paham rundown, dan cetakan yang layak dipajang.",
    story: [
      "Dari Kemang dan Senayan sampai Pondok Indah dan koridor TB Simatupang, Jakarta Selatan adalah wilayah dengan standar visual paling tinggi yang kami layani. Resepsi hotel, peluncuran produk, dan aktivasi brand di sini menuntut booth yang tidak mengganggu desain ruangan, dan setup kami memang dibuat untuk menyatu, bukan menonjol.",
      "Kami datang dari Bogor lewat jalur tol, dan untuk Jakarta Selatan tim selalu berangkat dengan margin waktu tambahan agar kemacetan tidak pernah menggeser jadwal. Booth tetap siap sekitar satu jam sebelum tamu pertama masuk, berapa pun lalu lintas hari itu.",
    ],
    points: [
      {
        h: "Setup yang menyatu dengan venue",
        p: "Backdrop bawaan bisa dilepas agar booth mengikuti dekorasi, bukan melawannya.",
      },
      {
        h: "Datang dengan margin waktu",
        p: "Kami memperhitungkan kemacetan jalur tol sejak awal, sehingga booth tetap siap satu jam sebelum acara.",
      },
      {
        h: "Terbiasa brand activation",
        p: "Frame mengikuti brand guideline, dan 360° spin booth kami sering dipakai untuk aktivasi yang mengejar jangkauan media sosial.",
      },
    ],
    prints: [
      { src: "/images/g-corp3.jpg", alt: "Cetakan photobooth 4R acara perusahaan" },
      { src: "/images/g-wed1.jpg", alt: "Cetakan polaroid photobooth resepsi pernikahan" },
      { src: "/images/g-strip3.jpg", alt: "Photostrip 2R hasil photobooth aktivasi brand" },
    ],
    faq: [
      {
        q: "Berapa biaya transport ke Jakarta Selatan?",
        a: "Gratis. Seluruh Jakarta Selatan masuk area bebas biaya transport kami, jadi harganya sama dengan di Bogor. Di wilayah ini kami pernah melayani resepsi di JW Marriott Hotel Jakarta dan di Universitas Budi Luhur (127 cetakan dalam dua jam).",
      },
      {
        q: "Bisa untuk acara di hotel dengan aturan vendor yang ketat?",
        a: "Bisa. Kirimkan ketentuan vendor dan jadwal loading dari pihak hotel, lalu kami sesuaikan waktu kedatangan dan kelengkapan dokumennya.",
      },
      {
        q: "Cocok untuk brand activation di mal?",
        a: "Sangat cocok. Untuk aktivasi, 360° spin booth biasanya paling efektif karena videonya langsung dibagikan pengunjung ke media sosial.",
      },
    ],
  },
  {
    slug: "jakarta-timur",
    parent: "jakarta",
    name: "Jakarta Timur",
    title: "Sewa Photobooth Jakarta Timur",
    description:
      "Sewa photobooth di Jakarta Timur: Cawang, Cakung, Duren Sawit, sampai Pulo Gadung. Cetak instan unlimited untuk resepsi gedung, wisuda sekolah, dan gathering karyawan kawasan industri.",
    h1Tail: "Jakarta Timur",
    cakupan: ["Cakung", "Cipayung", "Ciracas", "Duren Sawit", "Jatinegara", "Kramat Jati", "Makasar", "Matraman", "Pasar Rebo", "Pulo Gadung"],
    lead: "Jakarta Timur adalah sisi ibu kota yang paling dekat dari Bogor, dengan gedung resepsi dan aula serbaguna di hampir setiap kecamatannya.",
    story: [
      "Lewat tol Jagorawi, Jakarta Timur adalah bagian ibu kota yang paling cepat kami capai. Cawang, Kramat Jati, Duren Sawit, sampai Cakung penuh gedung pertemuan dan aula serbaguna yang jadwalnya padat oleh resepsi hampir setiap akhir pekan.",
      "Selain resepsi, wilayah ini ramai oleh wisuda sekolah dan gathering karyawan di kawasan industri Pulo Gadung dan Cakung. Dua-duanya berarti antrean panjang dalam waktu singkat, dan cetakan kami yang keluar sekitar sepuluh detik per lembar menjaga alurnya tetap bergerak.",
    ],
    points: [
      {
        h: "Sisi Jakarta terdekat",
        p: "Lewat Jagorawi, Jakarta Timur adalah wilayah ibu kota yang paling cepat kami capai dari Bogor.",
      },
      {
        h: "Terbiasa gedung resepsi",
        p: "Aula serbaguna dan gedung pertemuan dengan ruang booth terbatas sudah jadi keseharian kami.",
      },
      {
        h: "Siap untuk kawasan industri",
        p: "Prosedur izin masuk dan jadwal loading pabrik kami ikuti tanpa membuang waktu di pos keamanan.",
      },
    ],
    prints: [
      { src: "/images/g-wed8.jpg", alt: "Cetakan photobooth pernikahan format 4R" },
      { src: "/images/g-corp5.jpg", alt: "Cetakan photobooth 4R acara perusahaan" },
      { src: "/images/g-grad2.jpg", alt: "Hasil photobooth wisuda sekolah" },
    ],
    faq: [
      {
        q: "Berapa biaya transport ke Jakarta Timur?",
        a: "Gratis, seperti seluruh Jakarta. Acara terakhir kami di sini berlangsung di IS Plaza Ballroom pada Desember 2026: 232 cetakan dalam dua jam.",
      },
      {
        q: "Bisa untuk wisuda sekolah dengan ratusan siswa?",
        a: "Bisa. Satu booth cukup untuk sekitar 200 peserta dalam tiga jam; di atas itu kami sarankan dua titik booth agar antrean tetap nyaman.",
      },
      {
        q: "Melayani acara di kawasan industri?",
        a: "Ya. Kirimkan ketentuan izin masuk dan jam loading-nya, lalu tim kami menyesuaikan waktu kedatangan.",
      },
    ],
  },
  // ── 17 Des 2026: Jakarta, Depok, dan Bekasi dilengkapi sampai setara Bogor
  //    (Rama). Bukti acara diambil dari snapshot Tetra Ops; nama venue publik
  //    boleh, nama perusahaan klien jangan.
  {
    slug: "jakarta-barat",
    parent: "jakarta",
    name: "Jakarta Barat",
    title: "Sewa Photobooth Jakarta Barat",
    description:
      "Sewa photobooth di Jakarta Barat: Puri Indah, Kebon Jeruk, Grogol, sampai Cengkareng, tanpa biaya transport. Cetak instan unlimited untuk resepsi, ulang tahun, dan acara kantor.",
    h1Tail: "Jakarta Barat",
    cakupan: ["Cengkareng", "Grogol Petamburan", "Kalideres", "Kebon Jeruk", "Kembangan", "Palmerah", "Taman Sari", "Tambora"],
    lead: "Jakarta Barat punya banyak ballroom hotel, restoran keluarga besar, dan gedung serbaguna dari kawasan Puri sampai Daan Mogot. Tamunya datang serentak, jadi booth harus cepat sejak menit pertama.",
    story: [
      "Puri Indah, Kembangan, dan Kebon Jeruk ramai oleh resepsi di ballroom hotel dan restoran besar, sementara Grogol, Tambora, dan Taman Sari menyimpan gedung serbaguna yang sudah puluhan tahun jadi langganan pesta keluarga. Di Cengkareng dan Kalideres, acaranya lebih banyak di aula perumahan dan gedung pertemuan.",
      `Ke Jakarta Barat kami berangkat dari Bogor lewat tol lingkar luar dengan margin waktu tambahan, karena ruas ke arah barat padat sejak sore. Booth tetap siap satu jam sebelum acara, dan yang perlu kamu siapkan cuma sumber listrik ${LISTRIK_CLASSIC} serta area sekitar ${AREA_CLASSIC}.`,
    ],
    points: [
      {
        h: "Gratis transport sampai barat",
        p: "Jakarta Barat masuk area bebas biaya perjalanan, sama seperti Jakarta Selatan dan Timur yang lebih dekat dari Bogor.",
      },
      {
        h: "Siap untuk tamu serentak",
        p: "Resepsi restoran dan ballroom sering mendatangkan ratusan tamu di jam pertama. Satu lembar keluar sekitar 10 detik, jadi antrean tetap bergerak.",
      },
      {
        h: "Frame dua bahasa",
        p: "Desain frame dibuat ulang untuk tiap acara, termasuk teks dua bahasa kalau tamumu datang dari keluarga besar yang beragam.",
      },
    ],
    prints: [
      { src: "/images/g-wed2.jpg", alt: "Cetakan polaroid photobooth resepsi pernikahan" },
      { src: "/images/g-bday3.jpg", alt: "Photo strip 2R pesta ulang tahun" },
      { src: "/images/g-corp1.jpg", alt: "Photobooth corporate event dengan cetak 4R" },
    ],
    faq: [
      {
        q: "Apakah Jakarta Barat kena biaya transport?",
        a: "Tidak. Seluruh Jakarta Barat, dari Kembangan sampai Kalideres, termasuk area transport gratis kami. Harga yang kamu terima sama dengan harga di Bogor.",
      },
      {
        q: "Bisa untuk resepsi di restoran dengan ruang terbatas?",
        a: `Bisa. Kami butuh area sekitar ${AREA_CLASSIC}. Kalau ruangnya lebih sempit, kirim foto lokasinya dan kami bantu cari titik yang tidak menghalangi jalur tamu.`,
      },
      {
        q: "Jam berapa tim datang ke venue?",
        a: "Paling lambat satu jam sebelum acara. Setup alat sekitar 30 menit, sisanya cadangan untuk lalu lintas dan aturan loading gedung.",
      },
    ],
  },
  {
    slug: "jakarta-utara",
    parent: "jakarta",
    name: "Jakarta Utara",
    title: "Sewa Photobooth Jakarta Utara",
    description:
      "Sewa photobooth Jakarta Utara: PIK, Pluit, Kelapa Gading, Sunter, Ancol, transport gratis. Untuk sangjit, wedding, Imlek, grand opening, dan acara malam.",
    h1Tail: "Jakarta Utara",
    cakupan: ["Cilincing", "Kelapa Gading", "Koja", "Pademangan", "Penjaringan", "Tanjung Priok"],
    lead: "Pantai Indah Kapuk, Pluit, dan Kelapa Gading penuh ballroom hotel, restoran, dan ruko baru: tempat sangjit, resepsi, makan malam Imlek, dan grand opening digelar. Jakarta Utara titik terjauh kami di ibu kota, tetapi transportnya tetap gratis.",
    story: [
      "Banyak acara di PIK, Pluit, dan Kelapa Gading adalah acara keluarga dan usaha: sangjit dan tea pai di restoran atau hotel, resepsi yang berlanjut sampai malam, makan malam Imlek, dan pembukaan toko atau ruko baru. Frame bisa memakai aksara Mandarin, misalnya 囍 untuk pernikahan, 福 untuk Imlek, atau 开业大吉 untuk pembukaan usaha, dengan backdrop Merah atau Gold. Untuk makan bersama di meja bundar, Mingle Photobooth memotret tamu langsung di mejanya.",
      "Kami pernah membawa booth ke Sea World Ancol untuk acara gathering dengan cetakan 4R selama tiga jam. Venue di Ancol dan Pantai Indah Kapuk sering semi-terbuka dan berangin, jadi tim memilih titik booth yang terlindung dari angin dan cipratan air. Karena Jakarta Utara paling jauh dari basis kami di Bogor, tim berangkat lebih awal supaya booth tetap siap satu jam sebelum acara.",
    ],
    points: [
      {
        h: "Transport gratis sampai pesisir",
        p: "PIK, Pluit, Kelapa Gading, Sunter, sampai Cilincing masuk area bebas biaya perjalanan.",
      },
      {
        h: "Siap sampai acara selesai",
        p: "Paket tersedia sampai 8 jam. Acara perusahaan kami di Hotel Indonesia Kempinski berjalan pukul 17.30 sampai 23.00.",
      },
      {
        h: "Frame beraksara Mandarin",
        p: "Nama, tanggal, dan aksara seperti 囍, 福, atau 开业大吉 disusun di frame custom, sudah termasuk paket.",
      },
    ],
    prints: [
      { src: "/images/g-corp4.jpg", alt: "Cetakan photobooth malam penghargaan" },
      { src: "/images/g-wed5.jpg", alt: "Cetakan photobooth wedding format 4R" },
      { src: "/images/g-strip1.jpg", alt: "Photo strip acara reuni dengan frame custom" },
    ],
    faq: [
      {
        q: "Jakarta Utara termasuk transport gratis?",
        a: "Termasuk. Kelapa Gading, Pantai Indah Kapuk, Ancol, Sunter, sampai Cilincing tidak dikenai biaya perjalanan.",
      },
      {
        q: "Pernah melayani acara di Ancol?",
        a: "Pernah, di Sea World Ancol untuk acara gathering dengan cetakan 4R selama tiga jam.",
      },
      {
        q: "Bisa untuk acara outdoor di tepi pantai?",
        a: `Bisa, selama booth berada di bawah atap atau tenda dan ada listrik ${LISTRIK_CLASSIC}. Printer harus terlindung dari hujan dan angin laut, jadi kabari kami kalau venue-nya terbuka.`,
      },
      {
        q: "Bisa sampai acara selesai malam?",
        a: `Bisa. Paket tersedia sampai 8 jam, dan kalau acara molor di hari H, Unlimited Photobooth bisa ditambah per jam (${fmtIDR(extendUnlimited)}). Untuk Jakarta Utara, tim tetap tiba paling lambat satu jam sebelum acara.`,
      },
      {
        q: "Bisa frame bertuliskan aksara Mandarin?",
        a: "Bisa. Frame dibuat custom untuk tiap acara, jadi bisa memakai aksara seperti 囍 untuk sangjit dan pernikahan, 福 atau 恭喜发财 untuk Imlek, dan 开业大吉 untuk grand opening. Desainnya dikirim untuk disetujui sebelum hari H.",
      },
      {
        q: "PIK masuk Jakarta Utara?",
        a: "PIK 1 (Pantai Indah Kapuk) masuk Kecamatan Penjaringan, Jakarta Utara. PIK 2 sebagian besar masuk Kabupaten Tangerang. Keduanya bebas biaya transport.",
      },
    ],
    tetangga: ["pik-2"],
  },
  {
    slug: "jakarta-pusat",
    parent: "jakarta",
    name: "Jakarta Pusat",
    title: "Sewa Photobooth Jakarta Pusat",
    description:
      "Sewa photobooth di Jakarta Pusat: Thamrin, Menteng, Kemayoran, sampai Senayan, tanpa biaya transport. Pernah di Hotel Indonesia Kempinski dan Artotel Thamrin. Cetak instan unlimited.",
    h1Tail: "Jakarta Pusat",
    cakupan: ["Cempaka Putih", "Gambir", "Johar Baru", "Kemayoran", "Menteng", "Sawah Besar", "Senen", "Tanah Abang"],
    lead: "Jakarta Pusat adalah wilayah ballroom hotel dan gedung negara. Acaranya formal, rundown-nya ketat, dan vendor yang terlambat lima menit pun langsung terlihat.",
    story: [
      "Tahun ini kami melayani dua acara perusahaan di koridor Thamrin: Artotel Thamrin Ballroom dengan 187 cetakan dalam tiga jam, dan Hotel Indonesia Kempinski dengan 361 cetakan selama lima jam. Hotel di kawasan ini punya aturan vendor yang rinci, dari jadwal loading sampai jalur lift barang, dan kami mengikutinya sejak penawaran.",
      "Di luar hotel, Jakarta Pusat ramai oleh acara di gedung pertemuan Kemayoran, Menteng, dan Senen, serta wisuda dan seminar di aula kampus. Cetakan yang keluar sekitar 10 detik per lembar menjaga antrean tetap pendek walaupun tamu keluar ruangan bersamaan saat jeda acara.",
    ],
    points: [
      {
        h: "Terbiasa ballroom hotel",
        p: "Ketentuan vendor dan jadwal loading hotel kami ikuti sejak penawaran, tanpa perlu dikejar panitia.",
      },
      {
        h: "Kuat untuk durasi panjang",
        p: "Paket tersedia sampai 8 jam. Acara lima jam di Kempinski mencetak 361 lembar.",
      },
      {
        h: "Siap untuk pengadaan kantor",
        p: "Penawaran tertulis dan invoice kami kirim di awal, jadi proses pengadaan perusahaan tidak tertahan di vendor.",
      },
    ],
    prints: [
      { src: "/images/g-corp3.jpg", alt: "Cetakan photobooth 4R acara perusahaan" },
      { src: "/images/g-corp6.jpg", alt: "Photo strip acara tahun baru hotel" },
      { src: "/images/g-wed8.jpg", alt: "Cetakan photobooth pernikahan dengan frame custom" },
    ],
    faq: [
      {
        q: "Apakah Jakarta Pusat kena biaya transport?",
        a: "Tidak. Seluruh Jakarta Pusat, termasuk Thamrin, Menteng, dan Kemayoran, masuk area transport gratis kami.",
      },
      {
        q: "Pernah melayani acara di hotel Jakarta Pusat?",
        a: "Pernah, di Hotel Indonesia Kempinski (361 cetakan, 5 jam) dan Artotel Thamrin Ballroom (187 cetakan, 3 jam), keduanya acara perusahaan pada 2026.",
      },
      {
        q: "Berapa jam yang pas untuk gala dinner kantor?",
        a: "Biasanya tiga sampai lima jam, mengikuti rundown dari registrasi sampai penutupan. Paket Unlimited Photobooth tersedia dari 2 sampai 8 jam.",
      },
    ],
  },
  {
    slug: "cinere",
    parent: "depok",
    name: "Cinere & Limo",
    title: "Sewa Photobooth Cinere & Limo",
    description:
      "Sewa photobooth di Cinere dan Limo, Depok, tanpa biaya transport. Cetak instan unlimited untuk resepsi di gedung dan rumah, ulang tahun anak, dan arisan keluarga besar.",
    h1Tail: "Cinere",
    cakupan: ["Cinere", "Limo"],
    cakupanLabel: "Cinere & Limo",
    lead: "Cinere dan Limo berbatasan langsung dengan Jakarta Selatan. Acaranya banyak di gedung pertemuan, restoran keluarga, dan rumah dengan halaman luas.",
    story: [
      "Cinere dan Limo ada di ujung barat laut Depok, menempel dengan Pondok Labu dan Lebak Bulus di Jakarta Selatan serta Cirendeu di Tangerang Selatan. Kami pernah membawa booth ke Bale Ayu Pendopo di Cirendeu, tepat di seberang perbatasan, untuk resepsi dengan 126 cetakan selama tiga jam.",
      `Resepsi di gedung, arisan besar, dan ulang tahun anak di rumah adalah acara yang paling sering di sini. Booth kami cukup dengan area sekitar ${AREA_CLASSIC} dan listrik ${LISTRIK_CLASSIC}, jadi ruang tamu atau carport yang sudah dikosongkan pun bisa dipakai.`,
    ],
    points: [
      {
        h: "Gratis transport",
        p: "Cinere dan Limo termasuk Kota Depok, jadi tidak ada biaya perjalanan.",
      },
      {
        h: "Pas untuk acara di rumah",
        p: `Booth berdiri di tenda halaman atau ruang tamu. Dari tuan rumah cukup ${MEJA_KURSI}.`,
      },
      {
        h: "Foto langsung di HP",
        p: "Setiap cetakan memuat QR ke galeri digital, jadi tamu yang pulang lebih dulu tetap bisa mengunduh fotonya.",
      },
    ],
    prints: [
      { src: "/images/g-bday1.jpg", alt: "Cetakan photobooth pesta sweet seventeen" },
      { src: "/images/g-wed7.jpg", alt: "Cetakan photobooth 2R resepsi pernikahan" },
      { src: "/images/g-wed4.jpg", alt: "Cetakan photobooth pernikahan format 4R" },
    ],
    faq: [
      {
        q: "Cinere masuk Depok atau Jakarta?",
        a: "Cinere dan Limo masuk Kota Depok. Untuk kami tidak ada bedanya: Depok, Jakarta Selatan, dan Tangerang Selatan semuanya bebas biaya transport.",
      },
      {
        q: "Bisa untuk ulang tahun anak di rumah?",
        a: `Bisa. Siapkan area sekitar ${AREA_CLASSIC}, ${MEJA_KURSI}, dan colokan listrik. Frame bisa dibuat mengikuti tema ulang tahunnya.`,
      },
      {
        q: "Kelurahan mana saja yang dilayani?",
        a: "Semuanya: Cinere, Gandul, Pangkalan Jati, dan Pangkalan Jati Baru di Kecamatan Cinere, serta Limo, Meruyung, Grogol, dan Krukut di Kecamatan Limo.",
      },
    ],
  },
  {
    slug: "cimanggis",
    parent: "depok",
    name: "Cimanggis & Tapos",
    title: "Sewa Photobooth Cimanggis & Tapos",
    description:
      "Sewa photobooth di Cimanggis, Tapos, dan Kelapa Dua, Depok, tanpa biaya transport. Cetak instan unlimited untuk resepsi di masjid dan gedung, wisuda sekolah, dan acara kantor.",
    h1Tail: "Cimanggis",
    cakupan: ["Cimanggis", "Tapos"],
    cakupanLabel: "Cimanggis & Tapos",
    lead: "Cimanggis dan Tapos adalah sisi timur Depok yang paling dekat dengan tol Jagorawi, jadi tim kami sampai lebih cepat daripada ke pusat kota Depok.",
    story: [
      "Agustus 2026 kami melayani resepsi di Masjid Al-Huda, Kelapa Dua: 116 lembar tercetak dalam dua jam. Resepsi di aula masjid adalah pola yang umum di Cimanggis dan Tapos, dan jadwal bongkar pasang kami sesuaikan dengan pengelola tempat sejak awal.",
      "Di luar resepsi, kawasan ini punya banyak sekolah, kampus, dan kantor di sepanjang Jalan Raya Bogor. Untuk wisuda dan acara kantor, satu booth melayani sekitar 200 orang dalam tiga jam; di atas itu kami sarankan dua titik supaya antrean tidak memanjang.",
    ],
    points: [
      {
        h: "Dekat jalur Jagorawi",
        p: "Cimanggis dan Tapos dekat tol Jagorawi, jadi tim cepat sampai. Transportnya gratis.",
      },
      {
        h: "Terbiasa resepsi di masjid",
        p: "Aula masjid sering jadi tempat resepsi di sini, dan aturan tempatnya kami ikuti tanpa perlu diingatkan.",
      },
      {
        h: "Kapasitas untuk wisuda",
        p: "Satu booth melayani sekitar 200 orang dalam tiga jam. Untuk peserta lebih banyak, kami siapkan dua titik.",
      },
    ],
    prints: [
      { src: "/images/g-grad2.jpg", alt: "Cetakan photobooth 4R wisuda madrasah" },
      { src: "/images/g-wed6.jpg", alt: "Hasil cetak photobooth 2R acara pernikahan" },
      { src: "/images/g-corp2.jpg", alt: "Cetakan photobooth 4R acara instansi" },
    ],
    faq: [
      {
        q: "Apakah Cimanggis dan Tapos kena biaya transport?",
        a: "Tidak. Keduanya masuk Kota Depok, dan seluruh Depok bebas biaya perjalanan.",
      },
      {
        q: "Bisa untuk resepsi di masjid?",
        a: "Bisa. Kami pernah melayani resepsi di Masjid Al-Huda, Kelapa Dua dengan 116 cetakan selama dua jam. Kabari aturan tempatnya supaya kami sesuaikan sejak awal.",
      },
      {
        q: "Cimanggis dekat Cibubur, apa bedanya?",
        a: "Tidak ada beda harga. Kawasan perumahan Cibubur yang menyeberang ke Jakarta Timur, Bekasi, dan Bogor kami bahas di halaman Sewa Photobooth Cibubur.",
      },
    ],
  },
  {
    slug: "sukmajaya",
    parent: "depok",
    name: "Sukmajaya & Cilodong",
    title: "Sewa Photobooth Sukmajaya & Cilodong",
    description:
      "Sewa photobooth di Sukmajaya, Cilodong, dan Depok II tanpa biaya transport. Cetak instan unlimited untuk resepsi di gedung serbaguna, aqiqah, khitanan, dan ulang tahun.",
    h1Tail: "Sukmajaya",
    cakupan: ["Sukmajaya", "Cilodong"],
    cakupanLabel: "Sukmajaya & Cilodong",
    lead: "Sukmajaya dan Cilodong adalah kawasan perumahan lama Depok, dengan gedung serbaguna, aula komplek, dan rumah warga yang jadi tempat pesta hampir setiap akhir pekan.",
    story: [
      "Kompleks Depok II dan Depok Timur di Sukmajaya, serta perumahan di Cilodong, sudah berdiri puluhan tahun. Acaranya kebanyakan acara keluarga: resepsi di gedung serbaguna, aqiqah, khitanan, dan ulang tahun di aula komplek.",
      "Cilodong juga punya kompleks militer dengan gedung pertemuannya sendiri. Untuk tempat dengan pemeriksaan di gerbang, kirimkan aturan masuknya sebelum hari H supaya data kru dan kendaraan kami siapkan dan tim tidak tertahan di pos.",
    ],
    points: [
      {
        h: "Gratis transport",
        p: "Sukmajaya dan Cilodong masuk Kota Depok, jadi tidak ada biaya perjalanan.",
      },
      {
        h: "Muat di aula komplek",
        p: `Booth cukup dengan area sekitar ${AREA_CLASSIC}, jadi aula RW dan gedung serbaguna berukuran sedang pun bisa dipakai.`,
      },
      {
        h: "Cocok untuk aqiqah & khitanan",
        p: "Frame bisa memuat nama anak dan tanggal acara, dan cetakannya langsung jadi kenang-kenangan untuk tamu.",
      },
    ],
    prints: [
      { src: "/images/g-bday2.jpg", alt: "Cetakan photobooth 4R pesta ulang tahun" },
      { src: "/images/g-strip2.jpg", alt: "Photostrip 2R pesta ulang tahun" },
      { src: "/images/g-wed1.jpg", alt: "Cetakan polaroid photobooth resepsi pernikahan" },
    ],
    faq: [
      {
        q: "Apakah Sukmajaya dan Cilodong kena biaya transport?",
        a: "Tidak, seluruh Kota Depok bebas biaya perjalanan.",
      },
      {
        q: "Bisa untuk aqiqah atau khitanan di rumah?",
        a: `Bisa. Siapkan ${MEJA_KURSI}, area sekitar ${AREA_CLASSIC}, dan listrik ${LISTRIK_CLASSIC}. Untuk acara rumahan, paket 2 jam biasanya sudah cukup.`,
      },
      {
        q: "Acara di kompleks militer Cilodong, apa yang perlu disiapkan?",
        a: "Kirimkan aturan masuk dari pengelola. Biasanya yang diminta adalah nama kru dan nomor kendaraan sebelum hari H, dan kami lengkapi sejak awal.",
      },
    ],
  },
  {
    slug: "bekasi-barat",
    parent: "bekasi",
    name: "Bekasi Barat",
    title: "Sewa Photobooth Bekasi Barat",
    description:
      "Sewa photobooth di Bekasi Barat, Bekasi Utara, Harapan Indah, dan Summarecon Bekasi tanpa biaya transport. Cetak instan unlimited untuk resepsi, ulang tahun, dan acara kantor.",
    h1Tail: "Bekasi Barat",
    cakupan: ["Bekasi Barat", "Bekasi Utara", "Medan Satria"],
    cakupanLabel: "Bekasi Barat & Utara",
    lead: "Bekasi Barat dan Utara adalah gerbang Bekasi dari arah Jakarta. Harapan Indah, Summarecon Bekasi, dan kawasan Kalimalang menyimpan banyak gedung pertemuan, hotel, dan restoran untuk resepsi.",
    story: [
      "Dari Jakarta Timur, Bekasi Barat cuma selangkah: Kranji, Kalimalang, dan Jakasampurna menyambung langsung dengan Duren Sawit dan Pondok Kopi. Di utara, Harapan Indah dan Summarecon Bekasi berkembang jadi kota mandiri dengan ballroom, restoran besar, dan clubhouse yang ramai oleh resepsi dan ulang tahun.",
      "Kami berangkat dari Bogor lewat tol lingkar luar, dengan margin waktu untuk ruas Bekasi yang padat menjelang akhir pekan. Booth tetap siap satu jam sebelum acara, dan transportnya gratis seperti seluruh Bekasi.",
    ],
    points: [
      {
        h: "Gratis transport",
        p: "Bekasi Barat, Bekasi Utara, dan Medan Satria tidak dikenai biaya perjalanan.",
      },
      {
        h: "Pas untuk clubhouse kota mandiri",
        p: "Clubhouse dan ballroom di Harapan Indah atau Summarecon Bekasi biasanya punya aturan vendor sendiri, dan kami mengikutinya sejak awal.",
      },
      {
        h: "Rombongan tidak menunggu lama",
        p: "Cetakan keluar sekitar 10 detik per lembar, jadi rombongan keluarga besar langsung bergantian tanpa antre panjang.",
      },
    ],
    prints: [
      { src: "/images/g-wed9.jpg", alt: "Cetakan photobooth pernikahan: lima tamu muda berpose di depan dekorasi bunga biru dan putih" },
      { src: "/images/g-bday4.jpg", alt: "Photo strip 2R pesta sweet seventeen" },
      { src: "/images/g-corp5.jpg", alt: "Cetakan photobooth 4R acara perusahaan" },
    ],
    faq: [
      {
        q: "Apakah Bekasi Barat kena biaya transport?",
        a: "Tidak. Bekasi Barat, Bekasi Utara, dan Medan Satria termasuk Kota Bekasi, dan seluruh Bekasi bebas biaya perjalanan.",
      },
      {
        q: "Harapan Indah sebagian masuk Kabupaten Bekasi. Tetap dilayani?",
        a: "Tetap. Sisi Harapan Indah di Medan Satria maupun di Tarumajaya kami datangi dengan paket dan harga yang sama.",
      },
      {
        q: "Bisa untuk acara di clubhouse perumahan?",
        a: `Bisa. Kami butuh area sekitar ${AREA_CLASSIC}, ${MEJA_KURSI}, dan satu sumber listrik.`,
      },
    ],
  },
  {
    slug: "bekasi-timur",
    parent: "bekasi",
    name: "Bekasi Timur",
    title: "Sewa Photobooth Bekasi Timur & Selatan",
    description:
      "Sewa photobooth di Bekasi Timur, Bekasi Selatan, Rawalumbu, dan Mustika Jaya tanpa biaya transport. Cetak instan unlimited untuk resepsi gedung, wisuda, ulang tahun, dan gathering kantor.",
    h1Tail: "Bekasi Timur",
    cakupan: ["Bekasi Timur", "Bekasi Selatan", "Rawalumbu", "Mustika Jaya", "Bantargebang"],
    cakupanLabel: "Bekasi Timur & Selatan",
    lead: "Pusat keramaian Kota Bekasi ada di sini: kawasan Galaxy, Jalan Ahmad Yani, sampai Rawalumbu. Gedung pertemuan dan restorannya jarang kosong di akhir pekan.",
    story: [
      "Bekasi Selatan dan Bekasi Timur adalah jantung Kota Bekasi, dengan pusat perbelanjaan, hotel, dan gedung pemerintahan di sekitar Jalan Ahmad Yani. Di Rawalumbu dan Mustika Jaya, acaranya lebih banyak di perumahan: ulang tahun, arisan, dan resepsi di gedung serbaguna komplek.",
      "Untuk wisuda sekolah dan gathering kantor, satu booth melayani sekitar 200 orang dalam tiga jam. Kalau pesertanya lebih banyak dan datang serentak, kami siapkan dua titik booth supaya antrean tidak memanjang sampai ke pintu.",
    ],
    points: [
      {
        h: "Gratis transport",
        p: "Bekasi Timur sampai Bantargebang termasuk area bebas biaya perjalanan.",
      },
      {
        h: "Dua titik untuk acara besar",
        p: "Wisuda dan gathering dengan ratusan peserta bisa dilayani dua booth sekaligus.",
      },
      {
        h: "Satu galeri untuk semua tamu",
        p: "Semua file foto masuk satu galeri digital yang bisa dibagikan tuan rumah ke tamu setelah acara.",
      },
    ],
    prints: [
      { src: "/images/g-grad1.jpg", alt: "Cetakan photobooth 4R wisuda sekolah" },
      { src: "/images/g-wed7.jpg", alt: "Cetakan photobooth 2R resepsi pernikahan" },
      { src: "/images/g-corp4.jpg", alt: "Cetakan photobooth malam penghargaan" },
    ],
    faq: [
      {
        q: "Apakah Bekasi Timur dan Bekasi Selatan kena biaya transport?",
        a: "Tidak, seluruh Kota Bekasi bebas biaya perjalanan, termasuk Rawalumbu, Mustika Jaya, dan Bantargebang.",
      },
      {
        q: "Berapa booth untuk wisuda 400 siswa?",
        a: "Kami sarankan dua titik. Satu booth melayani sekitar 200 orang dalam tiga jam, jadi 400 siswa yang berfoto di jam yang sama perlu dua titik supaya antrean tetap nyaman.",
      },
      {
        q: "Bisa untuk resepsi di gedung serbaguna komplek?",
        a: `Bisa. Booth hanya butuh area sekitar ${AREA_CLASSIC} dan listrik ${LISTRIK_CLASSIC}.`,
      },
    ],
  },
  {
    slug: "jatiasih",
    parent: "bekasi",
    name: "Jatiasih & Jatisampurna",
    title: "Sewa Photobooth Jatiasih & Jatisampurna",
    description:
      "Sewa photobooth di Jatiasih, Jatisampurna, dan Kranggan tanpa biaya transport. Cetak instan unlimited untuk resepsi, acara gereja dan komunitas, ulang tahun, dan reuni.",
    h1Tail: "Jatiasih",
    cakupan: ["Jatiasih", "Jatisampurna"],
    cakupanLabel: "Jatiasih & Jatisampurna",
    lead: "Jatiasih dan Jatisampurna adalah sisi selatan Kota Bekasi yang menyambung ke Cibubur. Dari Bogor, ini bagian Bekasi yang paling cepat kami capai.",
    story: [
      "Lewat Jagorawi dan Cibubur, Jatisampurna hanya selemparan dari jalur kami, dan Jatiasih punya gerbang tol sendiri di lingkar luar. Kawasan perumahan seperti Kranggan dan Jatiluhur ramai oleh acara keluarga, sementara gereja dan aula komunitas sering mengadakan perayaan besar.",
      "Acara komunitas seperti perayaan Natal gereja, halalbihalal warga, dan reuni sekolah cocok dengan cetak unlimited: semua anggota pulang membawa lembarannya sendiri, dan frame bisa memuat nama komunitas serta tanggal acaranya.",
    ],
    points: [
      {
        h: "Bekasi terdekat dari Bogor",
        p: "Jatisampurna dan Jatiasih dekat jalur Jagorawi dan tol lingkar luar, jadi tim cepat sampai. Transportnya gratis.",
      },
      {
        h: "Pas untuk acara komunitas",
        p: "Natal gereja, halalbihalal, dan reuni dengan ratusan anggota terlayani cetak unlimited tanpa batas lembar.",
      },
      {
        h: "Perbatasan tetap satu harga",
        p: "Venue yang menyeberang ke Cibubur atau Gunung Putri kami layani dengan harga yang sama.",
      },
    ],
    prints: [
      { src: "/images/g-strip1.jpg", alt: "Photo strip acara reuni dengan frame custom" },
      { src: "/images/g-wed5.jpg", alt: "Cetakan photobooth pernikahan format 4R" },
      { src: "/images/g-bday3.jpg", alt: "Photo strip 2R acara ulang tahun" },
    ],
    faq: [
      {
        q: "Apakah Jatiasih dan Jatisampurna kena biaya transport?",
        a: "Tidak. Keduanya masuk Kota Bekasi, dan seluruh Bekasi bebas biaya perjalanan.",
      },
      {
        q: "Bisa untuk perayaan Natal di gereja?",
        a: "Bisa. Frame bisa memuat nama gereja atau komunitas dan tanggal acara, dan untuk jemaat yang banyak kami bantu hitung durasi serta jumlah booth.",
      },
      {
        q: "Venue saya di Kranggan, masuk Bekasi atau Bogor?",
        a: "Kranggan masuk Jatisampurna, Kota Bekasi. Apa pun wilayah administrasinya, harganya sama karena Bekasi dan Bogor sama-sama bebas biaya transport.",
      },
    ],
  },
  {
    slug: "pondok-gede",
    parent: "bekasi",
    name: "Pondok Gede",
    title: "Sewa Photobooth Pondok Gede",
    description:
      "Sewa photobooth di Pondok Gede, Jatiwaringin, Jatibening, dan Pondok Melati tanpa biaya transport. Cetak instan unlimited untuk resepsi di gedung dan masjid, ulang tahun, dan wisuda sekolah.",
    h1Tail: "Pondok Gede",
    cakupan: ["Pondok Gede", "Pondok Melati"],
    cakupanLabel: "Pondok Gede & Pondok Melati",
    lead: "Pondok Gede menempel dengan Jakarta Timur di sisi Halim dan Taman Mini. Jalannya padat, gedung resepsinya banyak, dan tamunya datang dari dua kota sekaligus.",
    story: [
      "Jatiwaringin, Jaticempaka, Jatibening, dan Jatimakmur adalah kawasan padat dengan gedung pertemuan, masjid besar, dan sekolah swasta yang ramai acara. Pondok Melati di selatannya lebih banyak diisi perumahan dengan aula komplek.",
      "Karena wilayah ini bersambung dengan Jakarta Timur, tamu sering datang dari dua kota dan ramai di jam yang sama. Satu lembar cetakan keluar sekitar 10 detik, dan semua file masuk galeri digital untuk dibagikan setelah acara.",
    ],
    points: [
      {
        h: "Gratis transport",
        p: "Pondok Gede dan Pondok Melati masuk Kota Bekasi, bebas biaya perjalanan.",
      },
      {
        h: "Cepat lewat tol",
        p: "Kami datang lewat tol lingkar luar dan keluar di Jatiwaringin, jadi kawasan ini cepat dicapai dari Bogor.",
      },
      {
        h: "Resepsi di masjid & gedung",
        p: "Aula masjid dan gedung pertemuan sudah biasa kami tangani, termasuk jam bongkar yang ditentukan pengelola.",
      },
    ],
    prints: [
      { src: "/images/g-wed4.jpg", alt: "Cetakan photobooth pernikahan format 4R" },
      { src: "/images/g-strip2.jpg", alt: "Photostrip 2R pesta ulang tahun" },
      { src: "/images/g-wed2.jpg", alt: "Cetakan polaroid photobooth resepsi pernikahan" },
    ],
    faq: [
      {
        q: "Apakah Pondok Gede kena biaya transport?",
        a: "Tidak. Pondok Gede, Jatiwaringin, dan Pondok Melati termasuk Kota Bekasi, dan seluruh Bekasi bebas biaya perjalanan.",
      },
      {
        q: "Venue saya di perbatasan Jakarta Timur, ikut area mana?",
        a: "Tidak masalah. Jakarta Timur dan Bekasi sama-sama bebas biaya transport, jadi harganya sama.",
      },
      {
        q: "Bisa untuk wisuda sekolah?",
        a: "Bisa. Satu booth melayani sekitar 200 siswa dalam tiga jam. Untuk angkatan yang lebih besar, kami siapkan dua titik.",
      },
    ],
  },
  {
    slug: "tambun-cibitung",
    parent: "bekasi",
    name: "Tambun & Cibitung",
    title: "Sewa Photobooth Tambun & Cibitung",
    description:
      "Sewa photobooth di Tambun, Cibitung, Grand Wisata, sampai Bekasi utara tanpa biaya transport. Pernah di Artotel Grand Wisata. Cetak instan unlimited untuk resepsi, gathering, dan acara pabrik.",
    h1Tail: "Tambun",
    cakupan: ["Tambun Selatan", "Tambun Utara", "Cibitung", "Babelan", "Tarumajaya", "Tambelang", "Sukawangi", "Sukakarya", "Cabangbungin", "Muaragembong"],
    cakupanLabel: "Tambun, Cibitung & Bekasi utara",
    lead: "Tambun dan Cibitung adalah kawasan perumahan besar dan pabrik di antara Kota Bekasi dan Cikarang. Acaranya bergantian antara resepsi keluarga dan acara karyawan.",
    story: [
      "Awal Desember 2026 kami melayani acara di Artotel Grand Wisata, Tambun Selatan: 116 lembar tercetak dalam dua jam. Grand Wisata dan perumahan besar lain di Tambun menyimpan ballroom, clubhouse, dan gedung serbaguna yang ramai oleh resepsi dan ulang tahun.",
      "Di sekitar Cibitung ada kawasan industri seperti MM2100, dengan family day dan gathering karyawan yang pesertanya ratusan orang. Ke arah utara, Babelan, Tarumajaya, sampai Muaragembong lebih banyak acara keluarga di rumah dan gedung desa. Semuanya kami datangi dengan paket dan harga yang sama.",
    ],
    points: [
      {
        h: "Gratis sampai pesisir utara",
        p: "Dari Tambun sampai Muaragembong, seluruh Kabupaten Bekasi bebas biaya perjalanan.",
      },
      {
        h: "Terbiasa acara karyawan",
        p: "Izin masuk kawasan industri dan jadwal loading kami urus sebelum hari H, jadi booth siap sebelum karyawan pertama datang.",
      },
      {
        h: "Tanpa hitung lembar",
        p: "Acara dua jam di Artotel Grand Wisata menghasilkan 116 cetakan, tanpa biaya tambahan per lembar.",
      },
    ],
    prints: [
      { src: "/images/g-corp1.jpg", alt: "Photobooth corporate event dengan cetak 4R" },
      { src: "/images/g-strip3.jpg", alt: "Photo strip brand activation dengan frame custom" },
      { src: "/images/g-corp2.jpg", alt: "Cetakan photobooth 4R acara instansi" },
    ],
    faq: [
      {
        q: "Apakah Tambun dan Cibitung kena biaya transport?",
        a: "Tidak. Seluruh Kabupaten Bekasi, termasuk Babelan, Tarumajaya, dan Muaragembong, bebas biaya perjalanan.",
      },
      {
        q: "Pernah melayani acara di Grand Wisata?",
        a: "Pernah, di Artotel Grand Wisata pada Desember 2026 dengan 116 cetakan selama dua jam.",
      },
      {
        q: "Bisa untuk family day pabrik dengan ribuan karyawan?",
        a: "Bisa dengan beberapa titik booth. Hitungan kasarnya satu booth untuk sekitar 200 orang dalam tiga jam; sebutkan jumlah peserta dan rundown-nya, lalu kami susun jumlah titiknya.",
      },
    ],
  },
  {
    slug: "cikarang",
    parent: "bekasi",
    name: "Cikarang",
    title: "Sewa Photobooth Cikarang",
    description:
      "Sewa photobooth di Cikarang, Jababeka, Lippo Cikarang, dan Deltamas tanpa biaya transport. Pernah di Nuanza Hotel & Convention. Cetak instan unlimited untuk gathering, family day, dan resepsi.",
    h1Tail: "Cikarang",
    cakupan: ["Cikarang Utara", "Cikarang Selatan", "Cikarang Barat", "Cikarang Timur", "Cikarang Pusat", "Serang Baru", "Setu", "Cibarusah", "Bojongmangu", "Karangbahagia", "Kedungwaringin", "Pebayuran", "Sukatani"],
    cakupanLabel: "seluruh Cikarang & Bekasi timur",
    lead: "Cikarang adalah kota industri terbesar di Bekasi. Acaranya didominasi gathering, family day, dan acara akhir tahun perusahaan, dengan resepsi keluarga di sela-selanya.",
    story: [
      "September 2026 kami melayani gathering di Nuanza Hotel & Convention Cikarang: 218 lembar tercetak dalam dua jam. Kawasan Jababeka, Lippo Cikarang, dan Deltamas penuh hotel dan convention hall yang dipakai perusahaan untuk acara karyawan, dengan aturan vendor yang rapi: jadwal loading, izin kendaraan, dan jam bongkar yang ketat.",
      "Resepsi dan ulang tahun juga ramai di perumahan Cikarang, Setu, dan Serang Baru. Paketnya sama: cetak unlimited sekitar 10 detik per lembar, dua kru, frame custom, dan galeri digital untuk semua file.",
    ],
    points: [
      {
        h: "Gratis transport",
        p: "Semua kecamatan Cikarang sampai Cibarusah dan Pebayuran bebas biaya perjalanan.",
      },
      {
        h: "Kapasitas untuk acara karyawan",
        p: "Untuk peserta di atas 200 orang yang berfoto serentak, kami siapkan dua titik booth.",
      },
      {
        h: "Dokumen vendor siap",
        p: "Penawaran, invoice, dan data kru untuk izin kawasan kami kirim sebelum hari H.",
      },
    ],
    prints: [
      { src: "/images/g-corp5.jpg", alt: "Cetakan photobooth 4R acara perusahaan" },
      { src: "/images/g-corp6.jpg", alt: "Photo strip acara tahun baru hotel" },
      { src: "/images/g-wed5.jpg", alt: "Cetakan photobooth wedding format 4R" },
    ],
    faq: [
      {
        q: "Apakah Cikarang kena biaya transport?",
        a: "Tidak. Cikarang masuk Kabupaten Bekasi, dan seluruh Bekasi bebas biaya perjalanan.",
      },
      {
        q: "Pernah melayani acara di Cikarang?",
        a: "Pernah, salah satunya gathering di Nuanza Hotel & Convention Cikarang pada September 2026: 218 cetakan dalam dua jam.",
      },
      {
        q: "Bisa masuk kawasan industri Jababeka atau Deltamas?",
        a: "Bisa. Kirim ketentuan izin masuk dari pengelola kawasan atau HRD, lalu kami lengkapi data kru dan kendaraan sebelum hari H.",
      },
    ],
  },
  // ── 17 Des 2026: sub-area Tangerang Raya (Rama: "selengkap Bogor"). Tujuh
  //    halaman menutup 49 kecamatan: Kota Tangerang 13, Tangsel 7, Kabupaten 29.
  {
    slug: "bsd-serpong",
    parent: "tangerang",
    name: "BSD & Serpong",
    title: "Sewa Photobooth BSD & Serpong",
    description:
      "Sewa photobooth di BSD City, Serpong, Pagedangan, dan Cisauk tanpa biaya transport. Cetak instan unlimited untuk resepsi ballroom, pameran, brand activation, dan acara kantor.",
    h1Tail: "BSD",
    cakupan: ["Serpong", "Serpong Utara", "Setu", "Pagedangan", "Cisauk"],
    cakupanLabel: "BSD & Serpong",
    lead: "BSD City dan Serpong punya pusat konvensi, ballroom hotel, dan perkantoran besar dalam satu kawasan. Acaranya sering berskala besar, dan tamunya datang serentak.",
    story: [
      "Kawasan BSD membentang dari Serpong di Tangerang Selatan sampai Pagedangan dan Cisauk di Kabupaten Tangerang. Di sini ada pusat konvensi seperti ICE BSD, hotel, kampus, dan perkantoran yang ramai oleh pameran, peluncuran produk, gathering, sampai resepsi di ballroom.",
      "Untuk pameran dan brand activation, 360° spin booth sering lebih efektif karena videonya langsung dibagikan pengunjung ke media sosial. Untuk resepsi dan acara kantor, photobooth cetak tetap jadi pilihan: satu lembar sekitar 10 detik, dan satu booth melayani sekitar 200 orang dalam tiga jam.",
    ],
    points: [
      {
        h: "Gratis transport",
        p: "BSD, Serpong, Pagedangan, dan Cisauk masuk Tangerang Raya, jadi tidak ada biaya perjalanan.",
      },
      {
        h: "Muat di stand pameran",
        p: `Photobooth butuh area sekitar ${AREA_CLASSIC}, 360° spin booth sekitar ${AREA_SPIN}. Keduanya cukup dengan satu sumber listrik.`,
      },
      {
        h: "Pilihan 360° untuk aktivasi",
        p: "Video 360° spin booth siap dibagikan pengunjung ke media sosial, cocok untuk aktivasi yang mengejar unggahan.",
      },
    ],
    prints: [
      { src: "/images/g-strip3.jpg", alt: "Photo strip brand activation dengan frame custom" },
      { src: "/images/g-corp1.jpg", alt: "Photobooth corporate event dengan cetak 4R" },
      { src: "/images/g-wed1.jpg", alt: "Cetakan polaroid photobooth resepsi pernikahan" },
    ],
    faq: [
      {
        q: "Apakah BSD kena biaya transport?",
        a: "Tidak. BSD City, Serpong, Pagedangan, dan Cisauk termasuk area transport gratis kami se-Jabodetabek.",
      },
      {
        q: "Bisa untuk pameran di convention center?",
        a: `Bisa. Sebutkan ukuran stand dan aturan listrik dari pengelola. Photobooth butuh area sekitar ${AREA_CLASSIC} dan listrik ${LISTRIK_CLASSIC}; 360° spin booth butuh area sekitar ${AREA_SPIN}.`,
      },
      {
        q: "Photobooth cetak atau 360° untuk brand activation?",
        a: "Kalau tujuannya unggahan di media sosial, pilih 360° spin booth. Kalau pengunjung perlu membawa pulang sesuatu dengan logo brand, pilih photobooth cetak dengan frame custom.",
      },
    ],
  },
  {
    slug: "gading-serpong",
    parent: "tangerang",
    name: "Gading Serpong",
    title: "Sewa Photobooth Gading Serpong & Lippo Karawaci",
    description:
      "Sewa photobooth di Gading Serpong, Lippo Village Karawaci, Curug, dan Legok tanpa biaya transport. Cetak instan unlimited untuk resepsi, sweet seventeen, wisuda, dan acara komunitas.",
    h1Tail: "Gading Serpong",
    cakupan: ["Kelapa Dua", "Curug", "Legok"],
    cakupanLabel: "Gading Serpong & sekitarnya",
    lead: "Gading Serpong dan Lippo Village adalah kota mandiri yang padat sekolah, kampus, dan clubhouse. Acara keluarga dan sekolah di sini jalan hampir tiap akhir pekan.",
    story: [
      "Kecamatan Kelapa Dua menampung Gading Serpong dan Lippo Village, dengan sekolah swasta, kampus, rumah sakit, dan mal yang berdempetan. Clubhouse dan ballroom perumahan sering dipakai untuk ulang tahun, sweet seventeen, dan resepsi keluarga.",
      "Ke arah barat dan selatan, Curug dan Legok lebih banyak diisi perumahan baru dan gedung serbaguna. Untuk pesta yang tamunya remaja, photostrip 2R sering dipilih karena tiap teman bisa membawa pulang lembarnya sendiri.",
    ],
    points: [
      {
        h: "Gratis transport",
        p: "Gading Serpong, Lippo Village, Curug, dan Legok masuk Tangerang Raya, bebas biaya perjalanan.",
      },
      {
        h: "Pas untuk pesta remaja",
        p: "Sweet seventeen dan ulang tahun di clubhouse: frame mengikuti tema pesta, cetakan keluar sekitar 10 detik.",
      },
      {
        h: "Wisuda sekolah & kampus",
        p: "Satu booth untuk sekitar 200 orang dalam tiga jam. Angkatan yang lebih besar kami layani dengan dua titik.",
      },
    ],
    prints: [
      { src: "/images/g-bday1.jpg", alt: "Cetakan photobooth pesta sweet seventeen" },
      { src: "/images/g-bday4.jpg", alt: "Photo strip 2R pesta sweet seventeen" },
      { src: "/images/g-grad1.jpg", alt: "Cetakan photobooth 4R wisuda sekolah" },
    ],
    faq: [
      {
        q: "Apakah Gading Serpong kena biaya transport?",
        a: "Tidak. Gading Serpong dan Lippo Village ada di Kecamatan Kelapa Dua, Kabupaten Tangerang, dan termasuk area transport gratis kami.",
      },
      {
        q: "Bisa untuk sweet seventeen di clubhouse?",
        a: `Bisa. Kami butuh area sekitar ${AREA_CLASSIC} dan listrik ${LISTRIK_CLASSIC}. Frame bisa memuat nama, tanggal, dan tema pestanya.`,
      },
      {
        q: "Format cetak apa yang cocok untuk pesta remaja?",
        a: "Photostrip 2R cocok karena tiap teman bisa membawa lembar sendiri. Kalau mau foto rombongan yang lebih lega, pilih 4R.",
      },
    ],
  },
  {
    slug: "bintaro",
    parent: "tangerang",
    name: "Bintaro & Ciledug",
    title: "Sewa Photobooth Bintaro & Ciledug",
    description:
      "Sewa photobooth di Bintaro Jaya, Pondok Aren, Ciledug, dan Larangan tanpa biaya transport. Cetak instan unlimited untuk resepsi, ulang tahun, arisan, dan acara kantor.",
    h1Tail: "Bintaro",
    cakupan: ["Pondok Aren", "Ciledug", "Larangan", "Karang Tengah"],
    cakupanLabel: "Bintaro & Ciledug",
    lead: "Bintaro dan Ciledug ada di perbatasan Jakarta Selatan. Satu jalan bisa memisahkan dua provinsi, tapi untuk kami harganya sama.",
    story: [
      "Sektor-sektor Bintaro Jaya menyebar dari Pesanggrahan di Jakarta Selatan sampai Pondok Aren di Tangerang Selatan, sementara Ciledug, Larangan, dan Karang Tengah masuk Kota Tangerang. Kawasan ini penuh restoran keluarga, ballroom hotel kecil, dan gedung serbaguna yang dipakai untuk resepsi dan arisan besar.",
      "Jalan di sini padat di jam pulang kantor, jadi untuk acara sore dan malam tim berangkat dengan margin waktu tambahan. Booth tetap siap satu jam sebelum acara, dan semua file foto masuk galeri digital yang bisa dibagikan setelah acara.",
    ],
    points: [
      {
        h: "Lintas provinsi, satu harga",
        p: "Venue di sisi Jakarta Selatan maupun Tangerang sama-sama bebas biaya transport.",
      },
      {
        h: "Pas untuk restoran keluarga",
        p: `Booth cukup dengan area sekitar ${AREA_CLASSIC}, jadi ruang privat restoran pun bisa dipakai.`,
      },
      {
        h: "Datang sebelum macet",
        p: "Acara sore kami hitung dengan jam padat Ciledug dan Bintaro, jadi kru tidak datang terburu-buru.",
      },
    ],
    prints: [
      { src: "/images/g-wed8.jpg", alt: "Cetakan photobooth resepsi pernikahan format 4R" },
      { src: "/images/g-strip2.jpg", alt: "Photostrip 2R pesta ulang tahun" },
      { src: "/images/g-corp3.jpg", alt: "Cetakan photobooth 4R acara perusahaan" },
    ],
    faq: [
      {
        q: "Bintaro masuk Jakarta atau Tangerang?",
        a: "Sebagian sektor Bintaro masuk Jakarta Selatan, sebagian besar masuk Pondok Aren, Tangerang Selatan. Keduanya bebas biaya transport, jadi harganya sama.",
      },
      {
        q: "Apakah Ciledug kena biaya transport?",
        a: "Tidak. Ciledug, Larangan, dan Karang Tengah termasuk Kota Tangerang, area transport gratis kami.",
      },
      {
        q: "Bisa untuk arisan atau ulang tahun di restoran?",
        a: "Bisa. Kirim foto ruangannya supaya kami pilih titik booth yang tidak menghalangi meja tamu. Untuk acara restoran, paket 2 jam biasanya sudah cukup.",
      },
    ],
  },
  {
    slug: "ciputat-pamulang",
    parent: "tangerang",
    name: "Ciputat & Pamulang",
    title: "Sewa Photobooth Ciputat & Pamulang",
    description:
      "Sewa photobooth di Ciputat, Cirendeu, dan Pamulang tanpa biaya transport. Pernah di Bale Ayu Pendopo Cirendeu dan Bali House Pamulang. Cetak instan unlimited untuk resepsi dan wisuda.",
    h1Tail: "Ciputat",
    cakupan: ["Ciputat", "Ciputat Timur", "Pamulang"],
    cakupanLabel: "Ciputat & Pamulang",
    lead: "Ciputat dan Pamulang ramai oleh kampus dan venue resepsi bergaya pendopo. Wilayah ini juga bersebelahan dengan Depok dan Jakarta Selatan.",
    story: [
      "November 2026 kami melayani resepsi di Bale Ayu Pendopo, Cirendeu: 126 lembar photostrip 2R tercetak dalam tiga jam. September 2025 kami di Bali House Pamulang, juga untuk resepsi tiga jam. Venue pendopo umumnya semi-terbuka, jadi tim memilih titik booth yang beratap dan dekat sumber listrik.",
      "Ciputat juga kawasan kampus besar, dengan wisuda, pelepasan angkatan, dan seminar yang pesertanya ratusan orang. Satu booth melayani sekitar 200 orang dalam tiga jam; untuk angkatan yang lebih besar kami siapkan dua titik.",
    ],
    points: [
      {
        h: "Gratis transport",
        p: "Ciputat, Ciputat Timur, dan Pamulang masuk Tangerang Selatan, bebas biaya perjalanan.",
      },
      {
        h: "Terbiasa venue pendopo",
        p: "Booth berdiri di bawah atap dengan printer terlindung, seperti di Bale Ayu Pendopo dan Bali House Pamulang.",
      },
      {
        h: "Kapasitas untuk wisuda kampus",
        p: "Angkatan di atas 200 orang yang berfoto serentak kami layani dengan dua titik booth.",
      },
    ],
    prints: [
      { src: "/images/g-wed6.jpg", alt: "Hasil cetak photobooth 2R acara pernikahan" },
      { src: "/images/g-wed4.jpg", alt: "Cetakan photobooth pernikahan format 4R" },
      { src: "/images/g-grad2.jpg", alt: "Hasil photobooth acara wisuda" },
    ],
    faq: [
      {
        q: "Apakah Ciputat dan Pamulang kena biaya transport?",
        a: "Tidak. Ciputat, Cirendeu, dan Pamulang termasuk Tangerang Selatan, area transport gratis kami.",
      },
      {
        q: "Pernah melayani resepsi di Ciputat atau Pamulang?",
        a: "Pernah, di Bale Ayu Pendopo Cirendeu (November 2026, 126 cetakan dalam tiga jam) dan Bali House Pamulang (September 2025).",
      },
      {
        q: "Bisa untuk venue semi-terbuka?",
        a: `Bisa, selama booth berada di bawah atap dan ada listrik ${LISTRIK_CLASSIC}. Kabari kami kalau venue-nya terbuka supaya printer kami lindungi dari hujan.`,
      },
    ],
  },
  {
    slug: "kota-tangerang",
    parent: "tangerang",
    name: "Kota Tangerang",
    title: "Sewa Photobooth Kota Tangerang",
    description:
      "Sewa photobooth di Kota Tangerang: Cikokol, Karawaci, Cipondoh, sampai Benda dekat bandara, tanpa biaya transport. Pernah di Novotel Tangerang. Cetak instan unlimited untuk wedding dan acara pabrik.",
    h1Tail: "Kota Tangerang",
    cakupan: ["Tangerang", "Karawaci", "Cibodas", "Cipondoh", "Pinang", "Jatiuwung", "Periuk", "Neglasari", "Batuceper", "Benda"],
    lead: "Kota Tangerang adalah kota hotel, pabrik, dan pusat pemerintahan di tepi Cisadane. Acaranya bergantian antara resepsi ballroom dan acara karyawan kawasan industri.",
    story: [
      "Februari 2026 kami melayani resepsi di Novotel Tangerang dengan cetakan 4R selama lima jam. Hotel dan gedung pertemuan di sekitar Jalan Sudirman, Cikokol, dan Karawaci jadi tempat resepsi utama, sementara Cipondoh dan Pinang lebih banyak diisi perumahan dengan clubhouse dan aula komplek.",
      "Jatiuwung, Periuk, dan Cibodas adalah kawasan pabrik dengan acara karyawan yang pesertanya ratusan orang. Untuk acara seperti itu kami ikuti aturan izin masuk dan jadwal loading pabrik, dan menyiapkan dua titik booth kalau pesertanya berfoto serentak.",
    ],
    points: [
      {
        h: "Gratis transport",
        p: "Seluruh kecamatan Kota Tangerang, sampai Benda dan Neglasari dekat bandara, bebas biaya perjalanan.",
      },
      {
        h: "Resepsi hotel durasi panjang",
        p: "Resepsi lima jam di Novotel Tangerang kami layani dengan cetak unlimited 4R sepanjang acara.",
      },
      {
        h: "Siap untuk acara karyawan",
        p: "Data kru dan kendaraan untuk izin masuk kawasan industri kami kirim sebelum hari H.",
      },
    ],
    prints: [
      { src: "/images/g-wed5.jpg", alt: "Cetakan photobooth wedding format 4R" },
      { src: "/images/g-corp6.jpg", alt: "Photo strip acara tahun baru hotel" },
      { src: "/images/g-corp2.jpg", alt: "Cetakan photobooth 4R acara instansi" },
    ],
    faq: [
      {
        q: "Apakah Kota Tangerang kena biaya transport?",
        a: "Tidak. Seluruh Kota Tangerang termasuk area transport gratis kami se-Jabodetabek.",
      },
      {
        q: "Pernah melayani acara di Kota Tangerang?",
        a: "Pernah, salah satunya resepsi di Novotel Tangerang pada Februari 2026 dengan cetakan 4R selama lima jam.",
      },
      {
        q: "Ciledug ikut Kota Tangerang?",
        a: "Ikut, bersama Larangan dan Karang Tengah. Ketiganya kami bahas di halaman Sewa Photobooth Bintaro & Ciledug, dengan harga yang sama.",
      },
    ],
  },
  {
    slug: "cikupa-balaraja",
    parent: "tangerang",
    name: "Cikupa & Balaraja",
    title: "Sewa Photobooth Cikupa, Balaraja & Tigaraksa",
    description:
      "Sewa photobooth di Cikupa, Citra Raya, Balaraja, Pasar Kemis, dan Tigaraksa tanpa biaya transport. Cetak instan unlimited untuk resepsi, family day pabrik, dan acara instansi Kabupaten Tangerang.",
    h1Tail: "Cikupa",
    cakupan: ["Cikupa", "Panongan", "Balaraja", "Tigaraksa", "Pasar Kemis", "Jambe", "Cisoka", "Solear", "Jayanti", "Sindang Jaya", "Rajeg", "Sukamulya", "Kresek", "Gunung Kaler", "Mekar Baru", "Kronjo"],
    cakupanLabel: "Cikupa, Balaraja & Tangerang barat",
    lead: "Tangerang barat adalah wilayah pabrik besar dan perumahan baru, dengan pusat pemerintahan Kabupaten Tangerang di Tigaraksa. Jaraknya paling jauh dari Bogor, tapi transportnya tetap gratis.",
    story: [
      "Cikupa, Balaraja, dan Pasar Kemis dipenuhi kawasan industri di sepanjang tol Jakarta–Merak, dengan family day dan acara akhir tahun karyawan yang pesertanya bisa ratusan sampai ribuan orang. Di Tigaraksa ada pusat pemerintahan Kabupaten Tangerang yang rutin mengadakan acara dinas.",
      "Perumahan seperti Citra Raya di Cikupa dan Panongan ramai oleh resepsi dan ulang tahun di clubhouse. Ke arah utara dan barat, Rajeg, Kresek, sampai Kronjo lebih banyak acara keluarga di rumah dan gedung desa. Karena ini area terjauh kami di Tangerang, tim berangkat lebih pagi supaya booth siap satu jam sebelum acara.",
    ],
    points: [
      {
        h: "Gratis sampai ujung barat",
        p: "Dari Cikupa sampai Kronjo dan Gunung Kaler, seluruh Kabupaten Tangerang bebas biaya perjalanan.",
      },
      {
        h: "Siap untuk family day pabrik",
        p: "Untuk ribuan karyawan kami susun beberapa titik booth, hitungannya satu booth untuk sekitar 200 orang dalam tiga jam.",
      },
      {
        h: "Dokumen untuk instansi",
        p: "Penawaran dan invoice untuk acara dinas atau perusahaan kami siapkan sejak awal.",
      },
    ],
    prints: [
      { src: "/images/g-corp5.jpg", alt: "Cetakan photobooth 4R acara perusahaan" },
      { src: "/images/g-corp7.jpg", alt: "Photo strip 2R acara festival" },
      { src: "/images/g-corp4.jpg", alt: "Cetakan photobooth malam penghargaan" },
    ],
    faq: [
      {
        q: "Apakah Balaraja dan Tigaraksa kena biaya transport?",
        a: "Tidak. Seluruh Kabupaten Tangerang, termasuk Balaraja, Tigaraksa, dan Kronjo, bebas biaya perjalanan.",
      },
      {
        q: "Bisa untuk family day pabrik dengan ribuan karyawan?",
        a: "Bisa dengan beberapa titik booth. Sebutkan jumlah peserta dan rundown-nya, lalu kami hitung jumlah titik dan durasinya.",
      },
      {
        q: "Jam berapa tim datang untuk acara di Tangerang barat?",
        a: "Tetap paling lambat satu jam sebelum acara. Untuk wilayah ini tim berangkat lebih pagi karena jaraknya paling jauh dari basis kami.",
      },
    ],
  },
  {
    slug: "pik-2",
    parent: "tangerang",
    name: "PIK 2 & Tangerang Utara",
    title: "Sewa Photobooth PIK 2 & Tangerang Utara",
    description:
      "Sewa photobooth PIK 2, Kosambi, Teluknaga, dan Tangerang utara tanpa biaya transport. Untuk grand opening ruko, pameran di NICE, wedding, dan acara tepi laut.",
    h1Tail: "PIK 2",
    cakupan: ["Kosambi", "Teluknaga", "Pakuhaji", "Sepatan", "Sepatan Timur", "Mauk", "Kemiri", "Sukadiri"],
    cakupanLabel: "PIK 2 & Tangerang utara",
    lead: "PIK 2 tumbuh cepat di pesisir Kosambi dan Teluknaga: ruko dan toko yang terus dibuka, pusat konvensi dan pameran NICE, restoran, dan venue tepi laut. Di sekelilingnya, Tangerang utara masih didominasi acara keluarga di rumah.",
    story: [
      `Banyak acara di PIK 2 adalah pembukaan usaha: grand opening ruko, toko, kantor cabang, dan restoran. Kalau ada ruang sekitar ${AREA_CLASSIC}, booth dan backdrop berdiri di depan toko. Kalau tempatnya sempit atau berada di dalam mal, Mingle Photobooth lebih pas: fotografer keliling memotret pengunjung, dan cetakannya diambil di meja cetak. Untuk pameran di NICE, frame dan cetakan bisa memakai logo brand di stan.`,
      `Di luar PIK 2, Sepatan, Mauk, sampai Kemiri lebih banyak mengadakan resepsi di rumah dengan tenda halaman. Booth kami cukup dengan area sekitar ${AREA_CLASSIC}, ${MEJA_KURSI}, dan satu sumber listrik.`,
    ],
    points: [
      {
        h: "Gratis transport",
        p: "PIK 2, Kosambi, Teluknaga, sampai Mauk dan Kemiri bebas biaya perjalanan.",
      },
      {
        h: "Grand opening & pameran",
        p: "Photobooth untuk area depan toko, Mingle untuk ruang sempit dan mal. Frame memakai logo dan nama brand, atau aksara 开业大吉.",
      },
      {
        h: "Siap untuk venue tepi laut",
        p: `Booth berdiri di bawah atap atau tenda dengan listrik ${LISTRIK_CLASSIC}, dan printer kami lindungi dari angin laut.`,
      },
    ],
    prints: [
      { src: "/images/g-wed9.jpg", alt: "Cetakan photobooth pernikahan: lima tamu muda berpose di depan dekorasi bunga biru dan putih" },
      { src: "/images/g-strip1.jpg", alt: "Photo strip acara reuni dengan frame custom" },
      { src: "/images/g-wed2.jpg", alt: "Cetakan polaroid photobooth resepsi pernikahan" },
    ],
    faq: [
      {
        q: "PIK 2 masuk Jakarta atau Tangerang?",
        a: "PIK 2 sebagian besar masuk Kabupaten Tangerang (Kosambi, Teluknaga, Pakuhaji), sedangkan PIK 1 masuk Jakarta Utara. Keduanya bebas biaya transport.",
      },
      {
        q: "Apakah Mauk dan Sepatan kena biaya transport?",
        a: "Tidak. Seluruh Kabupaten Tangerang, termasuk Tangerang utara, bebas biaya perjalanan.",
      },
      {
        q: "Bisa untuk acara malam di tepi laut?",
        a: "Bisa, asal ada atap atau tenda di atas booth. Beri tahu kami sejak awal supaya tim membawa penutup tambahan untuk printer.",
      },
      {
        q: "Photobooth atau Mingle untuk grand opening ruko?",
        a: `Photobooth kalau ada ruang sekitar ${AREA_CLASSIC} di depan atau di dalam toko; Unlimited Photobooth mulai ${fmtIDR(fromPrice(PACKAGES.find((p) => p.id === "unlimited")!))} untuk 2 jam. Mingle Photobooth kalau tempatnya sempit atau di dalam mal, mulai ${fmtIDR(fromPrice(PACKAGES.find((p) => p.id === "mingle")!))} untuk 2 jam. Keduanya cetak unlimited.`,
      },
      {
        q: "Bisa untuk stan pameran di NICE PIK 2?",
        a: `Bisa. Kabari ukuran stan dan jam loading dari penyelenggara. Photobooth butuh area sekitar ${AREA_CLASSIC} dan listrik ${LISTRIK_CLASSIC}; kalau stan sempit, Mingle Photobooth cukup dengan satu meja cetak. Frame dan cetakan bisa memakai logo brand.`,
      },
    ],
    tetangga: ["jakarta-utara"],
  },
];

export function getArea(slug: string): Area | undefined {
  return AREAS.find((a) => a.slug === slug);
}
