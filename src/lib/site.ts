export const site = {
  name: 'Suria Syaputra Margolang',
  firstName: 'Suria',
  lastName: 'Syaputra Margolang',
  handle: 'suria-syaputra',
  brand: 'Suria Syaputra Margolang',
  email: 'syaputrasuria11@gmail.com',
  location: 'Indonesia',
  timeZone: 'Asia/Jakarta',
  timeZoneLabel: 'WIB',
  url: 'https://portofolio-suria.example.com',
  tagline: 'Pengembang full-stack membangun aplikasi web yang cepat, skalabel, dan andal.',
  roles: [
    'Pengembang Full Stack',
    'Pengembang React & Next.js',
    'Pengembang Node.js & Express',
    'Terbuka untuk Kerja di Seluruh Dunia',
  ],
} as const;

export type SocialKey = 'github' | 'linkedin' | 'instagram';

export const socials: Record<SocialKey, { label: string; href: string }> = {
  github: { label: 'GitHub', href: 'https://github.com/syaputrasuria11' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/suria-mrg-695172446' },
  instagram: { label: 'Instagram', href: 'https://instagram.com/ww_lung1' },
};

export const socialList: Array<{ label: string; href: string }> = [
  socials.instagram,
  socials.github,
  socials.linkedin,
];

export const navLinks = [
  { name: 'Beranda', href: '/#top', menuOnly: true },
  { name: 'Tentang', href: '/#about' },
  { name: 'Layanan', href: '/#services' },
  { name: 'Karya', href: '/#projects' },
  { name: 'Certifikat', href: '/certifikat' },
  { name: 'Kontak', href: '/#contact' },
] as const;
