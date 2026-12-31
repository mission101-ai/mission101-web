# Working on this repo

The website of Mission101 AI, https://mission101.ai: React, TypeScript and Vite, in English and Ukrainian, prerendered and served by GitHub Pages. For anyone, person or agent, who changes it.

**A merge to `main` puts the site online at once.**

## Skills

In `.agents/skills/`.

|Open|When|
|---|---|
|`repo-map`|First, in every task: one command shows what belongs together|
|`change-the-site`|A text, link, page, event, title or library changes|
|`write-tests`|Every change|

## Rules

- Make the smallest change that does what was asked, in the style of the code around it.
- Every visible text is in `en.json` and in `ua.json`.
- Each page is in four places: route, prerender list, sitemap, tests.
- What you haven't seen is a guess: call it one. Never invent a fact about the company.
- This repo is public: no keys, no private details, not in a commit message either.
- Only the owner changes `.github/`.

## Before every commit

```bash
npm ci
npx playwright install --only-shell chromium
node .agents/skills/repo-map/map.mjs check
npm run build
CI=1 npm test
```

**All tests, every time**: none skipped, none left out, none removed to get through. GitHub runs them again on each pull request and before publishing.

`--only-shell chromium` is enough for the headless tests and the build's prerender. `npm run test:headed`, `test:ui` and `test:debug` need the full browser, once: `npx playwright install chromium`.
