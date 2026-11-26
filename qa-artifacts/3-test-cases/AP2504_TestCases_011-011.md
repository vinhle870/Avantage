# Test Cases — AP2504 (File 3 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2504 — Generate contract for a quote's GAP/Creditor Insurance product
**Source:** requirements/AP-2504-generate-contract-for-a-quotes-gap.md · qa-artifacts/1-requirements-analysis/AP-2504_requirements-analysis.md (re-checked 2026-11-19) · qa-artifacts/2-test-plan/AP-2504_test-plan.md (v2.0)
**Date:** 2026-11-03 · **Re-designed:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2504_011 to AP2504_011 (1 test case)
**Coverage:** Functional · Regression

**Revisions (file):**

| Date | Change | Reason |
|---|---|---|
| 2026-11-19 | Execution Context re-written as in files 1 – 2; AP2504_011 re-designed (landing on the quote details judged) and reset to `Not Run` | Requirements analysis 2026-11-19 (batch decision D-3) — reviewer R1 round 2 |
| 2026-11-19 | Withdrawn-route rule narrowed to rule (b): a row menu without "Generate Contract" is recorded and the creditor address typed instead; BLOCKED only if the address does not open the page. AP2504_011 step 2 reworked | Reviewer R2 round 1 (2026-11-19T04:43:27Z) F-1 |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/vehicle/915/details` → **Create quote** → `/quote/new/client?fromVehicleId=915` — never the bare `/quote` or `/quote/new/client`, which leaves a quote with no vehicle that returns HTTP 500 → `/quote/{id}/details`. Page under test: `/quote/{id}/insurance/create-contract` (creditor) | `navigation` → `domain` (quote-creation.md) |
| **Generate Contract action (per row — the route under test)** | On `/quote/{id}/details`, "Summary of products" → **Creditors insurance** row → **"⋯"** dropdown: **Edit · Generate Contract · Delete**; creditor route `/quote/{id}/insurance/create-contract`. A product with a contract has no "⋯" — only the contract number and a PDF link. **Never use the header "Generate Contract" (`/quote/{id}/checkout`, AP-2551 / AP-2567)** — a separate route, not under test | `domain` (quote-creation.md, Dev AP-2493 and AP-2504 sections, lines 489–494) |
| **Contract list** | Dealer sidebar → Contracts → Creditors insurance `/creditor-insurance-contracts` | `navigation` |
| **After a successful submit** | The dealer lands on `/quote/{id}/details` (AP-2562, judged) and the quote's client is updated with the owner values from the page (AP-2545). *Record-and-accept (Q-008):* flash (2026-11-03: "Chubb insurance contract created successfully"), no invoice, contract number (`AVP000NNN`) and PDF link on the row. The creditor PDF `/quote/{id}/chubb/insurance/contract-pdf` returned HTTP 500 on Dev (known bug AP-2539, High) | `domain`; analysis REQ-004, Q-008 |
| **Withdrawn-route rule (Q-014, D-3)** | AP2504_011 judges the submit, not the row action (the row action is judged only by AP2504_001 and AP2504_010, rule (a) in files 1 – 2). Here rule **(b)** applies: if the Creditors insurance row menu has no "Generate Contract", record that (Q-014) with a screenshot, type `/quote/{id}/insurance/create-contract` into the address bar and **continue the case** on that page. Set the case **BLOCKED "per-row route withdrawn (D-3, Q-014)"** (no bug) only if the typed address does not open the contract page (for example it redirects to `/quote/{id}/checkout`). An error page or HTTP 5xx is still a FAIL | Requirements analysis Q-014; reviewer R2 round 1 F-1 |
| **Record-and-accept rule** | A step marked *record-and-accept* fails **only** on an objective fault (an error page, an HTTP 5xx, a value lost or different from the one entered, a value nobody entered) or where AP-2504's acceptance-criteria text states a different result — never because a value differs from the one seen on 2026-11-03 | Test plan §3.2 |
| **Chubb contract service** | A banner from the service (role `alert` or the text "HTTP") that names the test data — the VIN, dealer 1380's product set-up, or the quote date ("Contract date entered was at least 10 days older than the original quote date") — is recorded word for word and the case is **BLOCKED "Chubb refused test data"**. Any other failure at submit is a FAIL | `domain` (chubb-insurance.md §5) |
| **Viewport** | 1280 × 800 | `navigation` / registry `admin_viewport` |
| **Environment** | **Dev** (v2dev) — dealer portal URL from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log | `env` |
| **Test data** | Vehicle **915** on Dev — Ford Focus 2008, VIN `1FAHP35NX8W239204` — only as the source of the new quote; its VIN is never changed on the contract page. Quotes and contracts of other tickets, and the AP-2504 quotes of 2026-11-03 (6562–6566), are never used | `test-data` |
| **Language** | EN for every judgement (`?_locale=en`) | `domain` (quote-creation.md) |
| **Leaves behind** | **One real Chubb creditor contract** (quote E), its client and quote; contract number and any invoice id written into the execution log. The `cleanup` source is missing — nothing is removed | `cleanup` (missing) |

**Shared build values — client and quote.** Open `/vehicle/915/details?_locale=en`, click
**Create quote**, then: First name `Contract`, Last name `Owner2504-NNN-{MMDD}`, Email
`client.stage.2504NNN.{MMDD}@yopmail.com` (`NNN` = the case number, `{MMDD}` = today's month
and day), Address `200 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`,
Home phone `5145550201`, Work phone `5145550202`, tick the consent box "I confirm that I have
provided a copy of FORM-L25, …" → **Save**. Record the quote id.

**Shared build values — financing.** Open `/quote/{id}/financing`: Date of birth
`1985-06-15` (never empty), Province `Québec`, Type "Financing", Net amount financed `25000`,
Residual `0`, Payment frequency "Monthly", Term months `60`, Interest rate `6.99`, Financing
company the **first company listed** (record its name) → **Save**. Expected: flash
"Financing saved".

**Shared build values — creditor quote.** Open `/quote/{id}/insurance?_locale=en` as a
page: leave any "Financing" block as it is; in "Creditors Insurance Quote" set Language
"English", Tax exempt "No", Form "Monthly Premium PM30", Life type "Decreasing", Life term
`60`, Life for "Borrower", leave Critical illness and Disability unset → **Get Quote**.
Expected: flash "Chubb insurance quote saved successfully"; the "Creditors insurance" row
shows a monthly premium and a "⋯" menu.

**Known defects** (all open, Backlog): **AP-2526**, **AP-2527**, **AP-2528** — defects of the
GAP / creditors **add modal**; the setup opens the routes as pages to stay clear of them,
and a setup still stopped by one of them is **BLOCKED** naming the bug. **AP-2539** (High) —
the Chubb contract PDFs return HTTP 500; recorded, linked at Gate C. A login failure,
timeout or HTTP 5xx before the step under test is BLOCKED (environment), after one retry.

**Known blockers** — None at design time.

> AP2504_011 ships as `Not Run`.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2504_011 | Clicking "Generate Contract" on the creditor contract page creates the creditor contract and lands on the quote details | Regression | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2504_011 — Clicking "Generate Contract" on the creditor contract page creates the creditor contract and lands on the quote details

| Field | Value |
|---|---|
| **TC ID** | AP2504_011 |
| **Title** | Clicking "Generate Contract" on the creditor contract page creates the creditor contract and lands on the quote details |
| **Requirement** | AP2504 — REQ-005: Note "For Creditor Insurance, the process is similar to GAP …"; with REQ-004 AC 4 "Given valid form values, when the dealer submits, then contract is created following the current process", description "Contract creation, invoice, financing, and PDF behaviour stay unchanged", and the landing (D-3) "it will create the contracts and redirects to the quote detail" (AP-2562); Q-008 (Accepted), Q-009 (Answered) |
| **Route** | `/quote/{id}/details` → Creditors insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract` → submit |
| **Type** | Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev: PASS — execution-log_AP-2504_2026-11-23.md · — (previous run 2026-11-03, Dev: PASS — contract AVP000171) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Title and step 3 judge the landing on the quote details; flash, invoice and PDF are record-and-accept; Chubb test-data refusal rule; withdrawn-route rule; status reset | AP-2562 delivered (D-3); R2 2026-11-03 F-1 | Requirements analysis 2026-11-19 |
| 2026-11-19 | Step 2: a row menu without "Generate Contract" is recorded (Q-014) and the creditor address is typed instead — BLOCKED only if the address does not open the page (rule b); quote E reused whenever it still has no creditor contract and its creditor quote was saved today | This case judges the submit, not the row action | Reviewer R2 round 1 F-1 |

