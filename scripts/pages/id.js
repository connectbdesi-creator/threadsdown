'use strict';

const ALT = [['en', '/'], ['hi', '/hi/'], ['id', '/id/'], ['x-default', '/']];

module.exports = {
  path: '/id/',
  lang: 'id',
  alternates: ALT,
  title: 'Download Video Threads — Unduh Video & Foto Threads Gratis | Threads Download',
  ogTitle: 'Download Video Threads — Threads Download',
  description: 'Unduh video, foto, dan carousel dari postingan Threads publik secara gratis. Tanpa daftar, tanpa aplikasi, tanpa watermark. Bisa di iPhone, Android, dan komputer.',
  webApp: { name: 'Threads Download' },
  eyebrow: 'Gratis • Tanpa daftar • Tanpa watermark',
  h1: 'Download video dan foto Threads dalam hitungan detik',
  subhead: 'Tempel link postingan Threads publik, lalu simpan video, foto, atau seluruh carousel. Tanpa aplikasi dan tanpa akun.',
  body: `
<h2>Cara download video Threads</h2>
<ol>
  <li>Buka postingan di aplikasi Threads, ketuk titik tiga (⋯) atau ikon bagikan, lalu pilih <strong>Copy Link</strong> (Salin Tautan).</li>
  <li>Tempel link di kotak di atas, lalu ketuk <strong>Ambil Media</strong>.</li>
  <li>Ketuk <strong>Unduh MP4</strong> untuk video, <strong>Unduh Foto</strong> untuk foto, atau <strong>Unduh Semua (ZIP)</strong> untuk postingan berisi banyak item.</li>
</ol>

<h2>Postingan apa saja yang bisa diunduh?</h2>
<p>Video, foto tunggal, dan carousel (beberapa foto dan video dalam satu postingan). File diunduh dalam kualitas asli yang disimpan Threads, tanpa dikompres ulang dan tanpa watermark. Postingan yang hanya berisi teks tidak memiliki media untuk diunduh.</p>

<h2>Di mana file hasil unduhan disimpan?</h2>
<ul>
  <li><strong>Android:</strong> Chrome menyimpan file di folder Download. Video akan muncul di Google Foto atau galeri dalam beberapa detik.</li>
  <li><strong>iPhone:</strong> Safari menyimpan file di aplikasi File, folder Unduhan. Buka videonya, ketuk Bagikan, lalu pilih <strong>Simpan Video</strong> agar masuk ke aplikasi Foto.</li>
  <li><strong>Komputer:</strong> di folder unduhan browser Anda.</li>
</ul>

<h2>Apakah aman?</h2>
<p>Ya. Kami tidak meminta login dan tidak menyimpan unduhan atau link Anda. File dikirim langsung dari server Meta ke browser Anda. Kami memakai Google Analytics hanya untuk menghitung jumlah kunjungan.</p>

<h2>Hargai kreator</h2>
<p>Setiap postingan adalah milik kreatornya. Menyimpan untuk ditonton sendiri tidak masalah, tetapi minta izin kreator sebelum mengunggah ulang atau memakainya untuk keperluan komersial.</p>
`,
  faq: [
    ['Bagaimana cara download video Threads?', 'Salin link postingan lewat menu titik tiga atau ikon bagikan, tempel di halaman ini, ketuk Ambil Media, lalu ketuk Unduh MP4.'],
    ['Apakah Threads Download gratis?', 'Ya, sepenuhnya gratis. Tanpa akun, tanpa aplikasi, dan tanpa watermark pada file yang diunduh.'],
    ['Apakah bisa dipakai di Android dan iPhone?', 'Bisa. Berfungsi di semua browser modern, termasuk Chrome di Android dan Safari di iPhone. Tidak perlu memasang apa pun.'],
    ['Apakah video yang diunduh ada suaranya?', 'Ya, jika video aslinya bersuara. Anda mendapat file MP4 yang sama dengan yang disajikan Threads, lengkap dengan audionya.'],
    ['Bisakah semua foto dalam carousel diunduh sekaligus?', 'Bisa. Ketuk Unduh Semua (ZIP) untuk mendapatkan semua foto dan video dalam satu file ZIP. Setiap item juga bisa diunduh satu per satu.'],
    ['Kenapa video Threads saya tidak bisa diunduh?', 'Penyebab paling umum: postingan bersifat privat atau sudah dihapus, yang disalin adalah link profil, atau pratinjau terbuka terlalu lama sehingga link kedaluwarsa. Ketuk Ambil Media sekali lagi.'],
    ['Bisakah mengunduh postingan privat?', 'Tidak. Hanya postingan publik yang bisa diunduh, karena postingan privat memerlukan login dan kami tidak pernah meminta login.'],
    ['Apakah ada batas unduhan?', 'Untuk mencegah penyalahgunaan, setiap alamat IP dapat mengambil 15 postingan per menit dan mengunduh 10 file per 10 menit. Penggunaan normal tidak akan mencapai batas ini.']
  ]
};
