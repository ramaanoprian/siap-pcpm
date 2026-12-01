import type { Soal } from './soal';

// Soal Kebanksentralan yang disusun dari bab Materi (src/data/materi.ts). Setiap fakta punya sumber
// resmi di bab terkait. Soal latihan buatan sendiri, bukan soal resmi PCPM. Jangan ganti `id`.

export const SOAL_MATERI: Soal[] = [
  // ---------------- Kelembagaan ----------------
  {
    id: 'bi-m01', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'Undang-undang yang dicabut ketika UU No. 23 Tahun 1999 tentang Bank Indonesia ditetapkan adalah ...',
    opsi: ['UU No. 7 Tahun 1992 tentang Perbankan', 'UU No. 13 Tahun 1968 tentang Bank Sentral', 'UU No. 24 Tahun 2004 tentang LPS', 'UU No. 3 Tahun 2004', 'UU No. 21 Tahun 2011 tentang OJK'], kunci: 1,
    bahas: 'UU 23/1999 (ditetapkan 17 Mei 1999) mencabut UU No. 13 Tahun 1968 tentang Bank Sentral. UU 3/2004 justru mengubah UU 23/1999.',
  },
  {
    id: 'bi-m02', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'Perubahan terakhir atas UU No. 23 Tahun 1999 tentang Bank Indonesia dilakukan melalui ...',
    opsi: ['UU No. 3 Tahun 2004', 'UU No. 6 Tahun 2009', 'Perppu No. 1 Tahun 2020', 'UU No. 4 Tahun 2023 (P2SK)', 'UU No. 9 Tahun 2016 (PPKSK)'], kunci: 3,
    bahas: 'Urutan perubahan: UU 3/2004, UU 6/2009 (penetapan Perppu 2/2008), Perppu 1/2020, lalu UU 4/2023 tentang Pengembangan dan Penguatan Sektor Keuangan.',
  },
  {
    id: 'bi-m03', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'Menurut Pasal 43 UU Bank Indonesia, Rapat Dewan Gubernur untuk menetapkan kebijakan umum di bidang moneter diadakan ...',
    opsi: ['Sekurang-kurangnya sekali seminggu', 'Sekurang-kurangnya sekali sebulan', 'Setiap triwulan', 'Setiap semester', 'Hanya bila diminta Presiden'], kunci: 1,
    bahas: 'RDG kebijakan moneter sekurang-kurangnya sebulan sekali. RDG mingguan dipakai untuk evaluasi pelaksanaan kebijakan.',
  },
  {
    id: 'bi-m04', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'Prinsip tata kelola Bank Indonesia yang disingkat IKKAT adalah ...',
    opsi: [
      'Integritas, Kompetensi, Kolaborasi, Akuntabilitas, Transparansi',
      'Independensi, Konsistensi, Koordinasi, Akuntabilitas, Transparansi',
      'Independensi, Kepatuhan, Kehati-hatian, Aksesibilitas, Tanggung jawab',
      'Inovasi, Konsistensi, Kredibilitas, Adaptif, Tangguh',
      'Integritas, Kemandirian, Kewajaran, Akuntabilitas, Tanggung jawab',
    ], kunci: 1,
    bahas: 'Tata kelola BI berpegang pada Independensi, Konsistensi, Koordinasi, Akuntabilitas, dan Transparansi (IKKAT).',
  },
  {
    id: 'bi-m05', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'Evaluasi pelaksanaan kebijakan moneter dan rencana kebijakan tahun berikutnya disampaikan BI secara tertulis kepada ...',
    opsi: ['Menteri Keuangan saja', 'Presiden dan DPR', 'Badan Pemeriksa Keuangan', 'OJK dan LPS', 'Mahkamah Konstitusi'], kunci: 1,
    bahas: 'Pasal 58 UU BI: disampaikan tertulis kepada Presiden dan DPR, serta diumumkan ke masyarakat melalui media massa.',
  },
  {
    id: 'bi-m06', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'Tugas Bank Indonesia menurut Pasal 8 UU No. 23 Tahun 1999 yang kini telah dialihkan ke lembaga lain adalah ...',
    opsi: [
      'Menetapkan dan melaksanakan kebijakan moneter',
      'Mengatur dan menjaga kelancaran sistem pembayaran',
      'Mengatur dan mengawasi bank',
      'Mengelola uang Rupiah',
      'Menetapkan suku bunga kebijakan',
    ], kunci: 2,
    bahas: 'Fungsi mengatur dan mengawasi bank beralih ke OJK pada 31 Desember 2013 berdasarkan UU No. 21 Tahun 2011.',
  },

  // ---------------- Moneter ----------------
  {
    id: 'bi-m07', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'BI-Rate adalah suku bunga kebijakan yang didasarkan pada transaksi ...',
    opsi: ['Repo tenor 1 bulan', 'Reverse repo tenor 7 hari', 'Deposit facility overnight', 'SBI tenor 1 tahun', 'Pinjaman antarbank 3 bulan'], kunci: 1,
    bahas: 'BI-Rate mengacu pada reverse repo tenor 7 hari. Sebelum 21 Desember 2023 namanya BI 7-Day Reverse Repo Rate (BI7DRR).',
  },
  {
    id: 'bi-m08', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'BI 7-Day Reverse Repo Rate pertama kali berlaku sebagai suku bunga kebijakan pada ...',
    opsi: ['1 Juli 2005', '19 Agustus 2016', '21 Desember 2023', '31 Desember 2013', '17 Agustus 2019'], kunci: 1,
    bahas: 'BI7DRR berlaku 19 Agustus 2016 dan pada 21 Desember 2023 berganti nama menjadi BI-Rate tanpa mengubah cara kerjanya.',
  },
  {
    id: 'bi-m09', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'Sasaran operasional kebijakan moneter Bank Indonesia saat ini adalah ...',
    opsi: ['Jumlah uang beredar (M2)', 'Base money', 'IndONIA', 'JIBOR 3 bulan', 'Cadangan devisa'], kunci: 2,
    bahas: 'Sasaran operasionalnya IndONIA (Indonesia Overnight Index Average), suku bunga pasar uang antarbank overnight.',
  },
  {
    id: 'bi-m10', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'Sasaran inflasi Indonesia untuk tahun 2024 sampai 2026 adalah ...',
    opsi: ['3±1%', '2,5±1%', '3,5±1%', '4±1%', '2±0,5%'], kunci: 1,
    bahas: 'Sasaran inflasi 2024, 2025, dan 2026 adalah 2,5±1%, sesuai data target inflasi di bi.go.id.',
  },
  {
    id: 'bi-m11', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'Berikut ini termasuk elemen Flexible ITF, KECUALI ...',
    opsi: [
      'Integrasi kebijakan moneter dan makroprudensial',
      'Peran kebijakan nilai tukar dan arus modal',
      'Koordinasi kebijakan dengan Pemerintah',
      'Penetapan APBN oleh Bank Indonesia',
      'Penguatan strategi komunikasi kebijakan',
    ], kunci: 3,
    bahas: 'APBN disusun Pemerintah dan disetujui DPR. Elemen Flexible ITF: penargetan inflasi, integrasi moneter-makroprudensial, nilai tukar dan arus modal, koordinasi dengan Pemerintah, dan komunikasi.',
  },
  {
    id: 'bi-m12', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'Ketika BI-Rate naik, rupiah cenderung menguat karena selisih suku bunga menarik modal asing masuk. Jalur transmisi ini disebut jalur ...',
    opsi: ['Suku bunga', 'Nilai tukar', 'Harga aset', 'Ekspektasi', 'Kredit'], kunci: 1,
    bahas: 'Jalur nilai tukar: selisih suku bunga dalam dan luar negeri memengaruhi arus modal, lalu nilai tukar, lalu harga barang impor.',
  },
  {
    id: 'bi-m13', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'Strategi 4K dalam pengendalian inflasi oleh TPIP dan TPID terdiri atas ...',
    opsi: [
      'Keterjangkauan harga, Ketersediaan pasokan, Kelancaran distribusi, Komunikasi efektif',
      'Kebijakan, Koordinasi, Kolaborasi, Komunikasi',
      'Konsumsi, Kredit, Kurs, Kepercayaan',
      'Ketahanan pangan, Kestabilan harga, Kelancaran pembayaran, Kepatuhan',
      'Kuantitas, Kualitas, Kontinuitas, Kompetisi',
    ], kunci: 0,
    bahas: 'Strategi 4K: Keterjangkauan harga, Ketersediaan pasokan, Kelancaran distribusi, dan Komunikasi efektif (Perpres No. 23 Tahun 2017).',
  },

  // ---------------- Makroprudensial & SSK ----------------
  {
    id: 'bi-m14', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Tambahan modal yang berfungsi sebagai penyangga untuk mengantisipasi kerugian apabila terjadi pertumbuhan kredit berlebihan disebut ...',
    opsi: ['Capital Conservation Buffer', 'Countercyclical Capital Buffer (CCyB)', 'Giro Wajib Minimum', 'Posisi Devisa Neto', 'Rasio Intermediasi Makroprudensial'], kunci: 1,
    bahas: 'CCyB adalah penyangga modal kontrasiklis: ditambah saat kredit tumbuh berlebihan agar bank siap menyerap kerugian ketika siklus berbalik.',
  },
  {
    id: 'bi-m15', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Rasio antara nilai kredit yang diberikan bank terhadap nilai agunan properti pada saat pemberian kredit disebut ...',
    opsi: ['Loan to Deposit Ratio (LDR)', 'Loan to Value (LTV)', 'Capital Adequacy Ratio (CAR)', 'Net Interest Margin (NIM)', 'Non Performing Loan (NPL)'], kunci: 1,
    bahas: 'LTV (untuk syariah: FTV) membandingkan nilai kredit dengan nilai agunan properti. Ini instrumen makroprudensial BI.',
  },
  {
    id: 'bi-m16', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Instrumen makroprudensial BI yang mendorong pembiayaan kepada UMKM dan perorangan berpenghasilan rendah adalah ...',
    opsi: ['RPIM', 'PDN', 'RPLN', 'PLM', 'CCyB'], kunci: 0,
    bahas: 'Rasio Pembiayaan Inklusif Makroprudensial (RPIM) mendorong pembiayaan inklusif untuk UMKM, korporasi UMKM, dan perorangan berpenghasilan rendah.',
  },
  {
    id: 'bi-m17', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Cadangan likuiditas minimum dalam Rupiah yang wajib dipelihara bank dalam bentuk surat berharga untuk tujuan makroprudensial disebut ...',
    opsi: ['Giro Wajib Minimum', 'Penyangga Likuiditas Makroprudensial (PLM)', 'Kebijakan Insentif Likuiditas Makroprudensial (KLM)', 'Pinjaman Likuiditas Jangka Pendek (PLJP)', 'Rasio Pendanaan Luar Negeri Bank'], kunci: 1,
    bahas: 'PLM adalah cadangan likuiditas minimum dalam Rupiah berupa surat berharga. KLM justru insentif likuiditas untuk mendorong kredit ke sektor prioritas.',
  },
  {
    id: 'bi-m18', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Instrumen makroprudensial untuk mengendalikan risiko nilai tukar dan mengatasi currency mismatch yang berlebihan adalah ...',
    opsi: ['Posisi Devisa Neto (PDN)', 'Loan to Value', 'Rasio Pembiayaan Inklusif Makroprudensial', 'Countercyclical Capital Buffer', 'QRIS'], kunci: 0,
    bahas: 'PDN membatasi selisih aset dan kewajiban valas bank sehingga risiko nilai tukar dan currency mismatch terkendali.',
  },
  {
    id: 'bi-m19', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Stabilitas sistem keuangan menurut BI adalah kondisi ketika sistem keuangan ...',
    opsi: [
      'Tidak mengalami inflasi sama sekali',
      'Berfungsi secara efektif dan efisien serta mampu bertahan dari gejolak dalam dan luar negeri',
      'Seluruh bank memperoleh laba',
      'Suku bunga kredit selalu turun',
      'Nilai tukar rupiah dipatok terhadap dolar AS',
    ], kunci: 1,
    bahas: 'Definisi BI: sistem keuangan yang berfungsi efektif dan efisien serta mampu bertahan dari gejolak yang bersumber dari dalam maupun luar negeri.',
  },
  {
    id: 'bi-m20', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Forum koordinasi antara BI dan OJK di bidang pengaturan dan pengawasan makroprudensial-mikroprudensial disebut ...',
    opsi: ['KSSK', 'FKMM', 'TPID', 'Botasupal', 'RDG'], kunci: 1,
    bahas: 'Forum Koordinasi Makroprudensial–Mikroprudensial (FKMM) mempertemukan BI dan OJK. KSSK melibatkan empat lembaga.',
  },

  // ---------------- OJK, LPS, KSSK ----------------
  {
    id: 'bi-m21', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Nilai simpanan yang dijamin LPS paling tinggi sebesar ...',
    opsi: ['Rp100 juta per nasabah per bank', 'Rp500 juta per nasabah per bank', 'Rp1 miliar per rekening', 'Rp2 miliar per nasabah per bank', 'Tidak terbatas'], kunci: 3,
    bahas: 'Sejak 13 Oktober 2008, LPS menjamin simpanan paling tinggi Rp2 miliar per nasabah per bank.',
  },
  {
    id: 'bi-m22', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Syarat simpanan dijamin LPS dikenal dengan istilah 3T, yaitu ...',
    opsi: [
      'Tercatat, Tingkat bunga tidak melebihi bunga penjaminan, Tidak merugikan bank',
      'Tunai, Tepat waktu, Terverifikasi',
      'Tabungan, Tagihan, Titipan',
      'Transparan, Terdaftar, Terpercaya',
      'Tercatat, Tanpa agunan, Tidak dipindahtangankan',
    ], kunci: 0,
    bahas: '3T: Tercatat dalam pembukuan bank, Tingkat bunga tidak melebihi tingkat bunga penjaminan LPS, dan Tidak melakukan tindakan yang merugikan bank.',
  },
  {
    id: 'bi-m23', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Pengawasan sektor pasar modal dan industri keuangan nonbank beralih ke OJK pada ...',
    opsi: ['22 November 2011', '31 Desember 2012', '31 Desember 2013', '1 Januari 2014', '12 Januari 2023'], kunci: 1,
    bahas: 'Pasar modal dan IKNB beralih ke OJK pada 31 Desember 2012; perbankan menyusul pada 31 Desember 2013.',
  },
  {
    id: 'bi-m24', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Komite Stabilitas Sistem Keuangan (KSSK) dibentuk berdasarkan ...',
    opsi: ['UU No. 23 Tahun 1999', 'UU No. 21 Tahun 2011', 'UU No. 9 Tahun 2016', 'UU No. 7 Tahun 2011', 'Perpres No. 23 Tahun 2017'], kunci: 2,
    bahas: 'KSSK dibentuk dengan UU No. 9 Tahun 2016 tentang Pencegahan dan Penanganan Krisis Sistem Keuangan (PPKSK).',
  },

  // ---------------- Sistem Pembayaran ----------------
  {
    id: 'bi-m25', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'Infrastruktur BI untuk penyelesaian transaksi bernilai besar secara real time dan satu per satu adalah ...',
    opsi: ['SKNBI', 'BI-RTGS', 'BI-SSSS', 'GPN', 'QRIS'], kunci: 1,
    bahas: 'BI-RTGS (Real Time Gross Settlement) menyelesaikan transaksi nilai besar secara real time dan gross. SKNBI melayani transaksi ritel lewat kliring.',
  },
  {
    id: 'bi-m26', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'Sistem BI yang digunakan untuk penatausahaan dan penyelesaian transaksi surat berharga tanpa warkat adalah ...',
    opsi: ['BI-SSSS', 'BI-FAST', 'SKNBI', 'BI-RTGS', 'SIPS'], kunci: 0,
    bahas: 'BI-SSSS adalah Bank Indonesia Scripless Securities Settlement System.',
  },
  {
    id: 'bi-m27', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'Biaya maksimal transfer BI-FAST yang dapat dikenakan bank kepada nasabah adalah ...',
    opsi: ['Rp1.000', 'Rp2.500', 'Rp4.000', 'Rp6.500', 'Gratis tanpa pengecualian'], kunci: 1,
    bahas: 'BI menetapkan biaya maksimal BI-FAST ke nasabah Rp2.500 per transaksi.',
  },
  {
    id: 'bi-m28', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'Fitur BI-FAST yang memungkinkan transfer cukup dengan nomor ponsel atau email sebagai pengganti nomor rekening disebut ...',
    opsi: ['Virtual account', 'Proxy address', 'Bulk credit', 'Direct debit', 'Request to pay'], kunci: 1,
    bahas: 'Proxy address memetakan nomor ponsel atau email ke rekening tujuan.',
  },
  {
    id: 'bi-m29', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'QRIS diluncurkan oleh Bank Indonesia pada ...',
    opsi: ['17 Agustus 2019', '1 Januari 2020', 'Desember 2021', '19 Agustus 2016', '17 Agustus 2020'], kunci: 0,
    bahas: 'QRIS diluncurkan pada 17 Agustus 2019 dan berlaku wajib secara nasional mulai 1 Januari 2020.',
  },
  {
    id: 'bi-m30', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'MDR QRIS untuk usaha mikro (UMI) pada transaksi sampai dengan Rp500.000 adalah ...',
    opsi: ['0%', '0,3%', '0,7%', '1%', '2%'], kunci: 0,
    bahas: 'MDR QRIS UMI 0% untuk transaksi sampai Rp500.000 dan 0,3% untuk transaksi di atasnya.',
  },
  {
    id: 'bi-m31', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'Layanan QRIS TUNTAS mencakup ...',
    opsi: ['Tabungan, Unit link, Tunai', 'Tarik tunai, Transfer, Setor tunai', 'Top up, Tagihan, Tiket', 'Transaksi lintas negara saja', 'Tukar valuta asing'], kunci: 1,
    bahas: 'QRIS TUNTAS = Tarik tunai, Transfer, dan Setor tunai dengan memindai QRIS.',
  },
  {
    id: 'bi-m32', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'Berikut ini termasuk lima inisiatif Blueprint Sistem Pembayaran Indonesia 2030, KECUALI ...',
    opsi: ['Infrastruktur', 'Industri', 'Inovasi', 'Rupiah Digital', 'Inflasi'], kunci: 4,
    bahas: 'Lima inisiatif BSPI 2030: Infrastruktur, Industri, Inovasi, Internasional, dan Rupiah Digital.',
  },

  // ---------------- Rupiah ----------------
  {
    id: 'bi-m33', modul: 'kebanksentralan', topik: 'Rupiah',
    teks: 'Urutan tahapan pengelolaan uang Rupiah yang benar adalah ...',
    opsi: [
      'Pencetakan, perencanaan, pengedaran, pengeluaran, pemusnahan',
      'Perencanaan, pencetakan, pengeluaran, pengedaran, pencabutan dan penarikan, pemusnahan',
      'Perencanaan, pengeluaran, pencetakan, pemusnahan, pengedaran',
      'Pengeluaran, pengedaran, perencanaan, pencetakan, pemusnahan',
      'Perencanaan, pencetakan, pemusnahan, pengeluaran, pengedaran',
    ], kunci: 1,
    bahas: 'Siklus menurut UU Mata Uang dan BI: perencanaan, pencetakan, pengeluaran, pengedaran, pencabutan dan penarikan, lalu pemusnahan.',
  },
  {
    id: 'bi-m34', modul: 'kebanksentralan', topik: 'Rupiah',
    teks: 'Kebijakan BI untuk menjaga uang yang beredar tetap layak edar dengan mengganti uang lusuh atau rusak disebut ...',
    opsi: ['Tight money policy', 'Clean money policy', 'Cashless policy', 'Easy money policy', 'Redenominasi'], kunci: 1,
    bahas: 'Clean money policy menjaga kualitas uang beredar dengan menarik uang tidak layak edar dan menggantinya dengan uang baru.',
  },
  {
    id: 'bi-m35', modul: 'kebanksentralan', topik: 'Rupiah',
    teks: 'Pemegang uang Rupiah yang sudah dicabut dan ditarik dari peredaran ...',
    opsi: [
      'Kehilangan haknya sama sekali',
      'Dapat menukarkannya sesuai nilai nominal',
      'Hanya dapat menukarkan setengah nilainya',
      'Wajib melapor ke kepolisian',
      'Dapat tetap memakainya untuk transaksi',
    ], kunci: 1,
    bahas: 'Uang yang dicabut tidak berlaku lagi sebagai alat pembayaran, tetapi pemegangnya tetap bisa menukarkannya sesuai nilai nominal.',
  },
  {
    id: 'bi-m36', modul: 'kebanksentralan', topik: 'Rupiah',
    teks: 'Unsur pengaman Rupiah berupa gambar yang terpotong di sisi depan dan belakang, lalu tampak utuh saat diterawang, disebut ...',
    opsi: ['Benang pengaman', 'Tanda air', 'Rectoverso', 'Mikroteks', 'Tinta berubah warna'], kunci: 2,
    bahas: 'Rectoverso adalah gambar saling isi antara sisi depan dan belakang yang terlihat utuh bila diterawang.',
  },
  {
    id: 'bi-m37', modul: 'kebanksentralan', topik: 'Rupiah',
    teks: 'Uang peringatan kemerdekaan yang diterbitkan BI untuk memperingati 75 tahun kemerdekaan RI bernilai ...',
    opsi: ['Rp17.000', 'Rp45.000', 'Rp75.000', 'Rp100.000', 'Rp175.000'], kunci: 2,
    bahas: 'BI menerbitkan Uang Peringatan Kemerdekaan 75 Tahun RI pecahan Rp75.000.',
  },
  // ---------------- Pembaruan Oktober 2026 ----------------
  {
    id: 'bi-m38', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'Gubernur Bank Indonesia yang dilantik pada 2 September 2026 berdasarkan Keppres No. 92/P Tahun 2026 adalah ...',
    opsi: ['Perry Warjiyo', 'Aida S. Budiman', 'Destry Damayanti', 'Solikin M. Juhro', 'Juda Agung'], kunci: 2,
    bahas: 'Pada 2 September 2026 Destry Damayanti dilantik sebagai Gubernur BI, Aida S. Budiman sebagai Deputi Gubernur Senior, dan Solikin M. Juhro sebagai Deputi Gubernur.',
  },
  {
    id: 'bi-m39', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'PBI No. 6 Tahun 2026 tentang Pelindungan Konsumen Bank Indonesia mencabut peraturan ...',
    opsi: ['PBI No. 3 Tahun 2023', 'PBI No. 22/20/PBI/2020', 'POJK No. 22 Tahun 2023', 'UU No. 8 Tahun 1999', 'PBI No. 10 Tahun 2025'], kunci: 0,
    bahas: 'PBI 6/2026 (berlaku 6 Juni 2026) menggantikan PBI No. 3 Tahun 2023 tentang Pelindungan Konsumen BI. UU 8/1999 adalah UU Perlindungan Konsumen umum, bukan peraturan BI.',
  },
  {
    id: 'bi-m40', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'Berikut ini termasuk prinsip pelindungan konsumen dalam PBI No. 6 Tahun 2026, KECUALI ...',
    opsi: ['Transparansi', 'Perlakuan yang adil', 'Pelindungan aset dan data', 'Persaingan usaha yang sehat', 'Penjaminan simpanan'], kunci: 4,
    bahas: 'Tujuh prinsipnya: edukasi, transparansi, perlakuan adil, pelindungan aset dan data, penanganan pengaduan, kepatuhan, serta persaingan usaha yang sehat. Penjaminan simpanan adalah fungsi LPS.',
  },
  {
    id: 'bi-m41', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'Menurut PMK No. 31 Tahun 2024, sasaran inflasi untuk tahun 2027 adalah ...',
    opsi: ['3,0±1%', '2,5±1%', '3,5±1%', '2,0±1%', '4,0±1%'], kunci: 1,
    bahas: 'PMK 31/2024 menetapkan sasaran inflasi 2025, 2026, dan 2027 masing-masing 2,5% dengan deviasi 1%.',
  },
  {
    id: 'bi-m42', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'Sasaran inflasi di Indonesia ditetapkan oleh Pemerintah setelah berkoordinasi dengan BI dan dituangkan dalam bentuk ...',
    opsi: ['Peraturan Bank Indonesia', 'Undang-Undang APBN', 'Peraturan Menteri Keuangan', 'Keputusan Presiden', 'Peraturan OJK'], kunci: 2,
    bahas: 'Sasaran inflasi ditetapkan lewat Peraturan Menteri Keuangan, misalnya PMK 31/2024 untuk 2025–2027.',
  },
  {
    id: 'bi-m43', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'Berdasarkan PBI No. 5 Tahun 2026, pemasukan dan penempatan Devisa Hasil Ekspor sumber daya alam (DHE SDA) hanya dapat dilakukan pada ...',
    opsi: ['Bank asing', 'Bank Pembangunan Daerah', 'Bank BUMN', 'Seluruh bank devisa', 'Bank Indonesia secara langsung'], kunci: 2,
    bahas: 'PBI 5/2026 (berlaku 1 Juni 2026) membatasi pemasukan dan penempatan DHE SDA hanya pada Bank BUMN, serta menambah SUN dan SBSN valas sebagai instrumen penempatan.',
  },
  {
    id: 'bi-m44', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'Kerangka penilaian kinerja penyelenggara sistem pembayaran dalam PBI No. 10 Tahun 2025 disingkat ...',
    opsi: ['IKKAT', 'TIKMI', 'CAMELS', 'SNAP', 'GPN'], kunci: 1,
    bahas: 'TIKMI = Transaksi, Interkoneksi, Kompetensi, Manajemen risiko, dan Infrastruktur teknologi informasi. IKKAT adalah prinsip tata kelola BI.',
  },
  {
    id: 'bi-m45', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'Berdasarkan PBI Pengaturan Industri Sistem Pembayaran, paket aktivitas 1A bagi Penyedia Jasa Pembayaran hanya dapat dijalankan oleh ...',
    opsi: ['PSP Utama', 'PSP selain Utama', 'Bank Perekonomian Rakyat', 'Penyelenggara Infrastruktur Sistem Pembayaran', 'Semua PJP yang berizin'], kunci: 0,
    bahas: 'PBI 10/2025 mengelompokkan aktivitas PJP menjadi tiga paket. Paket tertinggi 1A khusus untuk penyelenggara berstatus PSP Utama.',
  },
  {
    id: 'bi-m46', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'Negara yang resmi terhubung QRIS antarnegara dengan Indonesia pada 1 April 2026 adalah ...',
    opsi: ['Jepang', 'Korea Selatan', 'Tiongkok', 'Uni Emirat Arab', 'Filipina'], kunci: 1,
    bahas: 'Interkoneksi QR Indonesia–Korea Selatan diresmikan 1 April 2026 bersama Bank of Korea. Sebelumnya sudah tersambung Thailand, Malaysia, Singapura, dan Jepang (Agustus 2025).',
  },
  {
    id: 'bi-m47', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'BSPI 2030 menargetkan volume transaksi pembayaran digital pada tahun 2030 sebanyak ...',
    opsi: ['14,7 miliar transaksi', '47,3 miliar transaksi', '100 miliar transaksi', '147,3 miliar transaksi', '1,47 triliun transaksi'], kunci: 3,
    bahas: 'Target BSPI 2030 adalah 147,3 miliar transaksi digital pada 2030, didukung perluasan QRIS, BI-FAST, dan SNAP.',
  },
  {
    id: 'bi-m48', modul: 'kebanksentralan', topik: 'Rupiah',
    teks: 'PBI No. 3 Tahun 2026 tentang Uang Rupiah Kertas dan Logam mencabut ...',
    opsi: ['UU No. 7 Tahun 2011 tentang Mata Uang', 'PBI No. 21/10/PBI/2019 tentang Pengelolaan Uang Rupiah', 'PBI No. 6 Tahun 2026', 'UU No. 4 Tahun 2023', 'PBI No. 1 Tahun 2026'], kunci: 1,
    bahas: 'PBI 3/2026 (berlaku 31 Maret 2026) melaksanakan UU Mata Uang dan mencabut PBI 21/10/PBI/2019. Sebuah PBI tidak bisa mencabut undang-undang.',
  },
  {
    id: 'bi-m49', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Mandat baru LPS berdasarkan UU P2SK yang sedang disiapkan aktivasinya sepanjang 2026 adalah ...',
    opsi: ['Pengawasan perbankan', 'Program Penjaminan Polis asuransi', 'Penerbitan uang Rupiah', 'Penetapan sasaran inflasi', 'Pengawasan aset kripto'], kunci: 1,
    bahas: 'UU P2SK menambah mandat LPS menyelenggarakan Program Penjaminan Polis. Pengawasan perbankan dan aset kripto ada di OJK, penerbitan Rupiah di BI.',
  },
  {
    id: 'bi-m50', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'POJK No. 6 Tahun 2026 mengatur perilaku penyampai informasi sektor jasa keuangan. Dalam kegiatan pemasaran, financial influencer wajib ...',
    opsi: ['Memiliki izin bank', 'Bekerja sama dengan pelaku usaha jasa keuangan (PUJK)', 'Mendaftar ke Bank Indonesia', 'Menjadi anggota LPS', 'Mendapat persetujuan KSSK'], kunci: 1,
    bahas: 'POJK 6/2026 membagi kegiatan finfluencer menjadi edukasi, pemasaran (wajib bekerja sama dengan PUJK), dan rekomendasi produk (bisa memerlukan izin seperti penasihat investasi).',
  },
  // ---------------- Pembaruan Desember 2026 ----------------
  {
    id: 'bi-m51', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'Tema Pertemuan Tahunan Bank Indonesia (PTBI) 2026 yang digelar 27 November 2026 adalah ...',
    opsi: [
      'Sinergi Menuju Indonesia yang Lebih Kuat dan Berdaya Tahan',
      'Sinergi Memperkuat Ketahanan dan Kebangkitan Ekonomi Nasional',
      'Transformasi Ekonomi Menuju Indonesia Emas',
      'Stabilitas untuk Pertumbuhan Inklusif',
      'Akselerasi Digital untuk Kedaulatan Ekonomi',
    ], kunci: 0,
    bahas: 'PTBI 2026 bertema "Sinergi Menuju Indonesia yang Lebih Kuat dan Berdaya Tahan". Pilihan lain bukan tema PTBI 2026.',
  },
  {
    id: 'bi-m52', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'Menurut arah kebijakan BI 2027 yang disampaikan pada PTBI 2026, kebijakan moneter tetap diarahkan untuk ...',
    opsi: ['Mendorong ekspansi kredit', 'Menjaga stabilitas', 'Membiayai defisit APBN', 'Menetapkan sasaran inflasi', 'Mengawasi perbankan'], kunci: 1,
    bahas: 'Kebijakan moneter tetap diarahkan menjaga stabilitas, sementara makroprudensial dan sistem pembayaran diarahkan mendorong pertumbuhan yang lebih tinggi dan inklusif.',
  },
  {
    id: 'bi-m53', modul: 'kebanksentralan', topik: 'Kelembagaan',
    teks: 'Lembaga yang layanannya diperluas ke sengketa konsumen industri sistem pembayaran melalui kesepakatan OJK dan BI pada November 2026 adalah ...',
    opsi: ['LPS', 'BPKN', 'LAPS SJK', 'KSSK', 'BPSK'], kunci: 2,
    bahas: 'OJK dan BI menandatangani petunjuk pelaksanaan bersama tentang LAPS SJK (Lembaga Alternatif Penyelesaian Sengketa Sektor Jasa Keuangan) pada 16 November 2026.',
  },
  {
    id: 'bi-m54', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'PBI No. 8 Tahun 2026 merupakan perubahan ketiga atas peraturan tentang ...',
    opsi: ['Rasio Intermediasi Makroprudensial', 'Pengelolaan Uang Rupiah', 'Devisa Hasil Ekspor dan Devisa Pembayaran Impor', 'Pelindungan Konsumen', 'Pengaturan Industri Sistem Pembayaran'], kunci: 2,
    bahas: 'PBI 8/2026 (berlaku 30 September 2026) adalah perubahan ketiga atas PBI 7/2023 tentang DHE dan DPI, menyesuaikan PP 21/2026 tentang DHE SDA.',
  },
  {
    id: 'bi-m55', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'Peraturan Pemerintah yang menjadi dasar utama kewajiban penempatan Devisa Hasil Ekspor sumber daya alam, sebelum diubah terakhir dengan PP No. 21 Tahun 2026, adalah ...',
    opsi: ['PP No. 1 Tahun 2019', 'PP No. 36 Tahun 2023', 'PP No. 23 Tahun 2017', 'PP No. 7 Tahun 2023', 'PP No. 24 Tahun 2004'], kunci: 1,
    bahas: 'PP DHE SDA adalah PP 36/2023, yang diubah terakhir dengan PP 21/2026. PBI 7/2023 adalah peraturan BI-nya, bukan PP.',
  },
  {
    id: 'bi-m56', modul: 'kebanksentralan', topik: 'Moneter',
    teks: 'Obligasi Pemerintah kepada BI yang dinyatakan tuntas setelah pembayaran terakhir pada 24 Agustus 2026 adalah ...',
    opsi: ['SBN-01/MK/2020', 'SRBI-01/MK/2003', 'SUN-BLBI/1998', 'SBI-01/2003', 'SBSN-01/MK/2008'], kunci: 1,
    bahas: 'BI dan Pemerintah mengumumkan penyelesaian SRBI-01/MK/2003 dengan pembayaran terakhir 24 Agustus 2026, sebagai bagian dari layanan kebanksentralan.',
  },
  {
    id: 'bi-m57', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'PBI No. 7 Tahun 2026 mengubah ketentuan instrumen makroprudensial yang mendorong pembiayaan ke UMKM, yaitu ...',
    opsi: ['RIM', 'PLM', 'RPIM', 'CCyB', 'LTV'], kunci: 2,
    bahas: 'PBI 7/2026 adalah perubahan kedua PBI 23/13/PBI/2021 tentang Rasio Pembiayaan Inklusif Makroprudensial (RPIM), berlaku 1 Oktober 2026.',
  },
  {
    id: 'bi-m58', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'Salah satu perluasan cakupan pemenuhan RPIM dalam PBI No. 7 Tahun 2026 adalah ...',
    opsi: [
      'Kredit konsumsi untuk kendaraan mewah',
      'Kredit atau pembiayaan melalui rantai pasok badan usaha non-UMKM',
      'Pembelian surat berharga negara',
      'Penempatan dana di Bank Indonesia',
      'Kredit properti komersial',
    ], kunci: 1,
    bahas: 'PBI 7/2026 memperluas pemenuhan RPIM antara lain lewat kredit/pembiayaan rantai pasok oleh badan usaha non-UMKM dan penyaluran melalui bank lain.',
  },
  {
    id: 'bi-m59', modul: 'kebanksentralan', topik: 'Makroprudensial & SSK',
    teks: 'POJK No. 18 Tahun 2026 mengatur perhitungan solvabilitas perusahaan asuransi dan reasuransi agar selaras dengan standar akuntansi ...',
    opsi: ['PSAK 71', 'PSAK 117', 'IFRS 9', 'PSAK 73', 'SAK EMKM'], kunci: 1,
    bahas: 'Kerangka solvabilitas baru dibuat lebih sensitif risiko dan selaras dengan PSAK 117 tentang kontrak asuransi. Penerapannya mulai laporan triwulan I 2027.',
  },
  {
    id: 'bi-m60', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'PBI No. 10 Tahun 2026 yang berlaku 29 Oktober 2026 mengatur tentang ...',
    opsi: ['Pengaturan Industri Sistem Pembayaran', 'Pengaturan Data Sistem Pembayaran', 'Uang Elektronik', 'BI-FAST', 'Rupiah Digital'], kunci: 1,
    bahas: 'PBI 10/2026 adalah PBI Data SP. Jangan tertukar dengan PBI 10/2025 tentang Pengaturan Industri Sistem Pembayaran.',
  },
  {
    id: 'bi-m61', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'Berikut termasuk ruang lingkup PBI Data Sistem Pembayaran, KECUALI ...',
    opsi: ['Elemen Data SP', 'Tata kelola pemrosesan', 'Pertukaran Data SP', 'Infrastruktur Data SP', 'Penetapan suku bunga kredit'], kunci: 4,
    bahas: 'Ruang lingkupnya elemen Data SP, tata kelola pemrosesan, pertukaran Data SP, dan Infrastruktur Data SP. Suku bunga kredit bukan bagian PBI ini.',
  },
  {
    id: 'bi-m62', modul: 'kebanksentralan', topik: 'Sistem Pembayaran',
    teks: 'PBI Data Sistem Pembayaran berlaku bagi pihak-pihak berikut, KECUALI ...',
    opsi: ['Bank Indonesia', 'Penyelenggara Jasa Sistem Pembayaran', 'Pihak Terhubung', 'Kementerian/lembaga terkait', 'Rumah tangga pengguna uang tunai'], kunci: 4,
    bahas: 'PBI 10/2026 berlaku bagi BI, PSP, Pihak Terhubung, dan pihak lain seperti kementerian, lembaga, atau otoritas terkait.',
  },
  {
    id: 'bi-m63', modul: 'kebanksentralan', topik: 'Rupiah',
    teks: 'Menurut PBI No. 3 Tahun 2026, uang Rupiah yang dicabut dan ditarik dari peredaran tetap dapat ditukarkan dalam jangka waktu ...',
    opsi: ['1 tahun', '2 tahun', '5 tahun', '10 tahun', 'Tanpa batas waktu'], kunci: 3,
    bahas: 'PBI 3/2026 mengatur penggantian uang yang dicabut dalam 10 tahun dengan nilai nominal yang sama.',
  },
];
