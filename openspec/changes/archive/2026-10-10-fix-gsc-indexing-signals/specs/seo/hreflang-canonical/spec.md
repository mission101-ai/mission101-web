## MODIFIED Requirements

### Requirement: Single preferred English homepage URL
The site MUST declare exactly one preferred English homepage URL for indexing: `https://mission101.ai/`. Requests to the non-preferred English home paths `/en` and `/en/` MUST redirect to that preferred URL and MUST NOT remain crawlable full-document duplicates of the homepage. Sitemap and hreflang `en` / `x-default` entries for the home cluster MUST use the preferred URL (`https://mission101.ai/`), never `/en/`.

#### Scenario: Non-preferred English home does not self-canonical against Google’s choice
- **WHEN** a crawler requests the non-preferred English home path (`/en` or `/en/`)
- **THEN** the response redirects to the preferred English homepage `https://mission101.ai/` and does not serve a full alternate homepage document intended for indexing

#### Scenario: Home hreflang and sitemap agree on apex
- **WHEN** comparing the homepage hreflang cluster in live HTML and in `sitemap.xml`
- **THEN** `en` and `x-default` both point at `https://mission101.ai/` and no sitemap `<loc>` lists `/en/` as the English home

## ADDED Requirements

### Requirement: Unprefixed product paths redirect to locale product URLs
Requests to unprefixed product HTML paths under `/products/` that are not static asset files MUST redirect to the preferred English locale product URL (trailing-slash form). Static product assets (for example app icons under `/products/legal/` and `/products/image-resizer/`) MUST continue to return HTTP 200.

#### Scenario: Unprefixed Legal product path reaches English product page
- **WHEN** a client requests `https://mission101.ai/products/legal/` (or the non-slash variant that resolves to that directory index)
- **THEN** the client is redirected to `https://mission101.ai/en/products/legal/` and does not receive a soft or hard 404 HTML document for that product path

#### Scenario: Product asset still loads
- **WHEN** a client requests `https://mission101.ai/products/legal/app-icon.png`
- **THEN** the response is a successful image response (HTTP 200)
