import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

type Weight = 400 | 600 | 700 | 800;

/**
 * Sora (the site's display and body face) for next/og images, read from @fontsource at build time
 * (no network). Satori reads .woff, not .woff2.
 */
export async function sora(weights: Weight[]) {
  return Promise.all(
    weights.map(async (weight) => ({
      name: 'Sora',
      data: await readFile(join(process.cwd(), `node_modules/@fontsource/sora/files/sora-latin-${weight}-normal.woff`)),
      weight,
      style: 'normal' as const,
    })),
  );
}
