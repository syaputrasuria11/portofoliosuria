export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  overview: string;
  architecture: string;
  implementation: string;
  stats: ProjectStat[];
  myRole: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    slug: 'saku-mahasiswa',
    title: 'Saku Mahasiswa',
    type: 'Aplikasi Pencatatan Keuangan',
    role: 'Pengembang Web',
    tech: ['JavaScript', 'HTML', 'CSS', 'Supabase', 'PWA'],
    description:
      'Aplikasi pencatatan keuangan pribadi untuk mahasiswa. Bisa mencatat pemasukan dan pengeluaran, melihat ringkasan saldo, mencari serta memfilter riwayat, mengekspor CSV, dan menargetkan tabungan. Data tersimpan otomatis di browser dengan login melalui Supabase.',
    overview:
      'Saku Mahasiswa dibuat untuk membantu mahasiswa memantau uang harian tanpa spreadsheet. Pengguna bisa menambah transaksi, mengatur kategori, melihat progres tabungan, dan menjaga datanya tetap tersedia di perangkat.',
    architecture:
      'Antarmuka memakai HTML, CSS, dan JavaScript murni. Autentikasi memakai Supabase, sementara catatan dan target tabungan disimpan di browser supaya tetap ada saat halaman dibuka kembali. Aplikasi ini juga mendukung PWA sehingga bisa dipasang di layar utama.',
    implementation:
      'Bagian yang menantikannya adalah menjaga sesi login dari Supabase dan data lokal di browser tetap selaras. Saya juga menambahkan pencarian, filter pemasukan dan pengeluaran, ekspor CSV, notifikasi singkat, serta tampilan kosong supaya aplikasi tetap jelas digunakan.',
    stats: [
      { value: '2', label: 'Halaman aplikasi' },
      { value: 'CSV', label: 'Ekspor data' },
      { value: 'PWA', label: 'Dapat dipasang' },
    ],
    myRole: [
      'Membangun tampilan catatan, ringkasan saldo, dan riwayat transaksi.',
      'Menghubungkan alur masuk dan akun pengguna dengan Supabase.',
      'Membuat halaman tabungan, pencarian, filter, dan ekspor data.',
    ],
    images: ['/images/saku-mahasiswa.png'],
    hoverImage: '/images/saku-mahasiswa.png',
    github: '',
    liveUrl: 'https://suria.my.id',
  },
  {
    id: 2,
    slug: 'caffe-margo',
    title: 'Caffe Margo',
    type: 'Situs Kedai Kopi',
    role: 'Pengembang Frontend',
    tech: ['HTML', 'CSS', 'JavaScript', 'REST API', 'GitHub Pages'],
    description:
      'Situs profil kedai kopi minimalis yang menampilkan cerita kedai, menu kopi dan kue, jam buka, lokasi, serta kontak. Menu bisa difilter per kategori dan pengunjung bisa memesan langsung lewat panel pesanan dengan pilihan cash, QRIS, atau transfer.',
    overview:
      'Caffe Margo adalah halaman promosi sekaligus pemesanan untuk kedai kopi. Saya membangunnya dengan nuansa tenang dan hangat, supaya pengunjung bisa membaca menu, memilih minuman atau makanan, lalu mengirim pesanan ke kasir tanpa perlu aplikasi tambahan.',
    architecture:
      'Situs ini memakai HTML, CSS, dan JavaScript murni lalu di-hosting di GitHub Pages. Menu dirender dari markup dan difilter di sisi klien. Untuk pemesanan, panel berkomunikasi dengan backend melalui REST API; total dan status pembayaran ditentukan oleh server.',
    implementation:
      'Bagian yang paling rumit adalah alur pemesanan: keranjang, pilihan suhu, nama wajib, metode pembayaran, QRIS, dan status pesanan yang diperbarui berkala setelah kasir mengonfirmasi pembayaran. Saya juga menambahkan navigasi responsif, animasi muncul saat scroll, dan penanda tahun otomatis.',
    stats: [
      { value: '30+', label: 'Item menu' },
      { value: '4', label: 'Kategori menu' },
      { value: '3', label: 'Metode bayar' },
    ],
    myRole: [
      'Membangun seluruh halaman: beranda, tentang, menu, dan kunjungi.',
      'Membuat filter menu, keranjang, dan panel pemesanan dengan JavaScript.',
      'Menghubungkan pesanan ke backend dan menampilkan status pembayaran.',
    ],
    images: ['/images/caffe-margo.png'],
    hoverImage: '/images/caffe-margo.png',
    github: 'https://github.com/syaputrasuria11/caffemargo',
    liveUrl: 'https://syaputrasuria11.github.io/caffemargo/',
  },
];
export function getAllProjects(): Project[] {
  return projects;
}
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next: projects[(idx + 1) % projects.length],
  };
}
