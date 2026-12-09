import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

export function readBuiltHome() {
  const file = `${root}.next/server/app/index.html`;
  if (!existsSync(file)) throw new Error(`${file} not found: run npm run build first`);
  return readFileSync(file, 'utf8');
}

/** Prerendered HTML for an app route, e.g. readBuiltPage('/work/some-slug'). */
export function readBuiltPage(route) {
  const file = `${root}.next/server/app${route}.html`;
  if (!existsSync(file)) throw new Error(`${file} not found: run npm run build first (or the route ${route} was not prerendered)`);
  return readFileSync(file, 'utf8');
}

export function srcFiles() {
  const out = [];
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (/\.tsx?$/.test(e.name)) out.push(p);
    }
  };
  walk(`${root}src`);
  return out;
}
