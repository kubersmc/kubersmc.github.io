// Asks GitHub for the newest release while the site is built.
import { readFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';
import { LATEST, readRelease, type Release } from './release';

async function ask(): Promise<Release | null> {
  // KUBERS_RELEASE names a file with an answer of GitHub's to use instead.
  if (process.env.KUBERS_RELEASE) return readRelease(JSON.parse(await readFile(process.env.KUBERS_RELEASE, 'utf8')));
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = token ? { authorization: `Bearer ${token}` } : {};
  for (let wait = 2; ; wait *= 2) {
    const answer = await fetch(LATEST, { headers }).catch((error) => ({ ok: false, status: error.message }) as any);
    if (answer.ok) return readRelease(await answer.json());
    // There is none yet.
    if (answer.status === 404) return null;
    if (wait > 16) throw new Error(`cannot ask for the newest release: ${answer.status}`);
    await sleep(wait * 1000);
  }
}

/** The newest release, or null before the first one. */
export const newest = ask();
