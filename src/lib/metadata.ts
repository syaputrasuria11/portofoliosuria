import { Metadata } from 'next';
import { site } from '@/lib/site';

export const siteMetadata: Metadata = {
  title: {
    default: `${site.name} | Pengembang Full Stack`,
    template: `%s | ${site.name}`,
  },
  description: `${site.name} adalah pengembang full-stack dari ${site.location}. Ia membangun aplikasi React, Next.js, Express, Supabase, dan MySQL dengan rapi serta andal.`,
  keywords: [
    site.name,
    'Pengembang Web',
    'Pengembang Frontend',
    'Pengembang Full Stack',
    'Next.js',
    'React',
    'JavaScript',
    'TypeScript',
    'Tailwind CSS',
    'Express',
    'Supabase',
    'MySQL',
    'Portofolio',
  ],
  authors: [
    {
      name: site.name,
    },
  ],
  creator: site.name,
  metadataBase: new URL(site.url),
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: `${site.name} | Pengembang Full Stack`,
    description: `Pengembang full-stack dari ${site.location}. Aplikasi React, Next.js, dan Express dengan database Supabase serta MySQL, dibangun secara rapi dan andal.`,
    url: site.url,
    siteName: `Portofolio ${site.name}`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | Pengembang Full Stack`,
    description: `Pengembang full-stack dari ${site.location}. Aplikasi React, Next.js, dan Express dengan database Supabase serta MySQL, dibangun secara rapi dan andal.`,
  },
  robots: {
    index: true,
    follow: true,
  },
};
