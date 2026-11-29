export interface LearningItem {
  year: string;
  title: string;
  organization: string;
  stat?: string;
  type: string;
}

export const learningItems: LearningItem[] = [
  {
    year: '2026',
    title: 'Pengembangan Web Full Stack',
    organization: 'Pelatihan Mandiri',
    stat: 'React, Next.js, Express & Supabase',
    type: 'Pembelajaran',
  },
  {
    year: '2025',
    title: 'Dasar-Dasar Pemrograman Web',
    organization: 'Kursus Online',
    stat: 'HTML, CSS, JavaScript & TypeScript',
    type: 'Certifikasi',
  },
  {
    year: '2024',
    title: 'Proyek Portofolio Pertama',
    organization: 'Mandiri',
    stat: 'Dari desain hingga aplikasi siap pakai',
    type: 'Proyek',
  },
];
