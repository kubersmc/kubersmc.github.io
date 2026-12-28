// Asks GitHub for the releases while the site is built.
import { readFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';
import { readNotes, type Notes } from './notes';
import { ALL, LATEST, readRelease, type Release } from './release';

/** What GitHub answers, or null when there is nothing. `file` has an answer to use instead. */
async function ask(address: string, file?: string): Promise<any> {
  if (file) return JSON.parse(await readFile(file, 'utf8'));
  const headers: Record<string, string> = { accept: 'application/vnd.github.html+json' };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  for (let wait = 2; ; wait *= 2) {
    const answer = await fetch(address, { headers }).catch((error) => ({ ok: false, status: error.message }) as any);
    if (answer.ok) return answer.json();
    if (answer.status === 404) return null;
    if (wait > 16) throw new Error(`cannot ask for the releases: ${answer.status}`);
    await sleep(wait * 1000);
  }
}

async function askAll(): Promise<Notes[]> {
  if (process.env.KUBERS_RELEASES) return readNotes(await ask(ALL, process.env.KUBERS_RELEASES));
  const all: Notes[] = [];
  for (let page = 1; ; page++) {
    const answer = await ask(`${ALL}&page=${page}`);
    all.push(...readNotes(answer));
    if (answer.length < 100) return all;
  }
}

/** The newest release, or null before the first one. */
export const newest: Promise<Release | null> = ask(LATEST, process.env.KUBERS_RELEASE).then((answer) => answer && readRelease(answer));

/** All releases, the newest first. */
export const releases = askAll();
