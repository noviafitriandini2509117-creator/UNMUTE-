/* =====================================================================
   DATA BERITA — dipakai oleh berita.html (daftar) dan berita-detail.html
   Format tiap berita:
   {
     id:        "slug-unik-tanpa-spasi",   (wajib, dipakai di alamat ?id=...)
     judul, ringkasan, tanggal: "YYYY-MM-DD", kategori, sumber,
     isi:    ["paragraf 1", "paragraf 2", ...]   (opsional; tampil di halaman detail)
     link:   "https://..."                        (opsional; tombol "Baca di sumber asli")
     gambar: "asset/nama.jpg", alt: "..."         (opsional)
     materi: "materi.html"                        (opsional; tombol "Pelajari materinya")
     contoh: true                                 (hanya entri uji coba; hapus jika sudah ada berita asli)
   }
   ===================================================================== */
const HARI_INI = new Date();
const hariLalu = n => { const d = new Date(HARI_INI); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };

/* Alamat halaman detail untuk satu berita */
const urlBerita = b => "berita-detail.html?id=" + encodeURIComponent(b.id);

const BERITA = [
  /* ----- Contoh berita terkini (ganti dengan berita sungguhan) ----- */
  { id: "contoh-diskusi-publik-media-sosial",
    judul: "Dua Tahun Pemerintahan Prabowo Gibran:Kebebasan Bersuara di Ruang Digital Disebut Terus Memburuk -Entah Konten Dihapus atau Orangnya Diancam",
    ringkasan: "Ini hanya contoh tampilan berita terkini. Ganti dengan berita sungguhan beserta link sumbernya.",
    isi: [
      "Perkembangan teknologi informasi dan komunikasi telah membawa perubahan besar terhadap kehidupan masyarakat, terutama dalam cara memperoleh informasi dan menyampaikan pendapat. Media sosial kini menjadi salah satu ruang bagi masyarakat untuk berdiskusi, menyampaikan kritik, serta ikut mengawasi jalannya pemerintahan. Dalam kehidupan demokrasi, kebebasan berekspresi dan berpendapat merupakan hak penting yang dijamin oleh konstitusi.",
      "Kebebasan berekspresi di ruang digital masih menghadapi berbagai tantangan. Pemberitaan BBC News Indonesia berjudul “Dua tahun pemerintahan Prabowo Gibran: Kebebasan bersuara di ruang digital disebut terus memburuk” mengangkat laporan mengenai pembatasan konten, intimidasi, ancaman, peretasan, dan dugaan kriminalisasi terhadap sejumlah warga setelah mereka menyampaikan pendapat atau kritik melalui media sosial.",
      "Artikel tersebut juga memuat pandangan organisasi masyarakat sipil mengenai kondisi hak digital, pengalaman sejumlah warga dan mahasiswa, serta tanggapan pemerintah terhadap persoalan kebebasan berekspresi di ruang digital. Berbagai hal tersebut menunjukkan pentingnya membahas perlindungan hak warga negara dalam menyampaikan pendapat, sekaligus memperhatikan upaya menjaga ruang digital agar tetap aman dan bertanggung jawab.",
      "Isu kebebasan berekspresi di ruang digital perlu menjadi perhatian bersama. Ruang digital semestinya dapat mendukung partisipasi masyarakat dalam kehidupan demokrasi, dengan tetap menghormati hukum dan hak orang lain. Pembahasan ini dapat menjadi bahan untuk memahami hubungan antara kebebasan berpendapat, perlindungan hak digital, dan tanggung jawab negara dalam menjamin hak konstitusional warga negara."
    ],
      gambar: "asset/images/berita/berita1.jpg",
      alt: "Suasana diskusi publik",
      tanggal: "2026-10-19", kategori: "Kebebasan berpendapat", sumber: "Raja Eben Lumbanrau, BBC News Indonesia",
      link: "https://www.bbc.com/indonesia/articles/cv369j7654zzo.ampi",
      tanggal: hariLalu(44), kategori: "Kebebasan berpendapat", sumber: "BBC News Indonesia", link: "https://www.bbc.com/indonesia/articles/cv369j7654zzo.amp", contoh: true },
  
    { id: "contoh-pelajar-forum-sekolah",
    judul: "Dugaan Intimidasi terhadap Band Sukatani akibat Kritik Sosial melalui Musik",
    ringkasan: "Band Sukatani, grup musik asal Purbalingga, Jawa Tengah, menjadi perhatian publik setelah lagu berjudul Bayar Bayar Bayar yang berisi kritik terhadap oknum kepolisian memicu dugaan intimidasi.",
    isi: [
      "Band Sukatani, grup musik asal Purbalingga, Jawa Tengah, menjadi perhatian publik setelah lagu berjudul Bayar Bayar Bayar yang berisi kritik terhadap oknum kepolisian memicu dugaan intimidasi. Pada 20 Februari 2025, kedua personel Sukatani, Muhammad Syifa Al Lufti dan Novi Citra Indriyati, mengunggah video pernyataan permintaan maaf kepada Kapolri dan institusi Polri serta menyampaikan keputusan untuk menarik lagu tersebut dari peredaran. Mereka juga mengimbau masyarakat untuk menghapus konten yang berkaitan dengan lagu tersebut. Pernyataan itu kemudian menimbulkan berbagai tanggapan karena masyarakat mempertanyakan apakah keputusan penarikan lagu tersebut benar-benar dilakukan secara sukarela atau berkaitan dengan tekanan tertentu. Dugaan intimidasi tersebut memicu solidaritas publik melalui tagar #KamiBersamaSukatani dan mendorong munculnya pendampingan hukum bagi kedua personel band. Peristiwa ini memperlihatkan bahwa karya musik dapat menjadi sarana penyampaian kritik sosial sekaligus menunjukkan tantangan perlindungan kebebasan berekspresi di Indonesia.",
      "Kasus Sukatani menunjukkan bahwa kebebasan berpendapat tidak hanya dilakukan melalui pidato, tulisan, atau demonstrasi, tetapi juga melalui karya seni dan musik. Setiap individu memiliki hak untuk menyampaikan kritik terhadap institusi publik selama tetap menghormati hak orang lain dan ketentuan hukum. Dugaan intimidasi dalam kasus ini juga menjadi bahan pembelajaran mengenai pentingnya perlindungan terhadap seniman agar dapat menyampaikan gagasan tanpa tekanan yang tidak sah."
    ],
      gambar: "asset/images/berita/berita2.jpg",
      alt: "Suasana diskusi publik",
      tanggal: "2025-02-27", kategori: "Kebebasan berpendapat", sumber: "Hukumonline",
      link: "",
      tanggal: hariLalu(643), kategori: "Pendidikan", sumber: "Hukumonline", link: "", contoh: true },
  
    { id: "contoh-kanal-aduan-resmi",
    judul: "Jangan bungkam protes masyarakat kepada DPR dan Pemerintah",
    ringkasan: "Merespons penanganan demonstrasi di sejumlah kota yang berujung pada kekerasan dan penangkapan peserta aksi, Direktur Eksekutif Amnesty Internasional Indonesia, Usman Hamid, mengatakan:",
    isi: [
      "Merespons penanganan demonstrasi di sejumlah kota yang berujung pada kekerasan dan penangkapan peserta aksi, Direktur Eksekutif Amnesty Internasional Indonesia, Usman Hamid, mengatakan: “Gelombang protes di sejumlah kota seperti Jakarta, Medan, hingga Pontianak kembali diwarnai penggunaan kekuatan berlebihan oleh aparat kepolisian.",
      "Kami memahami kompleksitas lapangan di mana aparat harus menggunakan kekuatan dalam menangani situasi yang mengandung kekerasan. Tapi jangan berlebihan. Tindakan yang diambil harus benar-benar diperlukan, proporsional dan akuntabel. Namun yang terlihat adalah tindakan tidak proporsional seperti gas air mata, pemukulan, dan juga penangkapan sewenang-wenang. Sejumlah aparat tak hanya menyasar peserta aksi, tapi juga jurnalis yang meliput aksi. Ada jurnalis Kantor Berita Antara yang menjadi korban kekerasan aparat saat meliput aksi di depan DPR pada 25 Agustus lalu. Ada pula empat jurnalis di Medan yang dihadang dan alat kerjanya dirampas. Bahkan ada yang jadi korban kekerasan aparat. Taktik ini dilarang. Polisi sebagai bagian dari pemerintah serta penegak hukum, wajib melindungi kerja-kerja jurnalistik. Setiap warga berhak menyatakan pendapat tanpa intervensi, termasuk lewat unjuk rasa. Demonstrasi mahasiswa, pelajar, buruh, dan warga dalam beberapa hari terakhir – yang berlanjut pada hari ini hingga Jumat esok – adalah ekspresi sah yang dilindungi hukum. Hentikan penggunaan kekuatan berlebihan terhadap masyarakat yang memprotes DPR dan pemerintah. Pemerintah dan DPR harus mendengarkan aspirasi mereka.”",
      "Sepanjang pekan ini berlangsung sejumlah aksi protes di beberapa kota. Di Jakarta pada Senin 25 Agustus lalu berlangsung aksi protes di gerbang Kompleks MPR/DPR dari beragam kelompok dengan beragam tuntutan, mulai dari isu RUU Perampasan Aset hingga protes atas kenaikan tunjangan DPR. Aksi tersebut berlanjut pada kericuhan antara pemrotes dengan aparat dan berujung pada penangkapan. Berdasarkan pemberitaan di media, Polda Metro Jaya menangkap 351 orang, termasuk setidaknya 196 pelajar di bawah umur. Semua pelajar telah dibebaskan pada Selasa 26 Agustus tanpa dikenakan tuduhan, namun 155 orang dewasa yang ditahan masih tetap diperiksa terkait tiga laporan pengeroyokan dan satu laporan perusakan kendaraan oleh massa. Selain itu seorang pewarta foto dari kantor berita Antara menjadi korban kekerasan, yang diduga dilakukan oleh aparat kepolisian saat korban tengah menjalankan tugas peliputan. Di Medan, polisi menangkap 44 peserta massa aksi saat demo penolakan kenaikan tunjangan anggota DPR di Gedung DPRD Sumatera Utara pada Selasa 26 Agustus. Sebanyak 42 orang telah dibebaskan, sedangkan dua lainnya diserahkan ke Direktorat Reserse Narkoba Polda Sumut untuk penanganan lebih lanjut. Empat jurnalis di Medan dilaporkan mengalami penghalangan, perampasan alat kerja, bahkan satu di antara mereka jadi korban dugaan kekerasan polisi saat meliput demo. Di Pontianak, pada Rabu 27 Agustus kemarin berlangsung aksi protes dengan sejumlah tuntutan, seperti pencabutan tunjangan DPR, percepatan pengesahan RUU Perampasan Aset, serta peningkatan gaji guru dan dosen. Namun aksi protes berlangsung ricuh setelah terjadi bentrokan antara aparat dengan massa aksi dengan penembakan gas air mata dan penangkapan atas 14 orang, di antaranya masih di bawah umur dan diduga terlibat pengrusakan dan membawa senjata tajam. Sejumlah aparat dan mahasiswa dikabarkan luka-luka dalam aksi demo tersebut. Hari ini (28/08) juga berlangsung aksi protes massa buruh di Jakarta dan kota-kota lain dengan tuntutan utama, di antaranya, hapus outsourcing dan tolak upah murah. Begitu pula Badan Eksekutif Mahasiswa Seluruh Indonesia (BEM SI) merencanakan aksi pada Jumat 29 Agustus 2025."
    ],
      gambar: "asset/images/berita/berita3.jpg",
      alt: "Suasana diskusi publik",
      tanggal: "2025-08-28", kategori: "Kebebasan berpendapat", sumber: "www.amnesty.id",
      link: "https://www.amnesty.id/kabar-terbaru/siaran-pers/jangan-bungkam-protes-masyarakat-kepada-dpr-dan-pemerintah/08/2025/",
    tanggal: hariLalu(96), kategori: "Pemerintahan", sumber: "www.amnesty.id", link: "https://www.amnesty.id/kabar-terbaru/siaran-pers/jangan-bungkam-protes-masyarakat-kepada-dpr-dan-pemerintah/08/2025/", contoh: true },

  /* ----- Peristiwa terdahulu ----- */
  { id: "duham-1948",
    judul: "Deklarasi Universal Hak Asasi Manusia diadopsi PBB",
    ringkasan: "Majelis Umum PBB mengadopsi DUHAM. Pasal 19 mengakui hak setiap orang atas kebebasan berpendapat dan berekspresi.",
    isi: [
      "Pada 10 Desember 1948, Majelis Umum Perserikatan Bangsa-Bangsa (PBB) mengadopsi Deklarasi Universal Hak Asasi Manusia (DUHAM) di Paris. Dokumen ini menjadi pernyataan global pertama tentang hak-hak dasar yang dimiliki setiap manusia.",
      "Pasal 19 DUHAM menyatakan bahwa setiap orang berhak atas kebebasan berpendapat dan berekspresi, termasuk kebebasan mencari, menerima, dan menyampaikan informasi dan gagasan melalui media apa pun.",
      "DUHAM bukan perjanjian yang mengikat secara hukum, tetapi menjadi rujukan bagi banyak konstitusi dan undang-undang di dunia, termasuk pengaturan hak asasi manusia dalam UUD 1945 hasil amandemen."
    ],
    tanggal: "1948-12-10", kategori: "Hukum & HAM", sumber: "PBB", link: "" },
  { id: "reformasi-1998",
    judul: "Presiden Soeharto mengundurkan diri, Reformasi dimulai",
    ringkasan: "Setelah gelombang aksi mahasiswa dan masyarakat, Soeharto menyatakan berhenti sebagai presiden dan membuka era Reformasi.",
    isi: [
      "Pada 21 Mei 1998, Soeharto menyatakan berhenti sebagai presiden setelah memimpin selama lebih dari tiga dekade. Pengunduran diri itu terjadi di tengah krisis ekonomi dan gelombang aksi mahasiswa serta masyarakat yang menuntut perubahan.",
      "Peristiwa ini menjadi awal era Reformasi. Tuntutan utamanya antara lain pemberantasan korupsi, penegakan hukum, pembatasan kekuasaan, dan dibukanya ruang kebebasan berpendapat dan berorganisasi.",
      "Dalam beberapa tahun setelahnya lahir berbagai perubahan penting, seperti jaminan kemerdekaan menyampaikan pendapat, kemerdekaan pers, dan amandemen UUD 1945."
    ],
    tanggal: "1998-05-21", kategori: "Reformasi", sumber: "Sejarah nasional", link: "" },
  { id: "uu-9-1998",
    judul: "UU No. 9 Tahun 1998 tentang Kemerdekaan Menyampaikan Pendapat di Muka Umum disahkan",
    ringkasan: "Undang-undang ini mengatur bentuk, tata cara, hak, dan kewajiban dalam menyampaikan pendapat di muka umum.",
    isi: [
      "UU No. 9 Tahun 1998 disahkan pada 26 Oktober 1998 sebagai landasan hukum bagi warga negara untuk menyampaikan pendapat di muka umum secara bebas dan bertanggung jawab.",
      "Undang-undang ini mengatur bentuk penyampaian pendapat, seperti unjuk rasa, pawai, rapat umum, dan mimbar bebas. Ia juga mengatur tata cara pemberitahuan kepada pihak kepolisian, serta hak dan kewajiban warga maupun aparat.",
      "Menyampaikan pendapat adalah hak, tetapi harus menghormati hak orang lain, menaati aturan, menjaga ketertiban umum, dan menjaga persatuan bangsa. UU ini menjadi salah satu rujukan utama dalam materi kebebasan berpendapat di UnMute."
    ],
    tanggal: "1998-10-26", kategori: "Kebebasan berpendapat", sumber: "Peraturan perundang-undangan", link: "", materi: "daftar-materi.html" },
  { id: "pemilu-1999",
    judul: "Pemilu 1999: pemilu demokratis pertama setelah Reformasi",
    ringkasan: "Pemilu diikuti banyak partai dan dianggap sebagai tonggak kembalinya kompetisi politik yang terbuka.",
    isi: [
      "Pemilu 7 Juni 1999 diikuti 48 partai politik, jauh lebih banyak daripada pemilu-pemilu era sebelumnya. Pemilu ini dianggap sebagai tonggak kembalinya kompetisi politik yang terbuka setelah Reformasi.",
      "Hasil pemilu menentukan susunan DPR dan MPR yang kemudian memilih presiden dan wakil presiden. Saat itu presiden belum dipilih langsung oleh rakyat."
    ],
    tanggal: "1999-06-07", kategori: "Pemilu", sumber: "Sejarah nasional", link: "" },
  { id: "uu-pers-1999",
    judul: "UU No. 40 Tahun 1999 tentang Pers disahkan",
    ringkasan: "Undang-undang ini menjamin kemerdekaan pers sebagai bagian dari hak warga negara memperoleh dan menyebarkan informasi.",
    isi: [
      "UU No. 40 Tahun 1999 tentang Pers disahkan pada 23 September 1999. Undang-undang ini menegaskan bahwa kemerdekaan pers adalah salah satu wujud kedaulatan rakyat.",
      "Melalui UU Pers, pers nasional tidak lagi dikenai penyensoran, pembredelan, atau pelarangan penyiaran. UU ini juga membentuk Dewan Pers untuk menjaga kemerdekaan pers dan meningkatkan kehidupan pers nasional.",
      "Kemerdekaan pers berjalan bersama tanggung jawab: pers wajib menghormati norma agama, rasa kesusilaan, dan asas praduga tak bersalah."
    ],
    tanggal: "1999-09-23", kategori: "Kebebasan berpendapat", sumber: "Peraturan perundang-undangan", link: "" },
  { id: "amandemen-kedua-uud-2000",
    judul: "Amandemen kedua UUD 1945 memasukkan jaminan hak berpendapat",
    ringkasan: "Perubahan kedua menambahkan bab tentang hak asasi manusia, termasuk Pasal 28E ayat (3) dan Pasal 28F.",
    isi: [
      "Pada 18 Agustus 2000, MPR mengesahkan perubahan kedua UUD 1945. Salah satu hasil terpentingnya adalah tambahan Bab XA tentang Hak Asasi Manusia.",
      "Pasal 28E ayat (3) menyatakan bahwa setiap orang berhak atas kebebasan berserikat, berkumpul, dan mengeluarkan pendapat. Pasal 28F menjamin hak untuk berkomunikasi dan memperoleh informasi.",
      "Dengan masuknya pasal-pasal ini, jaminan kebebasan berpendapat naik menjadi hak konstitusional warga negara, bukan lagi sekadar aturan di tingkat undang-undang."
    ],
    tanggal: "2000-08-18", kategori: "Hukum & HAM", sumber: "MPR", link: "", materi: "daftar-materi.html" },
  { id: "mk-dibentuk-2003",
    judul: "Mahkamah Konstitusi dibentuk",
    ringkasan: "MK hadir untuk menguji undang-undang terhadap UUD 1945 dan menjaga hak konstitusional warga negara.",
    isi: [
      "Mahkamah Konstitusi (MK) dibentuk pada 13 Agustus 2003 setelah disahkannya undang-undang tentang MK. Lembaga ini lahir dari amandemen ketiga UUD 1945.",
      "Salah satu kewenangan utama MK adalah menguji undang-undang terhadap UUD 1945. Warga negara yang merasa hak konstitusionalnya dirugikan oleh suatu undang-undang dapat mengajukan permohonan pengujian.",
      "Kehadiran MK memberi jalan hukum bagi warga untuk menjaga agar aturan yang dibuat tidak bertentangan dengan konstitusi, termasuk jaminan kebebasan berpendapat."
    ],
    tanggal: "2003-08-13", kategori: "Hukum & HAM", sumber: "Mahkamah Konstitusi", link: "" },
  { id: "pilpres-langsung-2004",
    judul: "Presiden dipilih langsung oleh rakyat untuk pertama kalinya",
    ringkasan: "Pemilu presiden 2004 menjadi pertama kalinya rakyat memilih presiden dan wakil presiden secara langsung.",
    isi: [
      "Pemilihan presiden dan wakil presiden 2004 menjadi yang pertama di Indonesia di mana rakyat memilih langsung. Putaran pertama digelar pada 5 Juli 2004 dan dilanjutkan putaran kedua pada September 2004.",
      "Perubahan ini merupakan hasil amandemen UUD 1945 yang menegaskan bahwa kedaulatan berada di tangan rakyat. Warga tidak lagi diwakili oleh MPR dalam memilih presiden."
    ],
    tanggal: "2004-07-05", kategori: "Pemilu", sumber: "Sejarah nasional", link: "" },
  { id: "pilkada-langsung-2005",
    judul: "Pilkada langsung pertama digelar",
    ringkasan: "Kepala daerah mulai dipilih langsung oleh warga di daerah masing-masing.",
    isi: [
      "Mulai Juni 2005, kepala daerah seperti gubernur, bupati, dan wali kota dipilih langsung oleh warga di daerahnya masing-masing, tidak lagi oleh DPRD.",
      "Pilkada langsung membuka ruang partisipasi warga yang lebih luas dalam menentukan pemimpin di daerah, sekaligus menuntut pemilih yang cerdas dan kritis."
    ],
    tanggal: "2005-06-01", kategori: "Pemilu", sumber: "Sejarah nasional", link: "" },
  { id: "uu-ite-2008",
    judul: "UU ITE disahkan, aturan baru untuk aktivitas di ruang digital",
    ringkasan: "UU No. 11 Tahun 2008 mengatur informasi dan transaksi elektronik, dan sering dibahas dalam konteks kebebasan berekspresi di dunia maya.",
    isi: [
      "UU No. 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik (UU ITE) disahkan pada 21 April 2008. Undang-undang ini mengatur informasi elektronik, transaksi elektronik, dan perbuatan yang dilarang di ruang digital.",
      "Seiring berkembangnya media sosial, sejumlah pasalnya sering dibahas dalam konteks kebebasan berekspresi di dunia maya, dan UU ini pernah mengalami perubahan.",
      "Bagi pelajar, hal terpenting adalah memahami bahwa kebebasan berpendapat di ruang digital tetap disertai tanggung jawab: memeriksa kebenaran informasi, menghormati orang lain, dan tidak menyebarkan ujaran kebencian."
    ],
    tanggal: "2008-04-21", kategori: "Digital", sumber: "Peraturan perundang-undangan", link: "" },
  { id: "pemilu-serentak-2019",
    judul: "Pemilu serentak pertama: pemilihan presiden dan legislatif digelar bersamaan",
    ringkasan: "Pada 2019, pemilihan presiden dan anggota legislatif dilaksanakan pada hari yang sama untuk pertama kalinya.",
    isi: [
      "Pada 17 April 2019, Indonesia menggelar pemilu serentak untuk pertama kalinya: pemilihan presiden dan wakil presiden dilaksanakan pada hari yang sama dengan pemilihan anggota DPR, DPD, dan DPRD.",
      "Pemilu serentak bertujuan menyederhanakan penyelenggaraan dan memperkuat sistem pemerintahan presidensial, tetapi juga menuntut kesiapan penyelenggara dan pemilih yang besar."
    ],
    tanggal: "2019-04-17", kategori: "Pemilu", sumber: "Sejarah nasional", link: "" },
  { id: "pemilu-2024",
    judul: "Pemilu 2024 digelar",
    ringkasan: "Warga memilih presiden dan wakil presiden serta anggota legislatif dalam pemilu serentak.",
    isi: [
      "Pemilu 2024 digelar pada 14 Februari 2024. Warga memilih presiden dan wakil presiden serta anggota DPR, DPD, dan DPRD dalam pemilu serentak.",
      "Pemilu merupakan salah satu sarana utama warga menyalurkan kedaulatannya. Selain memilih, warga juga dapat berpartisipasi lewat diskusi, pemantauan, dan penyampaian aspirasi secara santun dan bertanggung jawab."
    ],
    tanggal: "2024-02-14", kategori: "Pemilu", sumber: "Sejarah nasional", link: "" }
];
