# Test Cases — AP2428 (File 2 of 4)

**Project:** Avantage Plus v2 — AP-2428 Dealer Permaplate Contract
**Requirement:** AP2428 — Program summary, pricing, Generate Contract and the PDF (REQ-004 to REQ-007)
**Source:** `requirements/AP-2428-dealer-permaplate-contract.md` · `qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md` · `qa-artifacts/2-test-plan/AP-2428_test-plan.md` (v2.0)
**Date:** 2026-11-01 · **Redesigned:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**Revisions:**

| Date | Change |
|---|---|
| 2026-11-02 | s4 worker: the clear-text login and password in the Execution Context **Login** row were replaced with a reference to the `env` source (credential policy). No step or expected result changed |
| 2026-11-19 | Redesign for the next design pass (plan rule P11 resume). Environment changed to **Dev**. Steps follow the redesigned page ("Product Summary" with a required Financing company picker; contract-number link beside the PDF link on the quote after generation). Q-008 and Q-009 Accepted → record-and-accept; "Table with all the selected options" judged as AC text (R1 2026-11-15 F-5). AP2428_008 now BLOCKED by Q-003 only (Q-002 Accepted for the tax rate). AP2428_009 chooses Financing company "AutoCapital Canada" before submitting (blank is refused on the current Dev build). Known open bugs AP-2512 and AP-2515 named. Statuses reset to `Not Run`, except AP2428_008 (BLOCKED). Previous results (Dev, 2026-11-02): 006 PASS, 007 FAIL (AP-2515), 008 BLOCKED, 009 PASS, 010 FAIL (AP-2512) |
| 2026-11-23 | s4 worker after R3 round 1 PARK: AP2428_007 status FAIL → BLOCKED (author conflict AP-2428 AC 1 "Cost Price" vs AP-2506 AC 2 "Total"); no step or expected result changed, no re-run |
| 2026-11-19 | R2 round 1 rework 2026-11-19 (qa-reviewer, review record 2026-11-19T04:27:39Z). F-1: AP2428_006 step 4 fails the End date only when it is missing, an input, not a date, or not later than the Start Date; an End date other than start + 10 years is recorded as a changed accepted value for Q-008. AP2428_007 to AP2428_010 unchanged |

**TC Range:** AP2428_006 to AP2428_010 (5 test cases)
**Coverage:** Functional · UI · Regression

---

## Execution Context

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/quote/{id}/details` of "AP2428 quote A" (created in AP2428_001) → "Summary of products" → **Esthetic protection** row → **⋯** → **Generate Contract** → `/quote/{id}/permaplate-create-contract`. After generation the row shows the contract number as a link to `/quote/{id}/permaplate-contract` beside a PDF icon link to `/quote/{id}/permaplate-contract-download` (`target=_blank`); the ⋯ menu is gone. The header "Generate Contract" button (check-out page, AP-2551) is not used | `navigation` → `domain` quote-creation.md (Dev 2026-11-02, 2026-11-08, 2026-11-15); batch hand-off 2026-11-19 |
| **Page facts (Dev)** | Right column "Product Summary": Program Term (e.g. "10 ans"), Start Date, End date as plain text; a required **Financing company** picker `#permaplate_contract_financingInformation_financingCompany` ("Choose" + lenders, "AutoCapital Canada" listed); Selected protection products; Total. A blank Financing company is refused with "This value should not be blank." and nothing is created | `domain` quote-creation.md (2026-11-08, 2026-11-15) |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca/` (registry `execution_env: Dev`) | `env` → "Dev Environment" section |
| **Login** | Dealer portal `/login`, the shared QA account of the `env` "Dev Environment" section (dealership 1380, province QC). Read at run time, typed only into the login form, never written into the log or this file | `env` |
| **Test data** | Vehicle 915 — Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km, read-only. Financing company "AutoCapital Canada" (static list value). Dealer 1380 must have a Permaplate product linked (checked in AP2428_001 step 1) | `test-data`, `domain` |
| **Known open bugs** | **AP-2515** (Low, Backlog) — no "Cost Price" label, only "Total" · **AP-2512** (High, Backlog) — the contract PDF download answers HTTP 500 · **AP-2555** — its "Product Summary" point is superseded by AP-2544/AP-2550 (D-3), so "Product Summary" is accepted here. A step under test that meets one of these is a FAIL naming the bug | `qa-artifacts/5-testing-report/AP-2428_bug-report.md`, `AP-2506_bug-report.md` |
| **Language** | EN (`?_locale=en` on the first dealer address) | `domain` |
| **Leaves behind** | AP2428_009 generates one Permaplate contract on "AP2428 quote A"; creating it also raises an invoice automatically (AP-2446). Both stay on Dev. Record the contract number and the invoice number from the success messages | `cleanup` (missing — recorded here) |

