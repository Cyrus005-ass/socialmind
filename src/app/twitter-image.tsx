import { ImageResponse } from 'next/og';
import { SocialMindCard, socialMindImageSize } from '@/lib/og-card';

export const alt = 'SocialMind, studio editorial IA pour reseaux sociaux';
export const size = socialMindImageSize;
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <SocialMindCard
        subtitle='Studio editorial intelligent pour concevoir, produire et exporter une campagne reseaux sociaux nette.'
        highlights={['Brief intelligent', 'Hooks multi-canaux', 'Calendrier Pro']}
      />
    ),
    size,
  );
}
