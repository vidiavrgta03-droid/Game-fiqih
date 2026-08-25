import { Question } from '../types';

export const THAHARAH_QUESTIONS: Question[] = [
  // 1. Pengertian Thaharah (Mudah)
  {
    id: 1,
    category: 'Pengertian Thaharah',
    difficulty: 'mudah',
    question: 'Apa yang dimaksud dengan "thaharah" menurut istilah ilmu Fikih?',
    options: [
      { key: 'A', text: 'Membersihkan pakaian agar wangi semata' },
      { key: 'B', text: 'Bersuci dari hadas dan najis agar sah melaksanakan ibadah' },
      { key: 'C', text: 'Menghias diri dan rumah sebelum hari raya' },
      { key: 'D', text: 'Mengganti pakaian kotor dengan pakaian yang baru' }
    ],
    correctAnswer: 'B',
    explanation: 'Secara bahasa thaharah berarti bersih dan suci. Menurut istilah fikih, thaharah adalah bersuci dari hadas dan najis yang menjadi syarat sahnya ibadah seperti shalat dan thawaf.'
  },
  // 2. Hukum Thaharah (Mudah)
  {
    id: 2,
    category: 'Pengertian Thaharah',
    difficulty: 'mudah',
    question: 'Melakukan thaharah (bersuci) sebelum melaksanakan shalat lima waktu hukumnya adalah...',
    options: [
      { key: 'A', text: 'Wajib' },
      { key: 'B', text: 'Sunnah muakkad' },
      { key: 'C', text: 'Mubah' },
      { key: 'D', text: 'Makruh' }
    ],
    correctAnswer: 'A',
    explanation: 'Suci dari hadas dan najis merupakan salah satu syarat sah shalat. Tanpa bersuci terlebih dahulu, shalat yang dikerjakan tidak sah, sehingga hukumnya wajib.'
  },
  // 3. Macam-Macam Air - Air Mutlak (Mudah)
  {
    id: 3,
    category: 'Macam-Macam Air',
    difficulty: 'mudah',
    question: 'Air yang suci dan dapat menyucikan benda lain (thahir muthahhir) disebut juga...',
    options: [
      { key: 'A', text: 'Air Musta\'mal' },
      { key: 'B', text: 'Air Mutanajis' },
      { key: 'C', text: 'Air Mutlak' },
      { key: 'D', text: 'Air Musyammas' }
    ],
    correctAnswer: 'C',
    explanation: 'Air mutlak adalah air yang suci pada zatnya dan dapat menyucikan hadas maupun najis, seperti air hujan, air sumur, air laut, air sungai, air salju, air embun, dan air mata air.'
  },
  // 4. Macam Air - Air Musta'mal (Sedang)
  {
    id: 4,
    category: 'Macam-Macam Air',
    difficulty: 'sedang',
    question: 'Air yang telah digunakan untuk membasuh anggota tubuh dalam wudhu wajib dan volumenya kurang dari dua qullah disebut...',
    options: [
      { key: 'A', text: 'Air Mutlak' },
      { key: 'B', text: 'Air Musta\'mal' },
      { key: 'C', text: 'Air Mutanajis' },
      { key: 'D', text: 'Air Musyammas' }
    ],
    correctAnswer: 'B',
    explanation: 'Air musta\'mal adalah air suci tetapi tidak dapat menyucikan hadas atau najis lain (thahir ghairu muthahhir) karena sudah terpakai untuk mengangkat hadas atau menghilangkan najis.'
  },
  // 5. Macam Air - Dua Qullah (Menantang)
  {
    id: 5,
    category: 'Macam-Macam Air',
    difficulty: 'menantang',
    question: 'Batas ukuran air dua qullah dalam takaran liter modern setara dengan kurang lebih...',
    options: [
      { key: 'A', text: '50 - 60 liter' },
      { key: 'B', text: '100 - 120 liter' },
      { key: 'C', text: '216 - 270 liter' },
      { key: 'D', text: '500 - 600 liter' }
    ],
    correctAnswer: 'C',
    explanation: 'Menurut mayoritas ulama Syafi\'iyyah, dua qullah setara dengan bak berbentuk kubus berukuran sekitar 1 hasta (sekitar 60 cm kubik) atau berkapasitas sekitar 216 hingga 270 liter.'
  },
  // 6. Air Musyammas (Sedang)
  {
    id: 6,
    category: 'Macam-Macam Air',
    difficulty: 'sedang',
    question: 'Mengapa hukum menggunakan air musyammas (air yang terpanaskan matahari di wadah logam) dihukumi makruh?',
    options: [
      { key: 'A', text: 'Karena airnya berubah menjadi najis' },
      { key: 'B', text: 'Dikhawatirkan dapat menimbulkan penyakit kulit (kusta/belang)' },
      { key: 'C', text: 'Karena airnya kehilangan sifat kesuciannya' },
      { key: 'D', text: 'Karena membatalkan niat wudhu' }
    ],
    correctAnswer: 'B',
    explanation: 'Air musyammas makruh digunakan untuk bersuci pada badan di daerah panas jika disimpan dalam bejana logam selain emas dan perak karena faktor medis kekhawatiran penyakit kulit.'
  },
  // 7. Najis Mukhaffafah (Mudah)
  {
    id: 7,
    category: 'Macam & Cara Menyucikan Najis',
    difficulty: 'mudah',
    question: 'Air kencing bayi laki-laki berusia di bawah 2 tahun yang hanya meminum ASI termasuk golongan najis...',
    options: [
      { key: 'A', text: 'Mukhaffafah (ringan)' },
      { key: 'B', text: 'Mutawassithah (sedang)' },
      { key: 'C', text: 'Mughallazhah (berat)' },
      { key: 'D', text: 'Hukmiyah' }
    ],
    correctAnswer: 'A',
    explanation: 'Air kencing bayi laki-laki yang belum makan selain ASI dan berusia di bawah 2 tahun digolongkan sebagai najis mukhaffafah (najis ringan).'
  },
  // 8. Cara Menyucikan Najis Mukhaffafah (Mudah)
  {
    id: 8,
    category: 'Macam & Cara Menyucikan Najis',
    difficulty: 'mudah',
    question: 'Bagaimanakah cara menyucikan benda yang terkena najis mukhaffafah?',
    options: [
      { key: 'A', text: 'Dicuci 7 kali dan salah satunya dicampur debu suci' },
      { key: 'B', text: 'Cukup dipercikkan air mutlak secara merata pada tempat yang terkena najis' },
      { key: 'C', text: 'Direndam air panas selama satu malam' },
      { key: 'D', text: 'Diwajibkan mencuci dengan sabun hingga wangi' }
    ],
    correctAnswer: 'B',
    explanation: 'Menyucikan najis mukhaffafah cukup dengan memercikkan air suci ke seluruh bagian yang terkena najis hingga merata, meskipun airnya tidak sampai mengalir.'
  },
  // 9. Najis Mughallazhah (Mudah)
  {
    id: 9,
    category: 'Macam & Cara Menyucikan Najis',
    difficulty: 'mudah',
    question: 'Najis berat (mughallazhah) berasal dari...',
    options: [
      { key: 'A', text: 'Bangkai ikan dan belalang' },
      { key: 'B', text: 'Kotoran ayam dan sapi' },
      { key: 'C', text: 'Anjing dan babi serta keturunan salah satunya' },
      { key: 'D', text: 'Darah luka yang sedikit' }
    ],
    correctAnswer: 'C',
    explanation: 'Najis mughallazhah adalah najis yang bersumber dari anjing dan babi beserta keturunan keduanya atau salah satunya.'
  },
  // 10. Cara Menyucikan Najis Mughallazhah (Sedang)
  {
    id: 10,
    category: 'Macam & Cara Menyucikan Najis',
    difficulty: 'sedang',
    question: 'Cara menyucikan tempat atau wadah yang terkena liur anjing adalah dengan membasuhnya sebanyak...',
    options: [
      { key: 'A', text: '3 kali dengan air bersih' },
      { key: 'B', text: '5 kali dengan air mengalir' },
      { key: 'C', text: '7 kali, salah satunya dicampur tanah/debu yang suci' },
      { key: 'D', text: '10 kali menggunakan sabun antiseptik' }
    ],
    correctAnswer: 'C',
    explanation: 'Rasulullah SAW bersabda bahwa sucikannya bejana yang dijilat anjing adalah dengan mencucinya sebanyak 7 kali, dan salah satu basuhannya dicampur dengan tanah/debu yang suci.'
  },
  // 11. Najis Mutawassithah \'Ainiyah (Sedang)
  {
    id: 11,
    category: 'Macam & Cara Menyucikan Najis',
    difficulty: 'sedang',
    question: 'Najis mutawassithah yang masih berwujud nyata, memiliki warna, bau, atau rasa disebut najis...',
    options: [
      { key: 'A', text: 'Mukhaffafah' },
      { key: 'B', text: '\'Ainiyah' },
      { key: 'C', text: 'Hukmiyah' },
      { key: 'D', text: 'Ma\'fu' }
    ],
    correctAnswer: 'B',
    explanation: 'Najis \'ainiyah adalah najis yang masih tampak bendanya, warnanya, baunya, atau rasanya. Cara menyucikannya harus dihilangkan sifat-sifat najis tersebut.'
  },
  // 12. Najis Mutawassithah Hukmiyah (Sedang)
  {
    id: 12,
    category: 'Macam & Cara Menyucikan Najis',
    difficulty: 'sedang',
    question: 'Baju yang terkena air kencing orang dewasa dan sudah kering tanpa ada sisa bau, warna, maupun rasa termasuk najis...',
    options: [
      { key: 'A', text: 'Mughallazhah' },
      { key: 'B', text: 'Hukmiyah' },
      { key: 'C', text: 'Mukhaffafah' },
      { key: 'D', text: 'Musta\'mal' }
    ],
    correctAnswer: 'B',
    explanation: 'Najis hukmiyah adalah najis yang diyakini keberadaannya namun sudah tidak tampak zat, warna, bau, ataupun rasanya. Cukup disucikan dengan mengalirkan air pada bagian tersebut.'
  },
  // 13. Najis Ma\'fu (Menantang)
  {
    id: 13,
    category: 'Macam & Cara Menyucikan Najis',
    difficulty: 'menantang',
    question: 'Berikut ini contoh najis yang dimaafkan (ma\'fu) dalam shalat adalah...',
    options: [
      { key: 'A', text: 'Kotoran burung merpati dalam jumlah banyak di pakaian' },
      { key: 'B', text: 'Darah nyamuk atau jerawat dalam jumlah sedikit yang menempel di baju' },
      { key: 'C', text: 'Air kencing kucing yang mengenai sajadah' },
      { key: 'D', text: 'Air liur anjing yang sudah mengering' }
    ],
    correctAnswer: 'B',
    explanation: 'Najis ma\'fu adalah najis yang dimaafkan karena sulit dihindari (masyaqqah), seperti sedikit darah nyamuk, jerawat, atau percikan lumpur jalanan yang tidak tampak najisnya.'
  },
  // 14. Pengertian Hadas (Mudah)
  {
    id: 14,
    category: 'Hadas Kecil & Besar',
    difficulty: 'mudah',
    question: 'Keadaan tidak suci pada diri seorang muslim yang menghalangi keabsahan shalat disebut...',
    options: [
      { key: 'A', text: 'Najis' },
      { key: 'B', text: 'Hadas' },
      { key: 'C', text: 'Maksiat' },
      { key: 'D', text: 'Syubhat' }
    ],
    correctAnswer: 'B',
    explanation: 'Hadas adalah kondisi hukum (hukmiyah) pada badan yang menyebabkan seseorang terhalang untuk melakukan ibadah tertentu sebelum bersuci dengan wudhu, tayamum, atau mandi wajib.'
  },
  // 15. Contoh Hadas Kecil (Mudah)
  {
    id: 15,
    category: 'Hadas Kecil & Besar',
    difficulty: 'mudah',
    question: 'Berikut ini peristiwa yang menyebabkan seseorang berhadas kecil adalah...',
    options: [
      { key: 'A', text: 'Mimpi basah (ihtilam)' },
      { key: 'B', text: 'Buang angin (kentut)' },
      { key: 'C', text: 'Selesai haid' },
      { key: 'D', text: 'Melahirkan (wiladah)' }
    ],
    correctAnswer: 'B',
    explanation: 'Buang angin (kentut), buang air kecil, dan buang air besar merupakan penyebab hadas kecil yang disucikan dengan cara berwudhu atau tayamum.'
  },
  // 16. Cara Menyucikan Hadas Besar (Mudah)
  {
    id: 16,
    category: 'Hadas Kecil & Besar',
    difficulty: 'mudah',
    question: 'Cara menyucikan diri dari hadas besar adalah dengan melakukan...',
    options: [
      { key: 'A', text: 'Cukup berwudhu saja' },
      { key: 'B', text: 'Mandi wajib (ghusl) meratakan air ke seluruh tubuh' },
      { key: 'C', text: 'Mencuci tangan dan kaki' },
      { key: 'D', text: 'Mengganti pakaian dan memakai minyak wangi' }
    ],
    correctAnswer: 'B',
    explanation: 'Hadas besar hanya bisa disucikan dengan mandi wajib (meratakan air ke seluruh rambut dan kulit tubuh disertai niat) atau tayamum bila ada uzur syar\'i.'
  },
  // 17. Sebab Mandi Wajib (Sedang)
  {
    id: 17,
    category: 'Mandi Wajib',
    difficulty: 'sedang',
    question: 'Hal berikut yang menjadi sebab seseorang diwajibkan mandi besar bagi wanita setelah persalinan adalah...',
    options: [
      { key: 'A', text: 'Istihadhah' },
      { key: 'B', text: 'Nifas dan Wiladah' },
      { key: 'C', text: 'Keluarnya keringat dingin' },
      { key: 'D', text: 'Menyusui bayi' }
    ],
    correctAnswer: 'B',
    explanation: 'Nifas (darah setelah persalinan) dan wiladah (melahirkan) merupakan hal yang mewajibkan mandi besar bagi wanita muslimah.'
  },
  // 18. Rukun Mandi Wajib (Sedang)
  {
    id: 18,
    category: 'Mandi Wajib',
    difficulty: 'sedang',
    question: 'Rukun mandi wajib yang paling mendasar menurut mazhab Syafi\'i berjumlah...',
    options: [
      { key: 'A', text: '2 hal: Niat dan meratakan air ke seluruh tubuh (kulit dan rambut)' },
      { key: 'B', text: '6 hal sama seperti wudhu' },
      { key: 'C', text: '4 hal: Niat, membasuh wajah, tangan, dan kaki' },
      { key: 'D', text: '1 hal saja yaitu memakai sabun' }
    ],
    correctAnswer: 'A',
    explanation: 'Rukun mandi wajib ada 2: (1) Niat menghilangkan hadas besar di awal basuhan tubuh, dan (2) Mengalirkan serta meratakan air ke seluruh bagian luar badan termasuk kulit dan pangkal rambut.'
  },
  // 19. Rukun Wudhu (Mudah)
  {
    id: 19,
    category: 'Wudhu (Rukun, Syarat, Batal)',
    difficulty: 'mudah',
    question: 'Berapakah jumlah rukun wudhu yang wajib dipenuhi agar wudhu sah?',
    options: [
      { key: 'A', text: '4 rukun' },
      { key: 'B', text: '5 rukun' },
      { key: 'C', text: '6 rukun' },
      { key: 'D', text: '8 rukun' }
    ],
    correctAnswer: 'C',
    explanation: 'Rukun wudhu ada 6: (1) Niat, (2) Membasuh wajah, (3) Membasuh kedua tangan sampai siku, (4) Mengusap sebagian kepala, (5) Membasuh kedua kaki sampai mata kaki, dan (6) Tertib.'
  },
  // 20. Batas Membasuh Tangan Saat Wudhu (Mudah)
  {
    id: 20,
    category: 'Wudhu (Rukun, Syarat, Batal)',
    difficulty: 'mudah',
    question: 'Batas membasuh kedua tangan yang merupakan rukun wudhu adalah...',
    options: [
      { key: 'A', text: 'Sampai pergelangan tangan saja' },
      { key: 'B', text: 'Sampai kedua siku tangan' },
      { key: 'C', text: 'Sampai bahu' },
      { key: 'D', text: 'Hanya jari-jemari tangan' }
    ],
    correctAnswer: 'B',
    explanation: 'Sesuai Surah Al-Maidah ayat 6, tangan wajib dibasuh hingga mencakup kedua siku (ilal-marafiq).'
  },
  // 21. Perbedaan Rukun dan Sunnah Wudhu (Sedang)
  {
    id: 21,
    category: 'Wudhu (Rukun, Syarat, Batal)',
    difficulty: 'sedang',
    question: 'Manakah di antara pilihan berikut yang merupakan AMALAN SUNNAH dalam berwudhu (bukan rukun)?',
    options: [
      { key: 'A', text: 'Membasuh seluruh wajah' },
      { key: 'B', text: 'Mengusap kedua telinga luar dan dalam' },
      { key: 'C', text: 'Membasuh kedua kaki hingga mata kaki' },
      { key: 'D', text: 'Niat ketika membasuh wajah' }
    ],
    correctAnswer: 'B',
    explanation: 'Mengusap kedua telinga, berkumur-kumur (madhmadhoh), menghirup air ke hidung (istinsyaq), dan mendahulukan anggota kanan adalah sunnah wudhu.'
  },
  // 22. Pembatal Wudhu - Bersentuhan Kulit (Menantang)
  {
    id: 22,
    category: 'Wudhu (Rukun, Syarat, Batal)',
    difficulty: 'menantang',
    question: 'Menurut mazhab Imam Syafi\'i, bersentuhan kulit antara laki-laki dan perempuan yang bukan mahram membatalkan wudhu apabila...',
    options: [
      { key: 'A', text: 'Hanya jika disertai syahwat' },
      { key: 'B', text: 'Bersentuhan secara langsung tanpa penghalang (lapisan)' },
      { key: 'C', text: 'Hanya jika keduanya masih anak-anak' },
      { key: 'D', text: 'Tidak membatalkan wudhu sama sekali' }
    ],
    correctAnswer: 'B',
    explanation: 'Dalam mazhab Syafi\'i, bersentuhan langsung kulit dengan kulit antara laki-laki dan perempuan ajnabiyyah (bukan mahram) yang sudah baligh tanpa penghalang membatalkan wudhu.'
  },
  // 23. Pembatal Wudhu - Tidur (Sedang)
  {
    id: 23,
    category: 'Wudhu (Rukun, Syarat, Batal)',
    difficulty: 'sedang',
    question: 'Kondisi tidur yang TIDAK membatalkan wudhu adalah...',
    options: [
      { key: 'A', text: 'Tidur terlentang di atas kasur' },
      { key: 'B', text: 'Tidur dalam posisi duduk menetap di lantai/tempat duduknya' },
      { key: 'C', text: 'Tidur telungkup saat mendengar khutbah' },
      { key: 'D', text: 'Tidur bersandar pada dinding yang miring' }
    ],
    correctAnswer: 'B',
    explanation: 'Tidur dalam keadaan duduk yang kokoh dan menetapkan pantatnya pada alas duduk (mumakkanun maq\'adahu) tidak membatalkan wudhu karena terjaga dari keluarnya angin.'
  },
  // 24. Tayamum - Sebab (Mudah)
  {
    id: 24,
    category: 'Tayamum',
    difficulty: 'mudah',
    question: 'Tayamum adalah cara bersuci pengganti wudhu atau mandi wajib yang dilakukan dengan menggunakan...',
    options: [
      { key: 'A', text: 'Air kelapa murni' },
      { key: 'B', text: 'Debu atau tanah yang suci' },
      { key: 'C', text: 'Batu kerikil yang dicuci' },
      { key: 'D', text: 'Kain lap yang bersih' }
    ],
    correctAnswer: 'B',
    explanation: 'Tayamum dilakukan menggunakan tanah atau debu yang suci, kering, dan tidak bercampur dengan kapur atau najis.'
  },
  // 25. Anggota Tubuh dalam Tayamum (Mudah)
  {
    id: 25,
    category: 'Tayamum',
    difficulty: 'mudah',
    question: 'Anggota tubuh yang diusap saat bertayamum hanya terdiri dari...',
    options: [
      { key: 'A', text: 'Wajah dan kedua tangan sampai siku' },
      { key: 'B', text: 'Wajah, kepala, dan kedua kaki' },
      { key: 'C', text: 'Kedua telapak tangan dan telinga' },
      { key: 'D', text: 'Seluruh badan dari kepala hingga kaki' }
    ],
    correctAnswer: 'A',
    explanation: 'Anggota tayamum hanya dua: mengusap wajah dan mengusap kedua tangan sampai siku, masing-masing dengan satu tepukan debu suci.'
  },
  // 26. Sebab Boleh Tayamum (Sedang)
  {
    id: 26,
    category: 'Tayamum',
    difficulty: 'sedang',
    question: 'Berikut yang BUKAN merupakan alasan sah diperbolehkannya tayamum adalah...',
    options: [
      { key: 'A', text: 'Tidak ada air setelah berusaha mencarinya' },
      { key: 'B', text: 'Sakit berat yang berbahaya jika terkena air berdasarkan dokter' },
      { key: 'C', text: 'Malas mengambil air wudhu karena cuaca agak sejuk' },
      { key: 'D', text: 'Air yang ada hanya cukup untuk kebutuhan minum menyambung hidup' }
    ],
    correctAnswer: 'C',
    explanation: 'Rasa malas bukan alasan syar\'i. Tayamum hanya boleh jika tidak menemukan air, ada bahaya sakit jika kena air, atau air sangat dibutuhkan untuk minum.'
  },
  // 27. Masa Berlaku Satu Kali Tayamum (Menantang)
  {
    id: 27,
    category: 'Tayamum',
    difficulty: 'menantang',
    question: 'Satu kali tayamum sah digunakan untuk melaksanakan...',
    options: [
      { key: 'A', text: 'Lima waktu shalat fardhu berturut-turut' },
      { key: 'B', text: 'Satu shalat fardhu dan beberapa shalat sunnah' },
      { key: 'C', text: 'Semua shalat fardhu selama belum buang air' },
      { key: 'D', text: 'Dua kali shalat fardhu dalam satu hari' }
    ],
    correctAnswer: 'B',
    explanation: 'Menurut mazhab Syafi\'i, satu kali tayamum hanya berlaku untuk satu kali shalat fardhu, meskipun boleh diikuti dengan beberapa shalat sunnah selagi belum batal.'
  },
  // 28. Istinja' - Pengertian (Mudah)
  {
    id: 28,
    category: 'Adab Bersuci & Istinja',
    difficulty: 'mudah',
    question: 'Membersihkan kotoran yang keluar dari dua jalan (qubul atau dubur) disebut...',
    options: [
      { key: 'A', text: 'Istinja\'' },
      { key: 'B', text: 'Istisqa\'' },
      { key: 'C', text: 'Istikharah' },
      { key: 'D', text: 'Isti\'adzah' }
    ],
    correctAnswer: 'A',
    explanation: 'Istinja\' secara bahasa berarti memutus atau menghilangkan. Menurut istilah adalah membersihkan apa yang keluar dari qubul atau dubur dengan air atau batu/benda padat yang suci.'
  },
  // 29. Benda untuk Istijmar (Batu) (Sedang)
  {
    id: 29,
    category: 'Adab Bersuci & Istinja',
    difficulty: 'sedang',
    question: 'Jika tidak ada air, bersuci setelah buang air boleh menggunakan batu (istijmar) dengan syarat minimal menggunakan...',
    options: [
      { key: 'A', text: '1 buah kerikil kecil' },
      { key: 'B', text: '3 buah batu atau 1 batu dengan 3 sisi berbeda yang bersih dan kesat' },
      { key: 'C', text: 'Batu licin mengkilap' },
      { key: 'D', text: 'Kertas yang bertuliskan ayat suci' }
    ],
    correctAnswer: 'B',
    explanation: 'Syarat beristijmar dengan batu minimal 3 kali usapan (3 batu atau 3 sudut batu yang berbeda), batunya suci, kering, dan dapat mengangkat kotoran.'
  },
  // 30. Adab di Kamar Mandi (Mudah)
  {
    id: 30,
    category: 'Adab Bersuci & Istinja',
    difficulty: 'mudah',
    question: 'Saat masuk ke kamar mandi atau toilet, kita disunnahkan mendahulukan kaki...',
    options: [
      { key: 'A', text: 'Kanan' },
      { key: 'B', text: 'Kiri' },
      { key: 'C', text: 'Bebas mana saja' },
      { key: 'D', text: 'Melompat dengan kedua kaki' }
    ],
    correctAnswer: 'B',
    explanation: 'Adab memasuki kamar mandi adalah mendahulukan kaki kiri sambil membaca doa perlindungan dari godaan setan keji (khubutsi wal khabaits), dan keluar dengan kaki kanan.'
  },
  // 31. Air yang Mengalir vs Air Menggenang (Sedang)
  {
    id: 31,
    category: 'Macam-Macam Air',
    difficulty: 'sedang',
    question: 'Jika air dalam ember kurang dari dua qullah kemasukan kotoran cicak dan tidak berubah warnanya, hukum air tersebut adalah...',
    options: [
      { key: 'A', text: 'Tetap suci dan menyucikan' },
      { key: 'B', text: 'Air mutanajis (menjadi najis dan tidak boleh untuk berwudhu)' },
      { key: 'C', text: 'Air musyammas' },
      { key: 'D', text: 'Air musta\'mal' }
    ],
    correctAnswer: 'B',
    explanation: 'Air yang kurang dari dua qullah akan menjadi mutanajis apabila kejatuhan najis, meskipun rasa, bau, atau warnanya belum mengalami perubahan fisik.'
  },
  // 32. Tertib dalam Wudhu (Sedang)
  {
    id: 32,
    category: 'Wudhu (Rukun, Syarat, Batal)',
    difficulty: 'sedang',
    question: 'Apa arti rukun wudhu yang ke-6, yaitu "TERTIB"?',
    options: [
      { key: 'A', text: 'Tidak berbicara saat wudhu' },
      { key: 'B', text: 'Melakukan basuhan secara berurutan sesuai syariat' },
      { key: 'C', text: 'Menghemat penggunaan air wudhu' },
      { key: 'D', text: 'Menghadap ke arah kiblat' }
    ],
    correctAnswer: 'B',
    explanation: 'Tertib artinya mengerjakan rukun-rukun wudhu secara berurutan: niat bersamaan membasuh wajah, tangan hingga siku, sebagian kepala, lalu kaki hingga mata kaki.'
  },
  // 33. Hal yang Dilarang Bagi Orang yang Berhadas Besar (Menantang)
  {
    id: 33,
    category: 'Hadas Kecil & Besar',
    difficulty: 'menantang',
    question: 'Manakah amalan yang DIHARAMKAN bagi orang yang berhadas besar, namun BOLEH bagi orang yang berhadas kecil?',
    options: [
      { key: 'A', text: 'Melaksanakan shalat fardhu' },
      { key: 'B', text: 'Membaca ayat-ayat Al-Qur\'an dengan niat tilawah dan berdiam diri di dalam masjid' },
      { key: 'C', text: 'Melakukan sujud tilawah' },
      { key: 'D', text: 'Melaksanakan ibadah thawaf di Ka\'bah' }
    ],
    correctAnswer: 'B',
    explanation: 'Orang yang berhadas kecil boleh membaca Al-Qur\'an (tanpa menyentuh mushaf) dan boleh berdiam di masjid, sedangkan orang yang junub/hadas besar dilarang membaca Al-Qur\'an dan dilarang berdiam diri di masjid.'
  },
  // 34. Syarat Sah Wudhu (Sedang)
  {
    id: 34,
    category: 'Wudhu (Rukun, Syarat, Batal)',
    difficulty: 'sedang',
    question: 'Memastikan tidak ada cat minyak atau zat kedap air yang menghalangi sampainya air ke kulit termasuk dalam...',
    options: [
      { key: 'A', text: 'Sunnah wudhu' },
      { key: 'B', text: 'Syarat sah wudhu' },
      { key: 'C', text: 'Makruh wudhu' },
      { key: 'D', text: 'Pembatal shalat' }
    ],
    correctAnswer: 'B',
    explanation: 'Salah satu syarat sah wudhu adalah tidak adanya penghalang (mani\') seperti kutek, cat tahan air, atau lilin yang mencegah air membasahi kulit anggota wudhu.'
  },
  // 35. Bangkai yang Suci (Menantang)
  {
    id: 35,
    category: 'Macam & Cara Menyucikan Najis',
    difficulty: 'menantang',
    question: 'Pada umumnya bangkai binatang adalah najis, KECUALI bangkai dua jenis hewan berikut yang dihalalkan dan suci, yaitu...',
    options: [
      { key: 'A', text: 'Ikan dan belalang' },
      { key: 'B', text: 'Ayam dan burung' },
      { key: 'C', text: 'Sapi dan kambing' },
      { key: 'D', text: 'Cacing dan ulat buah' }
    ],
    correctAnswer: 'A',
    explanation: 'Rasulullah SAW bersabda: "Dihalalkan bagi kita dua macam bangkai dan dua macam darah. Dua bangkai itu adalah ikan dan belalang..." (HR. Ahmad dan Ibnu Majah).'
  },
  // 36. Membasuh Telinga Saat Wudhu (Sedang)
  {
    id: 36,
    category: 'Wudhu (Rukun, Syarat, Batal)',
    difficulty: 'sedang',
    question: 'Doa setelah wudhu disunnahkan dibaca sambil...',
    options: [
      { key: 'A', text: 'Menghadap kiblat dan menengadahkan tangan' },
      { key: 'B', text: 'Menutup mata rapat-rapat' },
      { key: 'C', text: 'Berjalan meninggalkan tempat wudhu' },
      { key: 'D', text: 'Membasahi kembali kaki' }
    ],
    correctAnswer: 'A',
    explanation: 'Setelah selesai berwudhu disunnahkan berdiri menghadap kiblat, mengangkat kedua tangan, dan membaca syahadat serta doa permohonan menjadi golongan orang bertaubat dan menyucikan diri.'
  }
];

// Helper to get random shuffled 10 questions with proper difficulty distribution
export function getGameQuestions(count: number = 10): Question[] {
  const mudah = THAHARAH_QUESTIONS.filter(q => q.difficulty === 'mudah');
  const sedang = THAHARAH_QUESTIONS.filter(q => q.difficulty === 'sedang');
  const menantang = THAHARAH_QUESTIONS.filter(q => q.difficulty === 'menantang');

  // 4 mudah, 4 sedang, 2 menantang for 10 rounds
  const shuffle = <T>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

  const selectedMudah = shuffle(mudah).slice(0, 4);
  const selectedSedang = shuffle(sedang).slice(0, 4);
  const selectedMenantang = shuffle(menantang).slice(0, 2);

  const combined = shuffle([...selectedMudah, ...selectedSedang, ...selectedMenantang]);
  return combined.slice(0, count);
}