**Known blockers** — a fact these test cases need that nobody has supplied yet:

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Whether the contract page should still show Retail price, Subtotal, Taxes and Grand Total as AC 2 states, given AP-2456 (PDF) and AP-2506 AC 2 ("Total") | AP2428_008 | Open — Q-003 (Blocking), asked on AP-2428 in comments 19434 (2026-11-01) and 19538 (2026-11-08); no answer |

> AP2428_008 ships **BLOCKED**. The other four are `Not Run`. Run AP2428_006 to AP2428_008
> **before** AP2428_009, which generates the contract and closes the contract page for
> "AP2428 quote A".

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2428_006 | The program summary shows term, start date equal to delivery date and end date as plain text, and the selected options in a table | Functional | Medium | FAIL |
| AP2428_007 | The contract page shows a Cost Price for the selected Permaplate options | Functional | High | BLOCKED |
| AP2428_008 | The contract page shows retail price, subtotal, taxes for the client's province and grand total as the ticket specifies | Functional | High | BLOCKED |
| AP2428_009 | Submitting Generate Contract returns the dealer to the quote details page with a PDF download button | Functional | High | PASS |
| AP2428_010 | The downloaded contract PDF opens and never shows a vehicle or owner different from the contract page | Functional | High | FAIL |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2428_006 — The program summary shows term, start date equal to delivery date and end date as plain text, and the selected options in a table

| Field | Value |
|---|---|
| **TC ID** | AP2428_006 |
| **Title** | The program summary shows term, start date equal to delivery date and end date as plain text, and the selected options in a table |
| **Requirement** | AP2428 — REQ-004, AC 1–4 ("Program Term / Start Date (Same as delivery date) / End date — text display (no input)"; "Selected protection products — Table with all the selected options"). End date record-and-accept for Q-008 (Accepted: End date = Start date + the term; the AC does not define the End date rule, so a different date is recorded, not failed). Columns record-and-accept for Q-009 (Accepted for the columns only: option names, no columns or prices); the form of display is AC text and is judged. Section heading: AP-2544 and AP-2550 name it "Product Summary" (D-3), accepted |
| **Route** | `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract |
| **Type** | Functional |
| **Priority** | Medium |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | FAIL — "Selected protection products" is a bullet list, not a table (no bug filed yet). Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — End date asserted as start + term (Q-008); "Table" judged as AC text (Q-009, R1 2026-11-15 F-5): a bullet list is no longer accepted; heading "Product Summary" accepted (D-3). 2026-11-19 — R2 round 1 rework 2026-11-19 (qa-reviewer, review record 2026-11-19T04:27:39Z) F-1: the End date fails only when missing, an input, not a date, or not later than the Start Date; start + 10 years is recorded for Q-008 |

**Why this matters:** The summary is what the dealer confirms before the contract is made.
The ticket says the start date is the delivery date and the options appear in a table. On
2026-11-02 the options were a bullet list, which the earlier design only recorded; the
analysis now says the AC's word "Table" decides.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | "AP2428 quote A" from AP2428_001, while it has no contract; otherwise a new quote created exactly as AP2428_001 steps 2–3 with inbox `client.stage.2428006@yopmail.com` |
| Delivery date | DELIVERY_DATE recorded in AP2428_001 |
| Term | "10 ans" (120 months) |
| Selected options | The option names recorded in AP2428_001 step 3 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open "AP2428 quote A" at `/quote/{id}/details`, record the Esthetic protection term and option names it shows, then **⋯** → **Generate Contract** | The contract page opens with its summary section |
| 2 | Record the summary section heading word for word; read Program Term, Start Date and End date — record each value and whether it is an input or plain text | Heading, values and element types recorded |
| 3 | Read "Selected protection products" — record how it is displayed (a table with rows and column headings, or a list), its column headings if any, and every entry | Display form, columns and entries recorded |
| 4 | [Verification] Verify the heading is "Product Summary" or "Program Summary"; Program Term = "10 ans" and Start Date = DELIVERY_DATE, each plain text with no input; End date is plain text with no input and holds a date later than the Start Date (record whether it equals DELIVERY_DATE + 10 years — Q-008 Accepted); and "Selected protection products" is a table that lists every option name from step 1 | Term and Start Date are read-only text with these values; End date is a read-only date later than the Start Date; the selected options appear in a table and none is missing. A list that is not a table, a missing option, an input in place of text, or an End date that is missing, an input, not a date, or not later than the Start Date is a FAIL. An End date other than start + 10 years is recorded as a changed accepted value for Q-008, not failed. The columns are recorded only (Q-009). The Financing company picker is recorded only |

---

### AP2428_007 — The contract page shows a Cost Price for the selected Permaplate options

| Field | Value |
|---|---|
| **TC ID** | AP2428_007 |
| **Title** | The contract page shows a Cost Price for the selected Permaplate options |
| **Requirement** | AP2428 — REQ-005, AC 1 ("Cost Price"). Re-tests AP-2515 |
| **Route** | `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract |
| **Type** | Functional |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | author conflict — AP-2428 AC 1 lists "Cost Price" in the Program Summary; AP-2506 AC 2 lists the same summary ending with "Total" (the page shows "Total CA$225.00"). Question drafted on AP-2428 2026-11-23 (R3 round 1 PARK, F-1); AP-2515 untouched until answered |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | BLOCKED — moved from FAIL by qa-reviewer R3 round 1 PARK (2026-11-23): the page shows only "Total CA$225.00" (no "Cost Price"); AP-2428 AC 1 and AP-2506 AC 2 disagree, so the step cannot be judged until the author answers. Not re-run. Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — route and data updated for Dev; AP-2515 named. AP-2506 AC 2 ("… / Total") may make AP-2515 a rule C1 "not a bug" case — that is Gate C's decision, not this case's: AP-2428's own AC 1 still says "Cost Price". 2026-11-23 — R3 round 1 PARK (F-1): BLOCKED by the AC 1 "Cost Price" vs AP-2506 AC 2 "Total" author conflict; at the next s1 run record it as a Blocking question on REQ-005 (Q-013 or a wider Q-003) and set "Blocked by" to it |

