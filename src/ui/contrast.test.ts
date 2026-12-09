import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import config from '../../tailwind.config';
import { blend, contrastRatio } from '@/lib/contrast';
import { colors as tokens, glass, glows } from './tokens';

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

const css = readFileSync('src/app/globals.css', 'utf8');
const WHITE = '#FFFFFF';
const [violet, pink, cyan] = glows;

/** A glass tile's effective colour: white at the glass fill alpha over whatever is behind it. */
const glassOver = (behind: string) => blend(WHITE, glass.fill, behind);

// What can sit behind a tile. The two top glows can overlap on narrow screens, so the worst case stacks
// both at their peak; the cyan glow sits further down the page, clear of them.
const BACKDROPS: Record<string, string> = {
  'page bg': tokens.bg,
  'violet glow peak': blend(violet.color, violet.alpha, tokens.bg),
  'pink glow peak': blend(pink.color, pink.alpha, tokens.bg),
  'violet + pink glow peaks': blend(violet.color, violet.alpha, blend(pink.color, pink.alpha, tokens.bg)),
  'cyan glow peak': blend(cyan.color, cyan.alpha, tokens.bg),
};
const GLASS = Object.entries(BACKDROPS).map(([where, behind]) => [`glass on ${where}`, glassOver(behind)] as const);

describe('contrast helpers', () => {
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

  it('blends source-over', () => {
    expect(blend('#FFFFFF', 0, '#000000')).toBe('#000000');
    expect(blend('#FFFFFF', 1, '#000000')).toBe('#ffffff');
    expect(blend('#FFFFFF', 0.5, '#000000')).toBe('#808080');
    // A glass tile on the page bg is the `surface` token.
    expect(glassOver(tokens.bg).toUpperCase()).toBe(tokens.surface);
  });
});

describe('v3 theme meets WCAG AA', () => {
  // Body text tokens: 4.5:1 on the page, on the solid surfaces and on a glass tile over any backdrop.
  const TEXT = ['fg', 'muted', 'accent'];
  const SOLID = ['bg', 'surface', 'surface-2'];
  it.each(TEXT.flatMap((fg) => SOLID.map((bg) => [fg, bg])))('%s on %s is at least 4.5:1', (fg, bg) => {
    expect(contrastRatio(token(fg), token(bg))).toBeGreaterThanOrEqual(4.5);
  });
  it.each(TEXT.flatMap((fg) => GLASS.map(([where, hex]) => [fg, where, hex])))('%s on %s is at least 4.5:1', (fg, _where, hex) => {
    expect(contrastRatio(token(fg), hex)).toBeGreaterThanOrEqual(4.5);
  });

  it.each([['accent-2', 'bg'], ['accent-2', 'surface'], ['award', 'bg'], ['award', 'surface']])('%s on %s is at least 4.5:1', (fg, bg) => {
    expect(contrastRatio(token(fg), token(bg))).toBeGreaterThanOrEqual(4.5);
  });

  // Rainbow numerals and the headline are large text (>= 24px): 3:1 on any glass tile, 4.5:1 on the page.
  const STOPS = Object.entries(tokens.rainbow);
  it.each(STOPS.flatMap(([stop, hex]) => GLASS.map(([where, bg]) => [stop, hex, where, bg])))(
    'rainbow %s (%s) on %s is at least 3:1 (large text)',
    (_stop, hex, _where, bg) => {
      expect(contrastRatio(hex, bg)).toBeGreaterThanOrEqual(3);
    },
  );
  it.each(STOPS)('rainbow %s on the page bg is at least 4.5:1', (_stop, hex) => {
    expect(contrastRatio(hex, tokens.bg)).toBeGreaterThanOrEqual(4.5);
  });

  // Dark ink on the warm tile and on the primary (pink -> violet) pill, at every gradient stop.
  it.each([
    ['warm from', tokens.warm.from],
    ['warm to', tokens.warm.to],
    ['primary from', tokens.rainbow.pink],
    ['primary to', tokens.rainbow.violet],
  ])('accent-ink on %s is at least 4.5:1', (_name, hex) => {
    expect(contrastRatio(token('accent-ink'), hex)).toBeGreaterThanOrEqual(4.5);
  });
  it('the résumé pill (accent-ink on white) is at least 4.5:1', () => {
    expect(contrastRatio(token('accent-ink'), WHITE)).toBeGreaterThanOrEqual(4.5);
  });

  // Non-text contrast: control boundaries (contact fields, copy button, menu button) need 3:1 against the
  // field fill (bg) and the tile around them. Contact sits low on the page, under the cyan glow at most.
  it.each([
    ['bg (field fill)', tokens.bg],
    ['glass on page bg', glassOver(tokens.bg)],
    ['glass on cyan glow peak', glassOver(BACKDROPS['cyan glow peak'])],
  ])('line-strong vs %s is at least 3:1 (WCAG 1.4.11)', (_name, hex) => {
    expect(contrastRatio(token('line-strong'), hex)).toBeGreaterThanOrEqual(3);
  });
});

describe('globals.css uses the tokens the contrast checks assume', () => {
  const alphaHex = (a: number) => Math.round(a * 255).toString(16).padStart(2, '0').toUpperCase();
  it.each(glows.map((g) => [g.color, g.alpha]))('glow %s at alpha %f', (color, alpha) => {
    expect(css.toUpperCase()).toContain(`${color}${alphaHex(alpha)}`.toUpperCase());
  });
  it('the body has exactly three glows', () => {
    const body = css.slice(css.indexOf('background-image:'), css.indexOf('background-repeat'));
    expect(body.match(/radial-gradient/g)).toHaveLength(3);
  });
  it('glass tile fill and border', () => {
    const tile = css.slice(css.indexOf('.tile {'), css.indexOf('}', css.indexOf('.tile {')));
    expect(tile).toContain(`background-color: rgb(255 255 255 / ${glass.fill})`);
    expect(tile).toContain(`border: 1px solid rgb(255 255 255 / ${glass.border})`);
    expect(tile).toContain('border-radius: 28px');
  });
  it('rainbow, warm and primary gradients use the token stops', () => {
    const r = tokens.rainbow;
    expect(css).toContain(`linear-gradient(90deg, ${r.yellow}, ${r.pink}, ${r.violet}, ${r.cyan})`);
    expect(css).toContain(`linear-gradient(135deg, ${tokens.warm.from}, ${tokens.warm.to})`);
    expect(css).toContain(`linear-gradient(90deg, ${r.pink}, ${r.violet})`);
  });
  it('the rainbow text fallback is the accent colour', () => {
    expect(css).toMatch(new RegExp(`\\.text-rainbow \\{\\s*color: ${tokens.accent.DEFAULT}`, 'i'));
  });
  it('uses the v3 values', () => {
    expect(token('bg').toUpperCase()).toBe('#0B0618');
    expect(tokens.glow).toEqual({ violet: '#7C3AED', pink: '#EC4899', cyan: '#06B6D4' });
    expect(Object.values(tokens.rainbow)).toEqual(['#FDE68A', '#F472B6', '#A78BFA', '#67E8F9']);
    expect(glass).toEqual({ fill: 0.06, border: 0.15 });
  });
});
