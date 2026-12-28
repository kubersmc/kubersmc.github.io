// What a release says about itself, and the page made of it. The build and the browser both use
// this, so that a release that came out since the build looks like all others.
import { KINDS, KIND_NAMES, NAMES, PROCESSORS, findFile, readRelease, type Release, type System } from './release';

type Group = 'new' | 'fixed' | 'faster' | 'other';
type Change = { group: Group; text: string; number: string; url: string };
export type Notes = Release & {
  date: string;
  early: boolean;
  url: string;
  changes: Change[];
  /** What else stands above and below the changes, as HTML that GitHub has cleaned. */
  above: string;
  below: string;
};

const GROUPS: Record<string, Group> = { feat: 'new', fix: 'fixed', perf: 'faster' };

const WORDS = {
  en: {
    newest: 'Newest', early: 'Preview', files: 'Files', others: 'Checksums and signature',
    github: 'See on GitHub', none: 'There is no release yet.',
    groups: { new: 'New', fixed: 'Fixed', faster: 'Faster', other: 'Also changed' },
  },
  pt: {
    newest: 'Mais nova', early: 'Prévia', files: 'Arquivos', others: 'Checksums e assinatura',
    github: 'Ver no GitHub', none: 'Ainda não há nenhuma versão.',
    groups: { new: 'Novidades', fixed: 'Correções', faster: 'Desempenho', other: 'Também mudou' },
  },
};

/** Makes notes of a list of releases as GitHub answers it, with `body_html`. */
export function readNotes(answer: any[]): Notes[] {
  return answer.filter((release) => !release.draft).map((release) => ({
    ...readRelease(release),
    date: release.published_at,
    early: release.prerelease,
    url: release.html_url,
    ...readBody(release.body_html ?? ''),
  }));
}

/** GitHub makes a line of each pull request: "feat(scope): what by @who in #1". Those become
    changes, and all else stays as it is. */
function readBody(html: string) {
  const changes: Change[] = [];
  const words = html
    .replace(/ data-[\w-]+="[^"]*"/g, '')
    .replace(/<li>(.*?) by <a [^>]*>@[^<]*<\/a> in <a [^>]*?href="([^"]+)"[^>]*>(#\d+)<\/a><\/li>\s*/g, (_, title, url, number) => {
      const [, kind, text] = /^(?:(\w+)(?:\([^)]*\))?!?: )?(.*)$/.exec(title)!;
      // "Launcher: something" is not a kind of change, but part of what it says.
      const known = kind && /^[a-z]+$/.test(kind);
      const said = known ? text : title;
      changes.push({ group: (known && GROUPS[kind]) || 'other', text: said[0].toUpperCase() + said.slice(1), number, url });
      return '';
    })
    .replace(/<ul>\s*<\/ul>/g, '')
    .replace(/<p><strong>Full Changelog<\/strong>.*?<\/p>/g, '');
  // The version itself is a heading of the second level.
  const tidy = (part = '') => part.replace(/<(\/?)h[12]\b/g, '<$1h3').trim();
  if (!changes.length) return { changes, above: tidy(words), below: '' };
  // The heading of the list goes with it.
  const [above, ...below] = words.split(/<h2>What(?:'|’|&#39;)s Changed<\/h2>/);
  return { changes, above: tidy(above), below: tidy(below.join('')) };
}

const escape = (text: string) => text.replace(/[&<>"]/g, (sign) => `&#${sign.charCodeAt(0)};`);
const wrap = (words: string) => words && `<div class="words">${words}</div>`;
const size = (bytes: number) => (bytes < 1e5 ? '' : `${Math.round(bytes / 1e6)} MB`);

function files(release: Notes, lang: 'en' | 'pt') {
  const known = new Set<string>();
  const groups = (Object.keys(KINDS) as System[]).map((system) => {
    const lines = KINDS[system].map(({ kind, ends }) => {
      const links = PROCESSORS[system].map(([processor, name]) => {
        const file = findFile(release, ends[processor]);
        if (!file) return '';
        known.add(file.name);
        return `<a href="${escape(file.url)}" aria-label="${NAMES[system]}, ${KIND_NAMES[lang][kind]}, ${name}" title="${escape(file.name)}">${name} <small>${size(file.size)}</small></a>`;
      }).join('');
      return links && `<li><span>${KIND_NAMES[lang][kind]}</span><span class="links">${links}</span></li>`;
    }).join('');
    return lines && `<div><h4>${NAMES[system]}</h4><ul>${lines}</ul></div>`;
  }).join('');
  // Those for macOS that kubers updates itself with are for nobody to download.
  const others = release.files.filter((file) => !known.has(file.name) && !file.name.endsWith('-macos.tar.gz'));
  const checks = others.map((file) => `<li><a href="${escape(file.url)}">${escape(file.name)}</a></li>`).join('');
  return groups + (checks && `<div><h4>${WORDS[lang].others}</h4><ul>${checks}</ul></div>`);
}

/** Where the newest release has its download, which is not made here. */
export const DOWNLOAD = '<div data-place></div>';

/** The list of releases, as HTML. */
export function renderNotes(all: Notes[], lang: 'en' | 'pt'): string {
  const words = WORDS[lang];
  if (!all.length) return `<p>${words.none}</p>`;
  const newest = all.find((release) => !release.early);
  const day = new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' });
  return all.map((release) => {
    const version = escape(release.version);
    const mark = release === newest ? words.newest : release.early ? words.early : '';
    const groups = (Object.keys(words.groups) as Group[]).map((group) => {
      const own = release.changes.filter((change) => change.group === group);
      const lines = own.map((change) => `<li>${change.text} <a href="${change.url}">${change.number}</a></li>`).join('');
      return lines && `<section class="${group}"><h3>${words.groups[group]}</h3><ul>${lines}</ul></section>`;
    }).join('');
    const own = files(release, lang);
    return `<article id="v${version}"${release === newest ? ' class="newest"' : ''}>
      <header>
        <svg${release === newest ? ' id="latest"' : ''} viewBox="0 0 64 44" aria-hidden="true"><path class="top" d="M32 0 64 16 32 32 0 16Z"/><path class="lit" d="M0 16 32 32V44L0 28Z"/><path class="dim" d="M64 16 32 32V44L64 28Z"/></svg>
        <h2><a href="#v${version}">${version}</a></h2>
        <p><time datetime="${release.date}">${day.format(new Date(release.date))}</time></p>
        ${mark && `<p class="mark">${mark}</p>`}
      </header>
      <div class="said">
        ${release === newest ? DOWNLOAD : ''}
        <div lang="en">${wrap(release.above)}${groups}${wrap(release.below)}</div>
        ${own && `<details${release === newest ? ' open' : ''}><summary>${words.files}</summary><div class="files">${own}</div></details>`}
        <p><a href="${escape(release.url)}">${words.github}</a></p>
      </div>
    </article>`;
  }).join('');
}
