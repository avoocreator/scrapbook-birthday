// ============================================================
//  SEMUA ISI WEB DIUBAH DI FILE INI
//  Cari tanda ✏️ — itu bagian yang sebaiknya kamu tulis sendiri
// ============================================================
export const config = {
  nama: 'Gina',
  password: '2901', // tanggal & bulan ulang tahun. ✏️ ganti kalau mau
  petunjukPassword: 'Tanggal & bulan spesialmu (4 angka)',

  ucapan: [
    'Halo, Gina!',
    'Selamat ulang tahun ya. Semoga tahun ini banyak hal baik yang datang ke kamu, sekecil apa pun itu.',
    'Semoga kamu sehat, tidurmu nyenyak, dan hal-hal yang kamu usahakan pelan-pelan kesampaian.',
    'Buku kecil ini aku bikin khusus buat kamu. Santai aja jelajahinnya. 🦋',
  ], // ✏️

  // ✏️ ganti dengan hal yang benar-benar kamu perhatikan dari dia
  tentangKamu: [
    'Kamu punya selera yang lucu: kucing, kupu-kupu, dan kelinci.',
    'Kamu suka game puzzle (jadi… perhatikan baik-baik ya).',
    'Biru langit kayaknya warna yang paling “kamu”.',
    'Matcha adalah jalan ninjamu.',
  ],

  favorit: {
    hewan: ['🐱 Kucing', '🦋 Kupu-kupu', '🐰 Kelinci'],
    karakter: ['Frieren', 'Senku', 'Howl', 'Hu Tao', 'Cathy'],
    warna: ['Biru langit', 'Biru muda'],
    rasa: ['🍵 Matcha'],
  },

  pencapaian: [
    { judul: 'Pawang Kucing', nilai: 'LEGENDARY' },
    { judul: 'Pemecah Puzzle', nilai: 'LV. 99' },
    { judul: 'Penikmat Matcha', nilai: 'S+' },
    { judul: 'Bikin Orang Senyum', nilai: 'MAX' },
  ], // ✏️

  alasan: [
    'Ngobrol sama kamu bikin hari terasa lebih ringan.',
    'Kamu punya hal-hal yang kamu suka, dan itu seru buat dikenal.',
    'Cara kamu jadi diri sendiri itu menyenangkan.',
    'Aku senang bisa kenal kamu.',
    'Dunia sedikit lebih lucu karena ada kamu.',
  ], // ✏️

  quest: ['Makan sesuatu yang enak', 'Minum matcha', 'Elus kucing (atau foto kucing)', 'Tidur yang cukup', 'Senyum, ini harimu'],

  penutup: 'Sekali lagi, selamat ulang tahun, Gina. Terima kasih sudah ada. 💙', // ✏️

  // Muncul setelah 9 kepingan puzzle terkumpul. ✏️ tulis dengan kata-katamu sendiri
  pesanRahasia: [
    'Kamu menemukan semuanya. Sudah kuduga. 🧩',
    'Seperti yang sudah kamu tahu, aku suka kamu.',
    'Tiap kepingan ini aku sembunyikan sambil mikirin apa yang bakal bikin kamu senang.',
    'Nggak perlu dijawab sekarang. Hari ini cukup jadi harimu.',
  ],

  // ✏️ taruh foto di public/photos lalu ganti namanya (jpg/png boleh)
  foto: [
    { file: 'photos/foto1.svg', caption: 'Awal cerita' },
    { file: 'photos/foto2.svg', caption: 'Hari yang biasa, tapi seru' },
    { file: 'photos/foto3.svg', caption: 'Ingat ini?' },
    { file: 'photos/foto4.svg', caption: 'Favoritku' },
    { file: 'photos/foto5.svg', caption: 'Coba zoom deh…' }, // foto ke-5 menyimpan kepingan puzzle
    { file: 'photos/foto6.svg', caption: 'Lucu banget' },
    { file: 'photos/foto7.svg', caption: 'Momen kecil' },
    { file: 'photos/foto8.svg', caption: 'Sampai momen berikutnya' },
  ],

  // ✏️ Spotify: buka playlist > Share > Copy link, tempel di sini
  playlistSpotify: '',
  // ✏️ catatan kecil per lagu pilihanmu
  catatanLagu: [
    { judul: 'Lagu pertama', catatan: 'Tulis kenapa kamu pilih lagu ini.' },
    { judul: 'Lagu kedua', catatan: 'Yang ini cocok buat sore-sore.' },
    { judul: 'Lagu ketiga', catatan: 'Kalau dengar ini, aku ingat kamu.' },
  ],
}
