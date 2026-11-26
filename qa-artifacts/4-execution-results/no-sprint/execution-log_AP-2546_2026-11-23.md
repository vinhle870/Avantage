# Execution Log — AP-2546: Standardize the Financing section when generating a contract

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, batch 2026-11-23 Wave 2 slot 9)
**Date:** 2026-11-23
**Environment:** Dev
**Base URL:** https://v2dev.garantieavantageplus.ca/ (dealer portal, dealer 1380 "Test QA staging"; account from the `env` source, Dev section — not written here)
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800
**Duration:** 2026-11-23T15:04Z → 2026-11-23T15:21Z
**Test cases:** qa-artifacts/3-test-cases/AP2546_TestCases_001-005.md, _006-010.md, _011-011.md (approved at R2 round 1, 2026-11-19T05:17:13Z; Gate B rule B3 — proposals #1–#7 not promoted)
**Ticket check:** AP-2546 read in Jira at 15:03Z (read-only): status QC, 0 comments, last updated 2026-11-18 — nothing new since design.
**Smoke check:** the `env-check` source is missing; the Dev login and the dealer dashboard loaded at 15:04Z and were used as the smoke check.
**Evidence folder:** `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/` (every file carries `Nov23`). Page and submit statuses for every case: `AP2546_PageAndSubmitResponses_Nov23_network.txt` in that folder.

| Metric | Value |
|---|:---:|
| Total test cases | 11 |
| Passed | 6 |
| Failed | 5 |
| Blocked | 0 |
| Skipped | 0 |
| **Pass rate** | **54.5% (6 of 11)** |

**Main finding.** On all four non-roadside Generate Contract pages (Extended warranty, Esthetic protection, GAP, Creditor) the "Financing information" card now shows a one-line resume of the quote's financing with every value correct, and its detail rows are collapsed on load — REQ-001 is met. But the control that opens the details is an **unlabelled chevron** (`fal fa-chevron-down`, accessible name and tooltip "Financing details"), not **"More"**, so AC 2 / REQ-002 fails on all four pages (AP2546_001–004). The revealed details carry the quote's values in plain words (no raw codes — AP-2538 not seen). On the Roadside page the quote's financing is shown twice: a collapsed resume card in the left column and the editable fields in "Program Summary". Those fields are pre-filled with the amount, the rate and the quote's lender, but **Purchase type defaults to CASH** on a financed quote, and **Purchase type, Financed amount and Interest rate can all be changed** — AP2546_008 fails on pre-fill and read-only (Gate C candidate **AP-2554**). The lender chosen on the roadside page is saved with the AutoShield contract (lenderId 469 = BMO) and the quote's own financing is not changed (AP2546_010).

**Today's AP-2504 run (draft BUG-005, `qa-artifacts/5-testing-report/comments/AP-2504_newbug-005_2026-11-23.md`, not filed).** It drafts the GAP and Creditor pages' "Financing information" card in the right column and opened by an unlabelled arrow instead of "More". What this run saw matches it: the GAP page (AP2546_003) and the Creditor page (AP2546_004) show the card first in the right column (x = 799 px) behind the same unlabelled chevron. The Extended warranty (AP2546_001) and Esthetic (AP2546_002) pages show the same card, the same column and the same chevron; the draft does not cover those two pages. The column is recorded only — AP-2546 does not say where the card goes. Nothing filed (draft mode).

**Batch rulings applied.**
- *Sibling Stories rank equally.* One AP-2546 check is contradicted by a sibling Story's acceptance criteria. AP-2546 says the roadside fields are "read-only except the “Financing company”". AP-2505 AC 3 says "vehicle client and financing values are pre-filled and financing is read-only", with no exception for the lender. So the **roadside "Financing company" editability check** in AP2546_008 step 4 is recorded and marked **BLOCKED (sibling AC conflict, AP-2505 AC 3) — for R3**. It is not judged. The build lets the company be changed. AP2546_010 changes the company only as test data for REQ-004; its judged points (lender kept, quote financing unchanged) do not depend on this conflict. The Purchase type / Financed amount / Interest rate read-only checks are consistent with both Stories, so they are judged.
- AP-2506 AC 2 (Esthetic) lists "Vehicle identification" and "Owner information" in the left column and "Program Summary" in the right, and names no financing card. This omission does not contradict AP-2546. AP-2546 names Esthetic Protection in its product list, and the per-product pages are judged by AP-2544/2545/2546. So AP2546_002 is judged under AP-2546. Recorded for R3.
- AP-2505 AC 2 places a "Financing information" card in the roadside page's left column. Dev shows one there, a collapsed resume. AP-2546's roadside exception ("use the current financing form") reads against a resume. Which field set the roadside page should show is Q-008 (Open, record-only), so the presence of both the resume card and the Program Summary fields is recorded, not judged.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2546_001 | Extended warranty page: collapsed financing summary opened by "More" | High | ❌ | 4 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_001-step5-WarrantyChevronNotMoreDetailsOpen_Nov23_fail.png` | Resume + collapse OK; control is an unlabelled chevron, not "More" |
| AP2546_002 | Esthetic protection page: collapsed financing summary opened by "More" | High | ❌ | 4 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_002-step5-EstheticChevronNotMoreDetailsOpen_Nov23_fail.png` | Section now present; unlabelled chevron, not "More" |
| AP2546_003 | GAP page: collapsed financing summary opened by "More" | High | ❌ | 4 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_003-step5-GapChevronNotMoreDetailsOpen_Nov23_fail.png` | Unlabelled chevron, not "More" — matches AP-2504 draft BUG-005 |
| AP2546_004 | Creditor page: collapsed financing summary opened by "More" | High | ❌ | 4 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_004-step5-CreditorChevronNotMoreDetailsOpen_Nov23_fail.png` | Unlabelled chevron, not "More" — matches AP-2504 draft BUG-005 |
| AP2546_005 | Warranty page on a quote with no financing | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_005-step4-WarrantyNoFinancingSectionNoValues_Nov23_pass.png` | No section, no invented value (Q-005 accepted) |
| AP2546_006 | Esthetic page: second click and refused submit keep the values | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_006-step5-EstheticRefusedSubmitFinancingValuesKept_Nov23_pass.png` | 2nd click hides; blank company refused (AP-2459 holds); values kept |
| AP2546_007 | Esthetic contract still generated; quote financing unchanged | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_007-step5-EstheticContractFinancingCardUnchanged_Nov23_pass.png` | PNA-0000000048, invoice #989; financing unchanged |
| AP2546_008 | Roadside page: financing pre-filled, only the company changeable | High | ❌ | 2 | 3 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_008-step4-RoadsideFinancingFieldsAcceptChanges_Nov23_fail.png` | Purchase type CASH; 3 fields editable (AP-2554); company check BLOCKED (AP-2505) |
| AP2546_009 | Roadside page with the company emptied | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_009-step5-QuoteRoadsideContract2833FinancingUnchanged_Nov23_pass.png` | Empty company accepted → contract 2833 (Q-011 recorded) |
| AP2546_010 | Roadside contract with another lender keeps it; quote financing unchanged | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_010-step5-ContractDetailsLenderId469Bmo_Nov23_pass.png` | Contract 2834 lenderId 469 = BMO; quote keeps Desjardins |
| AP2546_011 | Roadside page on a quote with no financing | Low | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_011-step4-RoadsideNoFinancingEmptyFieldsCash_Nov23_pass.png` | Empty fields, CASH, "Choose"; no invented value |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Step-by-Step Results

### AP2546_001 — Extended warranty contract page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Sign in; add vehicle Build V, VIN `2T1BURHE0NC546001`, 2023, 18000, 12000 km | Details page "Vehicle VIN:2T1BURHE0NC546001"; record id | URL = /vehicle/1415/details; heading = "Vehicle VIN:2T1BURHE0NC546001" | ✅ | Vehicle 1415 |
| 2 `[Pre-Condition]` | Build Q (`Fin2546-001`), price 22000; Build F (AutoCapital Canada); Build W | Vehicle row CA$22,000.00; Financing card 25,000 / 60 / 6.99 % / payment; warranty row with "⋯" | Quote 6977; vehicle row "CA$22,000.00"; Financing card "Financing 60 months · AutoCapital Canada · Type Financing · Financed amount 25,000.00$ · Residual 0.00$ · Term 60 · Interest rate 6.9900% · Payment amount 494.91$ Monthly"; Extended warranty row "CA$1,500.00" with a "⋯" button; program "Garantie de base AP — option 1" (100m/20000km, first program and first term) | ✅ | Payment recorded: 494.91 Monthly. Flash "Financing saved" |
| 3 | Row "⋯" → "Generate Contract"; look at the financing section as it loads | HTTP 200; "Financing information" shows a resume equal to the quote's financing; detail rows not visible | Menu items = Edit · Generate Contract (`/quote/6977/warranty/generate-contract`) · Delete. GET 200; H1 = "Extended Warranty Contract". H4 "Financing information" (right column, first card, x = 799 px); resume text = "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly" (company · amount · term · rate · payment + frequency); 10 detail rows present in a `.collapse` block, visible = false | ✅ | REQ-001 met. Resume parts and order recorded (Q-003). A first try clicked the page-header "Generate Contract" link by mistake and landed on `/quote/6977/checkout` — not under test (Q-001), nothing judged there |
| 4 | Find the control that opens the details and click it once | Details revealed; no error, no navigation | Control = icon-only button (`fal fa-chevron-down`) at the right end of the "Financing information" header, no visible text; `aria-label` = "Financing details", `title` = "Financing details". After one click: aria-expanded = true; 10 rows visible; URL unchanged | ✅ | The content opens |
| 5 `[Verification]` | Check the label and the revealed details | (1) Control labelled "More"; (2) details carry the quote's values; (3) resume still shown | (1) Visible label = none (chevron icon only); its accessible name = "Financing details". (2) Rows: Financing company = AutoCapital Canada · Creditor address = 200-11, Church Street Toronto Ontario M5E 1W1 · Net amount financed including RDPRM = CA$25,000.00 · Payment frequency = Monthly · Payment per period = CA$494.91 · Due type = No · Financing type = Financing · Loan term = 60 months · Residual value = CA$0.00 · Interest rate = 6.9900% (all 9 rows of image A2 plus "Payment per period"; plain words, no raw codes). (3) Resume still shown | ❌ | REQ-002 / AC 2: the control is not "More" (Q-004). Values all correct. AP-2538 not seen. A dealer has no visible "More" link to open the details |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_001-step3-WarrantyFinancingResumeCollapsed_Nov23_pass.png` — warranty page as loaded: "Financing information" in the right column with the one-line resume and the details closed
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_001-step5-WarrantyChevronNotMoreDetailsOpen_Nov23_fail.png` — the same card opened by the bare chevron (no "More" text) showing the 10 detail rows

### AP2546_002 — Esthetic protection contract page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle Build V, VIN `2T1BURHE0NC546002` | Heading "Vehicle VIN:2T1BURHE0NC546002" | URL = /vehicle/1416/details; heading = "Vehicle VIN:2T1BURHE0NC546002" | ✅ | Vehicle 1416 |
| 2 `[Pre-Condition]` | Build Q (`Fin2546-002`), Build F, Build E | Vehicle row CA$22,000.00; Financing card; Esthetic row with "⋯" | Quote 6978; vehicle row CA$22,000.00; Financing card AutoCapital Canada, 25,000.00$, 0.00$, 60, 6.9900%, 494.91$ Monthly; Esthetic protection row "Antirouille – Rust+Sound (combo) Cost: CA$80.00" with "⋯" (term "10 ans", option 20 — the first term and the first enabled option) | ✅ | Flash "Esthetic protection quote saved successfully" |
| 3 | Row "⋯" → "Generate Contract"; look at the section as it loads | HTTP 200; resume equal to the quote's financing; rows collapsed | Menu → `/quote/6978/permaplate-create-contract`; GET 200; H1 "Esthetic protection Contract". H4 "Financing information" (right column, first card); resume = "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly"; 10 detail rows visible = false | ✅ | The section is now on the Esthetic page (absent on 2026-11-15) |
| 4 | Click the control once | Details revealed | Control = icon-only chevron, aria-label/title "Financing details"; after click 10 rows visible; URL unchanged | ✅ | — |
| 5 `[Verification]` | Check the label and the details | "More"; the quote's values | Visible label = none (chevron); rows = AutoCapital Canada · 200-11, Church Street Toronto Ontario M5E 1W1 · CA$25,000.00 · Monthly · CA$494.91 · No · Financing · 60 months · CA$0.00 · 6.9900%; resume still shown | ❌ | REQ-002: not "More". Values correct. AP-2506 AC 2 names no financing card — recorded for R3, not a conflict (see summary) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_002-step3-EstheticFinancingResumeCollapsed_Nov23_pass.png` — Esthetic page as loaded, resume shown, details closed
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_002-step5-EstheticChevronNotMoreDetailsOpen_Nov23_fail.png` — details opened by the bare chevron, no "More" text

### AP2546_003 — GAP insurance contract page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle Build V, VIN `2T1BURHE0NC546003` | Heading shown | URL = /vehicle/1417/details; heading = "Vehicle VIN:2T1BURHE0NC546003" | ✅ | Vehicle 1417 |
| 2 `[Pre-Condition]` | Build Q (`Fin2546-003`), Build F, Build G (TGGAP, English, No, 60) | Financing card; GAP row with "⋯" | Quote 6979; Financing card AutoCapital Canada, 25,000.00$, 60, 6.9900%, 494.91$ Monthly; Gap Insurance row "CA$3,094.00" with "⋯" | ✅ | Flash "GAP insurance quote saved successfully" |
| 3 | Row "⋯" → "Generate Contract"; look at the section | HTTP 200; resume; rows collapsed | → `/quote/6979/insurance/create-contract/gap`; GET 200; H1 "GAP insurance"; H4 "Financing information" (right column, first card, x = 799 px); resume = "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly"; 10 rows visible = false | ✅ | The list is no longer open on load (it was on 2026-11-03) |
| 4 | Click the control once | Details revealed | Icon-only chevron (aria-label/title "Financing details"); 10 rows visible; URL unchanged | ✅ | — |
| 5 `[Verification]` | Check the label and the details | "More"; the quote's values | Visible label = none; rows = AutoCapital Canada · 200-11, Church Street Toronto Ontario M5E 1W1 · CA$25,000.00 · Monthly · CA$494.91 · No · Financing · 60 months · CA$0.00 · 6.9900% | ❌ | REQ-002: not "More". Same fault as AP-2504 draft BUG-005 (unlabelled arrow on the GAP page) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_003-step3-GapFinancingResumeCollapsed_Nov23_pass.png` — GAP page as loaded, resume shown, details closed
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_003-step5-GapChevronNotMoreDetailsOpen_Nov23_fail.png` — details opened by the bare chevron

### AP2546_004 — Creditor insurance contract page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle Build V, VIN `2T1BURHE0NC546004` | Heading shown | URL = /vehicle/1418/details; heading = "Vehicle VIN:2T1BURHE0NC546004" | ✅ | Vehicle 1418 |
| 2 `[Pre-Condition]` | Build Q (`Fin2546-004`), Build F, Build C (English, No, PM30, Decreasing, 60, Borrower) | Financing card; Creditors row with "⋯" | Quote 6980; Financing card AutoCapital Canada, 25,000.00$, 60, 6.9900%, 494.91$ Monthly; Creditors insurance row "CA$18.58 /m" with "⋯" | ✅ | Flash "Chubb insurance quote saved successfully" |
| 3 | Row "⋯" → "Generate Contract"; look at the section | HTTP 200; resume; rows collapsed | → `/quote/6980/insurance/create-contract`; GET 200; H1 "Creditor Insurance"; H4 "Financing information" (right column, first card); resume = "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly"; 10 rows visible = false | ✅ | — |
| 4 | Click the control once | Details revealed | Icon-only chevron (aria-label "Financing details"); 10 rows visible; URL unchanged | ✅ | — |
| 5 `[Verification]` | Check the label and the details | "More"; the quote's values | Visible label = none; rows identical to AP2546_003 (AutoCapital Canada … 6.9900%) | ❌ | REQ-002: not "More". Matches AP-2504 draft BUG-005 (creditor page) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_004-step3-CreditorFinancingResumeCollapsed_Nov23_pass.png` — Creditor page as loaded
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_004-step5-CreditorChevronNotMoreDetailsOpen_Nov23_fail.png` — details opened by the bare chevron

### AP2546_005 — Warranty page on a quote with no financing — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle Build V, VIN `2T1BURHE0NC546005` | Heading shown | URL = /vehicle/1419/details; heading = "Vehicle VIN:2T1BURHE0NC546005" | ✅ | Vehicle 1419 |
| 2 `[Pre-Condition]` | Build Q (`Fin2546-005`) and Build W, no financing | No saved financing; warranty row with "⋯" | Quote 6981; Financing card = "You have not added financing details yet · Add a financing"; Extended warranty row "CA$1,500.00" with "⋯" | ✅ | — |
| 3 | Row "⋯" → "Generate Contract" | HTTP 200, no error | → `/quote/6981/warranty/generate-contract`; GET 200; H1 "Extended Warranty Contract" | ✅ | — |
| 4 `[Verification]` | Look for a "Financing information" section | Record and accept; no invented value | Headings = Vehicle identification, Owner identification, Product Summary — **no "Financing information" section**; no amount, term, rate or payment anywhere on the page; Product Summary "Financing company" select = "Choose" | ✅ | Q-005 accepted: section absent, as on 2026-11-15 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_005-step4-WarrantyNoFinancingSectionNoValues_Nov23_pass.png` — right column holds only "Product Summary" (Financing company "Choose"), no financing card

### AP2546_006 — Esthetic page: second click and refused submit — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle Build V, VIN `2T1BURHE0NC546006` | Heading shown | URL = /vehicle/1420/details; heading = "Vehicle VIN:2T1BURHE0NC546006" | ✅ | Vehicle 1420 |
| 2 `[Pre-Condition]` | Build Q (`Fin2546-006`), Build F, Build E | Financing card; Esthetic row with "⋯" | Quote 6982; Financing card AutoCapital Canada, 25,000.00$, 60, 6.9900%, 494.91$ Monthly; Esthetic row CA$80.00 with "⋯" | ✅ | — |
| 3 | Open the page; click the reveal control twice | HTTP 200; first click reveals; second recorded; resume unchanged | GET 200. On load: details visible = false. Click 1: visible = true, aria-expanded = true. Click 2: visible = false, aria-expanded = false. Resume unchanged after each = "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly" | ✅ | Q-007 accepted: the second click hides the details again |
| 4 | Reopen the details; set Product Summary "Financing company" to "Choose"; click "Generate Contract" | Refused at the same address with "should not be blank" at the Product Summary field; nothing created | POST /quote/6982/permaplate-create-contract → 200, same address; "ERROR This value should not be blank." under the Product Summary "Financing company" (select = "Choose"); red count "1" on "Product Summary" and red count "1" on "Financing information"; quote row afterwards still offers "Edit · Generate Contract · Delete" (no contract, no invoice) | ✅ | AP-2459 regression holds. Executor note F-1 not needed (submit refused) |
| 5 `[Verification]` | Check the section on the returned page | Open/closed recorded; values kept | Section came back **collapsed** (opened again with one click). Resume and rows unchanged: AutoCapital Canada · CA$25,000.00 · Monthly · CA$494.91 · 60 months · CA$0.00 · 6.9900% | ✅ | Q-007 recorded. The red count on "Financing information" is there though the error sits in "Product Summary" — recorded (AP-2550 error count), not judged here |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_006-step5-EstheticRefusedSubmitFinancingValuesKept_Nov23_pass.png` — full page after the refused submit: financing details with the quote's values, the blank-company error in Product Summary, red counts on both right-column cards
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_006-step5-values_Nov23.txt` — the values read after the refused submit, with capture time

### AP2546_007 — Esthetic contract generated — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle Build V, VIN `2T1BURHE0NC546007` | Heading shown | URL = /vehicle/1421/details; heading = "Vehicle VIN:2T1BURHE0NC546007" | ✅ | Vehicle 1421 |
| 2 `[Pre-Condition]` | Build Q (`Fin2546-007`), Build F, Build E | Financing card; Esthetic row with "⋯" | Quote 6983; Financing card AutoCapital Canada, 25,000.00$, 0.00$, 60, 6.9900%, 494.91$ Monthly; Esthetic row CA$80.00 with "⋯" | ✅ | — |
| 3 | Open the page; click the reveal control once | HTTP 200; details revealed | GET 200; details visible = true after one click (chevron) | ✅ | Recorded; label judged in 002 |
| 4 | Product Summary "Financing company" = AutoCapital Canada; "Generate Contract" | Goes to `/quote/{id}/details`; flash and invoice recorded | Product Summary company was already pre-selected "AutoCapital Canada" (re-chosen). POST → 302 → /quote/6983/details; flashes "Esthetic protection contract generated successfully" and "Invoice #989 ($80) is created" | ✅ | — |
| 5 `[Verification]` | Check the Esthetic row and the Financing card | Contract shown, no "Generate Contract"; Financing card unchanged | Esthetic row = "PNA-0000000048" (link `/quote/6983/permaplate-contract`) + download icon, no "⋯" menu; Financing card = Financing 60 months · AutoCapital Canada · Type Financing · 25,000.00$ · Residual 0.00$ · Term 60 · 6.9900% · 494.91$ Monthly | ✅ | Showing the financing on the page wrote nothing back to the quote |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_007-step5-EstheticContractFinancingCardUnchanged_Nov23_pass.png` — quote page after generation: both flashes, PNA-0000000048 on the Esthetic row, unchanged Financing card
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_007-step5-values_Nov23.txt` — values read after the redirect

### AP2546_008 — Roadside page: financing pre-filled and read-only except the company — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle Build V, VIN `2T1BURHE0NC546008`, 2022, 15000 km | Heading shown | URL = /vehicle/1422/details; heading = "Vehicle VIN:2T1BURHE0NC546008" | ✅ | Vehicle 1422 |
| 2 `[Pre-Condition]` | Build Q (`Fin2546-008`), Build F roadside lender, Build R | Financing card with the chosen company; Roadside row with "⋯" | Quote 6984; lender chosen = "FÉDÉRATION DES CAISSES DESJARDINS DU QUÉBEC" (first of Desjardins / BMO / Banque Scotia listed); Financing card 25,000.00$, 60, 6.9900%, 494.91$ Monthly; roadside modal opened on the Make/Model step (Toyota, Corolla, Continue), tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", price 250 → row "CA$250.00" with "⋯" | ✅ | Flash "The Roadside protection coverage has been saved successfully" |
| 3 | Row "⋯" → "Generate Contract"; record every financing field before touching anything | HTTP 200; form fields pre-filled with the quote's values: Purchase type FINANCE, amount 25,000, rate 6.99; company pre-filled | GET 200; H1 "Road Side protection program". Field set (Q-008): **both** an H4 "Financing information" card in the left column (collapsed resume "FÉDÉRATION DES CAISSES DESJARDINS DU QUÉBEC · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly", chevron "Financing details", 10 read-only rows) **and** roadside fields in H3 "Program Summary": Purchase type = **CASH**; Financed amount = 25000.00; Interest rate = 6.9900; Financing company = "FÉDÉRATION DES CAISSES DESJARDINS DU QUÉBEC - 450 Boul. de Maisonneuve Ouest 4e etage" (roadside list value 466). No Date of birth, Province, Residual, frequency or term fields | ❌ | Purchase type CASH differs from the quote's Type "Financing" → REQ-003 pre-fill FAIL (Gate C: AP-2554). Amount, rate and company pre-filled correctly (Q-006 met). Field set recorded (Q-008) |
| 4 | Type `9` / pick another option in each financing field other than the company; change the company and set it back | Only the company accepts a change | Financed amount took the 9 → "25000.009"; Interest rate → "6.99009"; Purchase type changed to FINANCE through its drop-down; all three disabled = false, readonly = false. Financing company: changed to "BMO - 2 Place Laval, suite 270", then back to the Desjardins entry (both accepted). Company label has no `*` and `required` = false | ❌ | REQ-003 read-only FAIL on 3 fields (Gate C: AP-2554). **Company editability: 🚫 BLOCKED — sibling AC conflict, AP-2505 AC 3 "financing is read-only" vs AP-2546 "except the Financing company"; recorded, for R3.** Required marker recorded only (Q-011: not required) |
| 5 `[Verification]` | Check the financing fields after step 4 | Every field still shows its step 3 value; company back to the pre-filled one | Purchase type = FINANCE, Financed amount = 25000.009, Interest rate = 6.99009 (changed by step 4); Financing company = Desjardins entry (restored). Fields are drawn as ordinary enabled inputs and selects (not disabled, not plain text) | ❌ | Same root cause as step 4. Nothing was submitted; the page was left without saving |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_008-step3-RoadsidePurchaseTypeCashOnFinancedQuote_Nov23_fail.png` — roadside page as loaded (full page): Program Summary with Purchase type CASH, 25000.00, 6.9900, Desjardins; left-column "Financing information" resume
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_008-step4-RoadsideFinancingFieldsAcceptChanges_Nov23_fail.png` — Purchase type FINANCE, Financed amount 25000.009 and Interest rate 6.99009 after typing
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_008-step5-RoadsideFieldsChangedCompanyRestored_Nov23_fail.png` — final state: the three changed values kept, company set back to Desjardins
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP-2546_Q-008_highlighted.png` — Q-008: the two field sets outlined in red (Program Summary financing fields, left "Financing information" resume) — copy of the step 3 image, boxes drawn offline
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP-2546_Q-011_highlighted.png` — Q-011: the roadside "Financing company" row (no required marker) outlined in red — copy of the step 3 image

### AP2546_009 — Roadside page with the company emptied — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle Build V, VIN `2T1BURHE0NC546009`, 2022, 15000 km | Heading shown | URL = /vehicle/1423/details; heading = "Vehicle VIN:2T1BURHE0NC546009" | ✅ | Vehicle 1423 |
| 2 `[Pre-Condition]` | Build Q (`Fin2546-009`), Build F roadside lender, Build R | Financing card with the company; Roadside row with "⋯" | Quote 6985; lender "FÉDÉRATION DES CAISSES DESJARDINS DU QUÉBEC"; 25,000.00$ / 60 / 6.9900% / 494.91$ Monthly; roadside row CA$250.00 with "⋯" (same tier as 008) | ✅ | — |
| 3 | Open the page; Stock `STK2546009`, Home phone `514-555-0546`, In service date `2022-06-01`; company → empty choice | HTTP 200; company takes the empty choice | GET 200; pre-filled Home phone was "5145550546" (no dashes) → typed "514-555-0546"; company list offers "Choose" → selected (value empty) | ✅ | — |
| 4 | Click "Generate Contract" | Record the outcome (Q-011); no 5xx; no lost value | POST → **302** → /quote/6985/details after about 10 s; flash "The Roadside protection coverage has been saved successfully"; **AutoShield contract 2833** (App Number RHTWQ-2833) created with no company | ✅ | Q-011 recorded: an empty roadside Financing company is accepted |
| 5 `[Verification]` | Quote page Roadside row and Financing card; open the contract | Financing card keeps Build F incl. its company; row state and lender recorded | Roadside row = "Contract #2833" + download icon. Financing card = FÉDÉRATION DES CAISSES DESJARDINS DU QUÉBEC · Financing · 25,000.00$ · 0.00$ · 60 · 6.9900% · 494.91$ Monthly. Contract page `/quote/6985/auto-shield-contract/2833` (200): Status OPEN_SUBMITTED; Vehicle purchaseType = CASH; financedAmount = 25000; interestRate = 6.99; lenderId = (empty); lender = (empty); PDF in the `autoshieldcontarinertest` storage (test service) | ✅ | REQ-004 holds. The contract went out as CASH with no lender — same fault as 008 step 3, not re-judged here |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_009-step5-QuoteRoadsideContract2833FinancingUnchanged_Nov23_pass.png` — quote page (full page): "Contract #2833" on the Roadside row and the unchanged Financing card
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_009-step5-ContractDetailsLenderEmptyPurchaseCash_Nov23_pass.png` — contract 2833 field list: purchaseType CASH, lenderId and lender empty
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_009-step5-values_Nov23.txt` — values read from both pages

### AP2546_010 — Roadside contract with another lender — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle Build V, VIN `2T1BURHE0NC546010`, 2022, 15000 km | Heading shown | URL = /vehicle/1424/details; heading = "Vehicle VIN:2T1BURHE0NC546010" | ✅ | Vehicle 1424 |
| 2 `[Pre-Condition]` | Build Q (`Fin2546-010`), Build F roadside lender, Build R | Financing card with the company; Roadside row with "⋯" | Quote 6986; lender "FÉDÉRATION DES CAISSES DESJARDINS DU QUÉBEC"; 25,000.00$ / 60 / 6.9900% / 494.91$ Monthly; roadside row CA$250.00 with "⋯" | ✅ | — |
| 3 | Open the page; record the pre-filled company; choose BMO; Stock `STK2546010`, phone `514-555-0546`, In service date `2022-06-01`; "Generate Contract" | `/quote/{id}/details` with the success message; "Contract #N" | Pre-filled company = Desjardins entry (466); chosen = "BMO - 2 Place Laval, suite 270" (469); Purchase type left at its pre-filled CASH. POST → 302 → /quote/6986/details after about 10 s; flash "The Roadside protection coverage has been saved successfully"; row "Contract #2834" | ✅ | AutoShield contract 2834, App Number RHTWQ-2834 |
| 4 | Click "Contract #2834" | Details page, HTTP 200; lender recorded; check for production | GET `/quote/6986/auto-shield-contract/2834` → 200; Status OPEN_SUBMITTED; PDF in `autoshieldcontarinertest` (test storage) — no sign of the production service | ✅ | Remaining roadside cases not stopped |
| 5 `[Verification]` | Contract details and quote Financing card | (1) Lender shown = the company chosen; (2) quote financing unchanged with its own company | (1) Vehicle lenderId = **469** (= option value of "BMO - 2 Place Laval, suite 270" on the roadside page); Vehicle lender (name) = empty; purchaseType = CASH; financedAmount 25000; interestRate 6.99. (2) Financing card = FÉDÉRATION DES CAISSES DESJARDINS DU QUÉBEC · Financing · 25,000.00$ · 0.00$ · 60 · 6.9900% · 494.91$ Monthly | ✅ | REQ-004 met: the lender chosen on the roadside page is saved with the contract (by id) and not written onto the quote. The lender name field is empty — recorded (Q-009) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_010-step5-QuoteFinancingKeepsDesjardinsContract2834_Nov23_pass.png` — quote page (full page): "Contract #2834" and the Financing card still on Desjardins
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_010-step5-ContractDetailsLenderId469Bmo_Nov23_pass.png` — contract 2834 field list: lenderId 469, lender name empty, purchaseType CASH
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_010-step5-values_Nov23.txt` — values read before and after the submit
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP-2546_Q-009_highlighted.png` — Q-009: the contract page's lenderId / lender lines outlined in red (copy of the step 5 image, box drawn offline)

### AP2546_011 — Roadside page on a quote with no financing — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle Build V, VIN `2T1BURHE0NC546011`, 2022, 15000 km | Heading shown | URL = /vehicle/1425/details; heading = "Vehicle VIN:2T1BURHE0NC546011" | ✅ | Vehicle 1425 |
| 2 `[Pre-Condition]` | Build Q (`Fin2546-011`) and Build R, no financing | No saved financing; Roadside row with "⋯" | Quote 6987; Financing card = "You have not added financing details yet · Add a financing"; roadside row CA$250.00 with "⋯" | ✅ | — |
| 3 | Row "⋯" → "Generate Contract" | HTTP 200 | GET `/quote/6987/road-side-protection-create-contract` → 200; H1 "Road Side protection program" | ✅ | — |
| 4 `[Verification]` | Check every financing field and whether it can be changed | Record; no invented value | Program Summary: Purchase type = CASH, Financed amount = "" (empty), Interest rate = "" (empty), Financing company = "Choose" — all enabled. No financing card; only a bare legend "Financing information" (class `col-form-label required`, no fields) at the bottom left. "Generate Contract" button enabled | ✅ | Nothing invented. CASH / "Choose" recorded, not judged |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_011-step4-RoadsideNoFinancingEmptyFieldsCash_Nov23_pass.png` — full page: empty amount and rate, CASH, "Choose", bare "Financing information" legend at the bottom left

---

## Blocked / Skipped Test Cases

No whole case is blocked or skipped. One check inside a failed case is blocked:

| TC ID | Status | Reason |
|---|:---:|---|
| AP2546_008 step 4 (company editability only) | 🚫 | Sibling AC conflict: AP-2505 AC 3 "financing is read-only" vs AP-2546 "read-only except the “Financing company”". Recorded (the build lets the company be changed); left for R3 per the batch ruling. The case is FAIL on its other checks. *Added 2026-11-23 after R3 round 1:* now BLOCKED by the new Blocking question **Q-012** |

---

## Records created on Dev (all kept; nothing voided, cancelled or deleted)

| Case | Vehicle | VIN | Quote | Client inbox | Financing | Product | Contract / invoice |
|---|---|---|---|---|---|---|---|
| AP2546_001 | 1415 | 2T1BURHE0NC546001 | 6977 | client.stage.2546001@yopmail.com | AutoCapital Canada | Extended warranty (CA$1,500) | — |
| AP2546_002 | 1416 | 2T1BURHE0NC546002 | 6978 | client.stage.2546002@yopmail.com | AutoCapital Canada | Esthetic protection (CA$80) | — |
| AP2546_003 | 1417 | 2T1BURHE0NC546003 | 6979 | client.stage.2546003@yopmail.com | AutoCapital Canada | Gap Insurance quote (CA$3,094) | — |
| AP2546_004 | 1418 | 2T1BURHE0NC546004 | 6980 | client.stage.2546004@yopmail.com | AutoCapital Canada | Creditors insurance quote (CA$18.58/m) | — |
| AP2546_005 | 1419 | 2T1BURHE0NC546005 | 6981 | client.stage.2546005@yopmail.com | none | Extended warranty (CA$1,500) | — |
| AP2546_006 | 1420 | 2T1BURHE0NC546006 | 6982 | client.stage.2546006@yopmail.com | AutoCapital Canada | Esthetic protection (CA$80) | — (submit refused) |
| AP2546_007 | 1421 | 2T1BURHE0NC546007 | 6983 | client.stage.2546007@yopmail.com | AutoCapital Canada | Esthetic protection (CA$80) | **PNA-0000000048**, invoice **#989** ($80) |
| AP2546_008 | 1422 | 2T1BURHE0NC546008 | 6984 | client.stage.2546008@yopmail.com | Desjardins | Roadside (CA$250) | — |
| AP2546_009 | 1423 | 2T1BURHE0NC546009 | 6985 | client.stage.2546009@yopmail.com | Desjardins | Roadside (CA$250) | AutoShield **2833** (RHTWQ-2833, OPEN_SUBMITTED, stock STK2546009, no lender) |
| AP2546_010 | 1424 | 2T1BURHE0NC546010 | 6986 | client.stage.2546010@yopmail.com | Desjardins | Roadside (CA$250) | AutoShield **2834** (RHTWQ-2834, OPEN_SUBMITTED, stock STK2546010, lenderId 469 BMO) |
| AP2546_011 | 1425 | 2T1BURHE0NC546011 | 6987 | client.stage.2546011@yopmail.com | none | Roadside (CA$250) | — |

Client names: first name "Financing", last name `Fin2546-NNN`. Home phone saved as `514-555-0546` on the clients of 6985 and 6986 (roadside submit writes the dashed phone back). No mail sent. The `cleanup` source is missing, so nothing was removed.

---

## Environment Observations

- Every page answered in time; no HTTP 5xx, no timeout, no login loss. Roadside submits took about 10 s.
- AutoShield: both roadside contracts' PDFs sit in the `autoshieldcontarinertest` storage container. Nothing points to the production service (AP-2543 Q-001).
- The warranty page shows the pink note "The delivery date has passed the acceptable timeframe…" on quotes created today (known, AP-2494 s4 note).
- The page-header "Generate Contract" link (to `/quote/{id}/checkout`) was opened once by mistake on quote 6977. It is out of scope (Q-001), so nothing on it was recorded or judged.
- The roadside "+" modal on a new 2022 Corolla opened on the Make/Model step (Toyota on the native select, Corolla, Continue), as in the AP-2544 note.
- Knowledge lookup: none needed — every point met in this run was covered by the cases.
- Execution Context vs sources: no disagreement found.
