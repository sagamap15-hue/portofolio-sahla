export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspectClass?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  accent: 'pink' | 'green';
  rotateClass: string;
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  organizer?: string;
  role: string;
  year: string;
  summary: string;
  tasks: {
    label?: string;
    detail: string;
  }[];
  tools: string[];
  accent: 'pink' | 'green';
  rotateClass: string;
  coverSrc: string;
  coverAlt: string;
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export const OWNER_PROFILE = {
  name: 'Sahla Aulia Panatagama',
  nickname: 'Sahla',
  major: 'Mahasiswa Hubungan Masyarakat dan Komunikasi Digital',
  university: 'Universitas Negeri Jakarta',
  instagramHandle: '@shlaauliaa',
  instagramUrl: 'https://instagram.com/shlaauliaa',
  email: 'sagamap.15@gmail.com',
  mailtoUrl: 'mailto:sagamap.15@gmail.com',
  aboutPhoto: {
    src: '/assets/aistudio/IMG_8113_655758d4.png',
    alt: 'Sahla Aulia Panatagama berfoto di depan jendela merah',
  },
  heroPhotos: [
    {
      src: '/assets/aistudio/IMG_3203_644a8a97.jpeg',
      alt: 'Foto polaroid Sahla sedang melukis mural bersama komunitas Ngakarya',
      caption: 'mural bareng @ngakarya',
    },
    {
      src: '/assets/aistudio/IMG_9405_52386849.jpeg',
      alt: 'Sahla memakai almamater UNJ sambil memegang kamera saat dokumentasi acara',
      caption: 'on duty megang kamera',
    },
  ],
};

export const HARD_SKILLS: string[] = [
  'Social Media Management',
  'Content Planning',
  'Content Creation',
  'Photography',
  'Photo Editing',
  'Video Editing',
];

