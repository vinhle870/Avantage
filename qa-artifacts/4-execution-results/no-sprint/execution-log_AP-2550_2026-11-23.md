# Execution Log — AP-2550 "Update the checkout ux"

**Environment: Dev** (v2dev — dealer portal from the `env` source's "Dev Environment" section; registry `execution_env` = Dev)

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, batch 2026-11-23, Wave 2 slot 10, plan P11 resume — first execution)
**Date:** 2026-11-23
**Base URL:** https://v2dev.garantieavantageplus.ca (dealer account "Test QA staging", dealer 1380 — credentials read from the `env` source, never written here)
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800, `?_locale=en`
**Duration:** 2026-11-23T15:33:54Z → 2026-11-23T15:55:08Z
**Test cases:** `qa-artifacts/3-test-cases/AP2550_TestCases_001-005.md`, `AP2550_TestCases_006-010.md`, `AP2550_TestCases_011-014.md` (Gate B: rule B3 by reviewer — R2 round 2 APPROVE; execute 001–014, proposals #1–#7 not promoted)
**Health check:** login page answered, sign-in reached the dashboard at 15:34Z — environment up.
**Jira read (read-only, 15:3xZ):** AP-2550 status QC, 0 comments, 0 links — nothing new since design. No Jira write was made (draft mode).

| Metric | Value |
|---|:---:|
| Total test cases | 14 |
| Passed | 13 |
| Failed | 1 |
| Blocked | 0 |
| Skipped | 0 |
| **Pass rate** | **92.9% (13 of 14; 0 SKIPPED)** |

### Rulings applied in this run

- **R2 round 1 ruling (batch 2026-11-19):** the changed VIN is judged only on `/vehicle/{vehicleId}/details`; the quote page's vehicle-row VIN is recorded. Applied in AP2550_006–010 and _012.
- **R1 ruling (AP-2550 Q-015 — delivery-date placement, AP-2503 vs AP-2544):** the Extended Warranty "Delivery date" is recorded only. Dev shows it in the vehicle card (read-only text), not in the summary. Recorded in AP2550_001 and the Q-015 highlight.
- **Batch ruling "Q-015" of 2026-11-23 (card headings across sibling Stories):** no AP-2550 check judges a card heading — every summary heading is recorded word for word and a case fails only if no right-hand summary section exists. So no check is BLOCKED by it. The headings seen are recorded below for R3. **Naming clash:** the batch's "Q-015" (card headings) is a different question from AP-2550's own Q-015 (Extended Warranty delivery-date placement). AP-2550's Q-013 already covers the "Product summary" contradiction; both are cited where a heading is recorded.
- **Sibling Stories rank equally:** no step in this run needed a choice between sibling ACs; the contradictions seen are listed for R3 under *Environment Observations*.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2550_001 | Extended warranty page: summary fields; empty VIN refused, shown, counted | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_001-step5-VinErrorShownCount1_Nov23_pass.png` | Hidden VIN opened itself with its error; vehicle card count 1 |
| AP2550_002 | Esthetic page: summary fields; empty VIN refused, shown, counted | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_002-step5-VinErrorShownCount1_Nov23_pass.png` | All five AP-2506 fields in "Product Summary"; count 1 |
| AP2550_003 | GAP page: summary exists; empty VIN refused, shown, counted | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_003-step5-VinErrorShownCount1_Nov23_pass.png` | "Program Summary" present; VIN now hidden on GAP too; count 1 |
| AP2550_004 | Creditor page: summary exists; empty VIN refused, shown, counted | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_004-step5-VinErrorShownCount1_Nov23_pass.png` | "Program Summary" present; count 1 |
| AP2550_005 | Roadside page: purchase/delivery dates in summary; empty VIN refused | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_005-step5-VinErrorShownCount1_Nov23_pass.png` | Both date inputs in "Program Summary"; no AutoShield contract made |
| AP2550_006 | Warranty contract saves corrected VIN and owner | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_006-step5-VehicleDetailsNewVin_Nov23_pass.png` | APOP01-863, invoice #990; vehicle 1432 now …550906 |
| AP2550_007 | Esthetic contract saves corrected VIN and owner | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_007-step5-VehicleDetailsNewVin_Nov23_pass.png` | PNA-0000000049, invoice #991; vehicle 1433 now …550907 |
| AP2550_008 | GAP contract saves VIN and owner; co-owner editable | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_008-step5-QuotePageClientVinCoapp_Nov23_pass.png` | AVPG000093; co-owner pre-filled and edited |
| AP2550_009 | Creditor contract saves VIN and owner; co-owner editable | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_009-step5-QuotePageClientVinCoapp_Nov23_pass.png` | AVP000200; co-owner pre-filled and edited |
| AP2550_010 | Roadside contract saves corrected VIN and owner | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_010-step4-AutoShieldContract2836_Nov23_pass.png` | AutoShield #2836 / RHTWQ-2836 carries the new VIN |
| AP2550_011 | Errors in three cards: each card's own count; hidden VIN opens | High | ❌ | 3 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_011-step4-FinancingCardCount1NoError_Nov23_fail.png` | Collapsed Financing information card shows "1" with no error — 5 counted for 4 messages |
| AP2550_012 | Corrected VIN kept through a refused submit, saved on next | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_012-step3-VinKeptAfterOpening_Nov23_pass.png` | VIN …550912 kept; APOP01-864, invoice #992 |
| AP2550_013 | Contract page addresses after the contract exists (recorded) | Low | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step2-Quote6994WarrantyPageOpens_Nov23_pass.png` | No 5xx; warranty page still opens editable (Q-010, R3) |
| AP2550_014 | GAP owner + co-owner field emptied: one count per card | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_014-step4-OwnerCoownerCounts_Nov23_pass.png` | Owner card 1, co-owner card 1 |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Test data built on Dev (all reserved for AP-2550 — do not reuse for another ticket)

| Case | Vehicle id (VIN at creation → now) | Quote | Client (inbox) | Financing / co-applicant | Product | Contract / invoice |
|---|---|---|---|---|---|---|
| 001 | 1427 (`2T1BURHE0NC550001`, unchanged) | 6989 | Check Ux2550-001 (`client.stage.2550001@yopmail.com`) | — | Warranty "Garantie de base AP — option 1" (100m/20000km), CA$1,500 | none (refused) |
| 002 | 1428 (`…550002`) | 6990 | Check Ux2550-002 | — | Esthetic "10 ans" + "Antirouille – Rust+Sound (combo)" CA$80 | none |
| 003 | 1429 (`…550003`) | 6991 | Check Ux2550-003 | AutoCapital Canada 25,000/60/6.99 | GAP TGGAP 60 → CA$3,094.00 | none |
| 004 | 1430 (`…550004`) | 6992 | Check Ux2550-004 | AutoCapital Canada | Creditor PM30 Life Decreasing 60 Borrower → CA$18.58/m | none |
| 005 | 1431 (`…550005`, 2022/15000 km) | 6993 | Check Ux2550-005 | — | Roadside "Protection Hasards PNEU + ROUE" Standard 12 m, CA$250 | none |
| 006 | 1432 (`…550006` → **`2T1BURHE0NC550906`**) | 6994 | Ux2550-006 → **Ux2550-006-Edit**, City **Laval** | — | Warranty (as 001) | **APOP01-863**, invoice **#990** ($456.00) |
| 007 | 1433 (`…550007` → **`…550907`**) | 6995 | → **Ux2550-007-Edit**, **Laval** | — | Esthetic (as 002) | **PNA-0000000049**, invoice **#991** ($80) |
| 008 | 1434 (`…550008` → **`…550908`**) | 6996 | → **Ux2550-008-Edit**, **Laval** | AutoCapital Canada; co-applicant Coowner Coapp2550-008 → **Coapp2550-008-Edit** | GAP | **AVPG000093** |
| 009 | 1435 (`…550009` → **`…550909`**) | 6997 | → **Ux2550-009-Edit**, **Laval** | AutoCapital Canada; Coowner Coapp2550-009 → **Coapp2550-009-Edit** | Creditor | **AVP000200** |
| 010 | 1436 (`…550010` → **`…550910`**, 2022/15000 km) | 6998 | → **Ux2550-010-Edit**, **Laval** | — | Roadside (stock `STK2550010`, In service 2022-06-01) | AutoShield **#2836** (App **RHTWQ-2836**, OPEN_SUBMITTED, never void) |
| 011 | 1437 (`…550011`) | 6999 | Check Ux2550-011 | AutoCapital Canada | Warranty | none (refused) |
| 012 | 1438 (`…550012` → **`…550912`**) | 7000 | → **Ux2550-012-Edit** (City Montréal) | — | Warranty | **APOP01-864**, invoice **#992** ($456.00) |
| 013 | — (reads 6994–6998) | — | — | — | — | none created |
| 014 | 1439 (`…550014`) | 7001 | Check Ux2550-014 | AutoCapital Canada; Coowner Coapp2550-014 | GAP | none (refused) |

Common values: vehicle Condition default "new"; quote delivery date pre-filled 2026-11-23 (kept); quote price CA$22,000; Build Q address 300 Rue Test, Montréal, Québec, H2X 1Y4. The financing company "first listed" was AutoCapital Canada (id 39). No mail was sent. No record was voided, cancelled or deleted. The `cleanup` source is missing — nothing was removed.

---

## Step-by-Step Results

### AP2550_001 — Extended warranty contract page: contract fields in the summary; an empty VIN is refused, shown and counted — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Sign in; add vehicle (Build V, VIN `2T1BURHE0NC550001`) | Details page "Vehicle VIN:2T1BURHE0NC550001" | URL = /vehicle/1427/details; H1 = "Vehicle VIN:2T1BURHE0NC550001" | ✅ | Vehicle id 1427 |
| 2 `[Pre-Condition]` | Build Q + Build W | Vehicle row CA$22,000.00; Extended warranty row with "⋯" | Quote 6989: vehicle row "Toyota Corolla 2023 · Delivery date: Nov 23, 2026 · CA$22,000.00"; Extended warranty row CA$1,500.00 with "⋯" (details: Program AP, 100m/20000km, Cost CA$456.00) | ✅ | Program "Garantie de base AP — option 1" |
| 3 | "⋯" → Generate Contract; record VIN visibility; read summary | HTTP 200 at /warranty/generate-contract; start date input and sale price in the summary | Menu = Edit · Generate Contract · Delete; GET 200 /quote/6989/warranty/generate-contract; VIN input `warranty_finalize[vehicleVIN]` visible = false (behind the "Vehicle details" chevron of "Vehicle identification"); right section H3 = **"Product Summary"**: Program Term "Garantie de base AP — option 1", Program "AP", Term "100m/20000km", **Start Date input = 2026-11-23**, End date 2035-03-23, Financing company select = "Choose", **Sale Price CA$1,500.00**, Cost CA$456.00, Commission CA$1,044.00; Delivery date 2026-11-23 is read-only text inside the vehicle card (Q-015 recorded) | ✅ | Heading recorded (Q-008 / Q-013 / batch Q-015); alert on open: "The delivery date has passed the acceptable timeframe…" |
| 4 | Expand, clear VIN, Financing company "Avantage Plus Testing", collapse, Generate Contract | Same address, no 5xx; VIN error; other values kept | POST 200, URL unchanged /quote/6989/warranty/generate-contract; under VIN "ERROR This value should not be blank."; Financing company still "Avantage Plus Testing", Start Date still 2026-11-23, owner Last name still "Ux2550-001" | ✅ | Q-005 wording recorded |
| 5 `[Verification]` | Without clicking, check the page; open the quote page | REQ-004 hidden VIN shown; REQ-003 count = errors; quote row unchanged | Vehicle card came back expanded (`collapse show`), VIN input visible = true and empty with its error, before any click; red badge "1" next to "Vehicle identification"; "Owner identification" and "Product Summary" show no badge (Q-006: nothing on error-free cards); quote 6989 Extended warranty row still has its "⋯" menu, no contract number, no "Invoice #N" flash | ✅ | REQ-001, REQ-003, REQ-004, REQ-005 met |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_001-step3-WarrantyPageSummaryVinHidden_Nov23_pass.png` — warranty page on open: vehicle card collapsed, "Product Summary" with Start Date input and Sale Price
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_001-step5-VinErrorShownCount1_Nov23_pass.png` — refused page: vehicle card opened by itself, empty VIN with "This value should not be blank.", red "1" on the card
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_001-step5-QuoteRowNoContract_Nov23_pass.png` — quote 6989: Extended warranty row still with "⋯", no contract

### AP2550_002 — Esthetic protection contract page: contract fields in the summary; an empty VIN is refused, shown and counted — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `2T1BURHE0NC550002` | Heading shows the VIN | URL = /vehicle/1428/details; H1 = "Vehicle VIN:2T1BURHE0NC550002" | ✅ | Vehicle 1428 |
| 2 `[Pre-Condition]` | Build Q + Build E | Esthetic row with "⋯" | Quote 6990: vehicle row CA$22,000.00; Esthetic row "Antirouille – Rust+Sound (combo) … CA$80.00" with "⋯" | ✅ | Term "10 ans"; option id 20 |
| 3 | "⋯" → Generate Contract; record VIN; read summary | HTTP 200; Program Term, Start Date, End date, Selected protection products, Total in the summary | GET 200 /quote/6990/permaplate-create-contract; H1 "Esthetic protection Contract"; VIN `permaplate_contract[vehicleVIN]` visible = false (behind "Vehicle details"); H3 **"Product Summary"**: Program Term "10 ans", Start Date "2026-11-23", End date "2036-11-23", Financing company select "Choose", Selected protection products "Antirouille – Rust+Sound (combo)", Total "CA$80.00"; none of the five appears in another card; owner card H4 "Owner identification" | ✅ | All five AP-2506 fields present; heading recorded (Q-008/Q-013) |
| 4 | Expand, clear VIN, Financing company "AutoCapital Canada", collapse, submit | Same address; VIN error | POST 200, same address; "This value should not be blank." under VIN; Financing company still "AutoCapital Canada" | ✅ | — |
| 5 `[Verification]` | Check without clicking; open quote page | Hidden VIN shown; count = errors; row unchanged | Vehicle card expanded on return, VIN empty with error, visible before any click; red "1" on "Vehicle identification"; no badge on owner card or "Product Summary"; vehicle card price CA$22,000.00 (AP-2556 not seen); quote 6990 Esthetic row still "⋯", no PNA number, no invoice flash | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_002-step3-EstheticPageSummaryVinHidden_Nov23_pass.png` — Esthetic page on open with "Product Summary" fields
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_002-step5-VinErrorShownCount1_Nov23_pass.png` — refused page: VIN error inside the opened vehicle card, red "1"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_002-step5-QuoteRowNoContract_Nov23_pass.png` — quote 6990 Esthetic row without contract

### AP2550_003 — GAP insurance contract page: a summary section exists; an empty VIN is refused, shown and counted — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `…550003` | Heading shows the VIN | /vehicle/1429/details; H1 "Vehicle VIN:2T1BURHE0NC550003" | ✅ | — |
| 2 `[Pre-Condition]` | Build Q + F + G | Financing and Gap row with "⋯" | Quote 6991: financing AutoCapital Canada 25,000/60/6.99 Monthly; Gap Insurance row CA$3,094.00 with "⋯" | ✅ | — |
| 3 | "⋯" → Generate Contract; record VIN; read summary | HTTP 200; a right summary section exists | GET 200 /quote/6991/insurance/create-contract/gap; H1 "GAP insurance"; VIN `insurance_chubb_contract[vehicleVIN]` visible = false (behind "Vehicle details" — no longer a plain input as on 2026-11-03); cards: Vehicle identification, Owner identification, Financing information (right), H3 **"Program Summary"**: Form AVPG, Rate table TGGAP, Language English, Tax exempt No, table Gap · BORROWER · 60 · 3,094.00$ · tax 463.33$ · 3,557.33$; no inputs in the summary | ✅ | Content recorded (Q-007); heading recorded |
| 4 | Expand, clear VIN, collapse, submit | Same address; no "created successfully"; VIN error | POST 200, same address; "This value should not be blank." under VIN; no success flash | ✅ | — |
| 5 `[Verification]` | Check without clicking; open quote | Hidden VIN shown; count = errors; no AVPG | Vehicle card expanded on return with VIN error, before any click; red "1" on "Vehicle identification"; no badge on Owner identification, Financing information, Program Summary; quote 6991 Gap row still "⋯", no `AVPG…` anywhere on the page | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_003-step3-GapPageProgramSummaryVinHidden_Nov23_pass.png` — GAP page on open, "Program Summary"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_003-step5-VinErrorShownCount1_Nov23_pass.png` — refused page: VIN error, red "1" on the vehicle card
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_003-step5-QuoteRowNoContract_Nov23_pass.png` — quote 6991 without GAP contract

### AP2550_004 — Creditor insurance contract page: a summary section exists; an empty VIN is refused, shown and counted — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `…550004` | Heading shows the VIN | /vehicle/1430/details; H1 "Vehicle VIN:2T1BURHE0NC550004" | ✅ | — |
| 2 `[Pre-Condition]` | Build Q + F + C | Creditors row with "⋯" | Quote 6992: financing AutoCapital Canada; Creditors insurance row "CA$18.58 /m" with "⋯" | ✅ | — |
| 3 | "⋯" → Generate Contract; record VIN; read summary | HTTP 200; summary exists | GET 200 /quote/6992/insurance/create-contract; H1 "Creditor Insurance"; VIN hidden behind "Vehicle details"; H3 **"Program Summary"**: Form GC6201MQ, Rate table PM30, Language English, Tax exempt No, Life Decreasing · BORROWER · 60 · 18.58$ · 1.67$ · 20.25$, Equivalent Single Premium 891.31$, Commission (30%) 267.39$ | ✅ | Content recorded (Q-007) |
| 4 | Expand, clear VIN, collapse, submit | Same address; VIN error | POST 200, same address; "This value should not be blank." under VIN; no success flash | ✅ | — |
| 5 `[Verification]` | Check without clicking; open quote | Hidden VIN shown; count = errors; no AVP | Vehicle card expanded with error before any click; red "1" on vehicle card only; quote 6992 Creditors row still "⋯", no `AVP0…` | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_004-step3-CreditorPageProgramSummaryVinHidden_Nov23_pass.png` — Creditor page on open
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_004-step5-VinErrorShownCount1_Nov23_pass.png` — refused page with VIN error and red "1"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_004-step5-QuoteRowNoContract_Nov23_pass.png` — quote 6992 without creditor contract

### AP2550_005 — Roadside contract page: purchase and delivery dates in the summary; an empty VIN is refused, shown and counted — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `…550005` (2022, 15000 km) | Heading shows the VIN | /vehicle/1431/details; H1 "Vehicle VIN:2T1BURHE0NC550005" | ✅ | — |
| 2 `[Pre-Condition]` | Build Q + R | Roadside row with "⋯" | Quote 6993: modal opened on the VIN/Make/Model step; Toyota / Corolla / Continue; 5 tiers listed; first "Protection Hasards PNEU + ROUE · Standard · 12 months · 200$" (194-883), sale 250 → row CA$250.00 with "⋯" | ✅ | — |
| 3 | "⋯" → Generate Contract; record VIN; read summary | HTTP 200; Purchase date and Delivery date inputs in the summary | GET 200 /quote/6993/road-side-protection-create-contract; H1 "Road Side protection program"; left H4 "Owner information"; right H4 "Vehicle identification" (VIN hidden behind "Vehicle details"), then H3 **"Program Summary"**: Road Side Protection Option, **Delivery date input = 2026-11-23**, **Purchase date input = 2026-11-23**, Policy Sale price 250.00, Purchase type CASH, Financed amount, Interest rate, Financing company "Choose", Stock number, **In service date** (input, hint "The date must be the same year as the vehicle's year."); a bare "Financing information" legend bottom-left | ✅ | In service date placement recorded (AP-2544) |
| 4 | Stock `STK2550005`, In service 2022-06-01, phone already dashed; expand, clear VIN, collapse, submit | Same address; no "saved successfully"; VIN error; values kept | URL stays /quote/6993/road-side-protection-create-contract, page re-rendered with errors; no success flash; "This value should not be blank." under VIN; Stock number "STK2550005", Home phone "514-555-0550", In service date "2022-06-01" kept | ✅ | The form POST line was not caught by the network listing (the page re-rendered at the same address with the server error) |
| 5 `[Verification]` | Check without clicking; open quote | Hidden VIN shown; count = errors; no Contract # | Vehicle card (right column) expanded with VIN error before any click; red "1" on "Vehicle identification"; no badge on "Owner information" or "Program Summary"; quote 6993 Roadside row still "⋯", no "Contract #" | ✅ | No AutoShield contract was created |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_005-step3-RoadsideProgramSummaryDates_Nov23_pass.png` — roadside page on open: both date inputs in "Program Summary"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_005-step5-VinErrorShownCount1_Nov23_pass.png` — refused page: VIN error and red "1" on the vehicle card; Stock, phone, In service date kept
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_005-step5-QuoteRowNoContract_Nov23_pass.png` — quote 6993 without roadside contract

### AP2550_006 — Extended warranty contract with a corrected VIN and owner saves both on the vehicle and the client — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `…550006` | Heading shows the VIN | /vehicle/1432/details; H1 "Vehicle VIN:2T1BURHE0NC550006" | ✅ | — |
| 2 `[Pre-Condition]` | Build Q + W | Warranty row with "⋯" | Quote 6994: vehicle row CA$22,000.00; Extended warranty CA$1,500.00 with "⋯" | ✅ | — |
| 3 | Generate Contract page; VIN → `2T1BURHE0NC550906`; Last name → `Ux2550-006-Edit`; City → `Laval` | Inputs accept and show the changes | GET 200; VIN input = "2T1BURHE0NC550906"; owner Last name = "Ux2550-006-Edit" (editable, inline input); City = "Laval" | ✅ | Edited inline — no separate edit control |
| 4 | Financing company "Avantage Plus Testing"; Generate Contract | Lands on details; contract link, no "⋯" | URL = /quote/6994/details; flash "Invoice #990 ($456.00) is created"; row "Extended warranty APOP01-863 CA$1,500.00", link /warranty/863 and PDF icon, "⋯" menu count = 0 | ✅ | Contract APOP01-863, invoice #990 |
| 5 `[Verification]` | Open vehicle details, quote page, client form | Vehicle heading new VIN; client updated | /vehicle/1432/details H1 = "Vehicle VIN:2T1BURHE0NC550906"; quote H1 "#6994 - Check Ux2550-006-Edit 2T1BURHE0NC550906", vehicle card VIN 2T1BURHE0NC550906 (recorded — new VIN); client card "Check Ux2550-006-Edit … Laval"; /quote/6994/client Last name = "Ux2550-006-Edit", City = "Laval"; make/model still Toyota Corolla 2023 (no re-decode, Q-004) | ✅ | Values file written |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_006-step3-VinOwnerChangedInline_Nov23_pass.png` — contract page with the changed VIN, Last name and City before submit
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_006-step5-VehicleDetailsNewVin_Nov23_pass.png` — vehicle 1432 heading with the new VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_006-step5-QuotePageClientVin_Nov23_pass.png` — quote 6994 header, vehicle and client cards
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_006-step5-ClientFormSaved_Nov23_pass.png` — client form with Last name and City
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_006-step5-values_Nov23.txt` — values record (capture time 2026-11-23T15:47:52Z)

### AP2550_007 — Esthetic protection contract with a corrected VIN and owner saves both on the vehicle and the client — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `…550007` | Heading shows the VIN | /vehicle/1433/details; H1 "Vehicle VIN:2T1BURHE0NC550007" | ✅ | — |
| 2 `[Pre-Condition]` | Build Q + E | Esthetic row with "⋯" | Quote 6995: Esthetic row CA$80.00 with "⋯" | ✅ | — |
| 3 | VIN → `…550907`; Last name → `Ux2550-007-Edit`; City → `Laval` | Inputs accept the changes | GET 200; VIN = "2T1BURHE0NC550907"; Last name = "Ux2550-007-Edit"; City = "Laval" (inline inputs) | ✅ | — |
| 4 | Financing company "AutoCapital Canada"; Generate Contract | Details; PNA number, no "⋯" | URL /quote/6995/details; flashes "Esthetic protection contract generated successfully", "Invoice #991 ($80) is created"; row "Esthetic protection PNA-0000000049 …", "⋯" count = 0 | ✅ | — |
| 5 `[Verification]` | Vehicle details, quote, client form | New VIN on the vehicle; client updated | /vehicle/1433/details H1 "Vehicle VIN:2T1BURHE0NC550907"; quote H1 "#6995 - Check Ux2550-007-Edit 2T1BURHE0NC550907" (vehicle-row VIN recorded — new); client form Last name "Ux2550-007-Edit", City "Laval"; make/model unchanged | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_007-step3-VinOwnerChangedInline_Nov23_pass.png` — Esthetic page with changed values
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_007-step5-VehicleDetailsNewVin_Nov23_pass.png` — vehicle 1433 heading with the new VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_007-step5-QuotePageClientVin_Nov23_pass.png` — quote 6995 header and cards
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_007-step5-ClientFormSaved_Nov23_pass.png` — client form (retaken after the page finished fading in)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_007-step5-values_Nov23.txt` — values record (15:48:40Z)

### AP2550_008 — GAP contract with a corrected VIN, owner and co-owner saves the VIN and owner; co-owner editable — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `…550008` | Heading shows the VIN | /vehicle/1434/details; H1 "Vehicle VIN:2T1BURHE0NC550008" | ✅ | — |
| 2 `[Pre-Condition]` | Build Q + F + A + G | Co-applicant "Coowner Coapp2550-008"; Gap row "⋯" | Quote 6996: financing AutoCapital Canada; Co-applicant "Coowner Coapp2550-008"; Gap row CA$3,094.00 with "⋯" | ✅ | — |
| 3 | VIN → `…550908`; owner Last/City; co-owner Last → `Coapp2550-008-Edit` | Co-owner card pre-filled; all accept changes | GET 200; H4 "Co-owner information" pre-filled First "Coowner", Last "Coapp2550-008", Date of birth 1987-03-20, Address "301 Rue Test", City "Montréal", Province Québec, Postal "H2X 1Y4", Phone "514-555-0551"; after typing: VIN "2T1BURHE0NC550908", owner Last "Ux2550-008-Edit", City "Laval", co-owner Last "Coapp2550-008-Edit" (inline inputs) | ✅ | — |
| 4 | Generate Contract | Within ~10 s to details; AVPG number | 5.6 s → /quote/6996/details; flash "Chubb insurance contract created successfully"; row "Gap Insurance AVPG000093 CA$3,094.00", "⋯" count = 0 | ✅ | — |
| 5 `[Verification]` | Vehicle details, quote, client form | New VIN; client updated; co-applicant recorded | /vehicle/1434/details H1 "Vehicle VIN:2T1BURHE0NC550908"; quote H1 "#6996 - Check Ux2550-008-Edit 2T1BURHE0NC550908"; client form Last "Ux2550-008-Edit", City "Laval"; Financing card Co-applicant = "Coowner Coapp2550-008-Edit" (Q-009 recorded: the edit reached the quote co-applicant) | ✅ | Co-applicant block also shows DOB "March 19, 1987", "ken@nekken.ca", "514-690-6330" — present before any contract too (see Observations) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_008-step3-VinOwnerCoownerChangedInline_Nov23_pass.png` — GAP page with changed VIN, owner and co-owner
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_008-step5-VehicleDetailsNewVin_Nov23_pass.png` — vehicle 1434 heading with the new VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_008-step5-QuotePageClientVinCoapp_Nov23_pass.png` — quote 6996 full page: client, co-applicant, GAP contract
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_008-step5-ClientFormSaved_Nov23_pass.png` — client form
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_008-step5-values_Nov23.txt` — values record (15:49:39Z)

### AP2550_009 — Creditor contract with a corrected VIN, owner and co-owner saves the VIN and owner; co-owner editable — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `…550009` | Heading shows the VIN | /vehicle/1435/details; H1 "Vehicle VIN:2T1BURHE0NC550009" | ✅ | — |
| 2 `[Pre-Condition]` | Build Q + F + A + C | Co-applicant; Creditors row "⋯" | Quote 6997: Co-applicant "Coowner Coapp2550-009"; Creditors row CA$18.58 /m with "⋯" | ✅ | — |
| 3 | VIN → `…550909`; owner Last/City; co-owner Last → `Coapp2550-009-Edit` | Co-owner card pre-filled; accepts changes | GET 200 /quote/6997/insurance/create-contract; co-owner pre-filled "Coowner" / "Coapp2550-009" / 1987-03-20; after typing VIN "2T1BURHE0NC550909", Last "Ux2550-009-Edit", City "Laval", co-owner Last "Coapp2550-009-Edit" | ✅ | — |
| 4 | Generate Contract | Within ~10 s; AVP number | 7.9 s → /quote/6997/details; flash "Chubb insurance contract created successfully"; row "Creditors insurance AVP000200", "⋯" count = 0 | ✅ | — |
| 5 `[Verification]` | Vehicle details, quote, client form | New VIN; client updated; co-applicant recorded | /vehicle/1435/details H1 "Vehicle VIN:2T1BURHE0NC550909"; quote H1 "#6997 - Check Ux2550-009-Edit 2T1BURHE0NC550909"; client form Last "Ux2550-009-Edit", City "Laval"; Co-applicant "Coowner Coapp2550-009-Edit" (Q-009) | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_009-step3-VinOwnerCoownerChangedInline_Nov23_pass.png` — Creditor page with the changes
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_009-step5-VehicleDetailsNewVin_Nov23_pass.png` — vehicle 1435 heading with the new VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_009-step5-QuotePageClientVinCoapp_Nov23_pass.png` — quote 6997 full page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_009-step5-ClientFormSaved_Nov23_pass.png` — client form
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_009-step5-values_Nov23.txt` — values record (15:50:27Z)

### AP2550_010 — Roadside contract with a corrected VIN and owner saves both on the vehicle and the client — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `…550010` (2022, 15000 km) | Heading shows the VIN | /vehicle/1436/details; H1 "Vehicle VIN:2T1BURHE0NC550010" | ✅ | — |
| 2 `[Pre-Condition]` | Build Q + R | Roadside row with "⋯" | Quote 6998: tier "Protection Hasards PNEU + ROUE · Standard · 12 months · 200$", sale CA$250.00, row with "⋯" | ✅ | — |
| 3 | VIN → `…550910`; Last → `Ux2550-010-Edit`; City → `Laval` | Inputs accept the changes | GET 200; VIN "2T1BURHE0NC550910"; Last "Ux2550-010-Edit"; City "Laval" (inline inputs in "Owner information") | ✅ | — |
| 4 | Stock `STK2550010`, In service 2022-06-01; Generate Contract; open contract | Details; "Contract #N"; contract ids and VIN recorded | 6.6 s → /quote/6998/details; flash "The Roadside protection coverage has been saved successfully"; row "Roadside Protection Contract #2836", "⋯" count = 0; /quote/6998/auto-shield-contract/2836: Contract ID 2836, App Number RHTWQ-2836, Status OPEN_SUBMITTED, Vehicle vin 2T1BURHE0NC550910, Client lastName Ux2550-010-Edit, city Laval, stockNumber STK2550010, inServiceDate 2022-06-01 | ✅ | AP-2543 Q-001: no page or detail named the AutoShield production server; the contract PDF link points at the `autoshieldcontarinertest` storage container |
| 5 `[Verification]` | Vehicle details, quote, client form | New VIN; client updated | /vehicle/1436/details H1 "Vehicle VIN:2T1BURHE0NC550910"; quote H1 "#6998 - Check Ux2550-010-Edit 2T1BURHE0NC550910" (vehicle-row VIN recorded — new); client form Last "Ux2550-010-Edit", City "Laval"; AutoShield VIN 2T1BURHE0NC550910 | ✅ | Vehicle row Delivery date now "Nov 22, 2026" (page held 2026-11-23) — matches AP-2544 draft BUG-003, not a step under test |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_010-step3-VinOwnerChangedInline_Nov23_pass.png` — roadside page with changes, stock and In service date
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_010-step4-RoadsideContractCreated_Nov23_pass.png` — quote 6998 with "Contract #2836"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_010-step4-AutoShieldContract2836_Nov23_pass.png` — AutoShield contract page: ID, App Number, VIN, client
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_010-step5-VehicleDetailsNewVin_Nov23_pass.png` — vehicle 1436 heading with the new VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_010-step5-QuotePageClientVin_Nov23_pass.png` — quote 6998 header and cards
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_010-step5-ClientFormSaved_Nov23_pass.png` — client form
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_010-step5-values_Nov23.txt` — values record (15:51:22Z)

### AP2550_011 — Warranty contract page with errors in three cards shows each card's own error count and opens the hidden VIN — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `…550011` | Heading shows the VIN | /vehicle/1437/details; H1 "Vehicle VIN:2T1BURHE0NC550011" | ✅ | — |
| 2 `[Pre-Condition]` | Build Q + F + W | Financing; warranty row "⋯" | Quote 6999: financing AutoCapital Canada; Extended warranty CA$1,500.00 with "⋯" | ✅ | — |
| 3 | Open page (VIN hidden); clear VIN, owner Last name, City; Financing company → "Choose"; collapse; submit | Same address; VIN error; errors recorded | GET 200; VIN hidden on open; Financing company was pre-selected "AutoCapital Canada" (from the quote) → set to "Choose"; Start Date kept 2026-11-23; POST 200, same address; errors "This value should not be blank." under `vehicleVIN`, `ownerLastName`, `ownerCity` and `financingInformation][financingCompany` (4 messages); First name "Check" and Start Date kept | ✅ | No invoice flash |
| 4 `[Verification]` | Check every card without clicking; open quote | Vehicle 1, owner 2, summary 1; hidden VIN shown; a count that differs from its own card's errors fails | Red badge "1" on "Vehicle identification" (1 message), "2" on "Owner identification" (2 messages), "1" on "Product Summary" (1 message); vehicle card expanded with VIN error before any click; **"Financing information" (collapsed, no error message inside) shows a red "1"**; quote 6999 warranty row still "⋯", no contract | ❌ | Financing information card (collapsed, no error message) shows count 1; the Financing company error is counted on both Product Summary and Financing information — 5 counted for 4 messages (REQ-003; Q-006 'number must equal the errors inside the card'). A dealer is pointed at a card with nothing to fix. Reclassified FAIL by R3 round 1 F-1 (2026-11-23), log edit only, no re-run. Same "1" seen on Esthetic in the AP-2546 run (quote 6982) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_011-step4-FinancingCardCount1NoError_Nov23_fail.png` — failing state: the collapsed "Financing information" card shows a red "1" with no error inside; the Financing company error and its "1" are in "Product Summary" (copy of the capture below, made after R3 round 1)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_011-step4-ThreeCardsErrorCounts_Nov23_pass.png` — original capture: counts 1 / 2 / 1 correct on the cards with errors (the same image as the _fail copy)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_011-step4-QuoteRowNoContract_Nov23_pass.png` — quote 6999 without contract

### AP2550_012 — Warranty contract page keeps a corrected VIN through a refused submit and saves it with the next submit — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `…550012` | Heading shows the VIN | /vehicle/1438/details; H1 "Vehicle VIN:2T1BURHE0NC550012" | ✅ | — |
| 2 `[Pre-Condition]` | Build Q + W | Warranty row "⋯" | Quote 7000: warranty row CA$1,500.00 with "⋯" | ✅ | — |
| 3 | VIN → `…550912`; clear owner Last name; Financing company "Avantage Plus Testing"; submit | Same address; Last-name error; VIN kept; owner count 1 | POST 200, same address; "This value should not be blank." under Last name; owner card red "1"; vehicle card came back **collapsed** with no count (Q-006 recorded) — its summary line reads "Toyota · Corolla · 2023 · 2T1BURHE0NC550912 · CA$22,000.00"; opened the card: VIN input = "2T1BURHE0NC550912"; Product Summary no count | ✅ | The card had to be opened to see the input (recorded) |
| 4 | Type Last name `Ux2550-012-Edit`; submit | Details; contract link | /quote/7000/details; flash "Invoice #992 ($456.00) is created"; row "Extended warranty APOP01-864", link /warranty/864, "⋯" count = 0 | ✅ | — |
| 5 `[Verification]` | Vehicle details; client form | New VIN; Last name saved | /vehicle/1438/details H1 "Vehicle VIN:2T1BURHE0NC550912"; /quote/7000/client Last name "Ux2550-012-Edit" (City Montréal, not edited) | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_012-step3-LastNameErrorVinKept_Nov23_pass.png` — refused page as returned: owner "1", vehicle card collapsed with the kept VIN in its summary line
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_012-step3-VinKeptAfterOpening_Nov23_pass.png` — vehicle card opened: VIN input 2T1BURHE0NC550912
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_012-step4-WarrantyContractCreated_Nov23_pass.png` — quote 7000 with APOP01-864
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_012-step5-VehicleDetailsNewVin_Nov23_pass.png` — vehicle 1438 heading with the new VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_012-step5-ClientFormSaved_Nov23_pass.png` — client form Last name
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_012-step5-values_Nov23.txt` — values record (15:53:04Z)

### AP2550_013 — After each product's contract exists, its contract page address opens without an error (owner editing recorded) — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Take quotes and contracts of 006–010 | Each quote shows its contract | 6994 APOP01-863, 6995 PNA-0000000049, 6996 AVPG000093, 6997 AVP000200, 6998 AutoShield #2836 — each on its row, no "⋯" | ✅ | All five present |
| 2 | Type warranty address (6994) and Esthetic address (6995); type "X" at the end of owner Last name and delete it; never submit | No error page or 5xx; landing and editing recorded | 6994: 200, stays on /quote/6994/warranty/generate-contract, H1 "Extended Warranty Contract", owner Last name "Ux2550-006-Edit" editable (became "…EditX", then back); 6995: 302 → /quote/6995/details (200), no flash, no owner inputs | ✅ | Q-010 recorded: warranty page still opens editable after its contract exists |
| 3 | Same with GAP (6996) and Creditor (6997) addresses | No 5xx; landing and flash recorded | 6996: 302 → /quote/6996/details, flash "Creditor insurance already created" (known AP-2540 wording on the GAP address); 6997: 302 → /quote/6997/details, flash "Creditor insurance already created" | ✅ | — |
| 4 | Same with the roadside address (6998) | No 5xx; landing recorded | 302 → /quote/6998/auto-shield-contract/2836 (200), H1 "Roadside protection contract", no owner inputs | ✅ | — |
| 5 `[Verification]` | Open the five quote pages again | Exactly one contract each; no 5xx | 6994 one row "APOP01-863"; 6995 one "PNA-0000000049"; 6996 one "AVPG000093"; 6997 one "AVP000200"; 6998 one "Contract #2836"; dealer invoice list newest #992, #991, #990 only (no new invoice) | ✅ | Q-010 per product: warranty = page with editable owner; Esthetic, GAP, creditor = redirect to details; roadside = redirect to the contract view |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step2-Quote6994WarrantyPageOpens_Nov23_pass.png` — warranty contract page still opening on quote 6994
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step2-Quote6995EstheticRedirect_Nov23_pass.png` — Esthetic address redirected to quote 6995
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step3-Quote6996GapRedirect_Nov23_pass.png` — GAP address redirected with "Creditor insurance already created"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step3-Quote6997CreditorRedirect_Nov23_pass.png` — Creditor address redirected
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step4-Quote6998RoadsideRedirect_Nov23_pass.png` — roadside address redirected to AutoShield contract 2836
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step5-Quote6994OneContract_Nov23_pass.png` — quote 6994, one warranty contract
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step5-Quote6995OneContract_Nov23_pass.png` — quote 6995, one Esthetic contract
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step5-Quote6996OneContract_Nov23_pass.png` — quote 6996, one GAP contract
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step5-Quote6997OneContract_Nov23_pass.png` — quote 6997, one creditor contract
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step5-Quote6998OneContract_Nov23_pass.png` — quote 6998, one roadside contract

### AP2550_014 — GAP contract page with an owner and a co-owner field emptied counts one error on each of the two cards — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle `…550014` | Heading shows the VIN | /vehicle/1439/details; H1 "Vehicle VIN:2T1BURHE0NC550014" | ✅ | — |
| 2 `[Pre-Condition]` | Build Q + F + A + G | Co-applicant; Gap row "⋯" | Quote 7001: Co-applicant "Coowner Coapp2550-014"; Gap row CA$3,094.00 with "⋯" | ✅ | — |
| 3 | Clear owner First name and co-owner Last name; submit | Both accept emptying; same address; one error each | GET 200; both inputs emptied inline (values ""); POST 200, same address /quote/7001/insurance/create-contract/gap, no success flash; "This value should not be blank." under `ownerFirstName` and under `coOwnerLastName`; Last name "Ux2550-014", co-owner First "Coowner", VIN kept | ✅ | — |
| 4 `[Verification]` | Check owner and co-owner cards; open quote | Owner "1", co-owner "1"; no contract | "Owner identification" red "1" (1 message); "Co-owner information" red "1" (1 message); Vehicle identification, Financing information, Program Summary — no badge (Q-006); quote 7001 Gap row still "⋯", no AVPG | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_014-step4-OwnerCoownerCounts_Nov23_pass.png` — full page: owner "1" and co-owner "1"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_014-step4-QuoteRowNoContract_Nov23_pass.png` — quote 7001 without GAP contract

### Open-question highlights (one per question; CSS outline added by QA, no content added)

- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP-2550_Q-008_highlighted_Nov23.png` — warranty page 6989: the summary heading "Product Summary" outlined in red by QA (Q-008 / Q-013 / batch Q-015 — heading recorded)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP-2550_Q-015_highlighted_Nov23.png` — warranty page 6989: the opened vehicle detail list, which holds "Delivery date 2026-11-23", outlined in red by QA (AP-2550 Q-015 — AP-2503 vs AP-2544)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP-2550_Q-010_highlighted_Nov23.png` — warranty page 6994 after its contract exists: the editable owner card outlined in red by QA (Q-010)

---

## Revisions

| Date (UTC) | Change | By |
|---|---|---|
| 2026-11-23T16:06:57Z | AP2550_011 step 4 and the case re-marked ❌ FAIL (was ✅); counts 13 PASS / 1 FAIL / 0 BLOCKED = 92.9%; `_fail` copy of the step-4 image added. Log edit only — no browser, no re-run | stlc-worker after R3 round 1 F-1 |

---

## Blocked / Skipped Test Cases

None.

---

## Environment Observations

- **Summary headings on Dev, 2026-11-23 (recorded, not judged):** warranty and Esthetic — H3 "Product Summary"; GAP, creditor and roadside — H3 "Program Summary". Vehicle card H4 "Vehicle identification" on all five; owner card H4 "Owner identification" (warranty, Esthetic, GAP, creditor) and "Owner information" (roadside); co-owner card H4 "Co-owner information". Note for R3: the batch brief says Dev shows "Program Summary"; the warranty and Esthetic pages show "Product Summary".
- **VIN now hidden on all five pages** behind the "Vehicle details" chevron (GAP and creditor included — those showed a plain input on 2026-11-03). On every refused submit with a VIN error the card came back opened by itself; with no VIN error it came back collapsed (AP2550_012).
- **Error count on an error-free card (AP2550_011 FAIL):** with an empty Financing company on a financed warranty quote, the collapsed "Financing information" card shows a red "1" although it holds no message; the message and its "1" are in "Product Summary". The same as AP-2546 s4 saw on Esthetic. Gate C is applied at file-bugs after R3 round 2.
- **For R3 — Q-010:** the warranty Generate Contract page still opens with an editable owner card and a live "Generate Contract" button after APOP01-863 exists on quote 6994; the other four products redirect. Not submitted.
- **Alert on the warranty page:** "The delivery date has passed the acceptable timeframe. Please update the delivery data and the warranty start date" shows on every warranty page in this run although the delivery date is today (2026-11-23). It did not stop a contract (APOP01-863, -864). Not under AP-2550; recorded.
- **Known bugs and drafts seen (nothing filed):** roadside delivery date saved one day early — quote 6998 vehicle row reads Nov 22, 2026 after the page held 2026-11-23 (AP-2544 draft BUG-003). No In service date input in the warranty / Esthetic / GAP / creditor vehicle cards (AP-2544 draft BUG-001 area) — not a step in any AP-2550 case. "Creditor insurance already created" on the GAP address (AP-2540). PDFs were not opened (AP-2539, AP-2512 not exercised).
- **Quote-page co-applicant block (out of scope):** it reads "Date Of Birth : Thursday, March 19, 1987", "ken@nekken.ca" and "514-690-6330" for co-applicants entered as 1987-03-20 with no email and phone 514-555-0551 — on untouched quote 7001 too, before any contract. The contract pages' co-owner Date of birth input held 1987-03-20. Not an AP-2550 step; for whoever owns the quote page.
- **AutoShield (AP-2543 Q-001):** one AutoShield contract created — #2836 / RHTWQ-2836 (OPEN_SUBMITTED). Its PDF link points at the `autoshieldcontarinertest` storage container; nothing named a production server.
- **Network capture:** in AP2550_005 the response listener caught the chat widget's POST instead of the form POST; the result rests on the page coming back at the same address with the server-side error and no contract. Every other refused submit logged POST 200 to the contract address.
- **Knowledge lookups:** none needed — every field met was covered by the cases or the `domain` source.
- **Execution Context check:** the case files' facts matched the sources, except the GAP/creditor VIN, which is now hidden (the case files allowed for either).
