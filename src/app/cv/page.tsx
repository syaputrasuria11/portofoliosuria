import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata = { title: 'CV', robots: { index: false } };

export default function CvPage() {
  return (
    <main id="main-content" className="min-h-screen bg-cream text-ink px-6 sm:px-10 md:px-20 py-28 md:py-36">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-deep mb-6">
          CV Sementara
        </p>
        <h1 className="font-display font-semibold tracking-[-0.04em] leading-[0.98] text-[clamp(2.5rem,8vw,5rem)]">
          Curriculum <span className="serif-accent text-accent">Vitae</span>
        </h1>
        <p className="mt-8 text-base sm:text-lg leading-relaxed text-warm">
          Halaman ini masih berupa placeholder untuk Suria Syaputra Margolang. Ganti dengan
          riwayat pendidikan, pengalaman, dan keahlian kamu sebelum membagikan portofolio ini
          secara publik.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-ink/10 bg-cream/60 p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-warm mb-3">
              Nama
            </p>
            <p className="font-display text-xl">{site.name}</p>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-cream/60 p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-warm mb-3">
              Kontak
            </p>
            <p className="font-mono text-sm break-words">{site.email}</p>
          </div>
        </div>

        <Link
          href="/#contact"
          className="mt-12 inline-flex h-12 items-center rounded-full bg-accent px-8 text-sm font-medium text-on-accent no-underline transition-colors hover:bg-accent-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          Hubungi Saya →
        </Link>
      </div>
    </main>
  );
}
