# Test Cases — AP2494 (File 2 of 4)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2494 — Quotes list: replace "Produits" with "Contracts" and add quote search
**Source:** requirements/AP-2494-quotes-list-replace-produits-with-contracts.md · qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md (re-run 2026-11-15) · qa-artifacts/2-test-plan/AP-2494_test-plan.md (v2.0)
**Date:** 2026-11-01 · **Refreshed:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2494_006 to AP2494_010 (5 test cases)
**Coverage:** Functional · Edge-case

**Revisions:**

| Date | TC ID | Change | Reason |
|---|---|---|---|
| 2026-11-01 | AP2494_006 | Creates its own quote on vehicle 915 and takes it through financing → creditors insurance → Generate Contract; no longer reads quote 6276 / `AVP000160` | Review R2 (independent) F-3 — the `contract-setup` register forbids pointing a test case at 6276, which belongs to AP-2437 cases |
| 2026-11-01 | AP2494_008 | Reuses the AP2494_006 quote (or creates one the same way) and adds the roadside contract to it; never writes to quote 6276 | Review R2 (independent) F-3 |
| 2026-11-01 | AP2494_010 | Reuses the AP2494_006 quote (or creates one with a financing) and saves the sale on it; never writes to quote 6276 | Review R2 (independent) F-3 |
| 2026-11-01 | — | Execution Context: Test data, Leaves behind and Known blockers rewritten for the in-run quote; 6276 / `AVP000160` removed as fixed values | Review R2 (independent) F-3 |
| 2026-11-01 | AP2494_006 | Step 2 judges only the "Financing saved" flash; step 3 opens the insurance screens by link or URL and detects a failure by an `alert`-role banner or the text "HTTP" | Review R2 (independent) round 2 F-1 |
| 2026-11-01 | AP2494_008, AP2494_010 | Step 1 fallbacks point at the reworked AP2494_006 steps; Known blocker 3 reworded | Review R2 (independent) round 2 F-1 |
| 2026-11-19 | — | Execution Context rewritten for **Dev (v2dev)**: the "Summary of products" card, the financing / creditors / GAP modals, the check-out page and the per-product contract pages; Staging-only facts (BUG-010, the 2026-09-04 combination) removed; client inboxes moved to `client.stage.2494NNN`. Status and results reset to `Not Run` (2026-11-02 results: 006 PASS, 007 BLOCKED — no GAP contract on Dev, 008 BLOCKED by AP-2518, 009 PASS, 010 FAIL — AP-2517) | QA batch 2026-11-19, plan rule P5 and orchestrator decision D-1 |
| 2026-11-19 | AP2494_006 | Steps split into financing, insurance quote and contract generation (check-out page or row menu); the cell is judged against the `AVP…` number as a plain-text list item. Client phones dashed so AP2494_008 can add a roadside contract to the same quote | Q-001 Accepted; domain quote-creation.md (Dev, 2026-11-02 to 2026-11-15) |
| 2026-11-19 | AP2494_007 | No longer reuses the first row of `/gap-insurance-contracts`: creates its own quote, financing, GAP quote and GAP contract (GAP contracts can be created on Dev since 2026-11-03, AP-2504). Known blocker "no mapped way to create a GAP contract" removed | 2026-11-02 BLOCKED reason "test data not on dev" no longer holds; domain quote-creation.md (AP-2499, AP-2504 Dev sections) |
| 2026-11-19 | AP2494_008 | Roadside added through the Dev add modal and generated through the check-out page or the row menu; the separator check is now record-and-accept (one list item per contract, one per line) | AP-2518 fixed (P5); Q-002 Accepted |
| 2026-11-19 | AP2494_009 | Creates its own Permaplate contract ("10 ans", Antirouille, Financing company AutoCapital Canada) instead of reading the first row of `/permaplate-contracts`, and reads its number on the admin contract page | Test data note 2026-11-16 (quotes of the 2026-11-02 run gone); AP-2459 Dev fact: a blank Financing company is refused |
| 2026-11-19 | AP2494_010 | Requirement row cites the Answered Q-003; the "separate generate step" note is no longer a question; known defect AP-2517 named | Q-003 Answered (AP-2493; capture AC 3, AC 4) |
| 2026-11-19 | AP2494_006, AP2494_007, AP2494_008, AP2494_009, — | Contracts are now made from the product row's **⋯ → Generate Contract** (or its direct URL) as the only primary route; the header check-out page is no longer used to make contracts. BLOCKED only when the row's own contract page fails; AP-2518 named only for a fault on `/quote/{id}/road-side-protection-create-contract`; a fault seen only on `/quote/{id}/checkout` goes against AP-2551/AP-2567. Execution Context "Contract generation (Dev)" rewritten to match; routes updated | Review R2 round 1 (2026-11-19) F-1 — domain quote-creation.md lines 489-494, 949 (check-out page has no product card or generate button on Dev, 2026-11-15) |
| 2026-11-19 | AP2494_008 | Step 4 only records whether the AP2494_010 sale number is listed; the sale is judged only in AP2494_010 (AP-2517), so the open defect cannot fail this case | Review R2 round 1 (2026-11-19) F-5 |
| 2026-11-19 | — | Executed in Wave 2 on Dev (results in the Summary Table and Execution Log); no step changed. Gate B (R2 round 2) executor notes applied at run time | Gate B rule B3 by reviewer |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Filled in by the
designer from the sources the knowledge registry binds. Once this section is complete the
executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer (AP2494_009 also opens the Admin portal for one read) | `navigation` |
| **Entry route** | `/quotes` — Quotes list. First tab "Active" (`/quotes`), second "Archived" (`/quotes/archived`); columns Vehicle · Client · Contracts · Date Created; 10 rows per page, newest first, `?page=N`. Each row's quote id is in its cells' `data-href="/quote/{id}/details"`. The quote page `/quote/{id}/details` lists products in the card "Summary of products" (Extended warranty · Roadside Protection · Gap Insurance · Creditors insurance · Esthetic protection); an empty product shows a red **+** that opens its form in a modal; a saved product without a contract has a **⋯** menu (Edit · Generate Contract · Delete). The "Please make sure you create the GAP insurance first…" note under Creditors insurance is boilerplate, not an error | `navigation`, `domain` (quote-creation.md, chubb-insurance.md) |
| **Financing and insurance forms (Dev)** | "Add a financing" opens a modal (the old page `/quote/{id}/financing` still works). The GAP and Creditors insurance forms open from the row's **+** as a modal, or as a page at `/quote/{id}/gap-insurance` and `/quote/{id}/insurance`; once a financing exists their Financing block is folded behind **Edit** — leave it folded. **Get Quote** posts the page: `/quote/{id}/details` reloads with "GAP insurance quote saved successfully" / "Chubb insurance quote saved successfully" | `domain` (quote-creation.md, AP-2499 and AP-2410 Dev sections) |
| **Contract generation (Dev)** | **Primary route — the product row.** On `/quote/{id}/details` the product row's **⋯ → Generate Contract** opens that product's own contract page in the same tab: creditor `/quote/{id}/insurance/create-contract`, GAP `/quote/{id}/insurance/create-contract/gap`, roadside `/quote/{id}/road-side-protection-create-contract` (a plain link, HTTP 200 since 2026-11-07), Permaplate `/quote/{id}/permaplate-create-contract`. If the menu link is hidden, open the page by its URL. This route made contracts on Dev: Permaplate `PNA-0000000028` and warranty `26df1-851` on 2026-11-15, roadside `2782` on 2026-11-07, GAP `AVPG000064` (AP-2504). **The check-out page is not used to make contracts.** The quote page header's **Generate Contract** goes to `/quote/{id}/checkout` (AP-2551; AP-2567 wizard in QC). On 2026-11-15 that page showed only a Vehicle and a Client card, with no product card and no generate button. A case may open it after its contract exists and record what it shows; nothing there is judged. A fault seen only on `/quote/{id}/checkout` is recorded against AP-2551/AP-2567 and never blocks a case. **BLOCKED** only when the row's own contract page fails: record the page, URL and status. Name **AP-2518** only for an HTTP 500, the technical-error page or a stuck "Loading..." on `/quote/{id}/road-side-protection-create-contract`. Each case names the value for every field those pages required on Dev; if a page asks for another required field, fill the value it suggests (or its first option) and record the field and value. A Chubb contract (creditor or GAP) lands on `/quote/{id}/details` with "Chubb insurance contract created successfully" and the row shows `AVP000NNN` (creditor) or `AVPG0000NN` (GAP) | `domain` (quote-creation.md lines 489-494, 515-521, 791-792, 825, 855-861, 949; AP-2504, 2026-11-07 and 2026-11-15 sections) |
| **Viewport** | 1280 x 800 | `navigation` |
| **Environment** | **Dev (v2dev)** — base URL from the "Dev Environment" section of the `env` source | `env`; `execution_env` |
| **Login** | Dealer portal `/login` and Admin portal `/admin/login`, the shared account of dealer 1380 — username and password from the `env` source's Dev section (`/.env`), never written here. Both sessions can be held at once | `env`, `navigation` |
| **Test data** | Vehicle 915, VIN `1FAHP35NX8W239204` (Ford Focus 2008). New quotes with a client only through `/vehicle/915/details` → **Create quote** (`/quote/new/client?fromVehicleId=915`); Save lands on `/quote/{id}/details`. The client form requires Tel. work as well as Tel. home and a ticked consent box. Client inboxes `client.stage.2494NNN@yopmail.com` (AP-2494 series, next unused NNN). Dealer 1380's Chubb configuration (creditor account `AP0001`, PM30, PM50 and TGGAP selected) and its Permaplate product "10 ans" are already in place — read them, never change them. **The creditor contract is created in this run by AP2494_006**, and AP2494_008 and AP2494_010 reuse that quote — no case reads or writes another ticket's quote or contract. Do not use quotes 6454, 6460, 6480, 6481 or 6276 | `test-data`, `domain`, `contract-setup` (designer reference only) |
| **Slow steps** | **Get Quote** and Chubb contract creation call Chubb's development API (several seconds each); roadside contract creation calls AutoShield (about 20 s). Allow 30 s; if a tool times out, re-read `/quote/{id}/details` before calling the step failed | `domain`, `contract-setup` (designer reference only) |
| **Language** | EN (`?_locale=en`) | `domain` |
| **Leaves behind** | AP2494_006: one quote on vehicle 915 with a financing, a Chubb insurance quote and a **durable Chubb creditor contract** (Chubb development API), plus the roadside product and contract from AP2494_008 and the sale from AP2494_010. AP2494_007: a quote with a financing, a GAP quote and a durable Chubb GAP contract. AP2494_009: a quote with a Permaplate contract and its invoice. Nothing is cleaned up — record every quote id, contract number and invoice number in the execution log | `cleanup` — Not known: the source is `missing` |

