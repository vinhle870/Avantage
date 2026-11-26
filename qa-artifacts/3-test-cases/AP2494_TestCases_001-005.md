# Test Cases — AP2494 (File 1 of 4)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2494 — Quotes list: replace "Produits" with "Contracts" and add quote search
**Source:** requirements/AP-2494-quotes-list-replace-produits-with-contracts.md · qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md (re-run 2026-11-15) · qa-artifacts/2-test-plan/AP-2494_test-plan.md (v2.0)
**Date:** 2026-11-01 · **Refreshed:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2494_001 to AP2494_005 (5 test cases)
**Coverage:** Functional · Regression · UI

**Revisions:**

| Date | TC ID | Change | Reason |
|---|---|---|---|
| 2026-11-01 | — | Execution Context "Entry route": dropped the stale note that quote rows are not clickable under automation (corrected 2026-09-03); no result changes | Review R2 (independent) F-5 |
| 2026-11-19 | — | Execution Context rewritten for **Dev (v2dev)** (`execution_env: Dev`): Dev column order, tab routes, the quote page's "Summary of products" card and how contracts are generated through the redesigned check-out page; client inboxes moved to the AP-2494 series `client.stage.2494NNN`. Status and results of every case reset to `Not Run` for the Wave 2 re-execution (2026-11-02 results: 001–004 PASS, 005 BLOCKED by AP-2518) | QA batch 2026-11-19, plan rule P5 and orchestrator decision D-1 |
| 2026-11-19 | AP2494_001, AP2494_002 | Tab label, URL and column order are now **record-and-accept** steps asserting the values observed on Dev on 2026-11-02 ("Active" `/quotes`, "Archived" `/quotes/archived`; Vehicle · Client · Contracts · Date Created) | Q-004 and Q-005 Accepted (analysis re-run 2026-11-15) |
| 2026-11-19 | AP2494_003 | French tab labels asserted ("Créé", "Archivée"); the French header stays record-only | Q-004 Accepted; Q-006 still Open (Judgement) |
| 2026-11-19 | AP2494_004 | Creates its own quote and extended-warranty contract instead of reusing the newest row of `/warranty` (quote 6454 is gone from the Dev list); the cell is judged against the warranty contract number as a plain-text list item | Test data note 2026-11-16; Q-001 Accepted |
| 2026-11-19 | AP2494_005 | Rewritten for the Dev roadside flow (add modal: Make / Model / Year → tier → Policy Sale price; contract page: Stock number, In service date, dashed Home phone) and generation through the check-out page or the row menu; this case is the AP-2518 re-test on vehicle 915; the cell is judged against the AutoShield contract id | AP-2518 fixed and in QC 2026-11-18 (plan rule P5); Q-001 Accepted; domain quote-creation.md (Dev roadside sections 2026-11-02 to 2026-11-07) |
| 2026-11-19 | AP2494_004, AP2494_005, — | Contracts are now made from the product row's **⋯ → Generate Contract** (or its direct URL) as the only primary route; the header check-out page is no longer used to make contracts. BLOCKED only when the row's own contract page fails; AP-2518 named only for a fault on `/quote/{id}/road-side-protection-create-contract`; a fault seen only on `/quote/{id}/checkout` goes against AP-2551/AP-2567. Execution Context "Contract generation (Dev)" rewritten to match; routes updated | Review R2 round 1 (2026-11-19) F-1 — domain quote-creation.md lines 489-494, 949 (check-out page has no product card or generate button on Dev, 2026-11-15) |
| 2026-11-19 | — | Executed in Wave 2 on Dev (results in the Summary Table and Execution Log); no step changed. Gate B (R2 round 2) executor notes applied at run time | Gate B rule B3 by reviewer |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Filled in by the
designer from the sources the knowledge registry binds. Once this section is complete the
executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/quotes` — Quotes list (sidebar Vehicles → Quotes). First tab "Active" at `/quotes`, second tab "Archived" at `/quotes/archived`. Columns on Dev: Vehicle · Client · Contracts · Date Created. 10 rows per page, newest first, `?page=N`. Rows are not links: each row's quote id is in its cells' `data-href="/quote/{id}/details"`; open a quote by that URL. The quote page `/quote/{id}/details` lists the products in a card "Summary of products" (Extended warranty · Roadside Protection · Gap Insurance · Creditors insurance · Esthetic protection); an empty product shows a red **+** that opens its form in a modal; a saved product without a contract has a **⋯** menu (Edit · Generate Contract · Delete) | `navigation`, `domain` (quote-creation.md, Dev sections 2026-11-02 to 2026-11-15) |
| **Contract generation (Dev)** | **Primary route — the product row.** On `/quote/{id}/details` the product row's **⋯ → Generate Contract** opens that product's own contract page in the same tab: warranty `/quote/{id}/warranty/generate-contract`, roadside `/quote/{id}/road-side-protection-create-contract` (a plain link, HTTP 200 since 2026-11-07). If the menu link is hidden, open the page by its URL. This route made contracts on Dev: warranty `26df1-851` and Permaplate `PNA-0000000028` on 2026-11-15, roadside `2782` on 2026-11-07. **The check-out page is not used to make contracts.** The quote page header's **Generate Contract** goes to `/quote/{id}/checkout` (AP-2551; AP-2567 wizard in QC). On 2026-11-15 that page showed only a Vehicle and a Client card, with no product card and no generate button. A case may open it after its contract exists and record what it shows; nothing there is judged. A fault seen only on `/quote/{id}/checkout` is recorded against AP-2551/AP-2567 and never blocks a case. **BLOCKED** only when the row's own contract page fails: record the page, URL and status. Name **AP-2518** only for an HTTP 500, the technical-error page or a stuck "Loading..." on `/quote/{id}/road-side-protection-create-contract`. Each case names the value for every field those pages required on Dev; if a page asks for another required field, fill the value it suggests (or its first option) and record the field and value | `domain` (quote-creation.md lines 232-238, 489-494, 515-521, 855-861, 949; Dev 2026-11-07 and 2026-11-15) |
| **Viewport** | 1280 x 800 | `navigation` |
| **Environment** | **Dev (v2dev)** — base URL from the "Dev Environment" section of the `env` source | `env`; `execution_env` in `qa-config/tools.md` |
| **Login** | Dealer portal `/login`, shared dealer account of dealer 1380 ("Test QA staging") — username and password from the `env` source's Dev section (`/.env`), never written here | `env` |
| **Test data** | Vehicle 915, VIN `1FAHP35NX8W239204` (Ford Focus 2008). New quotes with a client are created only through `/vehicle/915/details` → **Create quote** (`/quote/new/client?fromVehicleId=915`); its client form's Save lands on `/quote/{id}/details` with the vehicle attached. The client form requires Tel. work as well as Tel. home and a ticked consent box ("I confirm that I have provided a copy of FORM-L25 …"). Client inboxes: `client.stage.2494NNN@yopmail.com`, the series kept for AP-2494 — NNN is the next unused number of the series, recorded per client. Do not use quotes 6454, 6460, 6480 or 6481 (no longer on the Dev active list) | `test-data`, `domain` |
| **Language** | EN (`?_locale=en`) for every case except AP2494_003, which switches to FR with `?_locale=fr` and restores the original language. The page's `html lang` stays "en" in both languages — judge the language by the visible labels | `domain` (quote-creation.md) |
| **Slow steps** | Roadside contract creation calls AutoShield and took about 20 s on Dev; allow 30 s before calling it failed and re-read `/quote/{id}/details` | `domain` (quote-creation.md, 2026-11-07) |
| **Leaves behind** | AP2494_004: a quote with an extended-warranty contract and its invoice (the quote is reused by AP2494_012). AP2494_005: a quote with a roadside product and, if AP-2518 is fixed, an AutoShield roadside contract. Nothing is cleaned up — record every quote id, contract number and invoice number in the execution log | `cleanup` — Not known: the source is `missing` |

**Known blockers** — a fact these test cases need that nobody has supplied yet:

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Whether AutoShield offers a roadside tier for vehicle 915 (Ford Focus 2008) through the Dev add modal, and accepts a contract on a VIN that already holds contracts 2697 and 2698. The 2026-11-07 contract (2782) was made on a new Toyota Corolla 2022 | AP2494_005 | Conditional — not a design-time block: roadside products were saved on vehicle 915 on 2026-11-02. If the modal shows "No road side protection products are available for this vehicle.", record BLOCKED "test data not on Dev: no roadside tier for vehicle 915" |

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2494_001 | Quote list Active tab shows a "Contracts" column and no "Produits" column | Functional | High | PASS |
| AP2494_002 | Quote list Archived tab shows a "Contracts" column and no "Produits" column | Functional | Medium | PASS |
| AP2494_003 | Quote list in French shows no "Produits" column; the new column's French label is recorded | Regression | Medium | PASS |
| AP2494_004 | A quote with a generated extended-warranty contract lists that contract's number in its Contracts cell | Functional | High | PASS |
| AP2494_005 | A quote with a newly generated roadside contract lists that contract's id in its Contracts cell | Functional | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2494_001 — Quote list Active tab shows a "Contracts" column and no "Produits" column

| Field | Value |
|---|---|
| **TC ID** | AP2494_001 |
| **Title** | Quote list Active tab shows a "Contracts" column and no "Produits" column |
| **Requirement** | AP2494 — REQ-001, AC 1 (Q-004, Q-005 Accepted) |
| **Route** | `/quotes` — Quotes list, first tab |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** AC 1 names the tabs `created` and `archived`. No Story says which
visible tab is `created` (Q-004) or where the new column sits (Q-005), so the values Dev
showed on 2026-11-02 are the expected result: the first tab is "Active" at `/quotes`, and
"Contracts" is the third of four columns. A change to either is recorded and judged only
as a fault if a column goes missing or "Produits" returns.

**Test Data:**

| Variable | Value |
|---|---|
| Header that must be absent | `Produits` |
| Header that must be present | `Contracts` |
| Accepted header order (Q-005) | Vehicle · Client · Contracts · Date Created |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal with the dealer account from the `env` source (Dev section) and open `/quotes?_locale=en` | The "Quotes" page loads in English with two tabs, "Active" and "Archived", and a table of quotes; no error page |
| 2 | Click the "Active" tab and note the tab label and the page URL | The "Active" tab is selected, the URL path is `/quotes`, and the table shows at least one quote row. Record-and-accept (Q-004): the first tab is labelled "Active" at `/quotes`; record any other label or URL |
| 3 | [Verification] Read every column header of the table, left to right | No header reads "Produits"; exactly one header reads "Contracts". Record-and-accept (Q-005): the headers read Vehicle · Client · Contracts · Date Created, with "Contracts" third. Record the full order |

---

### AP2494_002 — Quote list Archived tab shows a "Contracts" column and no "Produits" column

| Field | Value |
|---|---|
| **TC ID** | AP2494_002 |
| **Title** | Quote list Archived tab shows a "Contracts" column and no "Produits" column |
| **Requirement** | AP2494 — REQ-001, AC 1 (Q-004, Q-005 Accepted) |
| **Route** | `/quotes/archived` — Quotes list, "Archived" tab |
| **Type** | Functional |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** AC 1 applies to both tabs. A template change made on one tab only
would leave dealers looking at the old "Produits" column on archived quotes.

**Test Data:**

| Variable | Value |
|---|---|
| Header that must be absent | `Produits` |
| Header that must be present | `Contracts` |
| Accepted header order (Q-005) | Vehicle · Client · Contracts · Date Created |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal with the dealer account from the `env` source (Dev section) and open `/quotes?_locale=en` | The "Quotes" page loads in English; no error page |
| 2 | Click the "Archived" tab; note the page URL and the row count | The "Archived" tab is selected and its table renders (rows, or an empty-table message). Record-and-accept (Q-004): the URL path is `/quotes/archived`. Record the row count |
| 3 | [Verification] Read every column header of the table, left to right | No header reads "Produits"; exactly one header reads "Contracts". Record-and-accept (Q-005): the headers read Vehicle · Client · Contracts · Date Created, the same order as on the "Active" tab |

---

### AP2494_003 — Quote list in French shows no "Produits" column; the new column's French label is recorded

| Field | Value |
|---|---|
| **TC ID** | AP2494_003 |
| **Title** | Quote list in French shows no "Produits" column; the new column's French label is recorded |
| **Requirement** | AP2494 — REQ-001, AC 1 (Q-004 Accepted — French tab labels; Q-006 Judgement, Open — French header) |
| **Route** | `/quotes?_locale=fr` |
| **Type** | Regression |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** "Produits" is a French word, so the old column may only ever have
been visible in the French interface. The ticket names the new header only in English,
so whether the French interface must read "Contracts" or a translation such as "Contrats"
is still open for the author (Q-006); the label is recorded, not judged. The language is
shared configuration of the dealer account and must be restored.

**Test Data:**

| Variable | Value |
|---|---|
| Language switch | `?_locale=fr`, restored to the original language |
| Header that must be absent | `Produits` |
| Accepted French tab labels (Q-004) | "Créé" (`/quotes`) and "Archivée" (`/quotes/archived`) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal with the dealer account from the `env` source (Dev section); open `/quotes` and record the current interface language from the visible labels (English "Quotes" / "Active", or French "Cotations" / "Créé") | The quote list loads; the original language is recorded |
| 2 | Open `/quotes?_locale=fr` | The quote list reloads in French: heading "Cotations", tabs "Créé" and "Archivée" (record-and-accept, Q-004); no error page |
| 3 | Read every column header on the "Créé" tab, then on the "Archivée" tab | No header on either tab reads "Produits". Record the label in the third column for Q-006 (on 2026-11-02: "Contrats"); record-only — any label is accepted here |
| 4 | Open `/quotes?_locale=en`, or `/quotes?_locale=fr` if step 1 recorded French | The quote list reloads in the original language |
| 5 | [Verification] Check the visible labels and the column headers once more | The interface is back in the language recorded in step 1, and no header reads "Produits" |

---

### AP2494_004 — A quote with a generated extended-warranty contract lists that contract's number in its Contracts cell

| Field | Value |
|---|---|
| **TC ID** | AP2494_004 |
| **Title** | A quote with a generated extended-warranty contract lists that contract's number in its Contracts cell |
| **Requirement** | AP2494 — REQ-002, AC 2 (Q-001 Accepted — a contract is shown by its number, as plain text) |
| **Route** | `/vehicle/915/details` → `/quote/{id}/details` → `/quote/{id}/warranty/generate-contract` → `/quotes` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** AC 2 says the column "shows that contract". No Story says how, so
the form Dev showed on 2026-11-02 is the expected result (Q-001): the contract number as
plain text, one list item, no link and no product name. The case makes its own warranty
contract, so it knows the number the cell must show. Its quote is reused by AP2494_012.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Warrantia`, last name `Contrat-2494NNN`, email `client.stage.2494NNN@yopmail.com` (next unused NNN of the series), address `100 rue Principale`, city `Montréal`, province "Québec", postal code `H2X 1Y4`, Tel. home and Tel. work `514-555-0101`, consent box ticked |
| Warranty | Program "Automation Test Program", term option "default 1" (20m/20000km — the only term vehicle 915 offers on Dev), Sale price `1500` |
| Contract | Financing company "Avantage Plus Testing"; Start Date left at its default (the delivery date — an empty Start Date returns HTTP 500 on Dev); VIN `1FAHP35NX8W239204`; owner values as pre-filled from the client |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section). Open `/vehicle/915/details` → **Create quote**; fill the client from the Test Data → **Save** | `/quote/{id}/details` loads with no error page, showing the client and the Ford Focus 2008. Record the quote id |
| 2 | [Pre-Condition] On the "Extended warranty" row click the red **+**; in the modal choose "Automation Test Program", term 20m/20000km, Sale price `1500` → **Save** | Flash "Warranty saved"; the Extended warranty row shows the warranty with a **⋯** menu and no contract number |
| 3 | [Pre-Condition] On the Extended warranty row open **⋯ → Generate Contract** (`/quote/{id}/warranty/generate-contract`; if the menu link is hidden, open that URL directly). Fill the Contract values from the Test Data → submit (`#warranty_finalize_save`). Do not use the header **Generate Contract** (check-out page) for this | The contract page opens with no error page. After the submit, `/quote/{id}/details` shows "Invoice #N (…) is created" and the Extended warranty row shows a contract number (link) and a PDF icon. Record the contract number and invoice number. If this contract page shows an error page, an HTTP 5xx or a refusal that names no field, stop and record BLOCKED with the page's message, URL and status |
| 4 | [Verification] Open `/quotes?_locale=en` on the "Active" tab, find the row whose cells carry `data-href="/quote/{id}/details"` (newest first — page 1 unless other quotes were created since) and read its "Contracts" cell | The cell is not blank and lists the warranty contract number recorded in step 3, exactly as written there. Record-and-accept (Q-001): it is one list item of plain text — no link and no product name. No "null" or "undefined" |

