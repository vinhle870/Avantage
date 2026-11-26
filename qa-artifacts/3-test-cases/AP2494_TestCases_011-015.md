# Test Cases — AP2494 (File 3 of 4)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2494 — Quotes list: replace "Produits" with "Contracts" and add quote search
**Source:** requirements/AP-2494-quotes-list-replace-produits-with-contracts.md · qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md (re-run 2026-11-15) · qa-artifacts/2-test-plan/AP-2494_test-plan.md (v2.0)
**Date:** 2026-11-01 · **Refreshed:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2494_011 to AP2494_015 (5 test cases)
**Coverage:** Functional · Edge-case

**Revisions:**

| Date | TC ID | Change | Reason |
|---|---|---|---|
| 2026-11-01 | AP2494_013 | Step 3 says how to check each other listed row: open `/quote/{id}/details` and record which field holds the term | Review R2 (independent) F-4 — the list had no quote name column |
| 2026-11-19 | — | Execution Context rewritten for **Dev (v2dev)**: column order, the search dialog, the vehicle-first "Create a quote" form; client inboxes moved to `client.stage.2494NNN`. Known blocker "where a dealer sets a quote's name" removed. Status and results reset to `Not Run` (2026-11-02 results: 011, 013, 014, 015 PASS; 012 BLOCKED by AP-2518) | QA batch 2026-11-19, plan rule P5 and orchestrator decision D-1; Q-010 Answered (AP-2477) |
| 2026-11-19 | AP2494_012 | Builds on the AP2494_004 quote (warranty contract) and adds an Esthetic protection product that is saved but not generated, instead of a warranty on the roadside quote of AP2494_005 — the case no longer depends on AP-2518, and the product is added **after** generation so the check-out page's "generate every pending contract" cannot finalize it | AP-2551 (check-out generates all pending contracts); independence from the roadside fix |
| 2026-11-19 | AP2494_013 | Step 1 creates the named quote on the vehicle-first form (Quote name at the top, AP-2477) — no more conditional search for a name field; step 2 asserts the search dialog observed on 2026-11-02; step 3 reads the quote name from the Vehicle cell | Q-010 Answered; Q-007 Accepted |
| 2026-11-19 | AP2494_013 | Step 3: quote 6482 is record-only — whether it is listed is recorded, its absence is not judged (no knowledge source confirms it is still on Dev) | Review R2 round 1 (2026-11-19) F-3 |
| 2026-11-19 | AP2494_015 | Was record-only; now record-and-accept: each lower-case, partial and reversed-order search is expected to list the quote, as observed on 2026-11-02. Title updated to state the outcome | Q-012 and Q-013 Accepted |
| 2026-11-19 | — | Executed in Wave 2 on Dev (results in the Summary Table and Execution Log); no step changed. Gate B (R2 round 2) executor notes applied at run time | Gate B rule B3 by reviewer |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Filled in by the
designer from the sources the knowledge registry binds. Once this section is complete the
executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/quotes` — Quotes list. First tab "Active" (`/quotes`), second "Archived" (`/quotes/archived`); columns Vehicle · Client · Contracts · Date Created; 10 rows per page, newest first, `?page=N`. Each row's quote id is in its cells' `data-href="/quote/{id}/details"`. A named quote shows its name in capitals above the vehicle in the Vehicle cell, and "-" under Client when it has no client | `navigation`, `domain` (quote-creation.md, Dev 2026-11-02) |
| **Search (Dev)** | The dark magnifier button beside "Create a quote" opens a dialog labelled "Quote name, client name, client email or VIN" with one text box (`#quote_search_keyword`) and a **Search** button; Enter also submits. It is a GET to the current tab's route, e.g. `/quotes?quote_search[keyword]=…`. An empty result shows "No entities found". The top-bar "Search" box is a different, global search — do not use it | `domain` (quote-creation.md, Dev 2026-11-02); Q-007 Accepted |
| **New quotes (Dev)** | With a client: `/vehicle/915/details` → **Create quote** (`/quote/new/client?fromVehicleId=915`); Save lands on `/quote/{id}/details`; the client form requires Tel. work as well as Tel. home and a ticked consent box. With a name: `/quotes` → **Create a quote** → `/quote/new/edit-vehicle` ("Create a quote": Vehicle type, **Quote name** at the top above VIN, VIN with a "Décoder" button, Brand, Model, Year, **Save** → `/quote/{id}/details` "Vehicle saved"). "Décoder" is safe on this build (it fills the form, it does not save). This form always creates a new vehicle record | `domain` (quote-creation.md, AP-2477 Dev sections 2026-11-01 and 2026-11-07); Q-010 Answered |
| **Viewport** | 1280 x 800 | `navigation` |
| **Environment** | **Dev (v2dev)** — base URL from the "Dev Environment" section of the `env` source | `env`; `execution_env` |
| **Login** | Dealer portal `/login`, shared dealer account of dealer 1380 — username and password from the `env` source's Dev section (`/.env`), never written here | `env` |
| **Test data** | Vehicle 915, VIN `1FAHP35NX8W239204` (Ford Focus 2008). The same VIN is held by several dealer-1380 vehicles on Dev (915, 863, 1067, 1146, 1147 and every vehicle made by a quote-name case). Client inboxes `client.stage.2494NNN@yopmail.com` (AP-2494 series, next unused NNN). Do not use quotes 6454, 6460, 6480 or 6481 | `test-data` |
| **Language** | EN (`?_locale=en`) | `domain` |
| **Leaves behind** | New quotes from AP2494_011, AP2494_013 (with a new vehicle) and AP2494_014; a saved, not generated, Esthetic protection product on the AP2494_004 quote (AP2494_012). Nothing is cleaned up — record each quote and vehicle id in the execution log | `cleanup` — Not known: the source is `missing` |

