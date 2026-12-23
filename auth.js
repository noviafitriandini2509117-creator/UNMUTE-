
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "ISI_DARI_FIREBASE",
  authDomain: "ISI_DARI_FIREBASE",
  projectId: "ISI_DARI_FIREBASE",
  storageBucket: "ISI_DARI_FIREBASE",
  messagingSenderId: "ISI_DARI_FIREBASE",
  appId: "ISI_DARI_FIREBASE"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

tempat: {
  q: 'Tempat berikut yang dilarang untuk unjuk rasa menurut UU No. 9 Tahun 1998 adalah …',
  gambar: 'images/kuis/demo-damai.jpg',
  alt: 'Sekelompok peserta aksi damai membawa poster di jalan',
  ket: 'Sumber: dokumentasi pribadi',
  o: ['Taman kota', 'Lapangan terbuka', 'Rumah sakit', 'Alun-alun'], a: 2,
  e: 'Rumah sakit, tempat ibadah, instalasi militer, dan objek vital nasional termasuk tempat yang dikecualikan.'
},

/* ===== Status login ===== */
onAuthStateChanged(auth, u => {
  user = u;
  const masuk = !!u;
  el("dmIsi").disabled = !masuk;
  el("dmKirim").disabled = !masuk;
  el("dmLogin").hidden = masuk;
  el("dmIsi").placeholder = masuk
    ? "Tulis pertanyaan atau pendapatmu tentang materi ini…"
    : "Masuk dulu untuk menulis komentar";
  el("dmAvatar").textContent = u ? namaDari(u).charAt(0) : "?";
  gambar();
});


 /*======= BERITA =========*/

{ judul: "Judul berita",
  ringkasan: "Dua sampai tiga kalimat ringkasan dengan kata-katamu sendiri.",
  tanggal: "2026-11-10", kategori: "Kebebasan berpendapat",
  sumber: "Nama media", link: "https://alamat-berita-aslinya" },

  /* Data berita dipakai oleh berita.html dan index.html */
const HARI_INI = new Date();
const hariLalu = n => { const d = new Date(HARI_INI); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };

