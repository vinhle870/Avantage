# Execution Log — AP-2559 "Quote checkout: Update vehicle card UX"

**Environment: Dev** (v2dev — dealer portal from the `env` source's "Dev Environment" section; registry `execution_env` = Dev)

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, batch 2026-11-23, Wave 2 slot 12, plan P11 resume — first execution)
**Date:** 2026-11-23 (batch date and the application's local date; the real UTC clock read 2026-11-24T01:59Z–02:06Z — 2026-11-23 evening in Montréal)
**Base URL:** https://v2dev.garantieavantageplus.ca (dealer account "Test QA staging", dealer 1380 — credentials read from the `env` source, typed into the login form only, never written here)
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800, `?_locale=en`
**Duration:** 2026-11-24T02:00:38Z → 2026-11-24T02:05:00Z (browser closed afterwards)
**Test cases:** `qa-artifacts/3-test-cases/AP2559_TestCases_001-005.md`, `AP2559_TestCases_006-010.md`, `AP2559_TestCases_011-011.md` (Gate B: rule B2 by reviewer — R2 round 2 APPROVE 0/0/2; execute AP2559_008–_010 only; _001–_007 and _011 BLOCKED by Q-015)
**Health check:** the login page answered and sign-in reached the dashboard at 02:00:46Z — environment up. `env-check` source is `missing`; this sign-in was the check.
**Jira read (read-only, 2026-11-24T01:59Z):** AP-2559 status QC, one comment (19597, our Q-015 question of 2026-11-19), **no reply**. Nothing to re-gate. No Jira write was made (draft mode).
**Helper scripts:** the build steps (vehicle + client + quote, financing, Extended warranty) and the check-out page scan ran as inline Playwright snippets kept under `playwright-log/ap2559-helpers/` (throwaway, not evidence). No credential passed through any script; the login was typed into the form.

| Metric | Value |
|---|:---:|
| Total test cases | 11 |
| Passed | 3 |
| Failed | 0 |
| Blocked | 8 |
| Skipped | 0 |
| **Pass rate** | **27.3% (3 of 11; 0 SKIPPED)** |

### Rulings applied in this run

- **Gate B (rule B2, by reviewer):** only AP2559_008, _009 and _010 were executed. AP2559_001–_007 and AP2559_011 were not opened and stay BLOCKED by AP-2559's own Q-015 (not the AP-2504 heading question).
- **REQ-006 judged result:** only "no card headed *Financing information*" was judged on a quote without GAP / Creditor insurance. A "Financing" card is record-only (Q-012); the GAP quote is record-and-accept (Q-013).
- **No submit:** no "Next" or "Generate Contract" was pressed on any check-out page; the wizard steps were opened by address (GET) only. No contract created, nothing voided or cancelled.
- **Sibling Stories rank equally:** no judged check needed a choice between AP-2559 and AP-2551 / AP-2560 / AP-2562 / AP-2567. Nothing contradicted, so no check was marked BLOCKED for R3 on that ground.
- **Known bugs and drafts named where they match:** AP-2541 (date of birth display) — no date of birth is shown on any check-out page, not met; AP-2558 (untyped co-applicant email/phone) — no co-applicant, not met; AP-2538 (raw codes in the financing card) — not met, labels shown; AP-2532 — the "Financing company*" select in the Extended warranty step was seen on the no-financing quote, not judged. Nothing filed.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2559_001 | VIN error inside the Vehicle card | High | 🚫 | 0 | 0 | — | BLOCKED by Q-015 |
| AP2559_002 | "Generate Contract" with VIN empty → VIN error, no contract | High | 🚫 | 0 | 0 | — | BLOCKED by Q-015 |
| AP2559_003 | Malformed VIN — record the Vehicle card | Low | 🚫 | 0 | 0 | — | BLOCKED by Q-015 |
| AP2559_004 | VIN error only inside the vehicle card | Medium | 🚫 | 0 | 0 | — | BLOCKED by Q-015 |
| AP2559_005 | "Edit" opens a modal with fewer fields | Medium | 🚫 | 0 | 0 | — | BLOCKED by Q-015 |
| AP2559_006 | Saving a VIN in the modal flashes success and re-validates | High | 🚫 | 0 | 0 | — | BLOCKED by Q-015 |
| AP2559_007 | Saved VIN kept after reload | High | 🚫 | 0 | 0 | — | BLOCKED by Q-015 |
| AP2559_008 | Financed quote, Extended warranty only → no "Financing information" card | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2559/AP2559_008-step4-CheckoutSummaryNoFinancingInfoCard_Nov23_pass.png` | Quote 7050; Summary cards Vehicle, Client, Summary of products |
| AP2559_009 | No financing, no GAP/Creditor → no "Financing information" card | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2559/AP2559_009-step4-CheckoutWarrantyStepNoFinancingInfoCard_Nov23_pass.png` | Quote 7051; /checkout → 302 warranty step |
| AP2559_010 | Financed quote with GAP — record the financing card | Low | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2559/AP2559_010-step5-CheckoutSummaryFinancingCardGap_Nov23_pass.png` | Quote 7052; card "Financing", values match |
| AP2559_011 | Two product cards, VIN error in neither | High | 🚫 | 0 | 0 | — | BLOCKED by Q-015 |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Test data built on Dev (all reserved for AP-2559 — do not reuse for another ticket)

| Case | Vehicle id (VIN) | Quote | Client (inbox) | Financing | Products | Contracts left behind |
|---|---|---|---|---|---|---|
| 008 | 1488 (`2T1BURHE0NC559008`) | 7050 | Vehicle Card2559-008 (`client.stage.2559008@yopmail.com`) | AutoCapital Canada, 25,000 / 0 / Monthly / 60 / 6.99 %, DOB 1985-06-15 → 494.91$ Monthly | Extended warranty "Automation Test Program" 20m/20000km CA$1,500 | none |
| 009 | 1489 (`2T1BURHE0NC559009`) | 7051 | Vehicle Card2559-009 (`client.stage.2559009@yopmail.com`) | none | Extended warranty (as 008) | none |
| 010 | 1490 (`2T1BURHE0NC559010`) | 7052 | Vehicle Card2559-010 (`client.stage.2559010@yopmail.com`) | as 008 | Extended warranty (as 008); GAP quote TGGAP / English / tax exempt No / term 60 → CA$3,094.00 (+463.33$ tax = 3,557.33$) | none (GAP is a quote, not a contract) |

All three VINs were accepted on the first try (no `+100`). The `cleanup` source is missing — nothing was removed. No vehicle 915, 1370–1377, or another ticket's VIN, quote or inbox was touched.

---

## AP2559_008 — Financed quote with only an Extended warranty shows no "Financing information" card ✅ PASS

**Executed:** 2026-11-24T02:01:02Z – 02:02:30Z

| # | Action | Expected | Actual | Result | Notes |
|---|---|---|---|:---:|---|
| 1 | [Pre-Condition] Log in; build vehicle, client, quote (`008`) | `/quote/{id}/details`, VIN …559008, client "Vehicle Card2559-008" | Vehicle 1488 ("Vehicle saved"), quote 7050; header "#7050 - Vehicle Card2559-008 2T1BURHE0NC559008" | ✅ | |
| 2 | [Pre-Condition] Add the financing and the Extended warranty | Financing line AutoCapital Canada 25,000.00$ 60 months; warranty row with amount, no contract; GAP / Creditors no amount | "Financing saved", then "Warranty saved". Financing card: AutoCapital Canada · Financing · 25,000.00$ · Residual 0.00$ · 60 · 6.9900% · 494.91$ Monthly. Rows: Extended warranty CA$1,500.00 (no contract number); Esthetic, Roadside, Gap Insurance, Creditors insurance "- None Selected -" | ✅ | Screenshot `AP2559_008-step2-QuoteFinancingWarrantyOnly_Nov23_pass.png` |
| 3 | Click header "Generate Contract"; record address; also open `/quote/{id}/checkout?_locale=en`; no submit | Check-out page of this quote, no error page / 5xx | Header link `/quote/7050/checkout` → `GET /quote/7050/checkout => 200`, the **Summary** step (step bar Vehicle ✓ · Client ✓ · Products ✓ · 4 Summary), H1 "Checkout quote #7050". `/quote/7050/checkout?_locale=en` → 200, same page. Steps also opened by address: `/checkout/vehicle`, `/checkout/client`, `/checkout/product/warranty` — all 200, no error page | ✅ | `AP2559_008-step3-network_Nov23.txt` |
| 4 | [Verification] Record every card heading on each check-out page; none is "Financing information" | No card headed "Financing information" | Summary: **Vehicle · Client · Summary of products**. Vehicle step: Vehicle · Summary of products. Client step: Client · Summary of products. Warranty step: Extended warranty · Summary of products. No heading, visible or hidden, contains "financ"; the text "Financing information" appears nowhere on any page | ✅ | Screenshots `AP2559_008-step4-CheckoutSummaryNoFinancingInfoCard_Nov23_pass.png`, `AP2559_008-step4-CheckoutWarrantyStepNoFinancingInfoCard_Nov23_pass.png`; values `AP2559_008-step4-values_Nov23.txt` |
| 5 | [Verification] If a "Financing" card is shown, record it | Record-only (Q-012) | No "Financing" card and no other lender card on any check-out page. The warranty step's "Financing company*" select is pre-set to "AutoCapital Canada" (matches the saved financing; not the card judged) | ✅ | |

---

## AP2559_009 — No financing and no GAP / Creditor → no "Financing information" card ✅ PASS

**Executed:** 2026-11-24T02:02:32Z – 02:03:25Z

| # | Action | Expected | Actual | Result | Notes |
|---|---|---|---|:---:|---|
| 1 | [Pre-Condition] Log in; build vehicle, client, quote (`009`) | `/quote/{id}/details`, VIN …559009, client "Vehicle Card2559-009" | Vehicle 1489, quote 7051 | ✅ | |
| 2 | [Pre-Condition] Add the Extended warranty, no financing | Warranty row with amount, no contract; no financing line | "Warranty saved"; Extended warranty CA$1,500.00, no contract number; Financing block "You have not added financing details yet" | ✅ | Screenshot `AP2559_009-step2-QuoteWarrantyNoFinancing_Nov23_pass.png` |
| 3 | Click header "Generate Contract"; record address; also open `/quote/{id}/checkout?_locale=en`; no submit | Check-out page, no error / 5xx | Header link `/quote/7051/checkout` → **302** → `/quote/7051/checkout/product/warranty` (200), H1 "Checkout quote #7051", step bar Vehicle ✓ · Client ✓ · 3 Products · 4 Summary. `/quote/7051/checkout?_locale=en` → same 302 → warranty step. `/checkout/client` and `/checkout/vehicle` → 200. The Summary step cannot be reached by address while the warranty step's Financing company is empty; nothing was submitted to reach it | ✅ | `AP2559_009-step3-network_Nov23.txt` |
| 4 | [Verification] Record every card heading; none is "Financing information" | No card headed "Financing information" | Warranty step: **Extended warranty · Summary of products**. Client step: Client · Summary of products. Vehicle step: Vehicle · Summary of products. No heading contains "financ"; "Financing information" appears nowhere | ✅ | Screenshot `AP2559_009-step4-CheckoutWarrantyStepNoFinancingInfoCard_Nov23_pass.png`; values `AP2559_009-step4-values_Nov23.txt` |
| 5 | [Verification] If a "Financing" card is shown, record it; the warranty card's "Financing company" select is not that card | Record-only | No financing card. The Extended warranty card has "Warranty date start" 2026-11-23 and "Financing company*" = "Choose" (required) — noted, not judged (AP-2532 area). No lender values shown that nobody entered | ✅ | |

---

## AP2559_010 — Financed quote with GAP insurance — record the financing card ✅ PASS (record-and-accept)

**Executed:** 2026-11-24T02:03:28Z – 02:04:50Z

| # | Action | Expected | Actual | Result | Notes |
|---|---|---|---|:---:|---|
| 1 | [Pre-Condition] Build vehicle, client, quote (`010`), financing and Extended warranty | Quote page with VIN …559010, client, financing line, warranty row without contract | Vehicle 1490, quote 7052; "Financing saved" (AutoCapital Canada, 25,000.00$, 60, 6.9900%, 494.91$ Monthly); "Warranty saved" CA$1,500.00, no contract | ✅ | |
| 2 | [Pre-Condition] Gap Insurance "+" → TGGAP / English / No / 60 → Get Quote | Gap row shows a premium, no contract | Modal showed the collapsed line "Financing · 60 months · 25,000.00$ · AutoCapital Canada · 494.91$ Monthly" and the "Gap Insurance Quote" form. Get Quote → `/quote/7052/details`, flash "GAP insurance quote saved successfully"; Gap Insurance CA$3,094.00 (Gap BORROWER 60, tax 463.33$, total 3,557.33$), no contract number | ✅ | Screenshot `AP2559_010-step2-QuoteFinancingWarrantyGap_Nov23_pass.png` |
| 3 | Click header "Generate Contract"; record address; also `/quote/{id}/checkout?_locale=en`; no submit | Check-out page, no error / 5xx | Header link `/quote/7052/checkout` → 200, **Summary** step, H1 "Checkout quote #7052". `?_locale=en` → 200. `/checkout/vehicle`, `/checkout/client`, `/checkout/product/warranty` → 200. No GAP step exists in the wizard | ✅ | `AP2559_010-step3-network_Nov23.txt` |
| 4 | [Verification] Record every card heading; whether "Financing information" or "Financing" is shown | Record-and-accept (Q-013) | Summary: **Vehicle · Client · Financing · Summary of products**. A card headed **"Financing"** (H3) is shown; **no card headed "Financing information"**. Vehicle, Client and Warranty steps: no financing card | ✅ | |
| 5 | [Verification] Record the financing card's contents and compare with step 1 | Values match the saved financing; raw codes → AP-2538 | Card: "Financing" / "AutoCapital Canada - Financing (60 months)" / Type : Financing / Financed amount : 25,000.00$ / Residual : 0.00$ / Term : 60 / Interest rate : 6.9900% / Payment amount : 494.91$ Monthly. All values match; labels, no raw codes | ✅ | Screenshot `AP2559_010-step5-CheckoutSummaryFinancingCardGap_Nov23_pass.png` — the magenta outline around the Financing card is **QA-added** (CSS outline) to mark the recorded card; values `AP2559_010-step5-values_Nov23.txt` |

---

## Blocked Test Cases

| TC ID | Status | What blocked it | What must happen first |
|---|---|---|---|
| AP2559_001 | 🚫 BLOCKED | Q-015 (Blocking, Open) — AP-2559 Vehicle card with error box and edit modal vs AP-2567 Vehicle step page. Posted 2026-11-19 (comment 19597); no reply on 2026-11-23 | The AP-2559 author answers Q-015; the reviewer re-gates; then re-run |
| AP2559_002 | 🚫 BLOCKED | Q-015 (as above) | as above |
| AP2559_003 | 🚫 BLOCKED | Q-015 (as above) | as above |
| AP2559_004 | 🚫 BLOCKED | Q-015 (as above) | as above |
| AP2559_005 | 🚫 BLOCKED | Q-015 (as above) | as above |
| AP2559_006 | 🚫 BLOCKED | Q-015 (as above) | as above |
| AP2559_007 | 🚫 BLOCKED | Q-015 (as above) | as above |
| AP2559_011 | 🚫 BLOCKED | Q-015 (as above) — promoted at Gate B, BLOCKED at birth | as above |

None of these cases was opened in the browser; no observation was used to choose between the Stories.

---

## Environment Observations

- **Financing card on the check-out Summary (REQ-006 context):** on Dev the Summary step shows a card headed **"Financing"** (not "Financing information") on the GAP quote 7052, and no financing card at all on the financed quote 7050 without GAP / Creditor insurance. This agrees with today's AP-2551 finding that the financing card shows only with GAP / Creditor. The heading "Financing" vs the AC's "Financing information" is Q-012 (record-only) — reported, not failed.
- **Wizard entry differs by quote state:** `/quote/{id}/checkout` answered 200 with the Summary step when every step was complete (quotes 7050, 7052 — warranty Financing company pre-filled from the quote financing) and 302 to `/checkout/product/warranty` when the warranty step's required Financing company was empty (quote 7051, no financing). Consistent with the AP-2551 log of 2026-11-23.
- **Delivery date shown without being entered:** the quote page and the check-out Summary show "Delivery date: Nov 23, 2026" for vehicles 1488–1490, which this run never set (the build does not open the quote vehicle step). The application attaches today's date as the default delivery date. Recorded as an observation only; not judged by AP-2559.
- **Q-015 context (observation only, not judged):** the check-out Summary's Vehicle card has an "Edit" pencil that links to `/quote/{id}/checkout/vehicle` (a separate wizard step), not a modal. This is what Q-015 asks about; it was not used to choose a Story and decides nothing.
- No HTTP 5xx, no error page, no console error affecting the steps.
- Knowledge lookup: none needed beyond the case text and the AP-2551 helper recipes.

## Revisions

| Date | Change | Reason |
|---|---|---|
| 2026-11-24T02:12Z | Removed the naming of a draft delivery-date bug; the default delivery date is recorded as an observation only. Result field filled for the 8 BLOCKED cases in the test-case files | R3 round 1 minors F-1, F-2 (by reviewer) |