**Known blockers:** None. (The 2026-11-01 blocker "where a dealer sets a quote's name" is
settled by Q-010, Answered by AP-2477.)

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2494_011 | A quote with no generated contract shows a blank Contracts cell | Edge-case | High | PASS |
| AP2494_012 | A product saved without a contract adds no entry and no blank line to the Contracts cell | Edge-case | High | PASS |
| AP2494_013 | Searching part of a quote name in a different letter case lists that quote | Functional | Medium | PASS |
| AP2494_014 | Searching a client's first name, last name, email or full name lists that client's quote | Functional | High | PASS |
| AP2494_015 | Searching part of a client's name or email in lower case, or the reversed full name, lists that client's quote | Edge-case | Medium | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2494_011 — A quote with no generated contract shows a blank Contracts cell

| Field | Value |
|---|---|
| **TC ID** | AP2494_011 |
| **Title** | A quote with no generated contract shows a blank Contracts cell |
| **Requirement** | AP2494 — REQ-002, AC 5 |
| **Route** | `/vehicle/915/details` → `/quotes` |
| **Type** | Edge-case |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** Most quotes on the list have no contract yet. AC 5 says their cell
must be blank — not a placeholder, an error or a leftover product name.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Vide`, last name `Contrat-2494NNN`, email `client.stage.2494NNN@yopmail.com` (next unused NNN), address `100 rue Principale`, city `Montréal`, province "Québec", postal code `H2X 1Y4`, Tel. home and Tel. work `514-555-0101`, consent box ticked |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section). Open `/vehicle/915/details` → **Create quote**; fill the client from the Test Data → **Save** | `/quote/{id}/details` loads with no error page; every product row of "Summary of products" shows "- None Selected -" (Esthetic protection "-"). Record the quote id |
| 2 | Open `/quotes?_locale=en` on the "Active" tab and find the row whose cells carry `data-href="/quote/{id}/details"` | Quote {id} is the newest row, on page 1, unless other quotes were created since |
| 3 | [Verification] Read the "Contracts" cell of quote {id} | The cell is blank: no text, no contract number, no product name, no "null", "undefined", "-" or other placeholder. The row's Client cell shows `Vide Contrat-2494NNN` and its Vehicle cell shows the 2008 Ford Focus with VIN `1FAHP35NX8W239204` |

---

### AP2494_012 — A product saved without a contract adds no entry and no blank line to the Contracts cell

| Field | Value |
|---|---|
| **TC ID** | AP2494_012 |
| **Title** | A product saved without a contract adds no entry and no blank line to the Contracts cell |
| **Requirement** | AP2494 — REQ-002, AC 6 |
| **Route** | `/quote/{id}/details` → `/quote/{id}/permaplate` → `/quotes` |
| **Type** | Edge-case |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** A list that builds one line per product, then fills it with the
contract, leaves an empty line or a dangling separator for a product without a contract.
AC 6 forbids exactly that. The product is added after the warranty contract was generated
and is only saved, because the check-out page generates every pending contract in one
submit (AP-2551).

**Test Data:**

| Variable | Value |
|---|---|
| Quote | The quote AP2494_004 created (one generated extended-warranty contract). If AP2494_004 did not run, create it with that case's steps 1–3 first |
| Esthetic protection product | Term "10 ans" (click `label[for=permaplate_3]`), option "Antirouille – Rust+Sound (combo)" 80$ only — **Save** only, never **Generate Contract** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section) and open `/quote/{id}/details` of the AP2494_004 quote | The Extended warranty row shows its contract number; the Esthetic protection row shows "-" with a red **+**. Record the warranty contract number |
| 2 | [Pre-Condition] Open `/quote/{id}/permaplate` (or the Esthetic protection row's **+**), choose the Esthetic protection product values → **Save**. Do not click **Generate Contract** anywhere | `/quote/{id}/details` with "Esthetic protection quote saved successfully"; the Esthetic protection row shows the product with a **⋯** menu and no PDF icon (no contract). If a contract was generated by the save, record that and stop BLOCKED — the precondition cannot be built this way |
| 3 | Open `/quotes?_locale=en` on the "Active" tab and find the row of quote {id} by its `data-href` | The row is visible |
| 4 | [Verification] Read the "Contracts" cell of quote {id} | The cell holds only the warranty contract number recorded in step 1, as one list item — nothing for the Esthetic protection product. No blank line, empty list item, leading or trailing separator, "null" or "undefined" |

---

### AP2494_013 — Searching part of a quote name in a different letter case lists that quote

| Field | Value |
|---|---|
| **TC ID** | AP2494_013 |
| **Title** | Searching part of a quote name in a different letter case lists that quote |
| **Requirement** | AP2494 — REQ-003, AC 7 (Q-010 Answered: "Quote name — at the top of the form, above the VIN field", AP-2477 AC; Q-007 Accepted — search dialog) |
| **Route** | `/quotes` → "Create a quote" (`/quote/new/edit-vehicle`) → `/quotes` search |
| **Type** | Functional |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** AC 7 is the only search criterion that states the match is partial
and case-insensitive, so the search term here differs from the stored name in both ways:
it is a fragment, and it is in capitals.

**Test Data:**

| Variable | Value |
|---|---|
| Quote name | `Zephyrine AP2494 NNN` (NNN = the next unused number of the AP-2494 series, the same one the run records for its clients) |
| Vehicle | Vehicle type "Passenger" (default), VIN `1FAHP35NX8W239204` → **Décoder** (fills Ford / Focus / 2008); if the decoder fills nothing, choose Brand "Ford", Model "Focus", Year `2008` |
| Search term | `PHYRINE` — a fragment of the name, in capitals |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section). On `/quotes?_locale=en` click "Create a quote"; type the Quote name, set the Vehicle values from the Test Data → **Save** | The form shows "Quote name" at the top, above VIN (Q-010). After Save, `/quote/{id}/details` loads with "Vehicle saved" (a blue "No entities found" note under it is not an error). Record the quote id and the new vehicle id |
| 2 | Open `/quotes?_locale=en`, click the magnifier button beside "Create a quote", type `PHYRINE` → **Search** | Record-and-accept (Q-007): a dialog labelled "Quote name, client name, client email or VIN" with one text box and a **Search** button opens. After Search the list reloads at `/quotes?quote_search[keyword]=PHYRINE` with no error page |
| 3 | [Verification] Read the listed rows. For every listed row other than quote {id} whose Vehicle and Client cells do not show `phyrine` (any case), read its quote id from the row's `data-href` and open `/quote/{id}/details` | Quote {id} is listed, its Vehicle cell showing "ZEPHYRINE AP2494 NNN" above the Ford Focus. Every other listed quote holds `phyrine` (any case) in its quote name, client name or email, or VIN; record which field holds it for each row. Record whether quote 6482 ("Zephyrine AP2494 959", made on 2026-11-02) is listed; its absence is not judged. Record the row count |

---

### AP2494_014 — Searching a client's first name, last name, email or full name lists that client's quote

| Field | Value |
|---|---|
| **TC ID** | AP2494_014 |
| **Title** | Searching a client's first name, last name, email or full name lists that client's quote |
| **Requirement** | AP2494 — REQ-004, AC 8 |
| **Route** | `/vehicle/915/details` → `/quotes` search |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** AC 8 names four ways to find a client's quote. Each search term
here is the exact stored value, so no partial or letter-case rule is involved; those are
covered by AP2494_015. The quote is reused by AP2494_015, AP2494_016 and AP2494_018.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Ysolde`, last name `Brakwater-2494NNN`, email `client.stage.2494NNN@yopmail.com` (next unused NNN), address `100 rue Principale`, city `Montréal`, province "Québec", postal code `H2X 1Y4`, Tel. home and Tel. work `514-555-0101`, consent box ticked |
| Searches | `Ysolde` · `Brakwater-2494NNN` · `client.stage.2494NNN@yopmail.com` · `Ysolde Brakwater-2494NNN` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section). Open `/vehicle/915/details` → **Create quote**; fill the client from the Test Data → **Save** | `/quote/{id}/details` loads with no error page. Record the quote id |
| 2 | Open `/quotes?_locale=en`, click the magnifier button, search `Ysolde` | Quote {id} is listed; no error page |
| 3 | Search `Brakwater-2494NNN` | Quote {id} is listed, and every listed row's Client cell reads `Ysolde Brakwater-2494NNN` |
| 4 | Search `client.stage.2494NNN@yopmail.com` | Quote {id} is listed |
| 5 | [Verification] Search `Ysolde Brakwater-2494NNN` | Quote {id} is listed, and every listed row's Client cell reads `Ysolde Brakwater-2494NNN` |

