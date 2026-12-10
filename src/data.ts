import nadiaPhoto from "./assets/speakers/nadia.jpg";
import rakaPhoto from "./assets/speakers/raka.jpg";
import sintaPhoto from "./assets/speakers/sinta.jpg";
import bimaPhoto from "./assets/speakers/bima.jpg";
import ayuPhoto from "./assets/speakers/ayu.jpg";
import dimasPhoto from "./assets/speakers/dimas-prakoso.jpg";

export const EVENT = {
  name: "FUTUREWAVE",
  year: "2026",
  dateISO: "2026-12-13T09:00:00+07:00",
  dateLabel: "13 Desember 2026",
  dayLabel: "Sabtu",
  timeLabel: "09.00 – 22.00 WIB",
  venue: "JIExpo Kemayoran, Jakarta",
  gate: "GATE A",
} as const;

export interface Tier {
  id: "early" | "regular" | "vip";
  name: string;
  price: number;
  original?: number;
  tagline: string;
  perks: string[];
  badge?: string;
  featured?: boolean;
}

export const TIERS: Tier[] = [
  {
    id: "early",
    name: "Early Bird",
    price: 149000,
    original: 249000,
    tagline: "Untuk yang bergerak lebih cepat dari gelombang.",
    perks: [
      "Akses seluruh sesi seminar",
      "E-tiket QR instan",
      "Seminar kit + lanyard",
      "Akses rekaman sesi 7 hari",
    ],
    badge: "Kuota terbatas",
  },
  {
    id: "regular",
    name: "Regular",
    price: 249000,
    tagline: "Paket lengkap untuk pengalaman satu hari penuh.",
    perks: [
      "Semua benefit Early Bird",
      "Lunch box & coffee break",
      "Akses rekaman sesi 30 hari",
      "Ikut undian doorprize",
    ],
    badge: "Paling populer",
  },
  {
    id: "vip",
    name: "VIP Pass",
    price: 549000,
    tagline: "Duduk paling depan. Pulang bawa cerita.",
    perks: [
      "Baris depan semua panggung",
      "Meet & greet pembicara",
      "Dinner bersama speaker",
      "Merchandise eksklusif FUTUREWAVE",
      "Akses VIP lounge sepanjang acara",
    ],
    featured: true,
    badge: "Pengalaman penuh",
  },
];

export interface Speaker {
  name: string;
  role: string;
  topic: string;
  initials: string;
  grad: string;
  bio: string;
  photo: string;
}

export const SPEAKERS: Speaker[] = [
  {
    name: "Nadia Prameswari",
    role: "Creative Director, Studio Kolektif",
    topic: "Brand yang berani bersuara",
    initials: "NP",
    grad: "from-[#D9FF00] via-[#A8C700] to-[#394500]",
    bio: "Sepuluh tahun membangun identitas visual untuk brand lokal dan label musik. Nadia percaya brand yang kuat lahir dari sudut pandang, bukan tren yang sedang lewat.",
    photo: nadiaPhoto,
  },
  {
    name: "Raka Aditama",
    role: "AI Engineer, Nusantara Labs",
    topic: "AI untuk kreator, bukan sebaliknya",
    initials: "RA",
    grad: "from-[#8CE7FF] via-[#3FA9C9] to-[#0B3B4A]",
    bio: "Engineer yang sehari-hari membangun sistem rekomendasi dan alat kreatif berbasis AI. Ia suka membongkar mitos soal AI dengan contoh yang bisa langsung dicoba.",
    photo: rakaPhoto,
  },
  {
    name: "Sinta Maharani",
    role: "Founder, Kolektif Ruang",
    topic: "Komunitas sebagai kanvas",
    initials: "SM",
    grad: "from-[#FFD1E8] via-[#FF7AB6] to-[#5A1035]",
    bio: "Membangun Kolektif Ruang dari grup chat kecil menjadi komunitas kreatif dengan ribuan anggota. Fokusnya sederhana: ruang aman untuk berkarya dan bertanya.",
    photo: sintaPhoto,
  },
  {
    name: "Bima Santoso",
    role: "Head of Product Design, Orbit",
    topic: "Desain yang membuat orang bergerak",
    initials: "BS",
    grad: "from-[#FFE29A] via-[#FFB020] to-[#5E3200]",
    bio: "Desainer produk yang bekerja di persimpangan riset, sistem desain, dan perilaku pengguna. Sesi Bima menunjukkan bagaimana desain mengubah keputusan sehari-hari.",
    photo: bimaPhoto,
  },
  {
    name: "Ayu Larasati",
    role: "Music Producer & Sound Designer",
    topic: "Membangun dunia lewat suara",
    initials: "AL",
    grad: "from-[#C8B6FF] via-[#8C6BFF] to-[#241254]",
    bio: "Produser dan sound designer yang mengolah suara jalanan, gamelan, dan synthesizer menjadi karya. Sudah merilis tiga album independen dan mengisi beberapa festival.",
    photo: ayuPhoto,
  },
  {
    name: "Dimas Prakoso",
    role: "Film Director, Rumah Gambar",
    topic: "Cerita visual di layar kecil",
    initials: "DP",
    grad: "from-[#B6FFDC] via-[#3DDC97] to-[#0C3D28]",
    bio: "Sutradara film pendek yang karyanya tayang di festival regional. Ia percaya cerita kuat tidak butuh kamera mahal, tapi butuh sudut pandang yang jujur.",
    photo: dimasPhoto,
  },
];

