import type {
  CalendarEvent,
  Competition,
  GalleryItem,
  SiteSettings,
} from "./types";

export const DEFAULT_SETTINGS: SiteSettings = {
  brand_name: "RoboOne Indonesia",
  brand_tagline: "Robotics Academy & Competition Organizer",
  website_url: "roboonegroup.com",
  whatsapp_display: "0877 9499 2027",
  whatsapp_number: "0877 9499 2027",
  email: "robooneakademi@gmail.com",
  address: "Jln. Jankes. AD. RT.08/02 No.103 Kel.Munjul Kec.Cipayung Jakarta Timur 13850",
  bank_name: "Bank Central Asia (BCA)",
  bank_account_number: "763-551-3781",
  bank_account_holder: "Agus Zainal Arifin",
};

export const DEFAULT_COMPETITION: Competition = {
  id: "roboone-cup-2027",
  slug: "roboone-cup-2027",
  title: "ROBOONE CUP 2027",
  subtitle: "Kompetisi Robotik Terbuka SD, SMP, SMA & Umum",
  description:
    "Ajang kompetisi robotik tahunan garapan RoboOne Indonesia Robotics Academy untuk menguji kemampuan coding, perakitan mekanik, strategi, dan kerja sama tim di panggung terbuka Mall Cijantung.",
  event_date_label: "29 – 30 Januari 2027",
  start_date: "2027-01-29",
  end_date: "2027-01-30",
  location: "Mall Cijantung, Jakarta Timur",
  team_size: 3,
  early_bird_fee: 200000,
  early_bird_label: "Pendaftaran Desember 2026",
  early_bird_deadline: "2026-12-31",
  normal_fee: 300000,
  normal_label: "Pendaftaran Januari 2027",
  is_active: true,
  is_featured: true,
  categories: [
    {
      id: "sd-coding",
      level_code: "SD",
      level_label: "SD/MI (Kelas 4–6)",
      name: "Coding",
      note: "Pemrograman logika & kontrol robot berbasis misi.",
      sort_order: 1,
    },
    {
      id: "sd-walker",
      level_code: "SD",
      level_label: "SD/MI (Kelas 4–6)",
      name: "Robot Walker",
      note: "Tantangan lintasan untuk robot berkaki.",
      sort_order: 2,
    },
    {
      id: "sd-soccer",
      level_code: "SD",
      level_label: "SD/MI (Kelas 4–6)",
      name: "Soccer",
      note: "Pertandingan sepak bola robot antar tim.",
      sort_order: 3,
    },
    {
      id: "smp-coding",
      level_code: "SMP",
      level_label: "SMP/MTs",
      name: "Coding",
      note: "Algoritma & otomasi robot pada arena rintangan.",
      sort_order: 4,
    },
    {
      id: "smp-soccer",
      level_code: "SMP",
      level_label: "SMP/MTs",
      name: "Soccer",
      note: "Laga strategi sepak bola robot 3 peserta/tim.",
      sort_order: 5,
    },
    {
      id: "smp-sumo",
      level_code: "SMP",
      level_label: "SMP/MTs",
      name: "Sumo 500gr",
      note: "Duel dorong robot otonom kelas berat 500 gram.",
      sort_order: 6,
    },
    {
      id: "smp-rb",
      level_code: "SMP",
      level_label: "SMP/MTs",
      name: "Rancang Bangun",
      note: "Presentasi & demo inovasi prototipe robotik.",
      sort_order: 7,
    },
    {
      id: "smp-wifi",
      level_code: "SMP",
      level_label: "SMP/MTs",
      name: "Wifi Car Challenge",
      note: "Kendali cepat & presisi robot mobil berbasis WiFi.",
      sort_order: 8,
    },
    {
      id: "sma-lf",
      level_code: "SMA",
      level_label: "SMA/MA",
      name: "Line Follower",
      note: "Balap kecepatan & akurasi sensor pengikut garis.",
      sort_order: 9,
    },
    {
      id: "sma-sumo",
      level_code: "SMA",
      level_label: "SMA/MA",
      name: "Sumo 1kg",
      note: "Arena sumo robot kelas 1 kilogram penuh tenaga.",
      sort_order: 10,
    },
    {
      id: "sma-soccer",
      level_code: "SMA",
      level_label: "SMA/MA",
      name: "Soccer 1kg",
      note: "Kompetisi sepak bola robot kelas 1 kilogram.",
      sort_order: 11,
    },
    {
      id: "sma-rb",
      level_code: "SMA",
      level_label: "SMA/MA",
      name: "Rancang Bangun",
      note: "Karya rekayasa & teknologi tepat guna berbasis mikrokontroler.",
      sort_order: 12,
    },
    {
      id: "umum-tarung",
      level_code: "UMUM",
      level_label: "Umum",
      name: "Robot Tarung",
      note: "Robot disediakan oleh panitia.",
      sort_order: 13,
    },
  ],
};

