# kubers' web page

What <https://kubersmc.github.io> shows. [kubers](https://github.com/kubersmc/project-kubers)
is a mod loader and launcher for Minecraft: Java Edition.

It is made with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build),
and needs Node 24:

```sh
npm install
npm run dev     # shows it at localhost:4321, and again whenever a file changes
npm run build   # makes dist/, and looks for broken links
```

What is pushed to `main` goes online by itself. It is also built again once a day.

| Where | What |
| --- | --- |
| `src/pages` | The first page, in English and in `pt`. |
| `src/content/docs` | The documentation, in English and in `pt`. |
| `astro.config.mjs` | The menu. A new page has to be added there. |
| `src/components/Download.astro` | The newest release, with a button for the visitor's system. |
| `src/components/Releases.astro` | All releases, with what changed. `src/notes.ts` makes it out of GitHub's notes. |
| `src/styles` | How both look. |
| `scripts/guide.mjs` | Gets the pages on making mods. |
| `guide/pt` | The words of those pages in Portuguese. |

- Every page is in English and Portuguese. Change both together.
- The pages on making mods come from `docs/making-mods.md` in the repository of kubers, whose
  tests run the code in it. Change them there. To see them here before that is on `main`:
  `KUBERS_GUIDE=../kubers/docs/making-mods.md npm run dev`.
- Their translation has `{{code}}` where the guide has code, which is taken from there with the
  comments in `guide/pt/comments.json`. When the guide changes, the build names the pages to
  look at, and the site says so on them. Once they are right again, run
  `node scripts/guide.mjs --translated`.
- Downloads need no change here when there is a release. The site is built with the newest one,
  and the browser asks GitHub again. Files are found by the ends of their names, which are in
  `src/release.ts` and have to be those of `kubers-update`. Before the first release, the page tells how to
  build kubers. `KUBERS_RELEASE` names a file with an answer of GitHub's to try it with,
  and `KUBERS_RELEASES` one with a list of releases.
- What works is told as in the README of kubers. Keep them the same.
- What kubers says is worded as in its `kubers-report`, and buttons as in `kubers-launcher`.
- The colors are those of the logo: each loader's layer has its own.
- The images come from `docs/images` of kubers. Pictures of the game show what really ran.

Under the [LGPL](LICENSE), version 2.1 or later, as kubers is. The fonts have
[their own license](public/fonts/OFL.txt).
