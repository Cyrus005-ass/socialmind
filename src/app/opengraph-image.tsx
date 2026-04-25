import { ImageResponse } from 'next/og';
import { SocialMindCard, socialMindImageSize } from '@/lib/og-card';

export const alt = 'SocialMind, studio editorial IA pour reseaux sociaux';
export const size = socialMindImageSize;
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <SocialMindCard
        subtitle='Cadre ta campagne, genere tes posts multi-reseaux, repere les meilleurs creneaux et exporte tout en quelques minutes.'
        highlights={['Campagne IA', 'Creneaux optimaux', 'Export JSON / CSV']}
      />
    ),
    size,
  );
}
