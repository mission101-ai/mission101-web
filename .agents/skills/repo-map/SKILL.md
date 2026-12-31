---
name: repo-map
description: Find what a change on this site touches - which component, text, route, sitemap entry and test belong together. Use first in every task in this repo, before reading files one by one.
---
# repo-map

`map.mjs` reads the files as they are now, so its answer is never old. It needs Node only, no `npm ci`.

## Steps

1. The task names a page: `node .agents/skills/repo-map/map.mjs /en/events/` gives its component, its sections, the keys of its texts, and its tests. All pages: the same without a path.
2. The task names a text, a link or a key: `node .agents/skills/repo-map/map.mjs "Get a free consultation"` gives the key, both languages, who shows it, where else it is written, and the tests with it. Search by the key too: a test may name only that part.
3. Read whole: the component, its keys in both languages, and one test of the page. Then change it.
4. Why something is as it is: `git log --oneline -8 -- FILE`. What was agreed about search engines and the product pages: `openspec/specs/`.

## How the parts work together

- **Texts** live only in `src/i18n/locales/en.json` and `ua.json`, with the same keys. Components read them with `t('key')`.
- **Build**: Vite makes one empty page; then `scripts/prerender.mjs` opens every route of `scripts/seo-head.mjs` in a real browser and saves what it shows as `dist/PATH/index.html`. Search engines and the tests read these files.
- **Head of a page** (title, description, canonical, hreflang, JSON-LD): `src/components/SEO.tsx`. The first version, in `index.html`, is English and must say the same as `seo` in `en.json`.
- **Language**: from the address. `/` is always English, `/en/` leads to `/`, Ukrainian is `/ua/`. The code is `ua` in addresses and files, but `uk` in `lang` and `hreflang`.
- **Publishing**: a merge to `main` builds, tests and puts the site online at once.

## Do not

- Do not trust `.wiki/`, `README.md` or `.cursor/plans/` over the code: parts of them are old.
- Do not take the map for the whole truth: it finds names, not names put together from parts.
- Do not change the archive in `openspec/changes/archive/`.
