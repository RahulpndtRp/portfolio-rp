import type { MetadataRoute } from 'next';
import { profile } from '@/content/profile';
import { SITE_TITLE } from '@/lib/site';
import { colors } from '@/ui/tokens';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_TITLE,
    short_name: profile.name,
    description: profile.summary,
    start_url: '/',
    display: 'browser',
    theme_color: colors.bg,
    background_color: colors.bg,
    // The generated icons (app/icon.tsx, app/apple-icon.tsx).
    icons: [
      { src: '/icon', sizes: '32x32', type: 'image/png' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  };
}
