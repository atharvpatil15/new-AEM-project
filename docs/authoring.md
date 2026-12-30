# Veyra authoring guide

## Atharva’s first run

1. Open the existing project in Adobe Document Authoring (DA.live) with your author account. Preserve the existing index, nav and footer documents. No configuration change is needed.
2. Make a new document at `/campaigns/brandflow-test`. Start with only the two-column **Campaign Banner** table from Diwali below. Insert the picture into the first cell and apply Heading 1 to the headline alone. Do not add another page heading.
3. Save and **Preview** the document. Inspect [the raw preview](https://main--new-aem-project--atharvpatil15.aem.page/campaigns/brandflow-test.plain.html). With the proxy running, compare `curl.exe -fsS http://localhost:3000/campaigns/brandflow-test.plain.html` and [the local page](http://localhost:3000/campaigns/brandflow-test). Look for one `div.campaign-banner` with one row containing two cells, a picture with alt text, a single H1 and an anchor. The main preview may still look unstyled before branch code is deployed. A 404 means you should check the document path and preview status first.
4. Add the Metadata table, then Offer Countdown, Product Grid, Campaign FAQ and Fragment one at a time. Preview again after each change. Compare with [the offline Diwali sample](http://127.0.0.1:4173/campaigns/diwali). To test the fragment, preview its source first.
5. Create the final documents below and preview each dependency. Keep the starter home, nav and footer intact until you deliberately approve replacing them. Do not publish the test page.

## How to read the tables

- Create a real table in the connected editor. **Row 1** is a single merged cell spanning the full width with the block name exactly as printed. The column labels in this guide are instructions. Copy only the data rows underneath. Each table starts a new block. Use normal paragraphs for P, heading styles for H1–H3 and italics for emphasized words. Each line within a cell is a new paragraph or heading. Keep the date as plain text.
- **Section break** means the editor’s section separator (a horizontal rule in document-based authoring). Do not insert a divider inside a table. Copy the Metadata table at the end of the document. The Theme value activates the Veyra page and header styling. Only the containing page's theme applies to embedded fragments.
- Insert links with the visible words and the paths in parentheses. Keep these paths relative to the site root. Check their actual href values in the preview, especially fragment links and heading IDs. The loader already rewrites links containing `/widgets/` and standalone `/fragments/` links. Use the explicit Fragment block here. No automatic hero is created.
- Insert the approved image itself into each picture cell. Set its alternative text in the editor. The six [original demo images](media/) can be uploaded if approved. Their repository paths are excluded from delivery. Do not paste a file path, use localhost as a public URL or hotlink an image. Prefer a wide campaign image and portrait product photos.
- The demo prices are fictional and shown before savings. Keep “Demo offer” in the active message. For a live demonstration choose an appropriate future deadline with a numeric offset, e.g. `2027-10-31T23:59:59+05:30`, or UTC with Z. The examples are fixed QA values and eventually expire. The time displays in IST. Invalid or incomplete rows are hidden. Browsing links remain available. The clock is informational and cannot enforce a discount.

## Content order

Create the shared terms, product and collection first. Then preview both campaigns. Confirm the real IDs in the collection document match the three deep links below. For an isolated header and footer trial, copy the nav and footer examples to `/campaigns/test-nav` and `/campaigns/test-footer`, preview both, and add Metadata rows **Nav** → `/campaigns/test-nav` and **Footer** → `/campaigns/test-footer` to the test page only. Remove those overrides when using the shared documents.

## /campaigns/diwali

**Row 1 (merged) — Campaign Banner**

| Picture | Copy |
| --- | --- |
| Insert [diwali.jpg](media/diwali.jpg)<br>Alt — Two brass diyas burning beside orange marigolds on an engraved tray | P — The festive edit<br>H1 — Light up your *Diwali* table<br>P — Explore brass accents and hand-finished textiles for a festive dinner.<br>P — Link Browse the collection (`/collections`) |

**Row 1 (merged) — Offer Countdown**

| Timestamp | Active message | Expired message |
| --- | --- | --- |
| 2027-10-31T23:59:59+05:30 | Demo offer · 15% off the festive edit | The Diwali demo offer has ended. |

**Section break**

H2 — The Diwali collection

P — Link View collection (`/collections`)

**Row 1 (merged) — Product Grid**

| Picture | Name and description | Price |
| --- | --- | --- |
| Insert [diya.jpg](media/diya.jpg)<br>Alt — Two lotus-shaped brass diyas on pedestal bases | H3 — Link Brass diya set (`/products/brass-diya-set`)<br>P — Two lotus-shaped lamps. | ₹1,290 |
| Insert [runner.jpg](media/runner.jpg)<br>Alt — Terracotta floral cotton runner with tassels | H3 — Link Cotton runner (`/collections#cotton-runner`)<br>P — Block print in terracotta. | ₹1,890 |
| Insert [bowl.jpg](media/bowl.jpg)<br>Alt — Speckled ivory ceramic bowl with a brown rim | H3 — Link Ceramic bowl (`/collections#ceramic-bowl`)<br>P — Ivory glaze with a fine rim. | ₹890 |
| Insert [napkins.jpg](media/napkins.jpg)<br>Alt — Two folded sage green linen napkins with hemstitching | H3 — Link Linen napkin pair (`/collections#linen-napkin-pair`)<br>P — Hemstitched in sage green. | ₹690 |

**Section break**

H2 — Frequently asked questions

**Row 1 (merged) — Campaign FAQ**

| Question | Answer |
| --- | --- |
| Which pieces are in the Diwali offer? | The example saving applies to all four pieces above, including the brass diya set (`/products/brass-diya-set`). |
| How can I layer the linens? | Start with the printed runner and fold a sage napkin over each place setting. |

**Section break**

**Row 1 (merged) — Fragment**

| Link |
| --- |
| Offer terms (`/fragments/offer-terms`) |

**Row 1 (merged) — Metadata**

| Field | Value |
| --- | --- |
| Title | The Diwali collection \| Veyra |
| Description | Explore brass accents and hand-finished textiles for a festive dinner. |
| Theme | veyra |

Expect the Diwali photo on the right on wide screens, with the copy first on phones. The strip shows one message and an absolute deadline, followed by four products, two expandable answers and the shared terms. The Fragment table must be alone in its section.

## /campaigns/summer

**Row 1 (merged) — Campaign Banner (reverse)**

| Picture | Copy |
| --- | --- |
| Insert [summer.jpg](media/summer.jpg)<br>Alt — Lemons in stacked ceramic bowls on a sunlit garden table | P — The summer edit<br>H1 — Set a table for *summer*<br>P — Pair sunlit ceramics with sage linen for a long lunch outdoors.<br>P — Link Explore the collection (`/collections`) |

**Row 1 (merged) — Offer Countdown**

| Timestamp | Active message | Expired message |
| --- | --- | --- |
| 2027-06-30T18:00:00+05:30 | Demo offer · 10% off summer linens | The summer demo offer has ended. |

**Section break**

H2 — Summer favourites

P — Link View collection (`/collections`)

**Row 1 (merged) — Product Grid**

| Picture | Name and description | Price |
| --- | --- | --- |
| Insert [bowl.jpg](media/bowl.jpg)<br>Alt — Speckled ivory ceramic bowl with a brown rim | H3 — Link Ceramic bowl (`/collections#ceramic-bowl`)<br>P — Ivory glaze with a fine rim. | ₹890 |
| Insert [napkins.jpg](media/napkins.jpg)<br>Alt — Two folded sage green linen napkins with hemstitching | H3 — Link Linen napkin pair (`/collections#linen-napkin-pair`)<br>P — Hemstitched in sage green. | ₹690 |
| Insert [runner.jpg](media/runner.jpg)<br>Alt — Terracotta floral cotton runner with tassels | H3 — Link Cotton runner (`/collections#cotton-runner`)<br>P — Block print in terracotta. | ₹1,890 |
| Insert [diya.jpg](media/diya.jpg)<br>Alt — Two lotus-shaped brass diyas on pedestal bases | H3 — Link Brass diya set (`/products/brass-diya-set`)<br>P — Two lotus-shaped lamps. | ₹1,290 |

**Section break**

H2 — Frequently asked questions

**Row 1 (merged) — Campaign FAQ**

| Question | Answer |
| --- | --- |
| Which pieces are in the summer offer? | Only the cotton runner (`/collections#cotton-runner`) and the linen napkin pair qualify for the example saving. |
| How can I style the bowl? | Fill it with lemons and set it in the middle of the table. |

**Section break**

**Row 1 (merged) — Fragment**

| Link |
| --- |
| Offer terms (`/fragments/offer-terms`) |

**Row 1 (merged) — Metadata**

| Field | Value |
| --- | --- |
| Title | The summer edit \| Veyra |
| Description | Pair sunlit ceramics with sage linen for a long lunch outdoors. |
| Theme | veyra |

Expect the summer photo on the left on wide screens, with the copy first on phones. The strip shows one message and an absolute deadline, followed by four products, two expandable answers and the shared terms. The Fragment table must be alone in its section.

## /fragments/offer-terms

H2 — Offer terms

P — These are fictional offers. Prices in INR are examples before any saving. Each offer ends at the deadline shown in Indian Standard Time. Offers cannot be combined. No purchases, codes or payments are available here.

**Row 1 (merged) — Metadata**

| Field | Value |
| --- | --- |
| Title | Offer terms \| Veyra |
| Description | Conditions for fictional seasonal offers. |
| Theme | veyra |

Expect one shared section on both campaigns. Confirm its heading ID is `offer-terms` to support the footer link. Do not include an H1, banner or navigation in this fragment.

## /collections

H1 — Tableware and textiles

P — Four pieces for a shared table. All prices are illustrative.

**Section break**

H2 — All pieces

**Row 1 (merged) — Product Grid**

| Picture | Name and description | Price |
| --- | --- | --- |
| Insert [diya.jpg](media/diya.jpg)<br>Alt — Two lotus-shaped brass diyas on pedestal bases | H3 — Link Brass diya set (`/products/brass-diya-set`)<br>P — Two lotus-shaped lamps. | ₹1,290 |
| Insert [runner.jpg](media/runner.jpg)<br>Alt — Terracotta floral cotton runner with tassels | H3 — Cotton runner<br>P — Block print in terracotta. | ₹1,890 |
| Insert [bowl.jpg](media/bowl.jpg)<br>Alt — Speckled ivory ceramic bowl with a brown rim | H3 — Ceramic bowl<br>P — Ivory glaze with a fine rim. | ₹890 |
| Insert [napkins.jpg](media/napkins.jpg)<br>Alt — Two folded sage green linen napkins with hemstitching | H3 — Linen napkin pair<br>P — Hemstitched in sage green. | ₹690 |

**Section break**

P — Link The festive edit (`/campaigns/diwali`) · Link The summer edit (`/campaigns/summer`)

**Row 1 (merged) — Metadata**

| Field | Value |
| --- | --- |
| Title | Tableware and textiles \| Veyra |
| Description | Explore four pieces in brass, cotton, ceramic and linen. |
| Theme | veyra |

Expect the first item to open the product page. The other three are destinations here. Keep their H3s as plain text and confirm the generated IDs are `cotton-runner`, `ceramic-bowl` and `linen-napkin-pair`.

## /products/brass-diya-set

**Row 1 (merged) — Campaign Banner**

| Picture | Copy |
| --- | --- |
| Insert [diya.jpg](media/diya.jpg)<br>Alt — Two lotus-shaped brass diyas on pedestal bases | P — Veyra · Brass<br>H1 — Brass diya set<br>P — ₹1,290 · Two lotus-shaped lamps with scalloped rims and raised bases. Illustrative price only.<br>P — Link Back to the collection (`/collections`) |

**Section break**

H2 — A festive pairing

P — See the pair in the Diwali edit (`/campaigns/diwali`).

**Row 1 (merged) — Metadata**

| Field | Value |
| --- | --- |
| Title | Brass diya set \| Veyra |
| Description | A pair of lotus-shaped brass lamps for the festive table. |
| Theme | veyra |

Expect one product feature and routes back to both the collection and campaign. No checkout is needed.

## / (optional replacement for the existing index)

**Row 1 (merged) — Campaign Banner**

| Picture | Copy |
| --- | --- |
| Insert [diwali.jpg](media/diwali.jpg)<br>Alt — Two brass diyas burning beside orange marigolds on an engraved tray | P — Veyra at home<br>H1 — Gather around the *table*<br>P — Discover tableware and textiles for everyday meals and celebrations.<br>P — Link Discover Diwali (`/campaigns/diwali`) |

**Section break**

H2 — More to explore

P — Link The summer edit (`/campaigns/summer`) · Link All pieces (`/collections`)

**Row 1 (merged) — Metadata**

| Field | Value |
| --- | --- |
| Title | Veyra at home |
| Description | Tableware and textiles for everyday meals and celebrations. |
| Theme | veyra |

Expect one editorial banner and links to both seasonal pages and the collection. Keep a restorable version of the current homepage before changing it.

## /nav (shared document)

P — Link Veyra (`/`)

**Section break**

Create one bulleted list with these linked labels.

- Collections (`/collections`)
- Diwali (`/campaigns/diwali`)
- Summer (`/campaigns/summer`)

**Section break**

P — Link Featured piece (`/products/brass-diya-set`)

**Row 1 (merged) — Metadata**

| Field | Value |
| --- | --- |
| Title | Navigation \| Veyra |
| Description | Explore collections and seasonal edits. |
| Theme | veyra |

Expect three sections in this order. The existing header maps them to brand, navigation and tools. Use plain links without bold or italic formatting. The mobile menu opens with Enter and closes with Escape.

## /footer (shared document)

P — Veyra · A fictional homeware collection

P — Link Collections (`/collections`) · Link Offer terms (`/campaigns/diwali#offer-terms`)

**Row 1 (merged) — Metadata**

| Field | Value |
| --- | --- |
| Title | Footer \| Veyra |
| Description | Collection links and offer terms. |
| Theme | veyra |

Expect two lines at the bottom of every page using this footer. Check the shared terms anchor after fragment loading. Preserve any required site-wide notices if integrating into a real site.

## Preview and handoff

Preview saves content for review on `.aem.page`. The local proxy combines that preview with your current files. Neither Markdown nor the offline fixtures create remote documents. Branch code must be pushed with approval before branch preview can demonstrate it. Review the [release sequence](release.md) before deploying any code or publishing any approved content.
