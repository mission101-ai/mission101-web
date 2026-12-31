---
name: change-the-site
description: Change what visitors or search engines see - a text, a link, a section, a page, an event, a service, a title, a library. Use for every change outside e2e/ and .agents/.
---
# change-the-site

## Steps

1. Take the owner's words apart into single wishes. That list is what you check at the end.
2. Find the place with `repo-map`. Make the smallest change, with the components and classes that are there.
3. **A text**: change the key in `en.json` and `ua.json`, always both, in natural Ukrainian and not word for word. Look what else says the same: `index.html`, a second key, a note beside the link that is now untrue.
4. **A new page, service or event**, in both languages. All of these, or it is half there:
   - `src/App.tsx`: the route for `en` and `ua`, with and without the slash at the end, above `*`. A new service or event has its route already.
   - the list of names in the page (`SERVICE_SLUGS` in `ServicePage.tsx`, `EVENT_SLUGS` in `EventDetailPage.tsx`), and in every other list the map finds with the name of a neighbour, such as `map.mjs business-analytics`;
   - `scripts/seo-head.mjs`, else it isn't prerendered;
   - `public/sitemap.xml`: both languages, each with its three `hreflang` lines;
   - its texts, `seo.title` and `seo.description` too, and a `<SEO>` in the page;
   - a link to it from a page that is there, and tests.
5. **A link inside the site**: `localePath(lang, '/events')`. It ends with a slash, else visitors and search engines take a detour.
6. **A page that goes**: undo all of step 4, and ask in your answer whether the old address should lead somewhere.
7. **A library**: change `package.json` and `package-lock.json` together with `npm install NAME@VERSION`, and raise the versions in `allowScripts` when they moved. A new major version is its own task: name it, don't do it along the way.
8. Something visible: look at it. `npm run build`, then `npm run preview:static`, and take a picture with Playwright at 1280 and 390 pixels wide, in both languages; then stop the server. Ukrainian words are longer: does everything still fit?
9. Run `node .agents/skills/repo-map/map.mjs check`: it finds a key, route or sitemap entry that is missing on one side. Then `write-tests`.

## Do not

- Do not invent facts: a price, a date, a customer, a number, an address of a store. What the owner didn't say and the repo doesn't have, you ask for in your answer.
- Do not write a visible text into a component.
- Do not change a phone number, the analytics tags, `public/CNAME` or `robots.txt` unless the task is about them.
- Do not touch `src/components/ui/`, ready-made parts, for the look of one page: pass classes instead.
- Do not make a visible change that nobody asked for.