export const DEFAULT_CALENDAR: CalendarEvent[] = [
  {
    id: "evt-1",
    title: "Penutupan Early Bird ROBOONE CUP 2027",
    event_type: "Pendaftaran",
    start_date: "2026-12-31",
    time_label: "23:59 WIB",
    location: "roboonegroup.com",
    description:
      "Batas akhir harga spesial Early Bird Rp 200.000/tim untuk semua kategori lomba.",
    status: "Dibuka",
  },
  {
    id: "evt-2",
    title: "Periode Pendaftaran Normal",
    event_type: "Pendaftaran",
    start_date: "2027-01-01",
    end_date: "2027-01-24",
    time_label: "00:00 – 23:59 WIB",
    location: "roboonegroup.com",
    description:
      "Pendaftaran tarif normal Rp 300.000/tim melalui website resmi atau konfirmasi WA Admin.",
    status: "Terjadwal",
  },
  {
    id: "evt-3",
    title: "Technical Meeting ROBOONE CUP 2027",
    event_type: "Workshop",
    start_date: "2027-01-25",
    time_label: "13:00 – 16:00 WIB",
    location: "Sekretariat RoboOne, Ciracas",
    description:
      "Pembahasan aturan teknis, dimensi robot, undian bagan pertandingan, dan sesi tanya jawab pembina.",
    status: "Terjadwal",
  },
  {
    id: "evt-4",
    title: "ROBOONE CUP 2027 — Day 1 (Babak Penyisihan)",
    event_type: "Kompetisi",
    start_date: "2027-01-29",
    time_label: "09:00 – 18:00 WIB",
    location: "Mall Cijantung, Jakarta Timur",
    description:
      "Registrasi ulang, cek spesifikasi robot, pembukaan resmi, dan babak penyisihan seluruh kategori.",
    status: "Terjadwal",
  },
  {
    id: "evt-5",
    title: "ROBOONE CUP 2027 — Day 2 (Semifinal & Final)",
    event_type: "Kompetisi",
    start_date: "2027-01-30",
    time_label: "09:00 – 19:00 WIB",
    location: "Mall Cijantung, Jakarta Timur",
    description:
      "Babak gugur, laga final Robot Tarung, penganugerahan piala juara, dan penyerahan sertifikat.",
    status: "Terjadwal",
  },
  {
    id: "evt-6",
    title: "Open Class Ekskul Robotik Semester Genap",
    event_type: "Ekskul",
    start_date: "2027-02-08",
    end_date: "2027-02-26",
    time_label: "14:00 – 16:30 WIB",
    location: "Mitra Sekolah SD/SMP/SMA Jakarta Timur",
    description:
      "Sesi perkenalan ekstrakurikuler dan intrakurikuler robotik untuk sekolah mitra baru.",
    status: "Terjadwal",
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Atrium Turnamen Robotik Mall",
    category: "Kompetisi",
    image_url: "/images/gallery-mall-event.svg",
    event_date: "2026-08-22",
    location: "Jakarta Timur",
    caption:
      "Suasana meriah kompetisi robotik terbuka di atrium mall bersama puluhan tim pelajar se-Jabodetabek.",
  },
  {
    id: "gal-2",
    title: "Kelas Coding & Robot Walker SD",
    category: "Ekskul",
    image_url: "/images/gallery-sd-class.svg",
    event_date: "2026-10-14",
    location: "Kelapa Dua Wetan, Ciracas",
    caption:
      "Peserta kelas 4–6 SD/MI antusias memprogram dan menguji robot berkaki hasil rakitan tim sendiri.",
  },
  {
    id: "gal-3",
    title: "Arena Duel Robot Tarung",
    category: "Kompetisi",
    image_url: "/images/cat-combat.svg",
    event_date: "2026-09-05",
    location: "Arena RoboOne",
    caption:
      "Pertarungan seru kategori Umum dengan unit robot tempur yang disediakan sepenuhnya oleh panitia.",
  },
  {
    id: "gal-4",
    title: "Fine-Tuning Sensor Line Follower",
    category: "Workshop",
    image_url: "/images/cat-line-follower.svg",
    event_date: "2026-11-08",
    location: "Sekretariat RoboOne",
    caption:
      "Sesi kalibrasi array sensor inframerah dan tuning PID bersama mentor teknik RoboOne.",
  },
  {
    id: "gal-5",
    title: "Sparring Sumo & Soccer Bot",
    category: "Karya Siswa",
    image_url: "/images/cat-sumo-soccer.svg",
    event_date: "2026-11-21",
    location: "Jakarta Timur",
    caption:
      "Prototipe robot otonom mini sumo 500gr/1kg dan soccer bot karya tim SMP/MTs dan SMA/MA.",
  },
  {
    id: "gal-6",
    title: "Bootcamp & Riset Rancang Bangun",
    category: "Workshop",
    image_url: "/images/hero-robotics.svg",
    event_date: "2026-12-03",
    location: "Jakarta Timur",
    caption:
      "Kolaborasi 3 peserta dalam satu tim saat merakit sasis dan melakukan debug kode sebelum bertanding.",
  },
];

