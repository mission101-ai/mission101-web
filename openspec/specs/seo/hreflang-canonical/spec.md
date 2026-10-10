# hreflang-canonical Specification

## Purpose

Keeps canonical URLs and hreflang clusters consistent across runtime tags, static HTML, and the XML sitemap so Google does not drop locale pairs or override user-declared English-home canonicals.

## Requirements

### Requirement: Single preferred English homepage URL
The site MUST declare exactly one preferred English homepage URL for indexing: `https://mission101.ai/`. Requests to the non-preferred English home paths `/en` and `/en/` MUST redirect to that preferred URL and MUST NOT remain crawlable full-document duplicates of the homepage. Sitemap and hreflang `en` / `x-default` entries for the home cluster MUST use the preferred URL (`https://mission101.ai/`), never `/en/`.

#### Scenario: Non-preferred English home does not self-canonical against Google’s choice
- **WHEN** a crawler requests the non-preferred English home path (`/en` or `/en/`)
- **THEN** the response redirects to the preferred English homepage `https://mission101.ai/` and does not serve a full alternate homepage document intended for indexing

#### Scenario: Home hreflang and sitemap agree on apex
- **WHEN** comparing the homepage hreflang cluster in live HTML and in `sitemap.xml`
- **THEN** `en` and `x-default` both point at `https://mission101.ai/` and no sitemap `<loc>` lists `/en/` as the English home

### Requirement: x-default is identical across HTML and sitemap
For every URL cluster that publishes hreflang (home, Uzhhorod, each service, each product, events), the `x-default` href in static HTML, post-hydration SEO tags, and `sitemap.xml` MUST be the same absolute URL.

#### Scenario: Service x-default matches sitemap
- **WHEN** comparing hreflang for `/en/services/ai-assistants/` in the live HTML head and in `sitemap.xml`
- **THEN** both declare the same `x-default` target URL

### Requirement: Reciprocal en/uk alternates with self-reference
Each hreflang cluster MUST include self-referencing `en` and `uk` entries and reciprocal links between the English and Ukrainian URLs for that page type. Language codes MUST use `en` and `uk` (not `ua` as an hreflang code).

#### Scenario: Product hreflang is reciprocal
- **WHEN** the Legal product page is rendered in English or Ukrainian
- **THEN** alternate links include both language product URLs plus `x-default`, and the English product URL is the product cluster’s `x-default`

### Requirement: Trailing-slash canonicals match hosting
Canonical URLs for directory-style marketing pages MUST use the trailing-slash form that returns HTTP 200 on GitHub Pages (for example `/en/products/legal/`), matching sitemap `<loc>` values.

#### Scenario: Canonical uses slash form
- **WHEN** a visitor opens `/en/products/legal` and is redirected to the slash URL
- **THEN** the canonical href ends with `/en/products/legal/`

### Requirement: Unprefixed product paths redirect to locale product URLs
Requests to unprefixed product HTML paths under `/products/` that are not static asset files MUST redirect to the preferred English locale product URL (trailing-slash form). Static product assets (for example app icons under `/products/legal/` and `/products/image-resizer/`) MUST continue to return HTTP 200.

#### Scenario: Unprefixed Legal product path reaches English product page
- **WHEN** a client requests `https://mission101.ai/products/legal/` (or the non-slash variant that resolves to that directory index)
- **THEN** the client is redirected to `https://mission101.ai/en/products/legal/` and does not receive a soft or hard 404 HTML document for that product path

#### Scenario: Product asset still loads
- **WHEN** a client requests `https://mission101.ai/products/legal/app-icon.png`
- **THEN** the response is a successful image response (HTTP 200)
