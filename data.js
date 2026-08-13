/* ============================================================
   BATU KUNCI — data.js
   Data contoh (mock) buat nyoba tampilan & alur SEKARANG, tanpa
   nunggu Firebase kelar. Baris yang ditandai TODO(firebase) itu
   nanti diganti jadi query ke Firestore beneran.
   ============================================================ */

// TODO(firebase): ganti array ini jadi query koleksi "users"
const TEAM = [
  { id: 'ketua',    name: 'Ketua Media Kreatif' },
  { id: 'wakil',    name: 'Wakil Ketua Media Kreatif' },
  { id: 'anggota1', name: 'Anggota 1' },
  { id: 'anggota2', name: 'Anggota 2' },
  { id: 'anggota3', name: 'Anggota 3' },
  { id: 'anggota4', name: 'Anggota 4' },
];

// TODO(firebase): ganti jadi koleksi "driveAccounts" — persen diupdate manual anggota
let DRIVE_ACCOUNTS = [
  { email: 'servermdc1@gmail.com', kelompok: 'Aktif', persen: 12 },
  { email: 'servermdc2@gmail.com', kelompok: 'Aktif', persen: 4 },
  { email: 'servermdc3@gmail.com', kelompok: 'Arsip', persen: 0 },
  { email: 'servermdc4@gmail.com', kelompok: 'Arsip', persen: 0 },
];

// TODO(firebase): ganti jadi koleksi "projects"
let PROJECTS = [
  {
    id: 'p1',
    nama: 'Logo IG Angkatan 26.2',
    deadline: '2026-08-20',
    brief: 'Revisi logo jadi rangkaian huruf U-A-T-U, konsep keystone/jembatan ala arsitektur Romawi — keystone sebagai penahan utama strukturnya.',
    assignedTo: ['ketua', 'anggota1'],
    status: 'selesai',
    aset: [
      { label: 'Logo final (PNG)', link: '', akun: 'servermdc1@gmail.com' },
    ],
  },
  {
    id: 'p2',
    nama: 'Poster Pengenalan Kepengurusan',
    deadline: '2026-08-25',
    brief: 'Betulin teks yang glitch dari hasil AI generate, lalu render ulang posternya.',
    assignedTo: ['anggota2'],
    status: 'proses',
    aset: [],
  },
  {
    id: 'p3',
    nama: 'Video Undangan Maulid Nabi',
    deadline: '2026-09-05',
    brief: 'Footage drone masjid (tanpa orang) buat background, tambah info teks & animasi sederhana.',
    assignedTo: ['wakil', 'anggota3', 'anggota4'],
    status: 'belum',
    aset: [],
  },
];

// TODO(firebase): koleksi "gallery" terpisah
let GALLERY = [];

let nextProjectNum = PROJECTS.length + 1;

/* ---------- Helper ---------- */

// Ubah link Google Drive biasa jadi link embed preview (gaperlu API key)
function driveEmbedUrl(link) {
  if (!link) return null;
  const m = link.match(/\/d\/([a-zA-Z0-9_-]{10,})/) || link.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
  return m ? `https://drive.google.com/file/d/${m[1]}/preview` : null;
}

function findUser(id) {
  return TEAM.find(u => u.id === id);
}

function initials(name) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
}

function formatTanggal(iso) {
  if (!iso) return '-';
  return new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

function daysUntil(iso) {
  const diff = new Date(iso + 'T00:00:00') - new Date(new Date().toDateString());
  return Math.round(diff / 86400000);
}