**Why this matters:** The cost price is the dealer's own price and is not touched by the
open retail and tax question, so it can be checked now. The ticket does not state how the
cost is built, so the amount is compared with the quote's cost and recorded rather than
failed on a guessed formula.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | "AP2428 quote A" from AP2428_001, while it has no contract; otherwise a new quote created exactly as AP2428_001 steps 2–3 with inbox `client.stage.2428007@yopmail.com` |
| Quote Permaplate cost | The cost recorded in AP2428_001 step 3 (225.00$ on 2026-11-02 for the three options) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open "AP2428 quote A" at `/quote/{id}/details`, record the cost shown in its Esthetic protection row, then **⋯** → **Generate Contract** | The contract page opens; the quote cost is recorded |
| 2 | In the summary section record every money label and its amount (for example "Cost Price", "Total") | Every money label and amount recorded |
| 3 | [Verification] Verify a "Cost Price" label with a money amount is shown, and record whether the amount equals the quote's cost from step 1 | A "Cost Price" with an amount is visible. A missing "Cost Price" label (open bug **AP-2515** — only "Total"), an empty amount, or an error page is a FAIL. The comparison with the quote cost is recorded, not judged |

---

### AP2428_008 — The contract page shows retail price, subtotal, taxes for the client's province and grand total as the ticket specifies

| Field | Value |
|---|---|
| **TC ID** | AP2428_008 |
| **Title** | The contract page shows retail price, subtotal, taxes for the client's province and grand total as the ticket specifies |
| **Requirement** | AP2428 — REQ-005, AC 2 ("Retails Price — Subtotal — Taxes (calculated based on the client's province) — Grand Total"). Tax rate from Q-002 (Accepted, tax rate only): 14.975 % (Québec GST 5 % + QST 9.975 %) on the cost |
| **Route** | `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract |
| **Type** | Functional |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-003 (Blocking — unanswered): whether this page should still show Retail price, Subtotal, Taxes and Grand Total, given AP-2456 (removes them from the PDF) and AP-2506 AC 2 (summary ends with "Total"). Asked in comments 19434 and 19538 |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | BLOCKED — Q-003 unanswered; only "Total CA$225.00" shown (recorded). Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — Blocked by Q-003 only; Q-002 Accepted for the tax rate, so the expected tax amount is written into step 4 for the day Q-003 is answered; step 3 uses the Province drop-down |

**Why this matters:** These are the money figures the client is charged. AC 2 says they
appear on the page; two later stories suggest they may not. The steps are ready to run once
the author says which applies.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | "AP2428 quote A" from AP2428_001, while it has no contract; otherwise a new quote created exactly as AP2428_001 steps 2–3 with inbox `client.stage.2428008@yopmail.com` |
| Client province | "Québec" |
| Cost | The cost recorded in AP2428_001 step 3 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open "AP2428 quote A" → Esthetic protection row **⋯** → **Generate Contract** | The contract page opens |
| 2 | Record every label and amount in the summary section's pricing area: Retail price, Subtotal, Taxes, Grand Total, and any other | Labels and amounts recorded |
| 3 | Change the owner card's Province drop-down to "Ontario" (do not submit) and record whether any tax amount changes; set it back to "Québec" | Behaviour recorded; Province back to "Québec" |
| 4 | [Verification] Verify Retail price, Subtotal, Taxes and Grand Total are shown (or absent) as Q-003's answer specifies; where a Taxes line is shown for the Québec client, it equals 14.975 % of the cost (Q-002 Accepted) | Not known — Q-003. Until answered, record the values from steps 2–3 |

---

### AP2428_009 — Submitting Generate Contract returns the dealer to the quote details page with a PDF download button

| Field | Value |
|---|---|
| **TC ID** | AP2428_009 |
| **Title** | Submitting Generate Contract returns the dealer to the quote details page with a PDF download button |
| **Requirement** | AP2428 — REQ-006, AC 1 ("The user is redirected to the quote details page") and AC 2 ("A download button is available to download the PDF") |
| **Route** | `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract → **Generate Contract** submit |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | PASS — PNA-0000000031, invoice #968; details page with PDF icon link. Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — Financing company "AutoCapital Canada" chosen before submitting (a blank one is refused on the current Dev build; the picker comes from later stories, not this ticket); contract-number link recorded |

