export interface Project {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: number;
  thumbnail: string;
  featured: boolean;
  description: string;
  paket: "basic" | "bisnis" | "web-app" | "custom";
  background?: string;
  problem?: string;
  solution?: string;
  features?: string[];
  gallery?: string[];
  results?: string;
  demo?: string;
}
export const projects: Project[] = [
  {
    slug: "istock-management",
    title: "Istock Management",
    client: "Anonimous",
    category: "Web App",
    year: 2026,
    thumbnail: "/projects/stock.png",
    featured: true,
    paket: "web-app",
    description: "Aplikasi web untuk mencatat dan mengelola stok iPhone.",
    background:
      "Penjual iPhone perlu mengetahui unit apa saja yang tersedia agar penjualan dan pengelolaan barang berjalan lancar.",
    problem:
      "Stok yang dicatat secara manual rawan tercecer, tidak sinkron, dan sulit dicek dengan cepat.",
    solution:
      "Pencatatan stok dipusatkan dalam satu aplikasi web, sehingga data barang lebih rapi dan mudah dikelola.",
    features: [],
    gallery: [],
    results: "",
  },
  {
    slug: "visentra-recognize",
    title: "Visentra Recognize",
    client: "RSUD Daha Husada",
    category: "Sistem Custom",
    year: 2026,
    thumbnail: "/projects/face_recog_1.jpeg",
    featured: true,
    paket: "custom",
    description:
      "Sistem pengenalan wajah dari CCTV dengan face embedding dan face clustering.",
    background:
      "Rekaman CCTV menyimpan banyak data wajah yang bisa dimanfaatkan lebih dari sekadar ditonton ulang.",
    problem:
      "Mencari dan mengelompokkan wajah yang sama dari rekaman secara manual memakan waktu dan rawan terlewat.",
    solution:
      "Wajah dari rekaman diubah menjadi embedding, lalu wajah yang mirip dikelompokkan dengan face clustering.",
    features: [
      "Face embedding",
      "Face clustering",
      "Pengenalan wajah dari CCTV",
    ],
    gallery: ["/projects/face_recog_1.jpeg", "/projects/face_recog_2.png"],
    results: "",
  },
  {
    slug: "angkasa-jaya-rentcar",
    title: "Angkasa Jaya RentCar",
    client: "Redesain Web",
    category: "Landing Page",
    year: 2026,
    thumbnail: "/projects/after.png",
    featured: true,
    paket: "basic",
    description: "Landing page rental mobil di Kediri.",
    background:
      "Konsep ini dibuat untuk usaha rental mobil di Kediri yang ingin memperkenalkan layanannya secara online.",
    problem:
      "Tanpa halaman khusus, calon penyewa harus bertanya satu per satu soal armada, layanan, dan lokasi.",
    solution:
      "Satu landing page merangkum armada, layanan, testimoni, FAQ, dan lokasi, lengkap dengan tombol konsultasi.",
    features: [
      "Daftar armada dan layanan",
      "Testimoni dan FAQ",
      "Informasi lokasi",
      "Pilihan bahasa ID/EN",
      "Tombol konsultasi",
    ],
    gallery: ["/projects/rentcar_1.png", "/projects/rentcar_2.png"],
    results: "",
    demo: "https://angkasa-rentcar.vercel.app",
  },
  {
    slug: "ossbhakta-website",
    title: "Osis Bhakta Website",
    client: "Demo/Konsep",
    category: "Website Sekolah",
    year: 2026,
    thumbnail: "/projects/oss67_1.png",
    featured: false,
    paket: "bisnis",
    description: "Website untuk organisasi siswa (OSIS).",
    background:
      "OSIS membutuhkan wadah online untuk memperkenalkan organisasinya kepada warga sekolah.",
    problem:
      "Informasi organisasi yang tersebar di berbagai tempat sulit dicari dan mudah terlewat.",
    solution:
      "Informasi OSIS dikumpulkan dalam satu website agar lebih mudah diakses.",
    features: [],
    gallery: [],
    results: "",
  },
  {
    slug: "fasterino-portfolio",
    title: "Fasterino Portfolio",
    client: "Project pribadi",
    category: "Portfolio",
    year: 2026,
    thumbnail: "/projects/portfolio-pribadi.png",
    featured: false,
    paket: "basic",
    description: "Website untuk menampilkan profil dan karya.",
    background:
      "Proyek pribadi untuk memiliki tempat sendiri dalam menampilkan profil dan hasil karya.",
    problem:
      "Karya yang tersebar di berbagai tempat sulit ditunjukkan secara utuh kepada calon klien.",
    solution:
      "Profil dan karya disatukan dalam satu website yang mudah dibagikan.",
    features: [],
    gallery: [],
    results: "",
    demo: "https://www.fstrzcode.my.id",
  },
];