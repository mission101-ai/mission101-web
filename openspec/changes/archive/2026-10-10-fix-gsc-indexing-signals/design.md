## Context

See proposal.md for why. Live GSC (property `mission101.ai`, Page indexing last update 04/10/2026) shows:

| Reason | Count | Examples / notes |
| --- | --- | --- |
| Page with redirect | 10 | `http://mission101.ai/`, non-slash service URLs |
| Alternative page with proper canonical tag | 1 | `https://mission101.ai/en/` |
| Crawled – currently not indexed | 4 | UA marketing-automation, EN uzhhorod, UA digital-transformation, EN ai-assistants |
| Discovered – currently not indexed | 12 | EN/UA events + products (+ UA ai-websites, UA voice-agents); last crawled N/A |

Hosting is GitHub Pages. Directory URLs without a trailing slash already 301 to the slash form; true custom HTTP 301 status codes for arbitrary paths are not available. Prerender currently emits a full English homepage under `en/index.html`, so `/en/` returns HTTP 200 with a duplicate document whose canonical points at `/`.

Homepage and footer marketing `Link` hrefs omit trailing slashes today, which creates the “Page with redirect” crawl set.

## Goals / Non-Goals

**Goals:**
- Collapse English home to a single preferred URL (`/`) with the strongest redirect signals GitHub Pages allows.
- Stop emitting non-slash marketing hrefs from primary chrome so crawlers land on 200 slash URLs.
- Give product and events URLs stronger internal crawl paths.
- Stop unprefixed `/products/{legal,image-resizer}/` HTML paths from 404ing when someone or a crawler hits them.

**Non-Goals:**
- Large body-copy expansion of the four crawled-not-indexed pages (defer unless crawl demand + URL hygiene still fail).
- Changing Ukrainian home (`/ua/`) policy.
- Fixing Search Console properties other than mission101.ai.
- Adding a CDN/redirect platform solely for HTTP 301 status codes.

## Decisions

### 1. English home: redirect stub + SPA navigate (not soft-canonical-only)
**Choice:** Stop treating `/en/` as an indexable duplicate. Ship `en/index.html` as a minimal redirect stub (canonical to `/`, immediate JS `location.replace('/')`, meta refresh fallback). In React Router, map `/en` and `/en/` to `<Navigate to="/" replace />`. Remove `/en/` from prerender “full homepage” routes and from `404.html` “valid language home” handling that currently re-admits `/en/`. Keep sitemap/hreflang `en` + `x-default` on `https://mission101.ai/`.

**Alternatives considered:**
- Keep soft canonical only — leaves GSC “Alternative page with proper canonical tag” forever and still serves duplicate HTML.
- Move hosting to a platform with `_redirects` for true 301 — out of scope vs current GitHub Pages setup.

### 2. Trailing-slash hrefs as the default for marketing links
**Choice:** Update shared chrome builders (footer, services grid, events nav, related cross-links) so emitted paths always end with `/` matching sitemap `<loc>`. Prefer a small shared helper (e.g. `localePath('/products/legal')` → `/en/products/legal/`) over one-off string fixes.

**Alternatives considered:**
- Rely on GitHub Pages 301 forever — works but burns crawl budget and keeps GSC redirect rows noisy.
- Only fix footer — insufficient; homepage service cards are the main non-slash emitters.

### 3. Unprefixed product HTML paths: static redirect stubs beside assets
**Choice:** Add `public/products/legal/index.html` and `public/products/image-resizer/index.html` redirect stubs targeting the English locale product URLs. Leave existing asset files (`app-icon.png`, etc.) untouched so asset URLs keep returning 200.

**Alternatives considered:**
- Ignore unprefixed 404s — acceptable for SEO if never linked, but cheap to harden and prevents accidental store/bookmark 404s.
- SPA-only catch-all — unreliable on GitHub Pages for first response without a real file.

### 4. Crawl demand for discovered product/event URLs
**Choice:** Ensure events index is linked from primary chrome with slash-form hrefs; keep product footer links; after deploy, manually request indexing in GSC for the discovered product/event URLs. Do not remove those URLs from the sitemap.

**Alternatives considered:**
- Remove thin events/privacy URLs from the sitemap until richer — possible later; for now keep them submitted and improve discovery.

## Risks / Trade-offs

- **[Risk] GitHub Pages redirect stubs are not HTTP 301** → Mitigation: combine stub + SPA Navigate + canonical/hreflang/sitemap agreement; Google already honors meta/JS redirects for consolidation when the target is clear.
- **[Risk] Language switcher / deep links expecting `/en/` as English home break** → Mitigation: `/en/` still resolves via redirect to `/`; update any tests that assert 200 on `/en/` homepage content.
- **[Risk] Product asset directories gaining `index.html` changes directory listing behavior** → Mitigation: only add index stubs; verify `app-icon` URLs still 200.
- **[Risk] Crawled-not-indexed pages remain unindexed after hygiene-only work** → Mitigation: proposal explicitly defers deep content; re-check GSC after recrawl and open a follow-up content change if needed.

## Migration Plan

1. Land link helper + chrome href updates and redirect stubs in one deploy.
2. Smoke-check live: `/en/` → `/`; service/footer links hit slash 200s; `/products/legal/` redirects; icons still 200.
3. In GSC: URL Inspection → Request indexing for discovered product/event URLs; optionally Validate fix on “Alternative page…” after `/en/` stops returning a full document.
4. Do not “validate fix” on intentional remaining “Page with redirect” rows that are only HTTP→HTTPS or legacy non-slash URLs until internal links stop creating new ones.
5. Rollback: restore prerendered `en/index.html` homepage and revert link helper if redirects misbehave.

## Open Questions

- None that block implementation; if a true HTTP 301 for `/en/` becomes mandatory later, that implies a hosting/CDN change outside this design.
