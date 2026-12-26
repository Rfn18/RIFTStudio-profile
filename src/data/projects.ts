export interface Project {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: number;
  thumbnail: string;
  featured: boolean;
  description: string;
  background?: string;
  problem?: string;
  solution?: string;
  features?: string[];
  gallery?: string[];
  results?: string;
}

export const projects: Project[] = [
  {
    slug: 'kopi-senja',
    title: 'Kopi Senja',
    client: 'Demo/Konsep',
    category: 'Company Profile',
    year: 2024,
    thumbnail: '/projects/screenshot.png',
    featured: true,
    description: 'Website profesional untuk kedai kopi dengan menu, lokasi, dan sistem pemesanan online.',
    background: '[placeholder]',
    problem: '[placeholder]',
    solution: '[placeholder]',
    features: ['Menu interaktif', 'Lokasi & jam operasional', 'Tombol pemesanan WhatsApp', 'Galeri foto produk'],
    gallery: ['/projects/screenshot.png'],
    results: '[placeholder]',
  },
  {
    slug: 'toko-fashion',
    title: 'Toko Fashion',
    client: 'Demo/Konsep',
    category: 'Toko Online',
    year: 2024,
    thumbnail: '/projects/screenshot.png',
    featured: true,
    description: 'E-commerce lengkap dengan katalog produk, keranjang belanja, dan payment gateway.',
    background: '[placeholder]',
    problem: '[placeholder]',
    solution: '[placeholder]',
    features: ['Katalog produk', 'Keranjang belanja', 'Payment gateway', 'Dashboard admin'],
    gallery: ['/projects/screenshot.png'],
    results: '[placeholder]',
  },
  {
    slug: 'sistem-inventory',
    title: 'Sistem Inventory',
    client: 'Demo/Konsep',
    category: 'Sistem & Aplikasi Custom',
    year: 2024,
    thumbnail: '/projects/screenshot.png',
    featured: true,
    description: 'Aplikasi manajemen stok barang dengan reporting real-time dan notifikasi otomatis.',
    background: '[placeholder]',
    problem: '[placeholder]',
    solution: '[placeholder]',
    features: ['Manajemen stok', 'Reporting real-time', 'Notifikasi otomatis', 'Multi-user access'],
    gallery: ['/projects/screenshot.png'],
    results: '[placeholder]',
  },
];
