import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

type Weight = 400 | 500 | 700;

/**
 * Space Grotesk (the site's display face) for next/og images, read from @fontsource at build time
 * (no network). Satori reads .woff, not .woff2.
 */
export async function spaceGrotesk(weights: Weight[]) {
  return Promise.all(
    weights.map(async (weight) => ({
      name: 'Space Grotesk',
      data: await readFile(
        join(process.cwd(), `node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-${weight}-normal.woff`),
      ),
      weight,
      style: 'normal' as const,
    })),
  );
}
