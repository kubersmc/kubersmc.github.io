// Fetches the guide to making mods and makes a page of each of its sections.
// The guide stays in the repository of kubers, whose tests run the code in it.
//
// Its translation, in guide/pt, has the words alone. The code is always that of the
// guide, with the comments of guide/pt/comments.json in place of its own.
//
// node scripts/guide.mjs --translated   notes that guide/pt says what the guide does now
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';

const REPOSITORY = 'https://github.com/kubersmc/project-kubers';
const SITE = 'https://github.com/kubersmc/kubersmc.github.io';
const SOURCE = 'https://raw.githubusercontent.com/kubersmc/project-kubers/main/docs/making-mods.md';
const PAGES = new URL('../src/content/docs/making-mods/', import.meta.url);
const TRANSLATED = new URL('../src/content/docs/pt/making-mods/', import.meta.url);
const WORDS = new URL('../guide/pt/', import.meta.url);
const CODE = '{{code}}';

/** The anchor that GitHub gives a heading. */
const slug = (heading) =>
  heading.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replaceAll(' ', '-');

async function read() {
  // KUBERS_GUIDE names a file to use instead, such as one being written.
  if (process.env.KUBERS_GUIDE) return readFile(process.env.KUBERS_GUIDE, 'utf8');
  // GitHub is out for a moment at times, which must not keep the site from being built.
  for (let wait = 2; ; wait *= 2) {
    const answer = await fetch(SOURCE).catch((error) => ({ status: error.message }));
    if (answer.ok) return answer.text();
    if (wait > 16) throw new Error(`cannot fetch the guide: ${answer.status}`);
    await sleep(wait * 1000);
  }
}

/** Takes the code out of a text, leaving a mark where each piece was. */
function takeCode(text) {
  const code = [];
  const words = text.replace(/^[ \t]*```[^\n]*\n[\s\S]*?^[ \t]*```$/gm, (block) => {
    // What comes after the language, such as `ignore`, is for Rust's tests.
    code.push(block.replace(/^(\s*```\w+),[^\n]*/, '$1'));
    return CODE;
  });
  return { words, code };
}

function putCode(words, code) {
  let next = 0;
  return words.replace(/^[ \t]*\{\{code\}\}$/gm, () => code[next++]);
}

/** The anchors of the headings within a page, in their order. */
const anchors = (words) => [...words.matchAll(/^#{2,4} (.*)$/gm)].map(([, heading]) => slug(heading));

function split(text) {
  const { words, code } = takeCode(text);
  const parts = words.split(/^## /m).map((part, index) => {
    const [title, ...lines] = index ? part.split('\n') : ['Overview', ...part.split('\n').slice(1)];
    // What stood below the page's title moves up by one.
    const own = lines.join('\n').replace(/^#(#{2,3} )/gm, '$1').trim();
    const count = own.split(CODE).length - 1;
    return { slug: slug(title), title, words: own, code: code.splice(0, count) };
  });
  return parts;
}

function relink(text, places) {
  return text
    .replace(/\]\(#([^)]+)\)/g, (_, anchor) => {
      if (!places.has(anchor)) throw new Error(`the guide links to #${anchor}, which is not there`);
      return `](${places.get(anchor)})`;
    })
    .replaceAll('](../README.md#getting-started)', '](../../start/install/)');
}

/** Where the anchors of the guide lead. `named` gives a page's own anchors. */
function findPlaces(pages, named) {
  const places = new Map(pages.map((page) => [page.slug, `../${page.slug}/`]));
  for (const page of pages) {
    const own = named(page);
    anchors(page.words).forEach((anchor, at) => places.set(anchor, `../${page.slug}/#${own[at] ?? ''}`));
  }
  return places;
}

async function write(folder, page, order, editUrl, text) {
  const top = ['---', `title: ${JSON.stringify(page.title.replaceAll('`', ''))}`, `editUrl: ${editUrl}`];
  top.push(`sidebar: { order: ${order} }`, '---', '', '');
  await writeFile(new URL(`${page.slug}.md`, folder), top.join('\n') + text + '\n');
}

const pages = split(await read());
if (pages.length < 5) throw new Error('the guide is not divided as it was');

for (const folder of [PAGES, TRANSLATED]) {
  await rm(folder, { recursive: true, force: true });
  await mkdir(folder, { recursive: true });
}
const places = findPlaces(pages, (page) => anchors(page.words));
for (const [order, page] of pages.entries()) {
  const text = relink(putCode(page.words, page.code), places);
  await write(PAGES, page, order, `${REPOSITORY}/edit/main/docs/making-mods.md`, text);
}

// The translation. What does not suit the guide any more is left out, and Starlight shows
// the page in English in its place.
const comments = JSON.parse(await readFile(new URL('comments.json', WORDS), 'utf8'));
const unknown = new Set();
const translate = (code) =>
  code.replace(/(^|\s)(\/\/\/?|#|[├└]\S* \S+) +([^\s[!].*)$/gm, (all, before, mark, comment) => {
    if (/^(use|struct|fn|const)\b/.test(comment)) return all;
    if (!comments[comment]) unknown.add(comment);
    return all.slice(0, all.length - comment.length) + (comments[comment] ?? comment);
  });

const translated = new Map();
for (const page of pages) {
  const file = new URL(`${page.slug}.md`, WORDS);
  if (!existsSync(file)) {
    console.warn(`not translated: ${page.slug}`);
    continue;
  }
  const text = await readFile(file, 'utf8');
  const [, title, source, words] = /^---\ntitle: (.*)\nsource: (.*)\n---\n\n([\s\S]*)$/.exec(text);
  const now = createHash('sha256').update(page.words).digest('hex').slice(0, 12);
  if (words.split(CODE).length - 1 !== page.code.length) {
    console.warn(`has other code than its translation: ${page.slug}`);
    continue;
  }
  if (process.argv.includes('--translated')) {
    await writeFile(file, text.replace(`source: ${source}`, `source: ${now}`));
  }
  const isOld = source !== now && !process.argv.includes('--translated');
  translated.set(page.slug, { slug: page.slug, title, words: words.trim(), code: page.code, isOld });
}
const placesHere = findPlaces(pages, (page) => anchors((translated.get(page.slug) ?? page).words));
for (const [order, { slug: name }] of pages.entries()) {
  const page = translated.get(name);
  if (!page) continue;
  let text = relink(putCode(page.words, page.code.map(translate)), placesHere);
  if (page.isOld) {
    console.warn(`has changed since it was translated: ${name}`);
    text = `:::note\nEsta página mudou em inglês depois de ser traduzida. Veja [a original](/making-mods/${name}/).\n:::\n\n${text}`;
  }
  await write(TRANSLATED, page, order, `${SITE}/edit/main/guide/pt/${name}.md`, text);
}
if (unknown.size) console.warn(`comments not translated:\n${[...unknown].join('\n')}`);
console.log(`the guide has ${pages.length} pages, ${translated.size} of them translated`);
