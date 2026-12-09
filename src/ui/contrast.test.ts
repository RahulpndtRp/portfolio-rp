import { describe, expect, it } from 'vitest';
import config from '../../tailwind.config';
import { contrastRatio } from '@/lib/contrast';

type ColorTree = { [key: string]: string | ColorTree };
const colors = (config.theme?.extend?.colors ?? {}) as ColorTree;

/** Resolves a Tailwind colour name ('accent', 'accent-ink', 'surface-2') to its hex in the config. */
function token(name: string): string {
  const pick = (node: string | ColorTree | undefined): string | undefined =>
    typeof node === 'string' ? node : typeof node?.DEFAULT === 'string' ? node.DEFAULT : undefined;
  const direct = pick(colors[name]);
  if (direct) return direct;
  const cut = name.lastIndexOf('-');
  const parent = cut > 0 ? colors[name.slice(0, cut)] : undefined;
  const nested = parent && typeof parent === 'object' ? pick(parent[name.slice(cut + 1)]) : undefined;
  if (!nested) throw new Error(`colour token "${name}" not found in tailwind.config.ts`);
  return nested;
}

describe('contrastRatio', () => {
  it('matches the WCAG 2.x reference values', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#FFFFFF', '#FFFFFF')).toBeCloseTo(1, 5);
    // Order does not matter; 3-digit shorthand is accepted.
    expect(contrastRatio('#fff', '#777777')).toBeCloseTo(contrastRatio('#777777', '#ffffff'), 5);
    expect(contrastRatio('#777777', '#FFFFFF')).toBeCloseTo(4.48, 2);
  });

  it('rejects malformed colours', () => {
    expect(() => contrastRatio('cyan', '#000000')).toThrow();
  });
});

describe('v2 theme tokens meet WCAG AA (4.5:1) for text', () => {
  const pairs: [string, string][] = [
    ['fg', 'bg'],
    ['fg', 'surface'],
    ['muted', 'bg'],
    ['muted', 'surface'],
    ['muted', 'surface-2'],
    ['accent', 'bg'],
    ['accent', 'surface'],
    ['accent-ink', 'accent'],
    ['accent-2', 'bg'],
    ['accent-2', 'surface'],
    ['award', 'bg'],
    ['award', 'surface'],
  ];
  it.each(pairs)('%s on %s', (fg, bg) => {
    expect(contrastRatio(token(fg), token(bg))).toBeGreaterThanOrEqual(4.5);
  });

  // Non-text contrast: control boundaries (secondary buttons, icon buttons) need 3:1.
  it.each([['line-strong', 'bg'], ['line-strong', 'surface']])('%s on %s is at least 3:1 (WCAG 1.4.11)', (fg, bg) => {
    expect(contrastRatio(token(fg), token(bg))).toBeGreaterThanOrEqual(3);
  });

  it('uses the Midnight Signal values', () => {
    expect(token('bg').toUpperCase()).toBe('#0B1020');
    expect(token('accent').toUpperCase()).toBe('#22D3EE');
    expect(token('accent-2').toUpperCase()).toBe('#A5B4FC');
    expect(token('award').toUpperCase()).toBe('#FBBF24');
  });
});