export interface Session {
  time: string;
  title: string;
  desc: string;
  speaker: string;
  stage: string;
  kind: string;
}

export const SCHEDULE: Session[] = [
  {
    time: "09.00",
    title: "Registrasi & Opening Performance",
    desc: "Check-in, ambil lanyard, dan nikmati sesi pembuka dari komunitas lokal.",
    speaker: "FUTUREWAVE Crew",
    stage: "Main Stage",
    kind: "Opening",
  },
  {
    time: "10.00",
    title: "Keynote: Gelombang Baru Kreativitas",
    desc: "Kenapa generasi ini menolak diam, dan bagaimana kreativitas jadi bahasa utama.",
    speaker: "Nadia Prameswari",
    stage: "Main Stage",
    kind: "Keynote",
  },
  {
    time: "11.30",
    title: "Panel: AI × Kreator",
    desc: "Batas antara alat dan pencipta, dibongkar tanpa jargon.",
    speaker: "Raka Aditama · Sinta Maharani",
    stage: "Main Stage",
    kind: "Panel",
  },
  {
    time: "13.00",
    title: "ISHOMA & Community Corner",
    desc: "Makan siang, cek booth komunitas, dan perluas jaringanmu.",
    speaker: "Semua peserta",
    stage: "Assembly Hall",
    kind: "Break",
  },
  {
    time: "14.00",
    title: "Workshop Paralel: Desain, Suara, Film",
    desc: "Tiga kelas intim, tiga praktik langsung, satu materi yang bisa dibawa pulang.",
    speaker: "Bima Santoso · Ayu Larasati · Dimas Prakoso",
    stage: "Studio 1–3",
    kind: "Workshop",
  },
  {
    time: "16.30",
    title: "Talk Show: Membangun Komunitas dari Nol",
    desc: "Cerita jujur soal failure, iterasi, dan orang-orang yang percaya duluan.",
    speaker: "Sinta Maharani & tamu",
    stage: "Main Stage",
    kind: "Talk",
  },
  {
    time: "18.00",
    title: "Closing & Afterparty",
    desc: "Live set, visual mapping, dan foto bareng seluruh pembicara.",
    speaker: "Ayu Larasati · FUTUREWAVE Crew",
    stage: "Main Stage",
    kind: "Show",
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "Bagaimana cara memesan tiket FUTUREWAVE 2026?",
    a: "Pilih jenis tiket di bagian Tiket, isi data diri, lalu selesaikan pembayaran. E-tiket berisi QR code langsung terbit dan tersimpan di perangkatmu.",
  },
  {
    q: "Apakah pembayaran di situs ini nyata?",
    a: "Belum. Untuk versi demo ini, pembayaran disimulasikan agar seluruh alur pemesanan dan penerbitan e-tiket bisa dicoba tanpa transaksi sungguhan.",
  },
  {
    q: "Apa yang menunjukkan saya sebagai peserta sah?",
    a: "E-tiket dengan QR code unik. QR tersebut discan di meja registrasi dan tervalidasi terhadap nomor pesanan yang tercetak di tiket.",
  },
  {
    q: "Bisakah saya memesan lebih dari satu tiket?",
    a: "Bisa, hingga 5 tiket per transaksi. Semua tiket dalam satu pesanan terwakili oleh satu QR dengan jumlah peserta yang terdaftar.",
  },
  {
    q: "Apakah tiket bisa direfund atau dipindahtangankan?",
    a: "Tiket dapat dipindahtangankan dengan mengubah nama peserta melalui email konfirmasi. Refund penuh tersedia hingga 14 hari sebelum acara.",
  },
  {
    q: "Bagaimana akses menuju venue dan area parkir?",
    a: "JIExpo Kemayoran dapat diakses dengan TransJakarta, MRT (dilanjut feeder), maupun kendaraan pribadi. Parkir tersedia di area Gedung A dan B.",
  },
];

export const HALL_ROWS = ["A", "B", "C", "D", "E", "F"];
export const HALL_COLS = 10;

// Kursi yang sudah terjual lebih dulu (simulasi ketersediaan).
export const PRESOLD_SEATS = [
  "A2", "A3", "A5", "A8",
  "B1", "B6", "B9",
  "C3", "C7", "C10",
  "D2", "D5", "D8",
  "E3", "E6", "E10",
  "F1", "F4", "F9",
];