const BERITA = [
  /* ----- Contoh berita terkini (ganti dengan berita sungguhan) ----- */
  { judul: "Contoh: Diskusi publik membahas batas kebebasan berekspresi di media sosial",
    ringkasan: "Ini hanya contoh tampilan berita terkini. Ganti dengan berita sungguhan beserta link sumbernya.",
    tanggal: hariLalu(10), kategori: "Kebebasan berpendapat", sumber: "Contoh", link: "", contoh: true },
  { judul: "Contoh: Pelajar belajar menyampaikan pendapat secara santun lewat forum sekolah",
    ringkasan: "Entri contoh agar tab Terkini bisa dicoba. Tambahkan berita nyata dengan menyalin format di atas.",
    tanggal: hariLalu(45), kategori: "Pendidikan", sumber: "Contoh", link: "", contoh: true },
  { judul: "Contoh: Warga menyampaikan aspirasi lewat kanal aduan resmi",
    ringkasan: "Entri contoh. Berita terkini dianggap sebagai berita dalam 12 bulan terakhir.",
    tanggal: hariLalu(120), kategori: "Pemerintahan", sumber: "Contoh", link: "", contoh: true },

  /* ----- Peristiwa terdahulu ----- */
  { judul: "Deklarasi Universal Hak Asasi Manusia diadopsi PBB",
    ringkasan: "Majelis Umum PBB mengadopsi DUHAM. Pasal 19 mengakui hak setiap orang atas kebebasan berpendapat dan berekspresi.",
    tanggal: "1948-12-10", kategori: "Hukum & HAM", sumber: "PBB", link: "" },
  { judul: "Presiden Soeharto mengundurkan diri, Reformasi dimulai",
    ringkasan: "Setelah gelombang aksi mahasiswa dan masyarakat, Soeharto menyatakan berhenti sebagai presiden dan membuka era Reformasi.",
    tanggal: "1998-05-21", kategori: "Reformasi", sumber: "Sejarah nasional", link: "" },
  { judul: "UU No. 9 Tahun 1998 tentang Kemerdekaan Menyampaikan Pendapat di Muka Umum disahkan",
    ringkasan: "Undang-undang ini mengatur bentuk, tata cara, hak, dan kewajiban dalam menyampaikan pendapat di muka umum.",
    tanggal: "1998-10-26", kategori: "Kebebasan berpendapat", sumber: "Peraturan perundang-undangan", link: "" },
  { judul: "Pemilu 1999: pemilu demokratis pertama setelah Reformasi",
    ringkasan: "Pemilu diikuti banyak partai dan dianggap sebagai tonggak kembalinya kompetisi politik yang terbuka.",
    tanggal: "1999-06-07", kategori: "Pemilu", sumber: "Sejarah nasional", link: "" },
  { judul: "UU No. 40 Tahun 1999 tentang Pers disahkan",
    ringkasan: "Undang-undang ini menjamin kemerdekaan pers sebagai bagian dari hak warga negara memperoleh dan menyebarkan informasi.",
    tanggal: "1999-09-23", kategori: "Kebebasan berpendapat", sumber: "Peraturan perundang-undangan", link: "" },
  { judul: "Amandemen kedua UUD 1945 memasukkan jaminan hak berpendapat",
    ringkasan: "Perubahan kedua menambahkan bab tentang hak asasi manusia, termasuk Pasal 28E ayat (3) dan Pasal 28F.",
    tanggal: "2000-08-18", kategori: "Hukum & HAM", sumber: "MPR", link: "" },
  { judul: "Mahkamah Konstitusi dibentuk",
    ringkasan: "MK hadir untuk menguji undang-undang terhadap UUD 1945 dan menjaga hak konstitusional warga negara.",
    tanggal: "2003-08-13", kategori: "Hukum & HAM", sumber: "Mahkamah Konstitusi", link: "" },
  { judul: "Presiden dipilih langsung oleh rakyat untuk pertama kalinya",
    ringkasan: "Pemilu presiden 2004 menjadi pertama kalinya rakyat memilih presiden dan wakil presiden secara langsung.",
    tanggal: "2004-07-05", kategori: "Pemilu", sumber: "Sejarah nasional", link: "" },
  { judul: "Pilkada langsung pertama digelar",
    ringkasan: "Kepala daerah mulai dipilih langsung oleh warga di daerah masing-masing.",
    tanggal: "2005-06-01", kategori: "Pemilu", sumber: "Sejarah nasional", link: "" },
  { judul: "UU ITE disahkan, aturan baru untuk aktivitas di ruang digital",
    ringkasan: "UU No. 11 Tahun 2008 mengatur informasi dan transaksi elektronik, dan sering dibahas dalam konteks kebebasan berekspresi di dunia maya.",
    tanggal: "2008-04-21", kategori: "Digital", sumber: "Peraturan perundang-undangan", link: "" },
  { judul: "Pemilu serentak pertama: pemilihan presiden dan legislatif digelar bersamaan",
    ringkasan: "Pada 2019, pemilihan presiden dan anggota legislatif dilaksanakan pada hari yang sama untuk pertama kalinya.",
    tanggal: "2019-04-17", kategori: "Pemilu", sumber: "Sejarah nasional", link: "" },
  { judul: "Pemilu 2024 digelar",
    ringkasan: "Warga memilih presiden dan wakil presiden serta anggota legislatif dalam pemilu serentak.",
    tanggal: "2024-02-14", kategori: "Pemilu", sumber: "Sejarah nasional", link: "" }
];

{ judul: "Contoh: Diskusi publik membahas batas kebebasan berekspresi di media sosial",
  ringkasan: "Ini hanya contoh tampilan berita terkini...",
  tanggal: hariLalu(10), kategori: "Kebebasan berpendapat", sumber: "Contoh", link: "", contoh: true,
  gambar: "images/berita/diskusi-publik.jpg",
  alt: "Peserta diskusi publik duduk melingkar" },