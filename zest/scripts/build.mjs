// Builds zest/dist/worker.js: one Worker with the page, favicon and fonts built in.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const zest = new URL('../', import.meta.url);
const read = (path, encoding = 'utf8') => readFileSync(new URL(path, zest), encoding);

const FONT_FILES = ['plex-serif-500', 'inter', 'plex-mono-400', 'plex-mono-500'];
const fonts = Object.fromEntries(
  FONT_FILES.map((name) => [`/fonts/${name}.woff2`, read(`site/fonts/${name}.woff2`, 'base64')]),
);

const worker = [
  '// zestworks.ai: one static page, everything built in',
  `const HTML=${JSON.stringify(read('site/index.html'))};`,
  `const SVG=${JSON.stringify(read('site/favicon.svg'))};`,
  `const FONTS=${JSON.stringify(fonts)};`,
  read('worker/handler.js'),
].join('\n');

mkdirSync(new URL('dist/', zest), { recursive: true });
writeFileSync(new URL('dist/worker.js', zest), worker);
console.log(`built ${fileURLToPath(new URL('dist/worker.js', zest))}`);