**Why this matters:** This is the action that creates the contract. A FAIL here blocks
AP2428_010, AP2428_013 and AP2428_014.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | "AP2428 quote A" from AP2428_001, after AP2428_003 to AP2428_008 have run. If it already has a contract, create a new quote exactly as AP2428_001 steps 2–3 with inbox `client.stage.2428009@yopmail.com` |
| Financing company | "AutoCapital Canada" |
| Other values | Leave every prefilled value as it is |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open "AP2428 quote A" at `/quote/{id}/details` → Esthetic protection row **⋯** → **Generate Contract**; in "Financing company" choose "AutoCapital Canada" | The contract page opens with every section filled as in AP2428_003 and AP2428_005; "AutoCapital Canada" is selected |
| 2 | Click **Generate Contract** once | The page responds without an error page or HTTP 5xx; every message is recorded word for word (expected "Esthetic protection contract generated successfully" and "Invoice #N ($…) is created") |
| 3 | Record the URL and heading of the page the browser lands on, and the Esthetic protection row of that page: the contract number, its link target, and the PDF link's target | URL, heading, contract number and both link targets recorded |
| 4 | [Verification] Verify the browser is on `/quote/{id}/details` of "AP2428 quote A" and the Esthetic protection row shows a download control for the contract PDF | The quote details page of the same quote is shown, with a PDF download control. An error, a different page, or no PDF download control is a FAIL |

---

### AP2428_010 — The downloaded contract PDF opens and never shows a vehicle or owner different from the contract page

| Field | Value |
|---|---|
| **TC ID** | AP2428_010 |
| **Title** | The downloaded contract PDF opens and never shows a vehicle or owner different from the contract page |
| **Requirement** | AP2428 — REQ-007, AC 1 ("A download button is available to download the PDF"); fields, layout and language record-only for Q-010 (Judgement, Open). Re-tests AP-2512 |
| **Route** | `/quote/{id}/details` → PDF link → `/quote/{id}/permaplate-contract-download` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | FAIL — PDF download HTTP 500 (AP-2512). Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-01 — rework for reviewer R2 round 1 F-1 (check 2.5): step 4 no longer requires specific fields on the PDF; it fails only on an objective fault. 2026-11-19 — AP-2512 named; network evidence rule added |

**Why this matters:** The PDF is what the client signs. Every download on Dev answered
HTTP 500 on 2026-11-02 and 2026-11-08 (AP-2512, High). The ticket attaches example PDFs
but does not list their fields in text, so the case fails only when the PDF cannot be
opened, is blank, or shows a vehicle or owner different from the page, and records which
fields it carries (Q-010).

**Test Data:**

| Variable | Value |
|---|---|
| Quote | "AP2428 quote A" with the contract generated in AP2428_009. If AP2428_009 made no contract, this case is BLOCKED by that result |
| VIN | `1FAHP35NX8W239204` |
| Owner | `Perma Contrat2428`, `123 rue Principale`, `Montréal` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal and open "AP2428 quote A" at `/quote/{id}/details` | The Esthetic protection row shows the contract number and the PDF link from AP2428_009 |
| 2 | Click the PDF link and record the URL, HTTP status and content type of the response (save the request line — method, URL, status only — to a .txt next to the screenshots) | A PDF is returned (HTTP 200, `application/pdf`) without an error page |
| 3 | Open the PDF and record its page count, its language, the contract number if any, and every vehicle, owner and program value it shows | Contents recorded |
| 4 | [Verification] Verify the PDF opened with content, and that any VIN, owner name or address it shows equals the page's values (VIN `1FAHP35NX8W239204`, owner `Perma Contrat2428`, `123 rue Principale, Montréal`) | No download error, no blank PDF, and no VIN, owner name or address that differs from the page. An HTTP 500 or error page is a FAIL naming open bug **AP-2512**. Which fields appear, the layout and the language are recorded for Q-010, not judged |
