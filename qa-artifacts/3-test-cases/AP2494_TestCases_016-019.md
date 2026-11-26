# Test Cases — AP2494 (File 4 of 4)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2494 — Quotes list: replace "Produits" with "Contracts" and add quote search
**Source:** requirements/AP-2494-quotes-list-replace-produits-with-contracts.md · qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md (re-run 2026-11-15) · qa-artifacts/2-test-plan/AP-2494_test-plan.md (v2.0) · qa-artifacts/3-test-cases/AP2494_ReviewFindings_2026-11-01.md
**Date:** 2026-11-01 · **Refreshed:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2494_016 to AP2494_019 (4 test cases)
**Coverage:** Functional · Negative · Regression · Security

**Revisions:**

| Date | TC ID | Change | Reason |
|---|---|---|---|
| 2026-11-01 | AP2494_016 | Step 2 no longer expects the quote on page 1; its page and position are recorded | Gate B rule B1 — review finding Pass 1 #3 / R2 F-3: paging under a search was Q-011 (Judgement) |
| 2026-11-01 | AP2494_017 | Step 4 made record-only | Gate B rule B1 — Pass 1 #1 / R2 F-1: clearing a search was Q-009 (Judgement) |
| 2026-11-01 | AP2494_018 | Step 2 made record-only | Gate B rule B1 — Pass 1 #2 / R2 F-2: search scope across tabs was Q-011 (Judgement) |
| 2026-11-01 | AP2494_019 | New case — promoted from review Pass 2 #1 (High) | Gate B rule B1 — dealer isolation of search results; closes Pass 1 #4. File renamed from `_016-018` to `_016-019` |
| 2026-11-01 | AP2494_018 | Step 4 made record-only: only "no error page" is judged | Review R2 (independent) F-1 |
| 2026-11-01 | AP2494_019 | Step 1 picks a row on a VIN other than vehicle 915's that shares no client-and-VIN pair with dealer 1380, and records its Permaplate contract number; step 5 judges a leak on that contract number | Review R2 (independent) F-2 |
| 2026-11-19 | — | Execution Context rewritten for **Dev (v2dev)**: search dialog, tab routes, dealer 1380's name in the admin Permaplate list ("Test QA staging" on Dev). Status and results reset to `Not Run` (2026-11-02 results: 016–019 PASS) | QA batch 2026-11-19, plan rule P5 and orchestrator decision D-1 |
| 2026-11-19 | AP2494_016 | Step 4 now record-and-accept: the lower-case VIN lists the same quotes as the upper-case VIN; step 2 asserts that page links keep the keyword. The rows are judged by the VIN shown in their Vehicle cell, because the VIN is held by several Dev vehicles | Q-012 and Q-011 Accepted; test-data fact (Dev, 2026-11-07): VIN shared by vehicles 915, 863, 1067, 1146, 1147 |
| 2026-11-19 | AP2494_017 | Steps 2 and 4 now record-and-accept: an unmatched term shows "No entities found", and submitting an empty box restores the full list | Q-009 Accepted |
| 2026-11-19 | AP2494_018 | Steps 2–4 now record-and-accept: the search covers only the tab being viewed (an archived quote is found from the Archived tab, the active AP2494_014 quote is not), and the tab links drop the keyword. Title updated to state the outcome | Q-011 and Q-009 Accepted |
| 2026-11-19 | AP2494_019 | Steps 3–4 expect "No entities found" (record-and-accept); a known other-dealership contract on Dev (PNA-0000000016, VIN `3KPFL4A76HE021135`) is named as the first choice | Q-014 Accepted; test-data fact (Dev, 2026-11-02) |
| 2026-11-19 | AP2494_018 | Step 1 and Test Data take archived quote 6040, else 6041, else the AP2494_011 quote archived by the case (header **Archive**, `/quote/{id}/cancel`), and the first Archived row only as the last fallback; Leaves behind updated | Review R2 round 1 (2026-11-19) F-4 — domain quote-creation.md line 508 |
| 2026-11-19 | — | Executed in Wave 2 on Dev (results in the Summary Table and Execution Log); no step changed. Gate B (R2 round 2) executor notes applied at run time | Gate B rule B3 by reviewer |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Filled in by the
designer from the sources the knowledge registry binds. Once this section is complete the
executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer (AP2494_019 also reads one Admin portal list) | `navigation` |
| **Entry route** | `/quotes` — Quotes list. First tab "Active" (`/quotes`), second "Archived" (`/quotes/archived`); columns Vehicle · Client · Contracts · Date Created; 10 rows per page, newest first, `?page=N`. Each row's quote id is in its cells' `data-href="/quote/{id}/details"`. The Vehicle cell shows the vehicle and "VIN: …" (and a quote name in capitals above it when the quote has one). Admin list with a Dealer column: `/admin/permaplate-contracts` (Client · Dealer · Vehicle · Program, 10 per page); dealer 1380 is listed there as "Test QA staging" on Dev | `navigation`, `domain` (quote-creation.md), `test-data` |
| **Search (Dev)** | The dark magnifier button beside "Create a quote" opens a dialog labelled "Quote name, client name, client email or VIN" with one text box and a **Search** button; Enter also submits. GET to the current tab's route: `/quotes?quote_search[keyword]=…` or `/quotes/archived?quote_search[keyword]=…`. Empty result: "No entities found". There is no clear control — submitting an empty box restores the list. The top-bar "Search" box is a different, global search — do not use it | `domain` (quote-creation.md, Dev 2026-11-02); Q-007, Q-009, Q-011 Accepted |
| **Viewport** | 1280 x 800 | `navigation` |
| **Environment** | **Dev (v2dev)** — base URL from the "Dev Environment" section of the `env` source | `env`; `execution_env` |
| **Login** | Dealer portal `/login` and Admin portal `/admin/login`, the same shared account of dealer 1380 — username and password from the `env` source's Dev section (`/.env`), never written here | `env` |
| **Test data** | Vehicle 915, VIN `1FAHP35NX8W239204` (Ford Focus 2008), and the quote created by AP2494_014 on it (client `Ysolde Brakwater-2494NNN`). The same VIN is held by several dealer-1380 vehicles on Dev, so a VIN search lists many quotes. Archived quotes exist on Dev (6040 and 6041 were on the Archived tab on 2026-11-02). Another dealership's Permaplate contract on Dev: **PNA-0000000016** — client Ken Nguyen, dealer "Test Dealer 2", Kia Forte 2017, VIN `3KPFL4A76HE021135` | `test-data` |
| **Language** | EN (`?_locale=en`) | `domain` |
| **Leaves behind** | Nothing new — these cases only search and read, except AP2494_018 when 6040 and 6041 are both gone: it archives the AP2494_011 quote (record its id in the execution log) | `cleanup` — Not known: the source is `missing` |

