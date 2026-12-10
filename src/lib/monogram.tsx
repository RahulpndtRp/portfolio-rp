import { ImageResponse } from 'next/og';
import { sora } from '@/lib/og-fonts';
import { colors } from '@/ui/tokens';

/**
 * "RP" monogram (v3): dark ink on the pink-to-violet gradient of the primary button, so it reads at 16px.
 * Shared by app/icon.tsx and app/apple-icon.tsx.
 */
export async function monogram(px: number, { rounded }: { rounded: boolean }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.rainbow.pink,
          backgroundImage: `linear-gradient(135deg, ${colors.rainbow.pink}, ${colors.rainbow.violet})`,
          borderRadius: rounded ? Math.round(px * 0.28) : 0,
          color: colors.accent.ink,
          fontFamily: 'Sora',
          fontWeight: 800,
          fontSize: Math.round(px * 0.48),
          letterSpacing: '-0.06em',
        }}
      >
        RP
      </div>
    ),
    { width: px, height: px, fonts: await sora([800]) },
  );
}
