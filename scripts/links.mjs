// Looks whether what the built pages link to on this site is there.
import { existsSync, globSync, readFileSync } from 'node:fs';

const pages = new Map();
for (const file of globSync('dist/**/*.html')) {
  const html = readFileSync(file, 'utf8');
  const path = '/' + file.slice('dist/'.length).replace(/index\.html$/, '');
  pages.set(path, { html, ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((id) => id[1])) });
}
const broken = new Set();
for (const [path, { html }] of pages) {
  // Its links to other languages are made up by Starlight, and lead nowhere.
  if (path === '/404.html') continue;
  for (const [, link] of html.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(link.replaceAll('&amp;', '&'), `https://kubersmc.github.io${path}`);
    if (url.origin !== 'https://kubersmc.github.io') continue;
    const page = pages.get(url.pathname);
    const isThere = page ?? existsSync(`dist${decodeURIComponent(url.pathname)}`);
    const id = decodeURIComponent(url.hash.slice(1));
    if (!isThere || (page && id && !page.ids.has(id))) broken.add(`${path} -> ${link}`);
  }
}
if (broken.size) {
  console.error([...broken].join('\n'));
  process.exit(1);
}
console.log(`the links of ${pages.size} pages are right`);