---

### AP2494_005 — A quote with a newly generated roadside contract lists that contract's id in its Contracts cell

| Field | Value |
|---|---|
| **TC ID** | AP2494_005 |
| **Title** | A quote with a newly generated roadside contract lists that contract's id in its Contracts cell |
| **Requirement** | AP2494 — REQ-002, AC 3 (Q-001 Accepted — roadside shown by its AutoShield contract id); re-test path of bug AP-2518 |
| **Route** | `/vehicle/915/details` → `/quote/{id}/details` → `/quote/{id}/road-side-protection-create-contract` → `/quotes` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — (Known blocker 1: BLOCKED at execution only if no roadside tier is offered for vehicle 915) |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** Roadside contracts are created by the AutoShield service, so their
id comes from outside the dealer portal and is easy for the column to miss. On 2026-11-02
this case could not run because the roadside contract page returned HTTP 500 (bug
AP-2518, now fixed and in QC). It follows the bug's own path on vehicle 915, so its step 3
is also the re-test of AP-2518.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Roadie`, last name `Contrat-2494NNN`, email `client.stage.2494NNN@yopmail.com` (next unused NNN), address `100 rue Principale`, city `Montréal`, province "Québec", postal code `H2X 1Y4`, Tel. home and Tel. work `514-555-0101` (dashed — the roadside contract refuses a phone not written `###-###-####`), consent box ticked |
| Roadside product | Make "Ford", Model "Focus", Year `2008` (VIN pre-filled `1FAHP35NX8W239204`) → **Continue**; the first tier listed (on 2026-11-02: "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"); Policy Sale price `250` |
| Roadside contract | Stock number `AP2494-RS-NNN` (same NNN as the client), In service date `2008-06-01` (the page requires the vehicle's year — vehicle 915 is a 2008), Home phone `514-555-0101`, Purchase type as pre-selected (CASH), Financing company: leave as offered; if the page requires one, its first option |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section). Open `/vehicle/915/details` → **Create quote**; fill the client from the Test Data → **Save** | `/quote/{id}/details` loads with no error page. Record the quote id |
| 2 | [Pre-Condition] On the "Roadside Protection" row click the red **+**; in the modal set Make, Model and Year from the Test Data → **Continue**, choose the first tier, Policy Sale price `250` → **Save** | Flash "The Roadside protection coverage has been saved successfully"; the row shows "CA$250.00" and a **⋯** menu. A warning "There's already a contract created for the same VIN. Contract #2697, 2698" is information, not an error. If the modal shows "No road side protection products are available for this vehicle.", stop and record BLOCKED (Known blocker 1) |
| 3 | [Pre-Condition] On the Roadside Protection row open **⋯ → Generate Contract** (`/quote/{id}/road-side-protection-create-contract`; if the menu link is hidden, open that URL directly). Record the page's URL and HTTP status. Fill the Roadside contract values from the Test Data → **Generate Contract**. Allow 30 s, then re-read `/quote/{id}/details`. Do not use the header **Generate Contract** (check-out page) for this | `/quote/{id}/road-side-protection-create-contract` opens with no error page (HTTP 200 — this is the AP-2518 check). After the submit, `/quote/{id}/details` shows the green "The Roadside protection coverage has been saved successfully" and the Roadside Protection row shows "Contract #{id}" (link `/quote/{id}/auto-shield-contract/{contractId}`). Record the contract id. If **that page** returns HTTP 500 or the technical-error page ("Erreur — Désolé, l'application éprouve des difficultés techniques"), or the dialog stays on "Loading...", stop and record BLOCKED by AP-2518 with the URL and status. If the submit is refused with a field message, record the message and stop BLOCKED. A fault seen only on `/quote/{id}/checkout` is not AP-2518 (see Execution Context) |
| 4 | [Verification] Open `/quotes?_locale=en` on the "Active" tab, find the row of quote {id} by its `data-href` and read its "Contracts" cell | The cell holds exactly one entry: the roadside contract id recorded in step 3, exactly as written there. Record-and-accept (Q-001): one list item of plain text — no link and no product name (on 2026-11-02 roadside entries read like `2697`). No "null" or "undefined" |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — AC 1 (both tabs, header) | AP2494_001, AP2494_002 | — | — | AP2494_003 |
| REQ-002 — AC 2 (warranty) | AP2494_004 | — | — | — |
| REQ-002 — AC 3 (roadside) | AP2494_005 | — | — | — |

Coverage of AC 3 (creditor, GAP, several contracts) to AC 9 continues in files 2–4.

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2494_001 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_001-step3-ActiveTabContractsHeader-Nov19_pass.png` |
| AP2494_002 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_002-step3-ArchivedTabContractsHeader-Nov19_pass.png` |
| AP2494_003 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_003-step5-LanguageRestoredEnglish-Nov19_pass.png` |
| AP2494_004 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_004-step4-WarrantyContractInCell-Nov19_pass.png` |
| AP2494_005 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_005-step4-RoadsideContractInCell-Nov19_pass.png` |

Previous run (Dev, 2026-11-02): 001–004 PASS, 005 BLOCKED by AP-2518 — see
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-02.md`.
