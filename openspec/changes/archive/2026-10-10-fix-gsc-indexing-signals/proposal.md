## Why

Google Search Console for mission101.ai still shows 27 not-indexed URLs after earlier SEO work: crawl budget is wasted on non-slash and HTTP variants, `/en/` competes with the preferred English homepage, four priority pages remain “Crawled – currently not indexed,” and product/event URLs sit in “Discovered – currently not indexed” with no crawl date. Fixing URL hygiene and crawl demand now is the highest-leverage step toward getting those pages indexed and visible.

## What Changes

- **Prefer a hard redirect for English home**: HTTP 301 `/en` and `/en/` to `https://mission101.ai/` so Google stops treating `/en/` as an alternate indexable URL.
- **Emit trailing-slash canonical hrefs in all primary internal links** (home services grid, nav, footer, cross-links) so crawlers hit 200 URLs instead of redirect chains.
- **Strengthen crawl demand for product and events URLs** that GSC lists as discovered-but-never-crawled (events list/detail + Image Resizer / Legal / privacy), including locale-prefixed slash-form links from shared chrome.
- **Defensive redirects** from unprefixed `/products/...` paths to the preferred locale product URLs when those paths currently 404.
- **Post-deploy GSC ops** (documented in tasks): request indexing for discovered product/event URLs; leave intentional “Page with redirect” rows alone once internal links stop creating them.

## Capabilities

### New Capabilities
- (none)

### Modified Capabilities
- `seo/hreflang-canonical`: Require hard 301 of non-preferred English home (`/en`, `/en/`) to apex `/`; keep trailing-slash preferred URLs; add redirects for unprefixed product paths to locale-prefixed product URLs.
- `seo/site-navigation-discovery`: Require trailing-slash forms on footer/home/nav marketing links; ensure events and product URLs are discoverable via crawlable slash-form internal links (not sitemap-only).

## Impact

- **Routing / hosting**: GitHub Pages SPA fallback and any static redirect mechanism (e.g. `404.html` meta/JS, or build-copied redirect pages) for `/en/` → `/` and unprefixed `/products/*`.
- **Runtime SEO**: `SEO.tsx` English-home handling may simplify once `/en/` always redirects; sitemap must keep listing `/` (not `/en/`) as English home.
- **UI links**: `FooterSection`, services/home sections, LanguageSwitcher, and any `Link`/`to=`/`href` marketing paths that omit trailing slashes.
- **Tests**: Playwright/i18n routing and SEO specs updated for `/en/` 301, slash-form internal links, and product redirect behavior.
- **Ops**: Manual GSC URL Inspection / request indexing after deploy for discovered product and events URLs.
- **Out of scope**: mpz.brovary.org 404 alerts (different Search Console property); large copy rewrites of crawled-not-indexed service bodies (tracked separately if needed after crawl demand improves).
