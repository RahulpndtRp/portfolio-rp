import { ImageResponse } from 'next/og';
import { spaceGrotesk } from '@/lib/og-fonts';
import { colors } from '@/ui/tokens';

/** "RP" monogram, accent on bg (spec §6.4), shared by app/icon.tsx and app/apple-icon.tsx. */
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
          backgroundColor: colors.bg,
          borderRadius: rounded ? Math.round(px * 0.22) : 0,
          color: colors.accent.DEFAULT,
          fontFamily: 'Space Grotesk',
          fontWeight: 700,
          fontSize: Math.round(px * 0.5),
          letterSpacing: '-0.04em',
        }}
      >
        RP
      </div>
    ),
    { width: px, height: px, fonts: await spaceGrotesk([700]) },
  );
}
