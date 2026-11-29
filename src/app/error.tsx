'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-cream text-ink flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-deep mb-6">Terjadi kesalahan</p>
      <h1 className="font-display font-semibold tracking-[-0.04em] leading-[0.95] text-[clamp(2.5rem,10vw,7rem)]">
        Itu <span className="italic font-normal" style={{ fontFamily: 'var(--font-fraunces), serif' }}>tidak seharusnya terjadi</span>
      </h1>
      <p className="mt-6 max-w-md text-warm text-base sm:text-lg">Coba lagi. Jika terus terjadi, email saya dan saya akan memeriksanya.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-10 inline-flex h-12 items-center rounded-full bg-accent px-8 text-sm font-medium text-on-accent cursor-pointer transition-colors hover:bg-accent-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        COBA LAGI
      </button>
    </div>
  );
}
