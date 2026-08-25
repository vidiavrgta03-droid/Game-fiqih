export interface StudyTopic {
  id: string;
  title: string;
  badge: string;
  icon: string;
  summary: string;
  points: {
    label: string;
    description: string;
    details?: string[];
  }[];
}

export const STUDY_TOPICS: StudyTopic[] = [
  {
    id: 'thaharah-dasar',
    title: 'Pengertian & Pembagian Thaharah',
    badge: 'Dasar Fikih',
    icon: 'Sparkles',
    summary: 'Thaharah secara bahasa artinya bersih dan suci. Menurut syariat fikih, thaharah adalah bersuci dari hadas dan najis sebagai syarat sah ibadah.',
    points: [
      {
        label: 'Tujuan Thaharah',
        description: 'Menjadikan badan, pakaian, dan tempat suci sehingga sah untuk melaksanakan ibadah seperti shalat, thawaf, dan memegang mushaf Al-Qur\'an.'
      },
      {
        label: 'Dua Bentuk Bersuci',
        description: '1. Bersuci dari Najis (menghilangkan kotoran fisik pada badan/pakaian/tempat).\n2. Bersuci dari Hadas (menghilangkan status hukum ketidaksucian badan melalui wudhu, tayamum, atau mandi wajib).'
      }
    ]
  },
  {
    id: 'macam-air',
    title: 'Macam-Macam Air untuk Bersuci',
    badge: 'Media Bersuci',
    icon: 'Droplets',
    summary: 'Air merupakan alat utama bersuci. Air dibagi menjadi 4 kategori hukum:',
    points: [
      {
        label: '1. Air Mutlak (Thahir Muthahhir)',
        description: 'Air suci dan menyucikan. Contoh: Air hujan, sumur, laut, sungai, salju, embun, dan mata air.'
      },
      {
        label: '2. Air Musyammas',
        description: 'Air suci dan menyucikan tetapi makruh dipakai pada tubuh jika dipanaskan matahari di dalam bejana logam selain emas dan perak.'
      },
      {
        label: '3. Air Musta\'mal & Thahir Ghairu Muthahhir',
        description: 'Air suci tapi TIDAK menyucikan hadas/najis lain. Contoh: Air bekas wudhu wajib (< 2 qullah) dan air yang berubah sifat karena benda suci (air teh, air kopi).'
      },
      {
        label: '4. Air Mutanajis',
        description: 'Air yang terkena najis. Jika volumenya kurang dari 2 qullah (± 216 liter), otomatis menjadi najis meski tidak berubah warna/bau/rasa.'
      }
    ]
  },
  {
    id: 'macam-najis',
    title: '3 Macam Najis & Cara Menyucikannya',
    badge: 'Klasifikasi Najis',
    icon: 'ShieldAlert',
    summary: 'Najis adalah kotoran yang menghalangi sahnya shalat.',
    points: [
      {
        label: '1. Najis Mukhaffafah (Ringan)',
        description: 'Air kencing bayi laki-laki usia < 2 tahun yang belum makan apapun selain ASI.',
        details: ['Cara menyucikan: Percikkan air mutlak secara merata ke tempat yang terkena najis.']
      },
      {
        label: '2. Najis Mutawassithah (Sedang)',
        description: 'Darah, nanah, kotoran manusia/hewan, muntah, bangkai selain ikan & belalang.',
        details: [
          'Ainiyah (tampak wujud/warna/bau): Basuh hingga hilang wujud, rasa, warna, dan baunya.',
          'Hukmiyah (sudah kering tak berbau/berwarna): Cukup alirkan air di atasnya satu kali.'
        ]
      },
      {
        label: '3. Najis Mughallazhah (Berat)',
        description: 'Najis dari anjing dan babi serta keturunan keduanya.',
        details: ['Cara menyucikan: Basuh 7 kali dengan air bersih, salah satunya dicampur debu/tanah suci.']
      }
    ]
  },
  {
    id: 'hadas-wudhu',
    title: 'Hadas & Tata Cara Wudhu',
    badge: 'Bersuci Hadas Kecil',
    icon: 'HandMetal',
    summary: 'Hadas kecil disucikan dengan wudhu atau tayamum.',
    points: [
      {
        label: '6 Rukun Wudhu (Wajib)',
        description: '1. Niat saat membasuh wajah\n2. Membasuh seluruh wajah\n3. Membasuh kedua tangan sampai siku\n4. Mengusap sebagian kepala\n5. Membasuh kedua kaki sampai mata kaki\n6. Tertib (berurutan)'
      },
      {
        label: 'Sunnah-Sunnah Wudhu',
        description: 'Membaca Basmalah, berkumur-kumur, istinsyaq (hirup air ke hidung), membasuh telinga, mendahulukan bagian kanan, mengulang 3x, dan berdoa menghadap kiblat.'
      },
      {
        label: 'Pembatal Wudhu',
        description: 'Keluarnya sesuatu dari kubul/dubur, tidur hilang kesadaran (kecuali duduk mantap), hilang akal (mabuk/pingsan), sentuhan kulit lawan jenis non-mahram baligh tanpa penghalang, dan menyentuh kemaluan dengan telapak tangan.'
      }
    ]
  },
  {
    id: 'tayamum-mandi',
    title: 'Tayamum & Mandi Wajib',
    badge: 'Darurat & Hadas Besar',
    icon: 'Waves',
    summary: 'Tayamum adalah pengganti wudhu/mandi wajib saat darurat. Mandi wajib adalah penyucian hadas besar.',
    points: [
      {
        label: 'Sebab Tayamum',
        description: 'Tidak ada air setelah mencari, sakit yang membahayakan bila kena air, atau air hanya cukup untuk konsumsi menyambung hidup.'
      },
      {
        label: 'Rukun Tayamum',
        description: '1. Niat\n2. Mengusap wajah dengan debu suci\n3. Mengusap kedua tangan sampai siku\n4. Tertib (Hanya berlaku untuk 1 kali shalat fardhu).'
      },
      {
        label: 'Rukun Mandi Wajib (Ghusl)',
        description: '1. Niat mengangkat hadas besar saat air pertama menyentuh tubuh.\n2. Mengalirkan dan meratakan air ke seluruh tubuh (termasuk sela rambut dan lipatan kulit).'
      }
    ]
  }
];
