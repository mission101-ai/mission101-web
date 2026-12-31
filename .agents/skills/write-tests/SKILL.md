---
name: write-tests
description: Write and run this site's tests, and prove that all of them ran. Use for every change, also when only a text changes.
---
# write-tests

Playwright opens the built site from `dist/` in Chromium. There are no unit tests.

## Steps

1. Add to the file in `e2e/` that tests this page (`repo-map` names it). A new kind of page gets its own file, in the style of `legal-product-page-and-404.spec.ts`.
2. Test what a visitor or a search engine gets, in **both languages**: the text, where a link leads, the title and canonical address, the picture on a phone when the layout changed. A test that names the old text changes with it.
3. Find things by role and name (`getByRole('link', { name })`). Wait with `await expect(...)`, never with a fixed time.
4. A page that loads something from another site, such as fonts or analytics: answer it in the test with `page.route`, as in `static-body-content.spec.ts`. A test must pass without the internet.
5. While you work: **build first**, because the tests read `dist/` and not `src/`. `npm run build && CI=1 npx playwright test e2e/events.spec.ts`. Stop `preview:static` before that: the tests start a server on the same port.
6. Prove a new test: it has to fail on the old code. `git stash push src`, build, run it, `git stash pop`, build again.
7. At the end **everything, always**, also for one changed word: `npm run build && CI=1 npm test`. It takes about four minutes. Did your task name a check that builds and runs all tests, that one is enough. The last line must say `N passed` and nothing of `failed`, `skipped`, `flaky` or `did not run`; `npx playwright test --list | tail -1` says how many there are. Give the number in your answer.

A test fails: read its message, then look at whether your change or the test is wrong. A `flaky` one passed only at the second try: find out why, when it is about your page.

## Do not

- Do not finish with a part of the tests, or say that they passed when you didn't see the last line.
- Do not use `test.skip`, `test.fixme`, `test.only`, `--grep` or `testIgnore` to get through, and don't change `playwright.config.ts` for it.
- Do not delete a test unless what it tests was meant to go. Then say which.
- Do not test classes or colours when the visitor would notice nothing.