export const SOFTWARE_TOOLS: string[] = [
  'Canva',
  'Adobe Lightroom',
  'CapCut',
  'Microsoft Office',
  'Google Workspace',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-ngakarya',
    role: 'Volunteer Komunitas',
    organization: '@ngakarya',
    period: 'Komunitas Seni & Ruang Publik',
    summary:
      'Jadi volunteer di komunitas @ngakarya. Ikut ngecat mural bareng di kegiatan Kata Tembok, mendampingi anak-anak di Kelas Canvas, dan ikut dalam pameran instalasi ruang publik Saling Sangga.',
    highlights: [
      'Ikut kegiatan Kata Tembok: ngecat mural bareng di ruang publik.',
      'Mendampingi anak-anak di Kelas Canvas saat menggambar dan mewarnai.',
      'Terlibat di pameran instalasi ruang publik Saling Sangga.',
    ],
    accent: 'pink',
    rotateClass: 'md:-rotate-1',
    images: [
      {
        src: '/assets/aistudio/IMG_9400_7bbae579.jpeg',
        alt: 'Sahla mencelupkan kuas cat saat kegiatan mural Kata Tembok bersama Ngakarya',
        caption: 'Ngecat mural di Kata Tembok',
      },
      {
        src: '/assets/aistudio/IMG_9397_f5102967.jpeg',
        alt: 'Sahla melukis dinding ruangan berwarna hijau dan oranye',
        caption: 'Melukis mural dinding bareng tim',
      },
      {
        src: '/assets/aistudio/IMG_9395_f3ad01ae.jpeg',
        alt: 'Sahla mendampingi anak menggambar di Kelas Canvas',
        caption: 'Nemenin adik-adik di Kelas Canvas',
      },
      {
        src: '/assets/aistudio/IMG_9394_a2fe7893.jpeg',
        alt: 'Foto bersama anak-anak peserta Kelas Canvas memamerkan hasil gambar mereka',
        caption: 'Pamer hasil gambar bareng',
      },
      {
        src: '/assets/aistudio/IMG_9393_e7ad59b0.jpeg',
        alt: 'Sahla membimbing anak mewarnai di meja belajar Kelas Canvas',
        caption: 'Momen seru di Kelas Canvas',
      },
      {
        src: '/assets/aistudio/IMG_9399_3f5898af.jpeg',
        alt: 'Tim Ngakarya melukis mural besar di tepi jalan menggunakan tangga',
        caption: 'Gotong royong mural Kata Tembok',
      },
      {
        src: '/assets/aistudio/IMG_9398_a8b75e2c.jpeg',
        alt: 'Foto bersama seluruh relawan di atas perancah setelah mengecat langit-langit ruangan',
        caption: 'Full team kelar ngecat',
      },
      {
        src: '/assets/aistudio/IMG_9396_e742db9d.jpeg',
        alt: 'Kolase dokumentasi kegiatan Kelas Canvas bersama anak-anak',
        caption: 'Kolase momen Kelas Canvas',
      },
      {
        src: '/assets/aistudio/IMG_9402_c16caec8.jpeg',
        alt: 'Tiga kartu tanda anggota komunitas Saling Sangga Ngakarya',
        caption: 'ID Card Saling Sangga',
      },
      {
        src: '/assets/aistudio/IMG_9401_bacf606b.jpeg',
        alt: 'Instalasi pameran ruang publik Saling Sangga yang memajang bingkai gambar anak-anak',
        caption: 'Pameran instalasi Saling Sangga',
      },
      {
        src: '/assets/aistudio/IMG_9403_38cd673b.jpeg',
        alt: 'Foto hitam putih seluruh anggota komunitas Ngakarya di depan rumah instalasi',
        caption: 'Foto bareng keluarga @ngakarya',
      },
    ],
  },
  {
    id: 'exp-apk-premium',
    role: 'Admin Instagram Apk Premium',
    organization: '@appremium.gamaak',
    period: '2023 – sekarang',
    summary:
      'Admin akun jualan apk premium dari 2023 sampai sekarang. Tugasnya bikin konten promosi, membalas pesan pelanggan, dan menjaga akun tetap aktif.',
    highlights: [
      'Kelola akun Instagram harian, termasuk kerapian feed dan highlight.',
      'Bikin dan upload konten promosi.',
      'Melayani pelanggan lewat DM Instagram dan WhatsApp dengan cepat dan ramah.',
      'Menjaga interaksi akun agar tetap aktif.',
    ],
    accent: 'green',
    rotateClass: 'md:rotate-1',
    images: [
      {
        src: '/assets/aistudio/IMG_9392_0bd6a987.png',
        alt: 'Tangkapan layar profil Instagram @appremium.gamaak yang dikelola Sahla',
        caption: 'Profil & feed @appremium.gamaak',
      },
    ],
  },
  {
    id: 'exp-ig-sekolah',
    role: 'Admin Instagram Resmi Sekolah',
    organization: '@sman109_jkt',
    period: '2024',
    summary:
      'Dipercaya menjadi admin Instagram resmi SMAN 109 Jakarta selama 2024. Tugasnya bikin konten informasi sekolah, menulis caption, serta foto dan bikin Reels saat ada kegiatan sekolah.',
    highlights: [
      'Bikin konten informasi sekolah yang jelas untuk siswa dan orang tua.',
      'Menulis caption postingan yang rapi dan mudah dibaca.',
      'Dokumentasi foto dan video setiap kegiatan sekolah untuk arsip dan postingan.',
    ],
    accent: 'pink',
    rotateClass: 'md:-rotate-1',
    images: [
      {
        src: '/assets/aistudio/IMG_9419_5f1879f3.png',
        alt: 'Cuplikan Reels School Tour SMAN 109 Jakarta (@sman109_jkt) menampilkan Sahla dan temannya',
        caption: 'Reels School Tour @sman109_jkt',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-festa',
    number: '01',
    title: 'Volunteer FESTA 2026',
    organizer: 'Desa Pendidikan',
    role: 'Divisi Publikasi, Dokumentasi, dan Desain (PDD)',
    year: '2026',
    summary:
      'Divisi PDD di Festival Anak Desa Pendidikan. Fokusnya menyiapkan konten promosi untuk media sosial dan mendukung kebutuhan visual sebelum maupun selama acara.',
    tasks: [
      { detail: 'Bikin konten promosi untuk media sosial acara.' },
      { detail: 'Desain banner dan materi publikasi kegiatan.' },
      { detail: 'Bantu menyebarkan informasi acara.' },
      { detail: 'Dukung kebutuhan visual sebelum dan selama kegiatan.' },
    ],
    tools: ['Canva', 'CapCut'],
    accent: 'pink',
    rotateClass: 'md:-rotate-1',
    coverSrc: '/assets/aistudio/IMG_9410_bae03022.png',
    coverAlt: 'Cuplikan Reels Instagram promosi H-3 FESTA 2026 oleh Desa Pendidikan',
    images: [
      {
        src: '/assets/aistudio/IMG_9410_bae03022.png',
        alt: 'Cuplikan Reels Instagram promosi H-3 FESTA 2026',
        caption: 'Reels countdown H-3 FESTA 2026',
      },
      {
        src: '/assets/aistudio/IMG_9413_5f87b655.png',
        alt: 'Desain poster Festival Anak 2026 dan info open sponsorship',
        caption: 'Poster & info partnership Festival Anak 2026',
      },
    ],
  },
  {
    id: 'proj-interest',
    number: '02',
    title: 'Event Interest 2026',
    organizer: 'INTEREST Festival Budaya',
    role: 'Dokumentasi Konten Instagram',
    year: '2026',
    summary:
      'Tim dokumentasi konten Instagram saat hari acara INTEREST 2026. Ambil foto dan video, edit, lalu upload secara real-time selama acara berlangsung.',
    tasks: [
      { detail: 'Dokumentasi seluruh rangkaian kegiatan di hari acara.' },
      { detail: 'Ambil foto dan video untuk publikasi.' },
      { detail: 'Bikin dan upload konten Instagram secara real-time.' },
      { detail: 'Susun caption dan pilih visual yang sesuai.' },
      { detail: 'Bantu menyebarkan informasi acara ke peserta dan audiens.' },
    ],
    tools: ['CapCut', 'Instagram'],
    accent: 'green',
    rotateClass: 'md:rotate-1',
    coverSrc: '/assets/aistudio/IMG_9414_b4931572.png',
    coverAlt: 'Konten Reels Instagram Welcome to INTEREST 2026',
    images: [
      {
        src: '/assets/aistudio/IMG_9414_b4931572.png',
        alt: 'Tangkapan layar Reels Instagram INTEREST 2026',
        caption: 'Reels "Welcome to INTEREST 2026!" + caption interaktif',
      },
    ],
  },
  {
    id: 'proj-video-prod',
    number: '03',
    title: 'Video Production Project',
    organizer: 'Produksi Tim Kreatif',
    role: 'Script Writer · Camera Person 2 · Video Editor',
    year: '2025',
    summary:
      'Proyek produksi video bareng tim dengan tiga peran sekaligus: menulis naskah, membantu pengambilan gambar dan dokumentasi behind the scene, serta mengedit video sampai siap tayang.',
    tasks: [
      {
        label: 'Script Writer',
        detail:
          'Menyusun ide, konsep, naskah, dan alur cerita video.',
      },
      {
        label: 'Camera Person 2',
        detail: 'Membantu pengambilan gambar serta mengatur komposisi dan sudut kamera.',
      },
      {
        label: 'Video Editor',
        detail:
          'Menggabungkan footage, menambah teks, transisi, audio, dan elemen visual sampai video siap publish.',
      },
    ],
    tools: ['CapCut'],
    accent: 'pink',
    rotateClass: 'md:-rotate-1',
    coverSrc: '/assets/aistudio/IMG_9418_16659851.jpeg',
    coverAlt: 'Credit title video produksi menampilkan Sahla Aulia Panatagama sebagai Scriptwriter dan Behind The Scene',
    images: [
      {
        src: '/assets/aistudio/IMG_9418_16659851.jpeg',
        alt: 'Layar kredit video produksi yang mencantumkan nama Sahla Aulia Panatagama di Scriptwriter dan Behind The Scene',
        caption: 'Credit title — Scriptwriter & Behind The Scene',
      },
      {
        src: '/assets/aistudio/IMG_9405_52386849.jpeg',
        alt: 'Sahla mengambil gambar menggunakan kamera mirrorless',
        caption: 'Behind the lens pas dokumentasi',
      },
    ],
  },
  {
    id: 'proj-mimpi',
    number: '04',
    title: 'Project Sosial "Mimpi"',
    organizer: 'TPA Nurul Akbar · Pendidikan Kewarganegaraan',
    role: 'Publikasi, Dokumentasi, dan Editor',
    year: '2025',
    summary:
      'Kegiatan sosialisasi "Mimpi" bersama anak-anak TPA Nurul Akbar. Aku mendokumentasikan acara dari awal sampai selesai, lalu mengeditnya menjadi video YouTube dan bahan laporan kegiatan.',
    tasks: [
      { detail: 'Dokumentasi seluruh rangkaian kegiatan dari awal sampai selesai.' },
      { detail: 'Ambil foto dan video untuk publikasi dan arsip.' },
      { detail: 'Edit video dokumentasi menjadi konten yang jelas dan informatif.' },
      { detail: 'Menyiapkan dokumentasi untuk media sosial dan laporan acara.' },
    ],
    tools: ['CapCut', 'Canva'],
    accent: 'green',
    rotateClass: 'md:rotate-1',
    coverSrc: '/assets/aistudio/IMG_9415_7cd59abf.png',
    coverAlt: 'Dokumentasi kegiatan Sosialisasi Mimpi bersama anak-anak TPA Nurul Akbar',
    images: [
      {
        src: '/assets/aistudio/IMG_9415_7cd59abf.png',
        alt: 'Foto bersama dan thumbnail YouTube Sosialisasi Mimpi',
        caption: 'Dokumentasi & thumbnail YouTube Sosialisasi "Mimpi"',
      },
    ],
  },
  {
    id: 'proj-pkkmb',
    number: '05',
    title: 'PKKMB FISH UNJ 2025',
    organizer: 'Fakultas Ilmu Sosial dan Hukum UNJ',
    role: 'Staff PDD (Publikasi, Dekorasi & Dokumentasi)',
    year: '2025',
    summary:
      'Menjadi Staff PDD di PKKMB FISH UNJ 2025. Tugasnya mengelola akun Instagram resmi, live report di IG Story, foto dan rekam kegiatan di lapangan, serta membuat konten Reels untuk peserta.',
    tasks: [
      {
        label: 'Pengelolaan Akun',
        detail: 'Upload informasi dan konten kegiatan di akun resmi PKKMB FISH UNJ.',
      },
      {
        label: 'Live Report',
        detail: 'Update jalannya acara langsung lewat Instagram Story.',
      },
      {
        label: 'Dokumentasi',
        detail: 'Ambil foto dan video selama kegiatan di lapangan.',
      },
      {
        label: 'Pembuatan Konten',
        detail: 'Membuat dan mengembangkan konten untuk publikasi PKKMB FISH.',
      },
    ],
    tools: ['Canva', 'CapCut', 'Instagram'],
    accent: 'pink',
    rotateClass: 'md:-rotate-1',
    coverSrc: '/assets/aistudio/IMG_9404_0bd02182.jpeg',
    coverAlt: 'Sahla memakai seragam hitam batik dan menunjukkan ID Card Staff PDD PKKMB FISH',
    images: [
      {
        src: '/assets/aistudio/IMG_9404_0bd02182.jpeg',
        alt: 'Sahla menunjukkan ID Card Staf PDD saat bertugas dengan handy talkie',
        caption: 'On duty Staff PDD lengkap sama HT',
      },
      {
        src: '/assets/aistudio/IMG_9411_204e59af.png',
        alt: 'Tangkapan layar profil Instagram resmi PKKMB FISH UNJ',
        caption: 'Feeds & highlights @pkkmbfish.unj',
      },
      {
        src: '/assets/aistudio/IMG_9412_bb07ff90.png',
        alt: 'Konten Reels kreatif POV Jacob Elordi di akun @pkkmbfish.unj',
        caption: 'Reels seru abis PASS PKKMB FISH',
      },
    ],
  },
  {
    id: 'proj-wearloop',
    number: '06',
    title: 'Tim Media Sosial Campaign "WearLoop"',
    organizer: 'Campaign #WeRepeat (@wearloop5)',
    role: 'Publikasi, Dokumentasi, dan Editor',
    year: '2025',
    summary:
      'Tim media sosial untuk campaign "WearLoop" (@wearloop5). Tugasnya menyusun konsep video, mengedit seluruh video campaign, dan mengupload konten ke feed.',
    tasks: [
      { detail: 'Edit seluruh video konten campaign.' },
      { detail: 'Bikin konsep video bertema rewear, restyle, repeat.' },
      { detail: 'Upload konten video dan menjaga kerapian feed.' },
    ],
    tools: ['CapCut', 'Canva'],
    accent: 'green',
    rotateClass: 'md:rotate-1',
    coverSrc: '/assets/aistudio/IMG_9406_8b1a6518.jpeg',
    coverAlt: 'Tangkapan layar halaman akun campaign WearLoop @wearloop5',
    images: [
      {
        src: '/assets/aistudio/IMG_9406_8b1a6518.jpeg',
        alt: 'Profil dan grid video campaign WearLoop (@wearloop5)',
        caption: 'Grid video campaign #WeRepeat @wearloop5',
      },
    ],
  },
];

export const GALLERY_PHOTOS: PhotoItem[] = [
  {
    id: 'gal-photo-1',
    src: '/images/photo_1.jpg',
    alt: 'Delman hias khas Betawi di jalanan malam hari',
    caption: 'Malam-malam ketemu delman Betawi',
    category: 'Street Photo',
  },
  {
    id: 'gal-photo-2',
    src: '/images/photo_2.jpg',
    alt: 'Sudut area UNJ Titik Naik difoto dari balik dedaunan hijau',
    caption: 'UNJ Titik Naik dari balik daun',
    category: 'Campus View',
  },
  {
    id: 'gal-photo-3',
    src: '/images/photo_3.jpg',
    alt: 'Penjual kerak telor khas Betawi Setu Babakan sedang memasak di malam hari',
    caption: 'Kerak telor Setu Babakan',
    category: 'Kuliner & Street',
  },
  {
    id: 'gal-photo-4',
    src: '/images/photo_4.jpg',
    alt: 'Langit senja oranye di atas deretan mobil saat macet sore hari',
    caption: 'Langit senja di jalanan sore',
    category: 'Golden Hour',
  },
  {
    id: 'gal-photo-5',
    src: '/images/photo_5.jpg',
    alt: 'Pengunjung muda berinteraksi hangat di dalam galeri suvenir',
    caption: 'Suasana pengunjung di galeri',
    category: 'Candid',
  },
  {
    id: 'gal-6',
    src: '/assets/aistudio/IMG_9408_08effe78.png',
    alt: 'Daftar file foto kamera RAW milik Sahla hasil dokumentasi acara komunitas',
    caption: 'Isi kamera Lala — arsip RAW',
    category: 'Behind the Scenes',
  },
  {
    id: 'gal-7',
    src: '/assets/aistudio/IMG_9401_bacf606b.jpeg',
    alt: 'Pameran instalasi ruang publik Saling Sangga menampilkan gambar anak-anak',
    caption: 'Pameran instalasi Saling Sangga',
    category: 'Ruang Publik',
  },
  {
    id: 'gal-8',
    src: '/assets/aistudio/IMG_9403_38cd673b.jpeg',
    alt: 'Foto hitam putih seluruh relawan komunitas Ngakarya',
    caption: 'Versi monokrom bareng @ngakarya',
    category: 'Monokrom',
  },
  {
    id: 'gal-9',
    src: '/assets/aistudio/IMG_3203_644a8a97.jpeg',
    alt: 'Potret polaroid Sahla saat melukis mural di tembok dalam ruangan',
    caption: 'Polaroid pas lagi ngecat mural',
    category: 'Behind the Scenes',
  },
];