**Known blockers** — a fact these test cases need that nobody has supplied yet:

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Creating a creditor or GAP contract depends on Chubb's development API answering at **Get Quote** and at contract creation | AP2494_006, AP2494_007, AP2494_008 | Conditional — if a screen shows an `alert`-role banner or any text containing "HTTP" (a Chubb failure reads like *"HTTP/2 400 returned for '.../contract'. - {…}"* and contains neither "error" nor "success"), or no contract number appears on `/quote/{id}/details` after re-reading it, record the case BLOCKED with the full banner text; AP2494_008 is then BLOCKED for the same reason (it needs the creditor contract). A missing link is **not** a blocker — every screen can be opened by URL |
| 2 | Whether AutoShield offers a roadside tier for vehicle 915 and accepts a contract on its VIN (see file 1, Known blocker 1) | AP2494_008 | Conditional — if the roadside modal shows "No road side protection products are available for this vehicle.", record BLOCKED "test data not on Dev: no roadside tier for vehicle 915" |

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2494_006 | A quote with a creditor-insurance contract lists that contract's number in its Contracts cell | Functional | High | PASS |
| AP2494_007 | A quote with a GAP insurance contract lists that contract's number in its Contracts cell | Functional | Medium | PASS |
| AP2494_008 | A quote with two generated contracts lists each one as its own line, with no blank line | Edge-case | High | PASS |
| AP2494_009 | A quote with a Permaplate contract shows that contract's number in its Contracts cell | Functional | High | PASS |
| AP2494_010 | A quote with a sales contract shows the sales contract number in its Contracts cell | Functional | Medium | FAIL |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2494_006 — A quote with a creditor-insurance contract lists that contract's number in its Contracts cell