**Known blockers** — a fact these test cases need that nobody has supplied yet:

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | A contract on `/admin/permaplate-contracts` that belongs to a dealership other than 1380, is not on VIN `1FAHP35NX8W239204`, and shares no client-and-VIN pair with a dealer-1380 row | AP2494_019 | Conditional — PNA-0000000016 qualified on 2026-11-02; if no row qualifies at execution, record BLOCKED "test data not on Dev: no other-dealership Permaplate contract" |
| 2 | An archived quote of dealer 1380 | AP2494_018 | Conditional — 6040 and 6041 were archived on Dev on 2026-11-02; if the Archived tab is empty, record BLOCKED "test data not on Dev: no archived quote" |

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2494_016 | Searching part of a vehicle's VIN lists the quotes on that VIN, in any letter case | Functional | High | PASS |
| AP2494_017 | Searching a term that matches no quote lists no quote and shows no error | Negative | Medium | PASS |
| AP2494_018 | Searching on the Archived tab finds only archived quotes, and an empty search restores the full list | Regression | Low | PASS |
| AP2494_019 | Searching a client who belongs to another dealership lists none of that dealership's quotes | Security | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2494_016 — Searching part of a vehicle's VIN lists the quotes on that VIN, in any letter case

| Field | Value |
|---|---|
| **TC ID** | AP2494_016 |
| **Title** | Searching part of a vehicle's VIN lists the quotes on that VIN, in any letter case |
| **Requirement** | AP2494 — REQ-005, AC 9 (Q-011, Q-012 Accepted — paging keeps the keyword; VIN search is case-insensitive. Q-015 Info, Open — wording of AC 9; no effect on the result) |
| **Route** | `/quotes` search |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** Dealers often have only the last digits of a VIN at hand. AC 9
requires a partial VIN to find the quote. On 2026-11-02 the lower-case VIN returned the
same 43 quotes as the upper-case VIN (Q-012), and page links kept the keyword (Q-011) —
those are now the expected results.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | The AP2494_014 quote (vehicle 915). If it does not exist, create one from `/vehicle/915/details` → **Create quote** with that case's client data |
| Partial VIN | `8W239204` (last 8 characters of `1FAHP35NX8W239204`) |
| Full VIN | `1FAHP35NX8W239204` |
| Lower-case VIN | `1fahp35nx8w239204` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section) and confirm the AP2494_014 quote id | The quote id is known |
| 2 | On `/quotes?_locale=en`, open the search and submit `8W239204`; if quote {id} is not on the first page, follow the page links | The list reloads with no error page; quote {id} is listed. Record-and-accept (Q-011): the page links keep the keyword (`?quote_search[keyword]=8W239204&page=N`) and rows are newest first. Record the page and position of quote {id} and the result count |
| 3 | Search `1FAHP35NX8W239204` | Quote {id} is listed; every listed row's Vehicle cell shows a 2008 Ford Focus with VIN `1FAHP35NX8W239204`. Record the result count |
| 4 | [Verification] Search `1fahp35nx8w239204`; then review the rows of step 2 | Record-and-accept (Q-012): the lower-case search lists quote {id} and the same number of quotes as step 3. Every row listed in step 2 shows VIN `1FAHP35NX8W239204` in its Vehicle cell. No error page |

