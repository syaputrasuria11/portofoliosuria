import Image from 'next/image';
import Link from 'next/link';
import { certificates } from '@/lib/certificates';

export const metadata = {
  title: 'Certifikat',
  description: 'Kumpulan certifikat dan pelatihan Suria Syaputra Margolang.',
};

export default function CertifikatPage() {
  return (
    <main id="main-content" className="bg-cream text-ink">
      <section className="min-h-screen px-6 sm:px-10 md:px-20 py-28 md:py-36">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-deep mb-6">
            Certifikat &amp; Perjalanan Belajar
          </p>
          <h1 className="font-display font-semibold tracking-[-0.045em] leading-[0.95] text-[clamp(3rem,10vw,7rem)]">
            Certi<span className="serif-accent text-accent">fikat</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-warm">
            Kumpulan certifikat yang saya peroleh sejauh ini. Klik gambar untuk membuka versi
            ukuran penuh.
          </p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <article
                key={cert.id}
                className="group flex flex-col rounded-[1.75rem] border border-ink/10 bg-cream/60 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl"
              >
                <a
                  href={cert.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buka sertifikat ${cert.title} dalam ukuran penuh`}
                  className="block rounded-[1.25rem] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <div className="relative aspect-[1600/1131] overflow-hidden rounded-[1.25rem] bg-ink/5">
                    <Image
                      src={cert.src}
                      alt={cert.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain"
                    />
                    <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink backdrop-blur">
                      {cert.date}
                    </span>
                    <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-ink/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                      Lihat penuh ↗
                    </span>
                  </div>
                </a>

                <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-deep">
                    {cert.issuer}
                  </p>
                  <h2 className="mt-3 font-display text-xl font-semibold tracking-[-0.03em] leading-[1.15]">
                    {cert.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-warm">{cert.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-warm">
              Ingin melihat perjalanan singkatnya langsung di halaman Tentang? Kembali ke beranda
              dan gulir ke bagian Siapa di balik kode.
            </p>
            <Link
              href="/"
              className="inline-flex h-12 shrink-0 items-center rounded-full bg-accent px-8 text-sm font-medium text-on-accent no-underline transition-colors hover:bg-accent-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              Kembali ke Beranda →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