export const PROGRAMS = [
  {
    index: "01",
    title: "Ekstrakurikuler Robotik",
    audience: "SD / SMP / SMA",
    description:
      "Kurikulum mingguan bertahap mulai dari dasar mekanik, elektronika, logika blok coding, hingga pemrograman mikrokontroler Arduino & ESP32.",
    highlights: ["Mentor Praktisi", "Kit Praktik Lengkap", "Proyek Semester"],
  },
  {
    index: "02",
    title: "Program Intrakurikuler",
    audience: "Sekolah Mitra",
    description:
      "Integrasi materi STEM dan robotika langsung ke jam pelajaran sekolah lengkap dengan modul ajar, silabus, dan evaluasi kompetensi siswa.",
    highlights: ["Silabus Terstruktur", "Pendampingan Guru", "Evaluasi & Rapor"],
  },
  {
    index: "03",
    title: "Workshop & Training Tim",
    audience: "Klub & Persiapan Lomba",
    description:
      "Kelas intensif fokus pada strategi kompetisi: tuning Line Follower, kendali Wifi Car Challenge, desain sasis Sumo, dan presentasi Rancang Bangun.",
    highlights: ["Simulasi Arena", "Sparring Tim", "Klinik Hardware"],
  },
  {
    index: "04",
    title: "Event & Kompetisi Nasional",
    audience: "Pelajar & Umum",
    description:
      "Penyelenggaraan turnamen robotik bergengsi seperti ROBOONE CUP di ruang publik strategis dengan penjurian objektif dan arena standar lomba.",
    highlights: ["Arena Profesional", "Juri Berpengalaman", "Sertifikat Resmi"],
  },
];