---

### AP2494_017 — Searching a term that matches no quote lists no quote and shows no error

| Field | Value |
|---|---|
| **TC ID** | AP2494_017 |
| **Title** | Searching a term that matches no quote lists no quote and shows no error |
| **Requirement** | AP2494 — REQ-003 / REQ-004 / REQ-005, AC 7–9 "the matching quotes are listed" (Q-009 Accepted — "No entities found"; an empty search restores the list) |
| **Route** | `/quotes` search |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** A search that ignores an unmatched term and shows the whole list
looks like it worked, but it lists quotes that do not match. No Story defines the empty
result or how to clear a search, so what Dev did on 2026-11-02 is the expected result
(Q-009): no table, the text "No entities found", and an empty search brings the full list
back.

**Test Data:**

| Variable | Value |
|---|---|
| No-match term | `qzxwv-AP2494-nomatch` |
| Special-character term | `%_'"<b>` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section), open `/quotes?_locale=en` and record the quote ids of the first page (from the rows' `data-href`) | The list shows 10 quote rows (or fewer if the dealer has fewer quotes); the ids are recorded |
| 2 | Open the search and submit `qzxwv-AP2494-nomatch` | No quote row is listed and no error page appears. Record-and-accept (Q-009): no table, and the text "No entities found" |
| 3 | Search `%_'"<b>` | No error page or HTTP 500; the term is not rendered as HTML (no bold text appears on the page). Record whether any quote is listed and the message shown |
| 4 | [Verification] Open the search, empty the text box and submit | No error page. Record-and-accept (Q-009): there is no clear control, and the empty search shows the full list again — the first page lists the same quote ids, in the same order, as step 1 |

---

### AP2494_018 — Searching on the Archived tab finds only archived quotes, and an empty search restores the full list

| Field | Value |
|---|---|
| **TC ID** | AP2494_018 |
| **Title** | Searching on the Archived tab finds only archived quotes, and an empty search restores the full list |
| **Requirement** | AP2494 — REQ-003 / REQ-004 (Q-011 Accepted — the search covers only the tab being viewed; tab links drop the keyword. Q-009 Accepted — an empty search restores the list) |
| **Route** | `/quotes/archived` search → `/quotes` |
| **Type** | Regression |
| **Priority** | Low |
| **Status** | PASS |
| **Blocked by** | — (Known blocker 2: BLOCKED at execution only if the Archived tab is empty) |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** The ticket does not say whether the search looks only in the tab
being viewed. On 2026-11-02 it did — an active quote was not found from the Archived tab
(Q-011) — so that is the expected result. The case also checks that the tabs and paging
still work after a search.

**Test Data:**

| Variable | Value |
|---|---|
| Archived quote | In this order: quote **6040**, else **6041** (archived on Dev on 2026-11-02, `test-data`); else the AP2494_011 quote, archived by this case with the quote page's header **Archive** (`/quote/{id}/cancel`); only as a last fallback the first row of the Archived tab. Record which one was used and its id |
| Archived-tab term | The client last name shown in that quote's row on the Archived tab (read in step 1); if its Client cell is "-", its quote name |
| Active-only term | `Brakwater-2494NNN` (the AP2494_014 quote, which is not archived) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal (account from `env`, Dev section), open `/quotes?_locale=en` and click "Archived". Find the row with `data-href="/quote/6040/details"`, else `/quote/6041/details` (page through the tab). If neither is listed, open the AP2494_011 quote's `/quote/{id}/details` → header **Archive** and return to the Archived tab. Only if that also fails, take the first row. Read the chosen row's client last name and quote id | The chosen archived quote is listed on the Archived tab; which quote was used (6040, 6041, the AP2494_011 quote, or the first row), its id and the term are recorded. If no archived quote is listed and none can be archived, stop and record BLOCKED (Known blocker 2) |
| 2 | On the Archived tab, open the search and submit that term | No error page. Record-and-accept (Q-011): the URL is `/quotes/archived?quote_search[keyword]=…`, the "Archived" tab stays selected, and the archived quote from step 1 is listed |
| 3 | Still on the Archived tab, search `Brakwater-2494NNN` | No error page. Record-and-accept (Q-011): "No entities found" — the active AP2494_014 quote is not listed from the Archived tab |
| 4 | [Verification] Submit an empty search, click the "Active" tab, then open page 2 (`?page=2`) | No error page at any point. Record-and-accept (Q-009, Q-011): the "Active" tab opens at `/quotes` with no keyword in the URL and lists the unfiltered quotes, newest first; page 2 lists rows different from page 1 |

---

### AP2494_019 — Searching a client who belongs to another dealership lists none of that dealership's quotes

| Field | Value |
|---|---|
| **TC ID** | AP2494_019 |
| **Title** | Searching a client who belongs to another dealership lists none of that dealership's quotes |
| **Requirement** | AP2494 — REQ-004, AC 8, and the description: "On the dealer quote list ( /quotes ), … add a keyword search" (Q-014 Accepted — the search returns nothing for another dealership's client and VIN) |
| **Route** | `/admin/permaplate-contracts` → `/quotes` search |
| **Type** | Security |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — (Known blocker 1: BLOCKED at execution only if no other dealership's contract qualifies) |
| **Executed on** | 2026-11-19, Dev |
| **Result** | PASS — see `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` |

**Why this matters:** The ticket adds a search to the **dealer** quote list, which shows
only the dealership's own quotes. A search that reaches past that list would let any dealer
read other dealerships' client names, emails and VINs. On 2026-11-02 the search for another
dealership's client and VIN returned "No entities found" (Q-014), which is the expected
result. A listed row is a leak only if it is the other dealership's quote, judged by its
contract number in step 5 — test VINs can be shared with dealer 1380's own quotes.

**Test Data:**

| Variable | Value |
|---|---|
| Other dealership's contract | First choice **PNA-0000000016** (Ken Nguyen, "Test Dealer 2", Kia Forte 2017, VIN `3KPFL4A76HE021135`). Otherwise a row of `/admin/permaplate-contracts` whose Dealer is not "Test QA staging", whose VIN is not `1FAHP35NX8W239204`, and whose client and VIN appear on no "Test QA staging" row — recorded in step 1 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Admin portal `/admin/login` (account from `env`, Dev section) and open `/admin/permaplate-contracts`. Find the PNA-0000000016 row (or the first row that meets the Test Data rule) and check that its client last name and VIN appear together on no "Test QA staging" row. Open it with the eye icon (`/admin/permaplate-contract/{id}`) | The heading reads "Esthetic protection Contract {number}". Record the contract number, the client last name, the VIN, the dealer, and the pages checked for a "Test QA staging" row with the same client and VIN. If no row qualifies, stop and record BLOCKED (Known blocker 1) |
| 2 | [Pre-Condition] Log in to the Dealer portal (same account) and open `/quotes?_locale=en` | The dealer quote list loads |
| 3 | Open the search and submit the recorded client last name | No error page. Record-and-accept (Q-014): "No entities found". If rows are listed, record each one for step 5 |
| 4 | Search the recorded VIN | No error page. Record-and-accept (Q-014): "No entities found". If rows are listed, record each one for step 5 |
| 5 | [Verification] Review the rows of steps 3–4. For every listed row whose client last name and VIN both match the recorded values, read its quote id from the row's `data-href` and open `/quote/{id}/details` | No listed row is the other dealership's contract: no row's Contracts cell shows the recorded contract number, and no matching row's `/quote/{id}/details` shows that contract number or is refused to dealer 1380 (403, 404 or an error page). A matching row whose details page opens and carries no such contract is dealer 1380's own quote on a shared VIN — record its quote id; it is not a leak |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-005 — AC 9 (partial VIN, any case) | AP2494_016 | — | — | — |
| REQ-003 / 004 / 005 — no match, special characters, empty search | — | AP2494_017 | — | — |
| REQ-003 / 004 — search scope on the Archived tab, paging | — | — | — | AP2494_018 |
| REQ-004 — AC 8, dealer isolation (Security) | — | AP2494_019 | — | — |

**Whole-ticket coverage (files 1–4):** AC 1 → 001, 002, 003 · AC 2 → 004 · AC 3 → 005,
006, 007, 008 · AC 4 → 009, 010 · AC 5 → 011 · AC 6 → 012, 008 · AC 7 → 013, 017 · AC 8 →
014, 015, 017, 019 · AC 9 → 016, 017.

**Not promoted (backlog):** review Pass 2 #2–#7 of 2026-11-01 (Medium and Low) — see
`AP2494_ReviewFindings_2026-11-01.md` and the 2026-11-19 review.

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2494_016 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_016-step4-LowerCaseVinSearch-Nov19_pass.png` |
| AP2494_017 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_017-step4-EmptySearchRestoresList-Nov19_pass.png` |
| AP2494_018 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_018-step4-ActiveTabPage2Unfiltered-Nov19_pass.png` |
| AP2494_019 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_019-step5-OtherDealerVinNoResult-Nov19_pass.png` |

Previous run (Dev, 2026-11-02): 016–019 PASS — see
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-02.md`.
