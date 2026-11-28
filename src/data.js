// Konten disusun dari temuan wawancara S01 (IL01-IL03, EL01-EL03, GL01-GL03, DS01-DS03)
export const MODULES = [
  { id: 'kenal', icon: '🧭', title: 'Kenalan dengan Bilangan Rasional', sub: 'Pecahan, desimal, dan bilangan negatif',
    steps: [
      { h: 'Apa itu bilangan rasional?', p: ['Bilangan rasional adalah bilangan yang bisa ditulis sebagai pecahan a/b, dengan b tidak boleh 0.', 'Contoh: 3 = 3/1, 0,5 = 1/2, dan -2 = -2/1. Jadi bilangan bulat, pecahan, dan desimal pendek semuanya rasional!'] },
      { h: 'Lihat di garis bilangan', p: ['Makin ke kanan, bilangan makin besar. Makin ke kiri, makin kecil.', 'Perhatikan: -1/2 ada di kanan -3/4, jadi -1/2 lebih besar.'], nl: [[-2, '-2'], [-0.75, '-3/4'], [-0.5, '-1/2'], [0.75, '3/4'], [2, '2']] },
      { h: 'Tiga bentuk, satu nilai', p: ['1/2 = 0,5 = 50%. Bentuknya beda, letaknya di garis bilangan sama.'], nl: [[0, '0'], [0.5, '1/2 = 0,5'], [1, '1']] },
    ],
    quiz: [
      { lv: 'Mudah', q: 'Tulis bilangan 7 sebagai pecahan berpenyebut 1.', a: '7/1', hints: ['Setiap bilangan bulat bisa dibagi 1 tanpa berubah nilai.', 'Bentuknya: bilangan/1.'], ex: '7 = 7/1 karena 7 : 1 = 7.' },
      { lv: 'Sedang', q: 'Mana yang lebih besar: -1/2 atau -3/4? Tulis bilangannya.', a: '-1/2', hints: ['Bayangkan garis bilangan. Siapa yang lebih ke kanan?', '-3/4 = -0,75 dan -1/2 = -0,5.'], ex: '-0,5 lebih dekat ke 0 daripada -0,75, jadi -1/2 lebih besar.' },
      { lv: 'Sulit', q: 'Bilangan rasional tepat di tengah antara -1 dan 0 adalah ...', a: '-1/2', hints: ['Tengah dua bilangan = jumlahnya dibagi 2.', '(-1 + 0) : 2 = ...'], ex: '(-1 + 0) : 2 = -1/2.' },
    ] },
  { id: 'konversi', icon: '🔄', title: 'Pecahan ↔ Desimal', sub: 'Membagi pembilang dengan penyebut',
    steps: [
      { h: 'Pecahan jadi desimal', p: ['Garis pecahan artinya "dibagi". Jadi 3/4 = 3 : 4.', 'Pembilang selalu di depan (yang dibagi), penyebut di belakang (pembagi).'] },
      { h: 'Contoh: 3/4', p: ['3 : 4 tidak cukup, tambah koma dan nol: 30 : 4 = 7 sisa 2.', '20 : 4 = 5. Hasilnya 0,75.'] },
      { h: 'Desimal jadi pecahan', p: ['Tulis angka di belakang koma sebagai pembilang. Penyebutnya 10, 100, 1000 sesuai jumlah angka di belakang koma.', 'Contoh: 0,75 = 75/100 = 3/4 (sederhanakan dengan membagi 25).'] },
      { h: 'Desimal panjang? Pelan-pelan', p: ['0,125 punya 3 angka di belakang koma, jadi penyebutnya 1000: 125/1000.', 'Bagi atas dan bawah dengan 125: hasilnya 1/8.'] },
    ],
    quiz: [
      { lv: 'Mudah', q: 'Ubah 1/4 menjadi desimal.', a: '0.25', hints: ['1/4 artinya 1 : 4.', '10 : 4 = 2 sisa 2, lalu 20 : 4 = 5.'], ex: '1 : 4 = 0,25.' },
      { lv: 'Sedang', q: 'Ubah 3/8 menjadi desimal.', a: '0.375', hints: ['3 : 8, tambah koma dan nol.', '30 : 8 = 3 sisa 6. Lanjutkan 60 : 8.'], ex: '3 : 8 = 0,375.' },
      { lv: 'Sulit', q: 'Ubah 0,125 menjadi pecahan paling sederhana.', a: '1/8', hints: ['Ada 3 angka di belakang koma, jadi penyebutnya 1000.', '125/1000, bagi atas dan bawah dengan 125.'], ex: '0,125 = 125/1000 = 1/8.' },
    ] },
  { id: 'tambah', icon: '➕', title: 'Tambah & Kurang Pecahan', sub: 'Menyamakan penyebut selangkah demi selangkah',
    steps: [
      { h: 'Kenapa penyebut harus sama?', p: ['Kamu hanya bisa menjumlahkan potongan yang ukurannya sama. 1/2 pizza dan 1/3 pizza ukurannya beda, jadi samakan dulu.'] },
      { h: 'Langkah 1: cari kelipatan bersama', p: ['Penyebut 2 dan 3. Kelipatan 2: 2, 4, 6. Kelipatan 3: 3, 6. Yang sama terkecil: 6.'] },
      { h: 'Langkah 2: ubah pecahannya', p: ['1/2 = 3/6 (atas dan bawah dikali 3).', '1/3 = 2/6 (atas dan bawah dikali 2).'] },
      { h: 'Langkah 3: jumlahkan atasnya saja', p: ['3/6 + 2/6 = 5/6.', 'Penyebut tetap 6. Untuk pengurangan caranya sama, tinggal atasnya dikurangi.'] },
    ],
    quiz: [
      { lv: 'Mudah', q: '1/2 + 1/3 = ...', a: '5/6', hints: ['Penyebut yang sama terkecil: 6.', '3/6 + 2/6'], ex: '1/2 + 1/3 = 3/6 + 2/6 = 5/6.' },
      { lv: 'Sedang', q: '3/4 - 1/6 = ...', a: '7/12', hints: ['Kelipatan bersama 4 dan 6 yang terkecil: 12.', '9/12 - 2/12'], ex: '3/4 - 1/6 = 9/12 - 2/12 = 7/12.' },
      { lv: 'Sulit', q: '-2/3 + 3/4 = ...', a: '1/12', hints: ['Samakan penyebut menjadi 12.', '-8/12 + 9/12. Hati-hati tanda negatif!'], ex: '-8/12 + 9/12 = 1/12.' },
    ] },
  { id: 'kali', icon: '✖️', title: 'Kali & Bagi Pecahan', sub: 'Jangan sampai tertukar lagi!',
    steps: [
      { h: 'Perkalian: atas kali atas, bawah kali bawah', p: ['2/3 x 3/4 = (2 x 3)/(3 x 4) = 6/12 = 1/2.', 'Di sini penyebut tidak perlu disamakan.'] },
      { h: 'Pembagian: kali kebalikan', p: ['Kebalikan 1/2 adalah 2/1 (atas dan bawah ditukar).', 'Aturannya: a : b = a x kebalikan b.'] },
      { h: 'Contoh pembagian', p: ['3/5 : 1/2 = 3/5 x 2/1 = 6/5.', 'Ingat: yang ditukar hanya pecahan kedua (pembagi), bukan pecahan pertama.'] },
    ],
    quiz: [
      { lv: 'Mudah', q: '2/3 x 3/4 = ...', a: '1/2', hints: ['Kalikan pembilang dengan pembilang.', '6/12, lalu sederhanakan.'], ex: '2/3 x 3/4 = 6/12 = 1/2.' },
      { lv: 'Sedang', q: '3/5 : 1/2 = ...', a: '6/5', hints: ['Ubah : menjadi x, lalu balik pecahan kedua.', '3/5 x 2/1'], ex: '3/5 x 2/1 = 6/5.' },
      { lv: 'Sulit', q: 'Ibu punya 3/4 kg tepung. Tepung dibagi ke bungkus berisi 1/8 kg. Ada berapa bungkus?', a: '6', hints: ['Membagi ke bungkus berarti pembagian: 3/4 : 1/8.', '3/4 x 8/1 = 24/4'], ex: '3/4 : 1/8 = 3/4 x 8 = 24/4 = 6 bungkus.' },
    ] },
]
