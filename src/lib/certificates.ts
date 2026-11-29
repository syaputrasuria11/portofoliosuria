export interface Certificate {
  id: number;
  src: string;
  title: string;
  description: string;
  date: string;
  issuer: string;
  alt: string;
}

export const certificates: Certificate[] = [
  {
    id: 1,
    src: '/images/certificates/sertif1.jpeg',
    title: 'Workshop Mastering Web Design: From Basic to Best Practices',
    description:
      'Sertifikat partisipasi workshop desain web yang membahas dasar-dasar desain hingga praktik terbaiknya, diselenggarakan di Aula STMIK Antar Bangsa.',
    date: '1 Februari 2025',
    issuer: 'STMIK Antar Bangsa',
    alt: 'Sertifikat workshop Mastering Web Design milik Suria Syaputra Margolang',
  },
  {
    id: 2,
    src: '/images/certificates/sertif2.jpeg',
    title: 'Seminar Karir: Membangun Karir IT yang Sukses di Era Digital',
    description:
      'Sertifikat partisipasi seminar karier IT yang membahas strategi membangun karier di era digital, dilaksanakan di kampus STMIK Antar Bangsa.',
    date: '21 Juni 2025',
    issuer: 'STMIK Antar Bangsa',
    alt: 'Sertifikat Seminar Karir Membangun Karir IT yang Sukses di Era Digital milik Suria Syaputra Margolang',
  },
  {
    id: 3,
    src: '/images/certificates/sertif3.jpeg',
    title: 'Webinar Isra Mi’raj 1446 H',
    description:
      'Sertifikat partisipasi webinar bertema “Menyempurnakan Keimanan dan Menjadikan Sholat Sebagai Tonggak Kehidupan” yang diselenggarakan secara virtual melalui Zoom Meeting oleh BEM STMIK Antar Bangsa.',
    date: '8 Februari 2025',
    issuer: 'BEM STMIK Antar Bangsa',
    alt: 'Sertifikat Webinar Isra Mi’raj 1446 H',
  },
  {
    id: 4,
    src: '/images/certificates/sertif4.jpeg',
    title: 'Ramadhan Berbagi — Divisi Perlengkapan',
    description:
      'Sertifikat keterlibatan sebagai Divisi Perlengkapan dalam kegiatan Ramadhan Berbagi yang diselenggarakan di Yayasan Bina Umat Al-Umm Cipondoh.',
    date: '15 Maret 2025',
    issuer: 'STMIK Antar Bangsa & Yayasan Bina Umat Al-Umm',
    alt: 'Sertifikat kegiatan Ramadhan Berbagi sebagai Divisi Perlengkapan milik Suria Syaputra Margolang',
  },
  {
    id: 5,
    src: '/images/certificates/sertif5.jpeg',
    title: 'ABANG CAMP Batch 4: Membangun Kepemimpinan Melalui Tantangan',
    description:
      'Sertifikat partisipasi ABANG CAMP Batch 4 dengan tema kepemimpinan dan tantangan, diselenggarakan oleh STMIK Antar Bangsa di Karawang.',
    date: '4–6 Oktober 2024',
    issuer: 'STMIK Antar Bangsa',
    alt: 'Sertifikat ABANG CAMP Batch 4 milik Suria Syaputra Margolang',
  },
];