---

### AP2494_015 — Searching part of a client's name or email in lower case, or the reversed full name, lists that client's quote

| Field | Value |
|---|---|
| **TC ID** | AP2494_015 |
| **Title** | Searching part of a client's name or email in lower case, or the reversed full name, lists that client's quote |
| **Requirement** | AP2494 — REQ-004, AC 8 (Q-012 Accepted — client searches are partial and case-insensitive; Q-013 Accepted — "last first" also matches) |
| **Route** | `/quotes` search |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** The ticket states "partial and case-insensitive" only for the quote
name (AC 7). No Story says whether the client searches behave the same, so what Dev did on
2026-11-02 is the expected result (Q-012, Q-013): `ysolde`, `brakw`, an email fragment and
the reversed name all found the client's quote. A dealer who types a name in lower case or
in the wrong order should still find the client.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | The AP2494_014 quote (client `Ysolde Brakwater-2494NNN`) |
| Searches | `ysolde` (lower case) · `brakw` (fragment, lower case) · `stage.2494NNN@yopmail` (email fragment) · `Brakwater-2494NNN Ysolde` (reversed order) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section); confirm the AP2494_014 quote exists (if not, run AP2494_014 step 1 first) | The quote id and its client's NNN are known |
| 2 | On `/quotes?_locale=en`, open the search and submit `ysolde`, then `brakw` | Each search returns a list with no error page. Record-and-accept (Q-012): quote {id} is listed for both terms |
| 3 | Search `stage.2494NNN@yopmail`, then `Brakwater-2494NNN Ysolde` | Each search returns a list with no error page. Record-and-accept: quote {id} is listed for the email fragment (Q-012) and for the reversed name (Q-013) |
| 4 | [Verification] Review every result of steps 2–3 | Quote {id} was listed for all four terms, and no listed row holds none of the searched term in its client name, email, quote name or VIN (open `/quote/{id}/details` for any row whose cells do not show it). Record the row count per term |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-002 — AC 5 (no contract → blank) | — | — | AP2494_011 | — |
| REQ-002 — AC 6 (product without contract → no entry) | — | — | AP2494_012 | — |
| REQ-003 — AC 7 (partial, case-insensitive quote name) | AP2494_013 | — | — | — |
| REQ-004 — AC 8 (first, last, email, full name) | AP2494_014 | — | AP2494_015 | — |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2494_011 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_011-step3-BlankContractsCell-Nov19_pass.png` |
| AP2494_012 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_012-step4-NoEntryForUncontractedProduct-Nov19_pass.png` |
| AP2494_013 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_013-step3-QuoteNameSearchPHYRINE-Nov19_pass.png` |
| AP2494_014 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_014-step5-FullNameSearch-Nov19_pass.png` |
| AP2494_015 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_015-step4-ReversedNameSearch-Nov19_pass.png` |

Previous run (Dev, 2026-11-02): 011, 013, 014, 015 PASS; 012 BLOCKED by AP-2518 — see
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-02.md`.