| Field | Value |
|---|---|
| **TC ID** | AP2494_006 |
| **Title** | A quote with a creditor-insurance contract lists that contract's number in its Contracts cell |
| **Requirement** | AP2494 — REQ-002, AC 3 (Q-001 Accepted — a contract is shown by its number, as plain text) |
| **Route** | `/vehicle/915/details` → `/quote/{id}/details` → `/quote/{id}/insurance` → `/quote/{id}/insurance/create-contract` → `/quotes` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — (Known blocker 1: BLOCKED at execution only if Chubb's API refuses the quote or the contract) |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** Creditor insurance is the Chubb product; its contract number
(`AVP…`) comes from Chubb, not from the dealer portal, so it is the most likely to be
missed by a column that reads only local products. The case creates its own quote and
contract, so it reads a known number and touches no other ticket's data. Its quote is
reused by AP2494_008 and AP2494_010.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Credito`, last name `Chubbline-2494NNN`, email `client.stage.2494NNN@yopmail.com` (next unused NNN), address `100 rue Principale`, city `Montréal`, province "Québec", postal code `H2X 1Y4`, Tel. home and Tel. work `514-555-0101`, consent box ticked |
| Financing | Date of birth `1985-06-15`, Type **Financing**, Net amount financed `25000`, Residual `0`, Payment frequency **Monthly**, Term months `60`, Interest rate `6.99`, Financing company **AutoCapital Canada** |
| Creditors insurance | Language **Français**, Form **Monthly Premium PM50**, Tax exempt **No**, Life **Decreasing**, Life term `60`, Life For **Borrower**; Critical illness and Disability left unset |
| Contract | Every vehicle, owner and financing value as pre-filled (owner date of birth `1985-06-15`) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section). Open `/vehicle/915/details` → **Create quote**; fill the client from the Test Data → **Save** | `/quote/{id}/details` loads with no error page. Record the quote id |
| 2 | [Pre-Condition] Click **Add a financing**; fill the Financing values from the Test Data → **Save** | Flash "Financing saved"; the Financing card shows 25,000.00$, 60 months, 6.99 % and AutoCapital Canada |
| 3 | [Pre-Condition] Open `/quote/{id}/insurance` (or the Creditors insurance row's **+**), leave the folded Financing block as it is, fill the Creditors insurance values → **Get Quote** (allow 30 s) | `/quote/{id}/details` reloads with "Chubb insurance quote saved successfully"; the Creditors insurance row shows a monthly premium and a **⋯** menu. If an `alert`-role banner or text containing "HTTP" appears, stop and record BLOCKED (Known blocker 1) with the full text |
| 4 | [Pre-Condition] On the Creditors insurance row open **⋯ → Generate Contract** (`/quote/{id}/insurance/create-contract`; if the menu link is hidden, open that URL directly); keep the pre-filled values → **Generate Contract**. Allow 30 s. Do not use the header **Generate Contract** (check-out page) for this | Back on `/quote/{id}/details` with "Chubb insurance contract created successfully"; the Creditors insurance row shows a contract number `AVP000NNN`. Record it. If an `alert`-role banner or text containing "HTTP" appears, or no number appears after re-reading the page, stop and record BLOCKED (Known blocker 1) with the full banner text |
| 5 | [Verification] Open `/quotes?_locale=en` on the "Active" tab, find the row of quote {id} by its `data-href` and read its "Contracts" cell | The cell is not blank and lists the creditor contract number recorded in step 4, exactly as written there. Record-and-accept (Q-001): one list item of plain text — no link and no product name (on 2026-11-02: "AVP000170"). No "null" or "undefined" |

---

### AP2494_007 — A quote with a GAP insurance contract lists that contract's number in its Contracts cell

| Field | Value |
|---|---|
| **TC ID** | AP2494_007 |
| **Title** | A quote with a GAP insurance contract lists that contract's number in its Contracts cell |
| **Requirement** | AP2494 — REQ-002, AC 3 (Q-001 Accepted — a contract is shown by its number, as plain text) |
| **Route** | `/vehicle/915/details` → `/quote/{id}/details` → `/quote/{id}/gap-insurance` → `/quote/{id}/insurance/create-contract/gap` → `/quotes` |
| **Type** | Functional |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — (Known blocker 1: BLOCKED at execution only if Chubb's API refuses the GAP quote or contract) |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** GAP is the third contract type named in AC 3 and the only one not
yet seen in the column. On 2026-11-02 no GAP contract existed on Dev; since 2026-11-03 one
can be created there (AP-2504), so the case makes its own. Q-001 was observed only for
warranty, roadside, creditor, Permaplate and sale entries, so if the GAP contract is
identified some other way than by its number, that form is recorded and accepted.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Gapina`, last name `Ecart-2494NNN`, email `client.stage.2494NNN@yopmail.com` (next unused NNN), address `100 rue Principale`, city `Montréal`, province "Québec", postal code `H2X 1Y4`, Tel. home and Tel. work `514-555-0101`, consent box ticked |
| Financing | Date of birth `1985-06-15`, Type **Financing**, Net amount financed `25000`, Residual `0`, Payment frequency **Monthly**, Term months `60`, Interest rate `6.99`, Financing company **AutoCapital Canada** |
| GAP insurance | Rate table **TGGAP**, Language **English**, Tax exempt **No**, Gap Term `60` |
| Contract | Every vehicle, owner and financing value as pre-filled (owner date of birth `1985-06-15`) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section). Open `/vehicle/915/details` → **Create quote**; fill the client from the Test Data → **Save** | `/quote/{id}/details` loads with no error page. Record the quote id |
| 2 | [Pre-Condition] Click **Add a financing**; fill the Financing values from the Test Data → **Save** | Flash "Financing saved"; the Financing card shows 25,000.00$, 60 months and AutoCapital Canada |
| 3 | [Pre-Condition] Open `/quote/{id}/gap-insurance` (or the Gap Insurance row's **+**), leave the folded Financing block as it is, fill the GAP insurance values → **Get Quote** (allow 30 s) | `/quote/{id}/details` reloads with "GAP insurance quote saved successfully"; the Gap Insurance row shows a premium and a **⋯** menu. If an `alert`-role banner or text containing "HTTP" appears, stop and record BLOCKED (Known blocker 1) with the full text |
| 4 | [Pre-Condition] On the Gap Insurance row open **⋯ → Generate Contract** (`/quote/{id}/insurance/create-contract/gap`; if the menu link is hidden, open that URL directly); keep the pre-filled values → **Generate Contract**. Allow 30 s. Do not use the header **Generate Contract** (check-out page) for this | Back on `/quote/{id}/details` with "Chubb insurance contract created successfully"; the Gap Insurance row shows a contract number `AVPG0000NN`. Record it. If an `alert`-role banner or text containing "HTTP" appears, or no number appears after re-reading the page, stop and record BLOCKED (Known blocker 1) with the full banner text |
| 5 | [Verification] Open `/quotes?_locale=en` on the "Active" tab, find the row of quote {id} by its `data-href` and read its "Contracts" cell | The cell is not blank and holds one entry that identifies the GAP contract recorded in step 4. Record-and-accept (Q-001): expected is the number exactly as written there, as one list item of plain text with no link; if the entry identifies the contract in another way, record its exact text — that is accepted, not a fault. No "null" or "undefined" |

---

### AP2494_008 — A quote with two generated contracts lists each one as its own line, with no blank line

| Field | Value |
|---|---|
| **TC ID** | AP2494_008 |
| **Title** | A quote with two generated contracts lists each one as its own line, with no blank line |
| **Requirement** | AP2494 — REQ-002, AC 3 "shows each of those contract", AC 6 (Q-002 Accepted — one list item per contract, one per line); re-test path of bug AP-2518 |
| **Route** | `/quote/{id}/details` → `/quote/{id}/road-side-protection-create-contract` → `/quotes` |
| **Type** | Edge-case |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — (Known blockers 1 and 2: BLOCKED at execution only if the creditor contract or a roadside tier cannot be obtained) |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** A cell built for one contract often shows only the first, or joins
several into one broken line. AC 3 requires each contract to appear. No Story fixes the
separator, so the form Dev showed on 2026-11-02 is the expected result (Q-002): each
contract is its own item of one list, one per line. The order is not fixed and is only
recorded. The case builds on the AP2494_006 quote, so both contracts are known.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | The quote id AP2494_006 recorded (creditor contract recorded in its step 4) |
| Roadside product | Make "Ford", Model "Focus", Year `2008` → **Continue**; the first tier listed; Policy Sale price `250` |
| Roadside contract | Stock number `AP2494-RS2-NNN` (NNN = the AP2494_006 client's number), In service date `2008-06-01`, Home phone `514-555-0101`, Purchase type as pre-selected, Financing company: leave as offered; if the page requires one, its first option |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section) and open `/quote/{id}/details` for the quote AP2494_006 recorded. If AP2494_006 did not create one, first run AP2494_006 steps 1–4 with its Test Data exactly as written there, and record the new quote id | The Creditors insurance row shows a contract number `AVP000NNN`; record it. If no creditor contract could be created, stop and record BLOCKED (Known blocker 1) with the reason AP2494_006 recorded |
| 2 | [Pre-Condition] On the "Roadside Protection" row click the red **+**; set Make, Model and Year from the Test Data → **Continue**, choose the first tier, Policy Sale price `250` → **Save** | Flash "The Roadside protection coverage has been saved successfully"; the row shows "CA$250.00" and a **⋯** menu. If the modal shows "No road side protection products are available for this vehicle.", stop and record BLOCKED (Known blocker 2) |
| 3 | [Pre-Condition] On the Roadside Protection row open **⋯ → Generate Contract** (`/quote/{id}/road-side-protection-create-contract`; if the menu link is hidden, open that URL directly). Record the page's URL and HTTP status. Fill the Roadside contract values → **Generate Contract**. Allow 30 s, then re-read `/quote/{id}/details`. Do not use the header **Generate Contract** (check-out page) for this | The contract page opens with no error page (HTTP 200 — AP-2518 check). `/quote/{id}/details` then shows the Roadside Protection row with "Contract #{id}" and the Creditors insurance row still with its `AVP…` number. Record the roadside contract id. If **that page** returns HTTP 500, the technical-error page, or the dialog stays on "Loading...", stop and record BLOCKED by AP-2518 with the URL and status. If the submit is refused with a field message, record it and stop BLOCKED. A fault seen only on `/quote/{id}/checkout` is not AP-2518 (see Execution Context) |
| 4 | [Verification] Open `/quotes?_locale=en` on the "Active" tab, find the row of quote {id} by its `data-href` and read its "Contracts" cell | The cell holds one entry per contract checked here — the creditor number from step 1 and the roadside id from step 3 — each exactly as recorded. If AP2494_010 already ran, record whether its sale number is listed; it is judged only in AP2494_010 (AP-2517). Record-and-accept (Q-002): each entry is its own list item, one per line. No blank line, empty item, stray separator, "null" or "undefined". Record the order of the entries; any order is accepted |

---

### AP2494_009 — A quote with a Permaplate contract shows that contract's number in its Contracts cell

| Field | Value |
|---|---|
| **TC ID** | AP2494_009 |
| **Title** | A quote with a Permaplate contract shows that contract's number in its Contracts cell |
| **Requirement** | AP2494 — REQ-002, AC 4 "shows those contract numbers" |
| **Route** | `/vehicle/915/details` → `/quote/{id}/permaplate` → `/quote/{id}/permaplate-create-contract` → `/admin/permaplate-contracts` → `/quotes` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** AC 4 is the only criterion that says the column must show the
contract **number**. The dealer's quote page shows only a PDF icon for a Permaplate
contract, so the number (`PNA-…`) is read from the admin contract page. The case creates
its own contract, so it knows which number to expect.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Esthetica`, last name `Perma-2494NNN`, email `client.stage.2494NNN@yopmail.com` (next unused NNN), address `100 rue Principale`, city `Montréal`, province "Québec", postal code `H2X 1Y4`, Tel. home and Tel. work `514-555-0101`, consent box ticked |
| Permaplate quote | Term "10 ans" (click its label, `label[for=permaplate_3]`), option "Antirouille – Rust+Sound (combo)" 80$ only |
| Contract | Financing company **AutoCapital Canada** (a blank one is refused on Dev); every other value as pre-filled |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section). Open `/vehicle/915/details` → **Create quote**; fill the client from the Test Data → **Save** | `/quote/{id}/details` loads with no error page. Record the quote id |
| 2 | [Pre-Condition] Open `/quote/{id}/permaplate` (or the Esthetic protection row's **+**); choose the Permaplate quote values → **Save** | `/quote/{id}/details` with "Esthetic protection quote saved successfully"; the Esthetic protection row shows the product and a **⋯** menu |
| 3 | [Pre-Condition] On the Esthetic protection row open **⋯ → Generate Contract** (`/quote/{id}/permaplate-create-contract`; if the menu link is hidden, open that URL directly); set Financing company "AutoCapital Canada" → submit. Do not use the header **Generate Contract** (check-out page) for this | Back on `/quote/{id}/details` with "Esthetic protection contract generated successfully" and "Invoice #N ($80) is created"; the Esthetic protection row shows a PDF icon instead of the **⋯**. Record the invoice number. If this contract page shows an error page or HTTP 5xx, stop and record BLOCKED with the message, URL and status |
| 4 | [Pre-Condition] Log in to the Admin portal `/admin/login` (same account); open `/admin/permaplate-contracts`, find the newest row with client `Esthetica Perma-2494NNN` (dealer "Test QA staging") and open it with the eye icon (`/admin/permaplate-contract/{id}`) | The heading reads "Esthetic protection Contract {number}" (format `PNA-00000000NN`). Record the number |
| 5 | [Verification] In the Dealer portal open `/quotes?_locale=en` on the "Active" tab, find the row of quote {id} by its `data-href` and read its "Contracts" cell | The cell shows the Permaplate contract number recorded in step 4, exactly as written on the admin page, as one list item of plain text (on 2026-11-02: "PNA-0000000019"). No "null" or "undefined" |

---

### AP2494_010 — A quote with a sales contract shows the sales contract number in its Contracts cell

| Field | Value |
|---|---|
| **TC ID** | AP2494_010 |
| **Title** | A quote with a sales contract shows the sales contract number in its Contracts cell |
| **Requirement** | AP2494 — REQ-002, AC 4 "the "Contracts" column shows those contract numbers" (Q-003 Answered: "finalized" means "has a generated contract" — AP-2493 description; AC 3 and AC 4 show every generated contract). Known defect: AP-2517 (Backlog) |
| **Route** | `/quote/{id}/details` → `/quote/{id}/sales` → `/quotes` |
| **Type** | Functional |
| **Priority** | Medium |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | FAIL — sale number `AP2494-S-2494003` missing from the Contracts cell of quote 6900 (known bug AP-2517) |

**Why this matters:** The sales contract number is typed by the dealer, so this case sets
a unique number and can check that the cell shows exactly that value. On 2026-11-02 the
saved sale did not appear (bug AP-2517, still open). The cell check is the step under
test, so a missing number there is a FAIL linked to AP-2517, not a new bug. The case saves
the sale on the quote this run created, never on another ticket's quote.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | The quote id AP2494_006 recorded. If none exists, a new quote on vehicle 915 with a financing, made with AP2494_006 steps 1–2 and its Test Data |
| Sales contract | Contract number `AP2494-S-NNN` (NNN = the AP2494_006 client's number), Sales rep `QA Agent`, Delivered on and Signed on: today as `yyyy-mm-dd`, Signed at `Montréal`; other fields left as the form fills them |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section) and open `/quote/{id}/details` for the quote AP2494_006 recorded (if none exists, first create one with AP2494_006 steps 1–2 exactly as written there, and record its id) | The Sale section shows an enabled **Create sale** button (it is enabled once a financing exists) |
| 2 | [Pre-Condition] Click **Create sale** (`/quote/{id}/sales`, heading "Sales contract"), fill the Sales contract values from the Test Data → **Save**. If the page or the quote page then offers a separate action to finalize the sale, use it and record its label | "Contract saved" appears with an "Open PDF in new tab" link; `/quote/{id}/details` shows "Sale #AP2494-S-NNN · Sales rep: QA Agent" |
| 3 | Open `/quotes?_locale=en` on the "Active" tab and find the row of quote {id} by its `data-href` | The row of quote {id} is visible |
| 4 | [Verification] Read the "Contracts" cell of quote {id} | The cell lists the sales contract number `AP2494-S-NNN`, exactly as entered, as its own list item next to the quote's other contract entries (the creditor number, and the roadside id if AP2494_008 ran). No blank line, "null" or "undefined". If the sale number is missing, record FAIL and name AP-2517 |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-002 — AC 3 (creditor) | AP2494_006 | — | — | — |
| REQ-002 — AC 3 (GAP) | AP2494_007 | — | — | — |
| REQ-002 — AC 3 (each of several contracts), AC 6 (no broken line) | — | — | AP2494_008 | — |
| REQ-002 — AC 4 (Permaplate number) | AP2494_009 | — | — | — |
| REQ-002 — AC 4 (sales contract number) | AP2494_010 | — | — | — |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2494_006 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_006-step5-CreditorContractInCell-Nov19_pass.png` |
| AP2494_007 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_007-step5-GapContractInCell-Nov19_pass.png` |
| AP2494_008 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_008-step4-TwoContractsTwoLines-Nov19_pass.png` |
| AP2494_009 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_009-step5-PermaplateContractInCell-Nov19_pass.png` |
| AP2494_010 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_010-step4-SaleNumberMissing-Nov19_fail.png` |

Previous run (Dev, 2026-11-02): 006 PASS, 007 BLOCKED (no GAP contract on Dev), 008
BLOCKED by AP-2518, 009 PASS, 010 FAIL (AP-2517) — see
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-02.md`.