**Why this matters:** Creditor contracts already worked on Dev before this change
(AVP000169 – AVP000171). Moving the action to the redesigned page must not break that, and
the dealer must come back to the quote to see the result. The case judges that a contract is
created and where the dealer lands, and records the message, invoice and PDF; the creditor
PDF already returned HTTP 500 on Dev before this change (AP-2539), so a PDF failure is
recorded for Gate C, not judged here.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | Quote E from AP2504_010, if its Creditors insurance row still shows no contract number (no creditor contract) and its creditor quote was saved today; otherwise build one (last name `Owner2504-011-{MMDD}`, email `client.stage.2504011.{MMDD}@yopmail.com`, shared financing and creditor quote, all today) |
| Value for any required field the page leaves empty | Text `Test2504`, phone `5145550211`, postal code `H2X 1Y4`, the first option of a drop-down (each recorded). Never the VIN |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (`?_locale=en`). Use quote E from AP2504_010 if its Creditors insurance row still shows no contract number and its creditor quote was saved today; otherwise build a quote from vehicle 915 with the shared client values (last name `Owner2504-011-{MMDD}`), the shared financing and the shared creditor quote | A quote with a creditor quote and no creditor contract exists; its id and premium are recorded |
| 2 | Open the Creditors insurance row's "⋯" menu → **"Generate Contract"** (no such item → record it (Q-014) with a screenshot, type `/quote/{id}/insurance/create-contract` and press Enter); on `/quote/{id}/insurance/create-contract` fill only a field the page marks required and leaves empty (test values above, recorded) | The page loads in the same tab without an error page or HTTP 5xx. Reached by the typed address → continue the case. BLOCKED "per-row route withdrawn (D-3, Q-014)" (no bug) only if the typed address does not open the contract page (withdrawn-route rule b) |
| 3 | Click **"Generate Contract"** and wait up to 30 seconds | The browser lands on `/quote/{id}/details` (the quote's id), with no error page, no HTTP 5xx and no `alert` banner containing "HTTP" or an error from the contract service (a refusal naming the test data → BLOCKED "Chubb refused test data"). *Record-and-accept (Q-008):* record the flash message |
| 4 | [Verification] On `/quote/{id}/details` read the "Creditors insurance" row; then open `/creditor-insurance-contracts` | A creditor contract exists for the quote: the Creditors insurance row shows a contract number (e.g. `AVP000…`) instead of the "⋯" menu, or `/creditor-insurance-contracts` lists a contract for client `Contract` + the recorded last name. Record the contract number and which evidence showed it |
| 5 | [Verification] Record any invoice line or link for the creditor contract and open its PDF link if one is shown | *Record-and-accept (Q-008, Q-009):* invoice id and amount if any; the PDF address and response (status, content type, page count). A PDF returning HTTP 500 is recorded with its address for Gate C (known bug AP-2539); it does not fail this step |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — description: GAP row action opens a dedicated page; route unchanged (+ Q-014 record) | AP2504_001 | — | AP2504_009 | AP2504_001 |
| REQ-001 — AC 1 as written (Extended Warranty row) | AP2504_002 (BLOCKED, Q-001) | — | — | — |
| REQ-002 — AC 2 two columns, card names and order (AP-2544, AP-2546, AP-2550) | AP2504_003, AP2504_010 | — | AP2504_004 | — |
| REQ-003 — AC 3 pre-fill (vehicle, owner, co-owner); vehicle read-only except VIN; owner / co-owner editable | AP2504_005 | AP2504_005 | ✅ PASS (2026-11-23) | `AP2504_005-step3-VehicleDetailsReadOnlyVinInput-Nov23_pass.png` |
| REQ-003 — AC 3 financing pre-filled, collapsed with "More", read-only | AP2504_006 | AP2504_006 | ❌ FAIL (2026-11-23) | `AP2504_006-step3-FinancingToggleNotLabelledMore-Nov23_fail.png` |
| REQ-004 — AC 4 submit creates the contract, lands on the quote details, client updated (AP-2562, AP-2545) | AP2504_007 | AP2504_008 (error in the owner card) | — | AP2504_007 |
| REQ-005 — Note: creditor page at its own address, standard cards, contract | AP2504_010 | — | — | AP2504_011 |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually. Reset on
> 2026-11-19 by the re-design; the 2026-11-03 result stays in
> `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2504_2026-11-03.md`.)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2504_011 | ✅ PASS (2026-11-23) | `AP2504_011-step3-LandsOnDetailsCreditorContract-Nov23_pass.png` |
