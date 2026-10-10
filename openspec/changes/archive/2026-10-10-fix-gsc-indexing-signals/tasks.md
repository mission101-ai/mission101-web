## 1. Trailing-slash link helper and chrome updates

- [x] 1.1 Add a shared locale path helper that always returns trailing-slash marketing paths (e.g. `localePath('en', '/services/ai-assistants')` → `/en/services/ai-assistants/`) and verify with a small unit or module-level assertion in tests or a quick Node one-liner
- [x] 1.2 Update footer product and Uzhhorod links to slash-form hrefs and verify Playwright (or a focused e2e assertion) sees `/en/products/image-resizer/`, `/en/products/legal/`, and `/en/uzhhorod/` in the rendered footer
- [x] 1.3 Update homepage services grid, Uzhhorod services links, events list/detail back-links, and header/nav Events links to slash-form hrefs and verify the English homepage DOM no longer emits non-slash `/en/services/...` or `/en/events` marketing hrefs

## 2. English-home redirect

- [x] 2.1 Change React Router so `/en` and `/en/` navigate/replace to `/`, and verify client navigation from `/en/` lands on `/`
- [x] 2.2 Stop prerendering a full English homepage into `en/index.html`; emit a redirect stub (canonical to `/`, JS replace, meta refresh) and verify `curl -sL` / first HTML for `/en/` is a redirect stub rather than a duplicate homepage body
- [x] 2.3 Update `seo-head.mjs` / prerender route list and `public/404.html` valid-home handling so `/en` and `/en/` are not treated as standalone indexable English homes; verify related i18n/SEO e2e expectations are updated and pass
- [x] 2.4 Confirm sitemap still lists `https://mission101.ai/` (not `/en/`) as English home with matching hreflang `en` / `x-default`

## 3. Unprefixed product path redirects

- [x] 3.1 Add redirect stubs at `public/products/legal/index.html` and `public/products/image-resizer/index.html` targeting the English locale product URLs, and verify local/build output serves those stubs
- [x] 3.2 After deploy (or against preview if available), verify `/products/legal/` and `/products/image-resizer/` redirect to `/en/products/legal/` and `/en/products/image-resizer/` while `/products/legal/app-icon.png` and `/products/image-resizer/app-icon-512.png` still return HTTP 200

## 4. Verification and GSC follow-up

- [x] 4.1 Run the relevant Playwright suites (`i18n-routing`, SEO/product/footer specs touched by this change) and verify they pass
- [x] 4.2 Post-deploy: curl-check `/en/`, a sample service slash URL from an internal link, and unprefixed product redirects; record results in the PR or task notes
- [x] 4.3 In Google Search Console, Request indexing for discovered product/event URLs (EN/UA Image Resizer, Legal, privacy, events list/detail) and optionally start Validate fix for “Alternative page with proper canonical tag” once `/en/` no longer serves a full homepage
