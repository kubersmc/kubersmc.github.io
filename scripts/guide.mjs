// Fetches the guide to making mods and makes a page of each of its sections.
// The guide stays in the repository of kubers, whose tests run the code in it.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const REPOSITORY = 'https://github.com/kubersmc/project-kubers';
const SOURCE = 'https://raw.githubusercontent.com/kubersmc/project-kubers/main/docs/making-mods.md';
const FOLDER = new URL('../src/content/docs/making-mods/', import.meta.url);

/** The anchor that GitHub gives a heading. */
const slug = (heading) =>
  heading.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replaceAll(' ', '-');

async function read() {
  // KUBERS_GUIDE names a file to use instead, such as one being written.
  if (process.env.KUBERS_GUIDE) return readFile(process.env.KUBERS_GUIDE, 'utf8');
  const answer = await fetch(SOURCE);
  if (!answer.ok) throw new Error(`cannot fetch the guide: ${answer.status}`);
  return answer.text();
}

function split(text) {
  const pages = [{ title: 'Overview', slug: 'overview', lines: [], anchors: [] }];
  let isCode = false;
  for (const line of text.split('\n')) {
    if (/^\s*```/.test(line)) isCode = !isCode;
    const heading = isCode ? null : /^(#{1,4}) (.*)$/.exec(line);
    if (heading?.[1].length === 1) continue;
    if (heading?.[1].length === 2) {
      pages.push({ title: heading[2], slug: slug(heading[2]), lines: [], anchors: [] });
      continue;
    }
    const page = pages.at(-1);
    if (heading) page.anchors.push(slug(heading[2]));
    // What stood below the page's title moves up by one.
    page.lines.push(heading ? line.slice(1) : line.replace(/^(\s*```\w+),.*$/, '$1'));
  }
  return pages;
}

const pages = split(await read());
if (pages.length < 5) throw new Error('the guide is not divided as it was');

const places = new Map(pages.map((page) => [page.slug, `../${page.slug}/`]));
for (const page of pages) {
  for (const anchor of page.anchors) places.set(anchor, `../${page.slug}/#${anchor}`);
}
const relink = (body) =>
  body
    .replace(/\]\(#([^)]+)\)/g, (_, anchor) => {
      if (!places.has(anchor)) throw new Error(`the guide links to #${anchor}, which is not there`);
      return `](${places.get(anchor)})`;
    })
    .replaceAll('](../README.md#getting-started)', '](../../start/install/)')
    .replace(/\]\(\.\.\/([^)#]+\.\w+|examples\/[^)]*)\)/g, `](${REPOSITORY}/blob/main/$1)`);

await rm(FOLDER, { recursive: true, force: true });
await mkdir(FOLDER, { recursive: true });
for (const [order, page] of pages.entries()) {
  const top = [
    '---',
    `title: ${JSON.stringify(page.title.replaceAll('`', ''))}`,
    `editUrl: ${REPOSITORY}/edit/main/docs/making-mods.md`,
    `sidebar: { order: ${order} }`,
    '---',
    '',
  ];
  await writeFile(new URL(`${page.slug}.md`, FOLDER), top.join('\n') + relink(page.lines.join('\n')));
}
console.log(`the guide has ${pages.length} pages`);
