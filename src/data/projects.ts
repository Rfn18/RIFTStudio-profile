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
}

// TODO: cek lagi client, year, dan isi cerita tiap project
export const projects: Project[] = [
  {
    slug: "stock-management",
    title: "Stock Management System",
    client: "Demo/Konsep",
    category: "Web App",
    year: 2026,
    thumbnail: "/projects/stock.webp",
    featured: true,
    paket: "web-app",
    description: "Sistem untuk mencatat dan mengelola stok barang.",
  },
  {
    slug: "cctv-face-recognition",
    title: "CCTV Face Recognition",
    client: "Demo/Konsep",
    category: "Sistem Custom",
    year: 2026,
    thumbnail: "/projects/cctv.webp",
    featured: true,
    paket: "custom",
    description:
      "Sistem pengenalan wajah dari CCTV dengan face embedding dan face clustering.",
    solution:
      "Wajah dari rekaman diubah menjadi embedding, lalu wajah yang mirip dikelompokkan dengan face clustering.",
    features: [
      "Face embedding",
      "Face clustering",
      "Pengenalan wajah dari CCTV",
    ],
  },
  {
    slug: "angkasa-jaya-rentcar",
    title: "Angkasa Jaya Rent Car",
    client: "Konsep redesain",
    category: "Landing Page",
    year: 2026,
    thumbnail: "/projects/after.png",
    featured: true,
    paket: "basic",
    description: "Landing page rental mobil di Kediri.",
    features: [
      "Daftar armada dan layanan",
      "Testimoni dan FAQ",
      "Informasi lokasi",
      "Pilihan bahasa ID/EN",
      "Tombol konsultasi",
    ],
  },
  {
    slug: "website-osis",
    title: "Website OSIS",
    client: "Demo/Konsep",
    category: "Website Sekolah",
    year: 2026,
    thumbnail: "/projects/osis.webp",
    featured: false,
    paket: "bisnis",
    description: "Website untuk organisasi siswa (OSIS).",
  },
  {
    slug: "portfolio-pribadi",
    title: "Website Portfolio Pribadi",
    client: "Project pribadi",
    category: "Portfolio",
    year: 2026,
    thumbnail: "/projects/portfolio.webp",
    featured: false,
    paket: "basic",
    description: "Website untuk menampilkan profil dan karya.",
  },
];
