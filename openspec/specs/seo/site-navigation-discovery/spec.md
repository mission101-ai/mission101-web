# site-navigation-discovery Specification

## Purpose

Makes product and local landing pages discoverable through primary site chrome so crawlers and visitors can reach them without depending only on the XML sitemap.

## Requirements

### Requirement: Footer links to products
The shared site footer MUST expose crawlable internal links to the Mission101 Image Resizer product page and the Mission101 Legal product page for the current language prefix. Those hrefs MUST use the trailing-slash canonical path form (for example `/en/products/image-resizer/` and `/en/products/legal/`).

#### Scenario: English footer lists both products
- **WHEN** a visitor views any page that includes the shared footer in English
- **THEN** the footer contains links whose hrefs are `/en/products/image-resizer/` and `/en/products/legal/`

#### Scenario: Ukrainian footer lists both products
- **WHEN** a visitor views any page that includes the shared footer in Ukrainian
- **THEN** the footer contains links whose hrefs are `/ua/products/image-resizer/` and `/ua/products/legal/`

### Requirement: Home or footer links to Uzhhorod
The English and Ukrainian experiences MUST each expose at least one crawlable internal link to the corresponding Uzhhorod page from the homepage and/or shared footer. The href MUST use the trailing-slash form (`/en/uzhhorod/` or `/ua/uzhhorod/`).

#### Scenario: Visitor can reach Uzhhorod from chrome
- **WHEN** a visitor is on the English or Ukrainian homepage (or a page with the shared footer in that language)
- **THEN** a link to `/en/uzhhorod/` or `/ua/uzhhorod/` respectively is available without typing the URL

### Requirement: Product pages are not orphans
After this change, Image Resizer and Legal product URLs MUST have inbound internal links from shared chrome; they MUST NOT rely solely on sitemap discovery for internal crawl paths. Inbound hrefs MUST use trailing-slash canonical forms.

#### Scenario: Product URL appears in sitewide chrome HTML
- **WHEN** a crawler fetches the homepage HTML after render
- **THEN** anchor hrefs include both product paths for that language in trailing-slash form

### Requirement: Primary marketing internal links use trailing-slash hrefs
Primary crawlable marketing links on the homepage services grid, header/nav events entry, footer product/local links, and equivalent shared chrome MUST use trailing-slash path hrefs that match sitemap `<loc>` values. Non-slash marketing hrefs that only exist to be redirected MUST NOT be the default links emitted by that chrome.

#### Scenario: Homepage service cards use slash-form hrefs
- **WHEN** a visitor views the English homepage services section
- **THEN** each service card link href ends with a trailing slash (for example `/en/services/ai-assistants/`)

#### Scenario: Events nav link uses slash-form href
- **WHEN** a visitor views the English header or primary nav that links to Events
- **THEN** the Events link href is `/en/events/` (trailing slash)

### Requirement: Events routes are reachable from primary chrome
The shared header/nav (or equivalent primary chrome) MUST expose a crawlable trailing-slash link to the locale events index (`/en/events/` or `/ua/events/`) so event URLs are not sitemap-only discovery targets.

#### Scenario: English events index linked from chrome
- **WHEN** a visitor views a page with the shared English header/nav
- **THEN** a link to `/en/events/` is present
