import type { Metadata } from 'next';
import { Manrope, Space_Grotesk } from 'next/font/google';
import { getSiteUrl } from '@/lib/site';
import './globals.css';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
});

const siteUrl = getSiteUrl();
const title = 'SocialMind | Studio editorial IA pour reseaux sociaux';
const description =
  'SocialMind aide les marques a cadrer une campagne, generer des posts multi-plateformes, trouver les meilleurs creneaux et exporter rapidement leur production.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s | SocialMind',
  },
  description,
  applicationName: 'SocialMind',
  alternates: {
    canonical: siteUrl,
  },
  keywords: [
    'social media',
    'gestion reseaux sociaux',
    'planning social',
    'generation de contenu',
    'marketing digital',
    'SocialMind',
  ],
  category: 'marketing',
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: 'SocialMind',
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='fr'
      className={`${manrope.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className='min-h-full flex flex-col'>{children}</body>
    </html>
  );
}
