# BrandFlow

BrandFlow is an Adobe Experience Manager Edge Delivery Services campaign implementation for Veyra, a fictional homeware label. Two seasonal campaigns share four native blocks, one terms fragment and a collection. Visitors can browse and read the demonstration offers. There is no payment, lead capture or campaign tracking.

[Local Diwali demo](http://127.0.0.1:4173/campaigns/diwali) · [Summer demo](http://127.0.0.1:4173/campaigns/summer) · [Authoring guide](docs/authoring.md) · [QA and release](docs/release.md)

![Veyra Diwali campaign, desktop](docs/screenshots/diwali-1440.jpg)

[Diwali mobile](docs/screenshots/diwali-360.jpg) · [Summer desktop](docs/screenshots/summer-1440.jpg) · [Summer mobile](docs/screenshots/summer-360.jpg) · [Editable Diwali poster](docs/media/diwali-poster.svg)

## Run locally

Use Node 24.2+ or a newer supported major with npm. Tests use installed Chrome by default. For Edge set `$env:BROWSER_CHANNEL='msedge'` in PowerShell. The locked Playwright Core package is development-only. There is no build.

```sh
npm ci
npm run lint
npm test
npm run demo
```

Open [the fixture site](http://127.0.0.1:4173/). It uses the same head, loader, blocks, styles, header and footer as the project. The server reads static example documents from `test/fixtures` on startup and serves approved demo file paths over loopback. Restart after editing fixtures. The tests start their own server on a free port. Run `$env:SCREENSHOTS='1'; npm.cmd test` in PowerShell to refresh the four images.

For **connected content** run the Adobe CLI in a separate terminal.

```sh
npx -y @adobe/aem-cli up --no-open
```

Then inspect the backend output in another terminal.

```sh
curl.exe -fsS http://localhost:3000/index.plain.html
curl.exe -fsS http://localhost:3000/campaigns/diwali.plain.html
```

| Environment | Purpose |
| --- | --- |
| [Local proxy](http://localhost:3000/) | Local code combined with previewed content |
| [Main preview](https://main--new-aem-project--atharvpatil15.aem.page/) | Preview content with main code |
| [Branch preview](https://brandflow--new-aem-project--atharvpatil15.aem.page/campaigns/diwali) | Requires the Diwali document to be previewed in AEM |
| [Live site](https://main--new-aem-project--atharvpatil15.aem.live/) | Published content and deployed code |

## What belongs where

The repository supplies block JavaScript, scoped styles, icons, tests and handoff files. Committing them cannot create or publish AEM documents. The connected content source owns the text, links, headings, prices, timestamps, images, metadata and section boundaries. The existing homepage and tutorial widget remain available. The project uses Adobe Document Authoring (DA.live).

Start with a [single banner test](docs/authoring.md). Preview `/fragments/offer-terms`, `/products/brass-diya-set`, `/collections`, `/campaigns/diwali` and `/campaigns/summer`. Apply Theme **veyra** to each full page. The guide also supplies optional replacements for `/`, `/nav` and `/footer`. Approve shared changes separately. Upload the [demo media](docs/media/) through the content editor or substitute authorized assets. Files under docs and test are excluded in `.hlxignore` but may still be public in Git.

## Implementation

The existing `scripts/scripts.js` calls the EDS loader. Template and theme metadata set body classes. Auto-blocking handles widget and fragment links before section wrapping. The new blocks keep the supplied HTML nodes, so responsive sources, alt text and authored heading levels survive. Default copy and product links remain readable when scripting is disabled. The offer waits for a valid clock state.

| Block | Authored structure | Behavior |
| --- | --- | --- |
| [Campaign Banner](blocks/campaign-banner/) | Picture and rich copy | Asymmetric layout, reverse variant, text-only fallback |
| [Product Grid](blocks/product-grid/) | One picture, description with title and INR price per row | Semantic list with 1, 2 or 4 columns and 4:5 crops |
| [Offer Countdown](blocks/offer-countdown/) | Zoned timestamp, active copy, expired copy | Fixed deadline in IST, silent ticking, status change at expiry |
| [Campaign FAQ](blocks/campaign-faq/) | Question and rich answer per row | Native keyboard-operable disclosures |
| [Fragment](blocks/fragment/) | A link to the terms document | Existing loader reuses shared copy |

## Verification

Chrome passed all 13 test results including the enclosing suite. Both campaigns were checked at 360, 768 and 1440 CSS pixels and at a 720-pixel viewport with 2× device scale. The suite also exercised 200% CSS zoom, keyboard navigation, links, a failed image, missing content, independent deadlines and disabled JavaScript. [Detailed results and remaining checks](docs/release.md).

The pre-existing Windows checkout has CRLF in ten JavaScript files. Local ESLint reported 1,355 line-ending errors both before and after implementation. CSS lint passed. The full unchanged lint command passed on an isolated LF copy. `.gitattributes` requests LF for fresh JavaScript checkouts. No source rewrite of the vendored loader was performed.

## Two-minute demonstration

1. Open the Diwali fixture and follow the brass diya link back to the collection. Expand a question with the keyboard and find the offer terms.
2. In the connected test document, change only the H1 to “A brighter Diwali table”. Preview, compare its plain HTML with the proxy and refresh the local page. Restore the draft headline afterward.
3. Open Summer to show the same code with a reversed photo, reordered products, new FAQ and different deadline.
4. In the test document, enter `2020-01-01T00:00:00Z` and preview. The expired message replaces the running clock while browsing remains available. Restore a future date. Without author access, open [the controlled examples](http://127.0.0.1:4173/edge-cases) and use `npm test` to exercise the transition.
