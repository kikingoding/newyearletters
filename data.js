// EDIT DI SINI
const PENGIRIM = 'Khairazki';
const TTD = 'Azki';
const PESAN_UMUM = 'Terima kasih sudah menemaniku sampai sekarang. Semoga kita tetap berteman, ya.';

// Ganti nama, sandi, dan pesan tiap teman
const TEMAN = Array.from({ length: 20 }, (_, i) => ({
  nama: 'Teman ' + (i + 1),
  sandi: 'sandi' + (i + 1),
  pesan: PESAN_UMUM,
  foto: 'foto/' + (i + 1) + '.jpg'
}));

Object.assign(TEMAN[0], { nama: 'Sabina',
   sandi: 'smiskieu',
   pesan: 'Happy New Year! Thank you for being part of my 2026. Im genuinely glad that our paths crossed and that I got to know you this year. I hope 2027 treats you kindly, brings you closer to everything you have been wishing for, and gives you plenty of reasons to be happy. Please take care of yourself, and I hope we get to make more memories together.',
   foto: 'sabina.jpeg' });

Object.assign(TEMAN[1], { nama: 'Dewa', sandi: 'iDonatr', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[2], { nama: 'Kimberly', sandi: 'wilOuszichie_e', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[3], { nama: 'Shabine', sandi: 'iheartlv', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[4], { nama: 'Keen', sandi: 'cntflmaface', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[5], { nama: 'Kendrik', sandi: 'iPeembully', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[6], { nama: 'Hale', sandi: 'HaleArc', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[7], { nama: 'Mourine', sandi: 'miniskirht', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[8], { nama: 'Asachya', sandi: 'cimheng', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[9], { nama: 'Navaro', sandi: 'varxturner', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[10], { nama: 'Mayisha', sandi: 'polaroips', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[11], { nama: 'Xavera', sandi: 'petitcrepuscule', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[12], { nama: 'Elkairo', sandi: 'elkazair', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[13], { nama: 'Chloe', sandi: 'chl0_0e', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[14], { nama: 'Aeloria', sandi: 'ipembaluzz', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[15], { nama: 'Eloudys', sandi: 'kissqndtell', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[16], { nama: 'Rosemary', sandi: 'xiweig', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[17], { nama: 'Fay', sandi: 'jn0ckv', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[18], { nama: 'Kiyel', sandi: 'ivorietty', pesan: 'Pesan khusus untuk Ayu.' });
Object.assign(TEMAN[19], { nama: 'Sandy', sandi: 'sho4woojin', pesan: 'Pesan khusus untuk Ayu.' });
// Contoh mengubah satu orang (nomor mulai dari 0):
// Contoh mengubah satu orang (nomor mulai dari 0):
// Object.assign(TEMAN[0], { nama: 'Ayu', sandi: 'kucing', pesan: 'Pesan khusus untuk Ayu.' });
