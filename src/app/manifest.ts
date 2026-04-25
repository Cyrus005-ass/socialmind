import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SocialMind',
    short_name: 'SocialMind',
    description:
      'Studio editorial intelligent pour cadrer, generer et exporter des campagnes reseaux sociaux.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f5faf8',
    theme_color: '#172128',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
