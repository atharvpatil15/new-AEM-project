# BrandFlow QA and release notes

## Local evidence

Tested from the clean main snapshot `761bbf5` on local branch `brandflow`. The local checks left AEM content, account settings and publication state unchanged.

| Check | Observed result |
| --- | --- |
| Locked installation | `npm ci` succeeded. Initial npm audit reported nine dependency findings, including one critical. No automatic dependency upgrades were applied. Only Playwright Core 1.60.0 was added as a dev dependency. A second clean install succeeded. |
| Proxy | `npx -y @adobe/aem-cli up --no-open` served localhost:3000 with preview content. The index contained a picture, one starter H1, Columns and Cards. Nav returned three sections, and footer returned starter links. Diwali plain HTML returned HTTP 404. A new block module was served via the proxy. |
| Lint | `npm run lint` reported the same 1,355 CRLF violations before and after. `npm run lint:css` passed. A temporary copy of the source and lint configuration with JS line endings normalized to LF passed `npm ci --offline --ignore-scripts --no-audit --no-fund` and `npm run lint`. Vendored source remains untouched. |
| Browser | `npm test` with Node 26.15.1 and Chrome 159.0.8154.113 on Windows passed 12 subtests plus the parent. No page or console errors or failed HTTP responses were recorded in the instrumented fixture runs. |
| Layout | Both campaigns at 360, 768 and 1440 CSS pixels had 1, 2 and 4 columns, one H1, responsive picture sources, 4:5 product images, the expected hero order and no horizontal overflow. Also tested 720 CSS pixels at 2× scale for both pages and CSS zoom 200% on Diwali. Native browser-menu zoom was not separately exercised. |
| Interaction | Tab traversal with visible outlines, Enter and Escape on the mobile menu, Space on the FAQ, CTA navigation, all distinct internal page and fragment destinations. Verified the single-page fallback with scripts disabled, no artwork, a failed image, a long word, absent links, empty rows and rich FAQ markup. |
| Time | Fixed clock with deadlines `2027-06-30T18:00:00+05:30` and `2027-10-31T23:59:59+05:30`. Two valid instances shared one page. One second before June expiry both ran. At equality only June expired. One millisecond after October expiry both remained expired on reload. An impossible February date, missing zone and incomplete row were hidden. The clock digits are excluded from announcements. |
| Evidence | [Desktop Diwali](screenshots/diwali-1440.jpg), [phone Diwali](screenshots/diwali-360.jpg), [desktop Summer](screenshots/summer-1440.jpg), [phone Summer](screenshots/summer-360.jpg). Screenshots use a simulated time 5 days, 5 hours, 2 minutes and 6 seconds before each deadline. |

The checks used local, representative authored markup. Actual author permissions, inserted images, real editor transformations, live heading IDs, preview propagation, publication, cross-browser rendering, physical devices and screen-reader output still need verification. Lighthouse was not measured. A future review can target 90 or higher in each category on approved public pages and record measured scores separately.

## Optional event map

This is a design proposal only. No new tracking library, property, event dispatch or storage was added. The fixture server disables sampled EDS telemetry. Leave marketing instrumentation off until there is a configured property and real consent. The starter query-string consent demonstration is insufficient for production consent.

| Proposed event | Trigger | Minimum fields |
| --- | --- | --- |
| view_promotion | First qualifying banner visibility per campaign and page view | campaign slug, banner variant |
| select_promotion | User activates the banner link | campaign slug, destination path |
| select_item | User activates a product name | campaign slug, product slug, list position |

Exclude personal identifiers, raw query strings and free-form author text. Stop collection on withdrawal. A click does not establish a purchase.

## Draft pull request

**Add reusable Veyra campaign blocks and authoring examples**

Adds a campaign banner, product list, zoned countdown and accessible FAQ using the existing Edge Delivery Services loader. The Veyra theme is opt-in. Diwali and Summer share the terms fragment. Includes representative author documents, local browser checks and original media. The starter home, widget and Adobe integration are preserved.

- [Before, main preview](https://main--new-aem-project--atharvpatil15.aem.page/campaigns/diwali)
- [After, brandflow preview](https://brandflow--new-aem-project--atharvpatil15.aem.page/campaigns/diwali)
- [Second campaign](https://brandflow--new-aem-project--atharvpatil15.aem.page/campaigns/summer)
- [Code comparison](https://github.com/atharvpatil15/new-AEM-project/compare/main...brandflow)
- [Published comparison path](https://main--new-aem-project--atharvpatil15.aem.live/campaigns/diwali)

These are review destinations. The branch preview requires a previewed campaign document in DA.live. No issue number was supplied. Include a real issue reference if available. Reviewers should compare both previews with identical authored content, check the baseline results above and confirm the starter homepage still works.

## Authorized release sequence

1. Create and preview the [content documents](authoring.md) and dependencies. Verify plain HTML, heading IDs, dates and link targets through the local proxy. Review any shared home, header and footer changes independently.
2. After approval, commit the reviewed files locally, push the feature branch and open a PR with working before and after links. Compare the branch preview against main. Check the shared fragment and both campaign layouts. Re-run lint, tests and accessibility review.
3. Merge reviewed code to main only with authorization. This ships the code. Verify existing routes and previewed campaign content again.
4. Publish approved content separately, with dependencies first and shared changes last. Verify [Diwali live](https://main--new-aem-project--atharvpatil15.aem.live/campaigns/diwali), [Summer live](https://main--new-aem-project--atharvpatil15.aem.live/campaigns/summer), collection, product, navigation, images and deadlines.
5. For a code regression, review and deploy a revert of the relevant commit. For a content regression, restore the previous author version, preview and republish it with approval. Check affected pages independently after either rollback.
