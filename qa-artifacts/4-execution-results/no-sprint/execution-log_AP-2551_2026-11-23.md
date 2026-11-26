# Execution Log — AP-2551 "Generate all quote contract"

**Environment: Dev** (v2dev — dealer portal from the `env` source's "Dev Environment" section; registry `execution_env` = Dev)

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, batch 2026-11-23, Wave 2 slot 11, plan P11 resume — first execution)
**Date:** 2026-11-23
**Base URL:** https://v2dev.garantieavantageplus.ca (dealer account "Test QA staging", dealer 1380 — credentials read from the `env` source, never written here)
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800, `?_locale=en`
**Duration:** 2026-11-23T16:08:00Z → 2026-11-23T16:27:49Z
**Test cases:** `qa-artifacts/3-test-cases/AP2551_TestCases_001-005.md`, `qa-artifacts/3-test-cases/AP2551_TestCases_006-008.md` (Gate B: rule B3 by reviewer — R2 round 2 APPROVE 0/0/1; run 001–007, 008 BLOCKED by Q-002)
**Health check:** the login page answered and sign-in reached the dashboard at 16:08Z — environment up. `env-check` source is `missing`; this sign-in was the check.
**Jira read (read-only, 16:07Z):** AP-2551 status QC, one comment (19596, our Q-002 question of 2026-11-19), **no reply**. No Jira write was made (draft mode).
**Helper scripts:** the repeated build steps (vehicle, client, quote, products, financing) and the list scans ran as inline Playwright snippets kept under `playwright-log/ap2551-helpers/` (throwaway, not evidence). No credential passed through any script; the login was typed into the form.

| Metric | Value |
|---|:---:|
| Total test cases | 8 |
| Passed | 7 |
| Failed | 0 |
| Blocked | 1 |
| Skipped | 0 |
| **Pass rate** | **87.5% (7 of 8; 0 SKIPPED)** |

### Rulings applied in this run

- **Submit guard (R2 ruling, mandatory) — AP2551_004 and _005:** before the click, every field of the check-out step was recorded with its required marker. On both quotes the check-out opened on the Roadside Protection product step, where **Stock number*** and **In service date*** carry a `*` in the label and the `required` attribute and were empty, so the guard condition held and the step's submit control ("Next") was clicked **once**. In AP2551_005 the warranty and Esthetic protection steps were also opened by address (no click) to confirm their only marked field, Financing company*, was already filled ("AutoCapital Canada"). Last name is not shown on any check-out step of these quotes, so it was not cleared (recorded).
- **Batch ruling — a failed submit that creates a contract is a FAIL:** applied in AP2551_004 and _005 step 4. No contract was created by either refused submit (no contract number on any row, no roadside row for the VIN in 28 scanned rows).
- **R2 round 2 F-1 (minor):** in AP2551_005 the guard condition was evaluated before the click, as the reviewer directed.
- **Scope ruling:** `/quote/{id}/checkout` and its wizard steps are judged here; the per-product Generate Contract pages were used only as set-up (AP2551_007 step 2) and were not judged.
- **Sibling Stories rank equally:** no step needed a choice between sibling acceptance criteria. Nothing contradicted, so no check was marked BLOCKED for R3 on that ground. Observations that touch siblings are listed under *Environment Observations*.
- **Known bugs and drafts named where they match:** AP-2554 (roadside purchase type shown as CASH on a financed quote) matches what the roadside check-out step and the AutoShield contracts show; it is not judged here. AP-2512 / AP-2539: no PDF was opened. No other listed bug or draft was met.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2551_001 | Header "Generate Contract" on a quote whose products have no contract | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_001-step4-HeaderGenerateContractEnabled_Nov23_pass.png` | Red, enabled, links to /quote/7004/checkout |
| AP2551_002 | Quote with no product — header button recorded (Q-003) | Low | ✅ | 3 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_002-step3-NoProductNoGenerateContract_Nov23_pass.png` | Q-003 record: no "Generate Contract" without a product |
| AP2551_003 | Header button opens the quote's check-out page | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_003-step4-CheckoutWizardProductsStep_Nov23_pass.png` | Wizard step 3 /checkout/product/warranty, Next button |
| AP2551_004 | Required fields empty → errors shown, no contract | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_004-step4-NoContractOnAnyRow_Nov23_pass.png` | Stock number + In service date errors; no contract |
| AP2551_005 | Only roadside fields missing → nothing contracted | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_005-step4-NoContractOnAnyRow_Nov23_pass.png` | Complete warranty/Esthetic not contracted either |
| AP2551_006 | One submit, five products → five contracts, back on details | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step4-FiveContractsOnRows_Nov23_pass.png` | 26df1-865, PNA-50, #2839, AVPG000094, AVP000201 |
| AP2551_007 | Product contracted first is not contracted again | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_007-step5-RowsWarrantyRoadsideSameEsthetic_Nov23_pass.png` | PNA-51 kept, one row; 26df1-866 and #2840 added |
| AP2551_008 | "Checkout" button no longer shown after generation | Medium | 🚫 | 0 | 0 | — | Q-002 unanswered (comment 19596); not executed |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Test data built on Dev (all reserved for AP-2551 — do not reuse for another ticket)

| Case | Vehicle id (VIN) | Quote | Client (inbox) | Financing | Products | Contracts / invoices left behind |
|---|---|---|---|---|---|---|
| 001 | 1442 (`2T1BURHE0NC551001`) | 7004 | Checkout Owner2551-001 (`client.stage.2551001@yopmail.com`) | — | Warranty "Automation Test Program" 20m/20000km CA$1,500; Esthetic "10 ans" + "Antirouille – Rust+Sound (combo)" CA$80 | none |
| 002 | 1443 (`…551002`) | 7005 | Checkout Owner2551-002 (`client.stage.2551002@yopmail.com`) | — | none | none |
| 003 | 1444 (`…551003`) | 7006 | Checkout Owner2551-003 (`client.stage.2551003@yopmail.com`) | — | Warranty, Esthetic (as 001) | none |
| 004 | 1445 (`…551004`) | 7007 | Checkout Owner2551-004 (`client.stage.2551004@yopmail.com`) | AutoCapital Canada, 25,000 / 60 m / 6.99 %, DOB 1985-06-15 | Warranty, Esthetic, Roadside "Protection Hasards PNEU + ROUE \| Standard \| 12 months" CA$250 | none (refused) |
| 005 | 1446 (`…551005`) | 7008 | Checkout Owner2551-005 (`client.stage.2551005@yopmail.com`) | as 004 | as 004 | none (refused) |
| 006 | 1447 (`…551006`) | 7009 | Checkout Owner2551-006 (`client.stage.2551006@yopmail.com`) | as 004 | as 004 + GAP TGGAP 60 m CA$3,094.00 + Creditor PM30 Life Decreasing 60 m Borrower CA$20.88/m | Warranty **26df1-865**; Esthetic **PNA-0000000050**; AutoShield **#2839** (App **RHTWQ-2839**, OPEN_SUBMITTED); GAP **AVPG000094**; Creditor **AVP000201**; no invoice shown. Roadside stock `STK2551006` |
| 007 | 1448 (`…551007`) | 7010 | Checkout Owner2551-007 (`client.stage.2551007@yopmail.com`) | as 004 | Warranty, Esthetic, Roadside (as 004) | Esthetic **PNA-0000000051** + invoice **#995** ($80) (set-up, per-product page); Warranty **26df1-866**; AutoShield **#2840** (App **RHTWQ-2840**, OPEN_SUBMITTED). Roadside stock `STK2551007` |

No VIN was refused as already used, so no `+100` VIN was needed. The `cleanup` source is missing — nothing was removed. No contract was voided or cancelled.

---

## Step-by-Step Results

### AP2551_001 — A quote whose products have no contract shows the red "Generate Contract" button in the quote page header — Step Results

| # | Action | Expected | Actual | Result | Comment |
|---|---|---|---|:---:|---|
| 1 | [Pre-Condition] Log in; build vehicle, client, quote (`001`) | Quote page with Toyota Corolla 2022 VIN …551001 and client "Checkout Owner2551-001" | Vehicle 1442 saved ("Vehicle saved"); quote 7004 opened with H1 "#7004 - Checkout Owner2551-001 2T1BURHE0NC551001"; quote vehicle step kept Delivered at 2026-11-23, Price 20000 | ✅ | Sign-in at 16:08Z |
| 2 | [Pre-Condition] Add Extended warranty and Esthetic protection | Both rows show an amount and a menu, no contract number | Extended warranty row "CA$1,500.00" with a menu button; Esthetic protection row "Antirouille – Rust+Sound (combo) … CA$80.00" with a menu; no contract number on either | ✅ | Warranty program "Automation Test Program", term 20m/20000km (radio 120); first enabled Esthetic option = option 20 |
| 3 | Reload `/quote/7004/details?_locale=en`, look at the header | Header shows "Generate Contract" (order recorded) | Header buttons, left to right: **Back · Generate Contract · Send compliance documents · Archive** | ✅ | Order recorded, not judged (R2 F-4) |
| 4 | [Verification] Button visible, enabled; hover; record its address | Visible, not disabled, links to an address of this quote | "Generate Contract" is a red `btn btn-primary` link (background rgb(219, 0, 29)), no disabled class or aria-disabled; it links to `/quote/7004/checkout` | ✅ | Not clicked |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_001-step4-HeaderGenerateContractEnabled_Nov23_pass.png` — quote 7004 header with the red "Generate Contract" between Back and Send compliance documents; both product rows without a contract number

### AP2551_002 — A quote with no product at all — record whether the header "Generate Contract" button is shown — Step Results

| # | Action | Expected | Actual | Result | Comment |
|---|---|---|---|:---:|---|
| 1 | [Pre-Condition] Build vehicle, client, quote (`002`); no product | Every product row shows "- None Selected -" with a red "+" | Vehicle 1443, quote 7005; all five product rows show "- None Selected -" with a red "+" — including Esthetic protection, which shows "- None Selected -" rather than the "-" the case mentions | ✅ | The Esthetic wording difference is cosmetic and recorded only |
| 2 | Reload `/quote/7005/details?_locale=en` | No error page, no HTTP 5xx | The quote page loaded normally (title "Garantie Avantage Plus", H1 "#7005 - Checkout Owner2551-002 2T1BURHE0NC551002") | ✅ | |
| 3 | [Verification] Record-and-accept (Q-003): is "Generate Contract" in the header? | Outcome recorded; PASS unless error / 5xx / contract | Header buttons: **Back · Send compliance documents · Archive** — **no "Generate Contract"** on a quote with no product, so nothing was clicked. No contract number anywhere | ✅ | Q-003 record: the build hides the button when the quote has no product |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_002-step3-NoProductNoGenerateContract_Nov23_pass.png` — quote 7005 header without "Generate Contract"; all rows "- None Selected -"

### AP2551_003 — Clicking the header "Generate Contract" opens the quote's check-out page with a way to complete and submit its contracts — Step Results

| # | Action | Expected | Actual | Result | Comment |
|---|---|---|---|:---:|---|
| 1 | [Pre-Condition] Build vehicle, client, quote (`003`) | Quote page with VIN …551003 | Vehicle 1444, quote 7006 | ✅ | |
| 2 | [Pre-Condition] Add Extended warranty and Esthetic protection | Both rows with amount and menu, no contract | Warranty CA$1,500.00 and Esthetic CA$80.00, each with a menu, no contract number | ✅ | |
| 3 | Click the header "Generate Contract" | Leaves details; a page of this quote; no error / 5xx | The link to `/quote/7006/checkout` opened `/quote/7006/checkout/product/warranty`, H1 "Checkout quote #7006"; no error page | ✅ | The quote has no financing, so the wizard opened on the warranty step |
| 4 | [Verification] Address is a check-out page; product content and a submit control; record H1, cards, control; click Back | Address has the quote id and "checkout"; content for both products and a submit control | Address `/quote/7006/checkout/product/warranty`. Step bar: Vehicle ✓ · Client ✓ · **3 Products** · 4 Summary. Left card "Extended warranty" with Warranty date start = 2026-11-23 and **Financing company*** = "Choose" (required); buttons **Previous** (→ `/quote/7006/checkout/client`) and **Next** (submits the step form, POST `/quote/7006/checkout/product/warranty`). Right card "Summary of products" lists the Esthetic protection with an **Edit** link to `/quote/7006/checkout/product/permaplate`. Back → `/quote/7006/details` | ✅ | Q-010 layout recorded, not judged. Esthetic protection is reached from the summary's Edit link (its own step), not as a card on this step — noted for R3 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_003-step4-CheckoutWizardProductsStep_Nov23_pass.png` — "Checkout quote #7006", step 3 Products, Extended warranty card with Financing company*, Next button, summary with Esthetic Edit pencil

### AP2551_004 — Submitting the check-out page with the required fields left empty shows error messages and creates no contract — Step Results

| # | Action | Expected | Actual | Result | Comment |
|---|---|---|---|:---:|---|
| 1 | [Pre-Condition] Build vehicle, client, quote and financing (`004`) | Quote with VIN …551004 and the financing shown | Vehicle 1445, quote 7007; Financing card "Financing 60 months, AutoCapital Canada, 25,000.00$, 6.9900%, 494.91$ Monthly" | ✅ | |
| 2 | [Pre-Condition] Add Extended warranty, Esthetic protection, Roadside Protection | Three rows with amount and menu, no contract | Warranty CA$1,500.00, Esthetic CA$80.00, Roadside CA$250.00 (tier 194-883 "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"); no contract number | ✅ | Adding the roadside product called AutoShield's product list only |
| 3 | Header "Generate Contract"; apply the Submit guard; click the submit control once only if a field left empty is marked required | Submit refused; errors for the fields left empty | **Guard record:** the link opened `/quote/7007/checkout/product/roadside` (warranty and Esthetic steps skipped — their Financing company is taken from the quote financing). Roadside card fields: Delivery date 2026-11-23, Purchase date 2026-11-23, Policy Sale price* 250.00, Purchase type* CASH, Financed amount 25000.00, Interest rate 6.9900, Financing company "Choose" (no marker), **Stock number*** empty (required), **In service date*** empty (required). Last name is not on this step, so it was not cleared. Guard held → **Next** clicked once at 16:15:20Z. The page stayed on `/quote/7007/checkout/product/roadside` with a red box "Stock number: This value should not be blank. · In service date: This value should not be blank." and "ERROR This value should not be blank." under each of the two fields | ✅ | Q-007 record: these two fields are the required list on this step. Q-006 record: messages in a box at the top of the card and under each field |
| 4 | [Verification] Failed-submit rule (Q-008): every product row; roadside list for VIN …551004 | No contract number on any row; no roadside row for the VIN | At 16:16:05Z: Warranty, Esthetic and Roadside rows still show their amount and menu (Edit · Generate Contract · Delete), **no contract number**; header still shows "Generate Contract". `/road-side-protection-contracts` pages 1–3 (28 rows) have **no row** for `2T1BURHE0NC551004` (newest row 2836, AP-2550) | ✅ | No contract created |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_004-step3-GuardRoadsideRequiredEmpty_Nov23_pass.png` — guard record before the click: Stock number* and In service date* empty
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_004-step3-SubmitRefusedRoadsideErrors_Nov23_pass.png` — after Next: error box and "ERROR This value should not be blank." under both fields
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_004-step4-NoContractOnAnyRow_Nov23_pass.png` — quote 7007 rows without a contract number
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_004-step4-RoadsideListNoRowForVin_Nov23_pass.png` — roadside contract list page 1 without the VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_004-step4-values_Nov23.txt` — values read at 16:16:05Z (rows, menus, 28 roadside rows scanned)

### AP2551_005 — Submitting with only the roadside fields missing creates no contract, not even for the products that were complete — Step Results

| # | Action | Expected | Actual | Result | Comment |
|---|---|---|---|:---:|---|
| 1 | [Pre-Condition] Build vehicle, client, quote and financing (`005`) | Quote with VIN …551005 and the financing | Vehicle 1446, quote 7008, financing AutoCapital Canada 25,000 / 60 / 6.99 | ✅ | |
| 2 | [Pre-Condition] Add the three products | Three rows, amount and menu, no contract | Warranty CA$1,500.00, Esthetic CA$80.00, Roadside CA$250.00; no contract | ✅ | |
| 3 | Header "Generate Contract"; guard; fill the other cards; submit only if a marked roadside field is empty and every marked field elsewhere is filled | Submit refused; errors for the roadside fields | **Guard record (before any click):** landed on `/quote/7008/checkout/product/roadside` — same fields as AP2551_004, Stock number* and In service date* empty. Opened by address, no click: `/checkout/product/warranty` — Warranty date start 2026-11-23, **Financing company*** = "AutoCapital Canada"; `/checkout/product/permaplate` — **Financing company*** = "AutoCapital Canada". Every marked field outside the roadside card was already filled, so nothing needed filling. Guard held → **Next** clicked once at 16:18:40Z. Stayed on the roadside step with "Stock number: This value should not be blank. · In service date: This value should not be blank." and the same message under both fields | ✅ | R2 F-1 applied: condition checked before the click. No other field flagged |
| 4 | [Verification] Failed-submit rule (Q-008) | No contract on any of the three rows, none for the complete products; no roadside row | At 16:18:50Z: Warranty, Esthetic and Roadside rows show amount and menu, **no contract number** — the complete warranty and Esthetic products were **not** contracted. Roadside list (28 rows) has **no row** for `2T1BURHE0NC551005` | ✅ | |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_005-step3-GuardWarrantyStepFilled_Nov23_pass.png` — warranty step: Financing company* "AutoCapital Canada"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_005-step3-GuardEstheticStepFilled_Nov23_pass.png` — Esthetic protection step: Financing company* "AutoCapital Canada"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_005-step3-GuardRoadsideRequiredEmpty_Nov23_pass.png` — roadside step before the click, two marked fields empty
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_005-step3-SubmitRefusedRoadsideErrors_Nov23_pass.png` — after Next: both errors shown
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_005-step4-NoContractOnAnyRow_Nov23_pass.png` — quote 7008 rows without a contract number
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_005-step4-values_Nov23.txt` — values read at 16:18:50Z and the guard record

### AP2551_006 — One check-out submit on a quote with all five products creates every contract and returns to the quote page — Step Results

| # | Action | Expected | Actual | Result | Comment |
|---|---|---|---|:---:|---|
| 1 | [Pre-Condition] Build vehicle, client, quote and financing (`006`) | Quote with VIN …551006 and financing | Vehicle 1447, quote 7009, financing AutoCapital Canada 25,000 / 60 / 6.99 | ✅ | |
| 2 | [Pre-Condition] Add all five products | Five rows with amount / premium and a menu, no contract; header "Generate Contract" | Warranty CA$1,500.00; Esthetic CA$80.00; Roadside CA$250.00; GAP CA$3,094.00 ("GAP insurance quote saved successfully", tax 463.33$, total 3,557.33$); Creditors CA$20.88 /m ("Chubb insurance quote saved successfully"). Each row's menu has Edit · Generate Contract · Delete; header shows "Generate Contract" → `/quote/7009/checkout` | ✅ | GAP and creditor quotes called Chubb's quote service |
| 3 | Header "Generate Contract"; fill the required fields; submit once; observe the control | Redirect to `/quote/7009/details`, no error / 5xx; message and control state recorded | Landed on `/quote/7009/checkout/product/roadside` (the only step asking for data). Filled **Stock number*** `STK2551006` and **In service date*** `2022-06-01`; Financing company (not required; its list has no "AutoCapital Canada") left "Choose". **Next** (16:22:15Z) → POST 302 → **Summary** `/quote/7009/checkout` ("Roadside Protection saved"; cards Vehicle, Client, Financing, Summary of products; red **"Generate Contract"** submit). One click at **16:22:34Z** → POST `/quote/7009/checkout` 302 → `/quote/7009/details` (reached by 16:23:07Z), flash **"The contracts have been generated successfully"**, no error page | ✅ | Q-009 record: message above. Control state after the click: not readable — the page stayed busy until it navigated (record-only). Clicked once |
| 4 | [Verification] Check all five rows, record each contract number | Each row shows a contract number and no menu | **Extended warranty 26df1-865** · **Esthetic protection PNA-0000000050** · **Roadside Protection Contract #2839** · **Gap Insurance AVPG000094** · **Creditors insurance AVP000201**; every row now shows a contract link and a PDF icon, no menu | ✅ | Warranty number uses the "26df1-" prefix, not the "APOP01-" example (example only — recorded) |
| 5 | [Verification] Lists, roadside contract page, header, check-out by address | Exactly one row per list; roadside page opens; values recorded | Roadside list: 1 row "2839 2T1BURHE0NC551006 Checkout Owner2551-006 514-555-0006 250.00 $" (29 scanned). Esthetic list: 1 row for the VIN (36 scanned). GAP list: 1 row "AVPG000094 Checkout Owner2551-006" (30 scanned). Creditor list: 1 row "AVP000201 Checkout Owner2551-006" (80 scanned). `/quote/7009/auto-shield-contract/2839`: Contract ID **2839**, App Number **RHTWQ-2839**, Status **OPEN_SUBMITTED**, stockNumber STK2551006, inServiceDate 2022-06-01; PDF links point to AutoShield's **test** storage container — no sign of production. Header now: **Back · Send compliance documents · Archive** (no "Generate Contract"). `/quote/7009/checkout?_locale=en` opened by address still shows the Summary step with every contract number and an **enabled red "Generate Contract" submit** — not clicked | ✅ | Header and check-out state are record-only (REQ-005 / Q-002 input). No invoice id was shown |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step3-RoadsideStepFilled_Nov23_pass.png` — roadside step with STK2551006 and 2022-06-01 before Next
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step3-SummaryStepBeforeGenerate_Nov23_pass.png` — Summary step with the red "Generate Contract" before the single click
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step3-network_Nov23.txt` — request lines: GET /checkout 302, POST roadside step 302, POST /checkout 302, GET details 200
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step4-FiveContractsOnRows_Nov23_pass.png` — success flash and all five contract numbers; header without "Generate Contract"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step5-RoadsideListOneRow2839_Nov23_pass.png` — roadside list, row 2839 for the VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step5-PermaplateListOneRowForVin_Nov23_pass.png` — Esthetic list, one row for the VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step5-GapListOneRowAVPG000094_Nov23_pass.png` — GAP list, AVPG000094 / Checkout Owner2551-006
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step5-CreditorListOneRowAVP000201_Nov23_pass.png` — creditor list, AVP000201 / Checkout Owner2551-006
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step5-RoadsideContract2839Page_Nov23_pass.png` — roadside contract 2839, App Number RHTWQ-2839, OPEN_SUBMITTED
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step5-CheckoutAfterGenerationRecordOnly_Nov23_pass.png` — check-out opened by address after generation: Summary with contract numbers and an enabled "Generate Contract" (not clicked)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step4-5-values_Nov23.txt` — values read at 16:23:22Z, 16:23:40Z and 16:24:18Z

### AP2551_007 — A product contracted before check-out is not contracted again when the rest of the quote is generated in one submit — Step Results

| # | Action | Expected | Actual | Result | Comment |
|---|---|---|---|:---:|---|
| 1 | [Pre-Condition] Build vehicle, client, quote, financing; add three products (`007`) | Three rows with amount and menu, no contract | Vehicle 1448, quote 7010; Warranty CA$1,500.00, Esthetic CA$80.00, Roadside CA$250.00; no contract | ✅ | |
| 2 | [Pre-Condition] Esthetic row → Generate Contract (per-product page) | Esthetic row shows its contract; others none | `/quote/7010/permaplate-create-contract` (H1 "Esthetic protection Contract"), Financing company already "AutoCapital Canada"; one click at 16:26:21Z → details with "Esthetic protection contract generated successfully" and "Invoice #995 ($80) is created". Esthetic row **PNA-0000000051**; warranty and roadside rows still with menu, no contract | ✅ | Set-up only — per-product page not judged (AP-2546 / AP-2545 scope) |
| 3 | [Verification] Header; click "Generate Contract"; record Esthetic state (Q-005) | Header shows "Generate Contract"; check-out opens with warranty and roadside content and a submit control | Header: **Back · Generate Contract · Send compliance documents · Archive**. Click → `/quote/7010/checkout/product/roadside` (roadside card with Stock number* / In service date* empty, Next button). Summary of products: Extended warranty with Edit; **Esthetic protection shown with its contract link "PNA-0000000051" and no Edit**; Roadside CA$250.00 | ✅ | Q-005 record: the contracted product is shown, read-only, with its contract number |
| 4 | Fill the required fields; submit once; wait | Redirect to details, no error / 5xx | Stock number `STK2551007`, In service date `2022-06-01` → Next (16:26:47Z) → Summary `/quote/7010/checkout` ("Roadside Protection saved"; warranty and roadside rows with Edit, Esthetic with its contract). One click on "Generate Contract" at **16:26:59Z** → `/quote/7010/details` at about 16:27:07Z with "The contracts have been generated successfully" | ✅ | The Summary step of this quote showed no Financing card (7009's did) — layout, recorded only |
| 5 | [Verification] Three rows; count rows in the Esthetic and roadside lists | Warranty and roadside now contracted; Esthetic the same contract; exactly one row in each list | **Extended warranty 26df1-866**, **Roadside Contract #2840**, **Esthetic protection PNA-0000000051** (same as step 2). `/permaplate-contracts`: **exactly 1** row for `2T1BURHE0NC551007` (37 scanned). `/road-side-protection-contracts`: **exactly 1** row "2840 … Checkout Owner2551-007" (30 scanned). Contract 2840: App Number **RHTWQ-2840**, OPEN_SUBMITTED, test storage links. Header now Back · Send compliance documents · Archive | ✅ | No second Esthetic contract (Q-005) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_007-step3-HeaderGenerateContractAfterEsthetic_Nov23_pass.png` — quote 7010 after the Esthetic contract: header still shows "Generate Contract"; PNA-0000000051 on the row; invoice #995 flash
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_007-step3-CheckoutEstheticShownContracted_Nov23_pass.png` — check-out roadside step; summary shows Esthetic with its contract and no Edit
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_007-step5-RowsWarrantyRoadsideSameEsthetic_Nov23_pass.png` — 26df1-866, PNA-0000000051, Contract #2840 on the quote page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_007-step5-PermaplateListOneRowForVin_Nov23_pass.png` — Esthetic list, one row for …551007
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_007-step5-RoadsideListOneRow2840_Nov23_pass.png` — roadside list, row 2840
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_007-step5-values_Nov23.txt` — values read at 16:27:14Z

### AP2551_008 — After every contract is generated in one submit, the "Checkout" button is no longer shown on the quote page — Step Results

| # | Action | Expected | Actual | Result | Comment |
|---|---|---|---|:---:|---|
| 1–3 | Not executed | — | Not executed: Q-002 is still unanswered. AP-2551 was read at 16:07Z and its only comment is our question 19596, with no reply | 🚫 | BLOCKED by Q-002 (Blocking). Inputs for the answer are recorded in AP2551_006 step 5 and AP2551_007 step 5: after generation the quote header no longer shows "Generate Contract", while `/quote/{id}/checkout` opened by address still shows an enabled "Generate Contract" submit |

**Screenshots:** none (not executed). The Q-002 highlight already exists: `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP-2551_Q-002_highlighted.png` (made 2026-11-19), so no new one was taken.

---

## Revisions

| Date | TC ID | Change | Reason |
|---|---|---|---|
| — | — | No test case was changed in this run | s4 only; s4c runs only on a Gate C rule C1 decision |

---

## Blocked / Skipped Test Cases

| TC ID | Status | What blocked it | What must happen first |
|---|---|---|---|
| AP2551_008 | 🚫 BLOCKED | Q-002 (Blocking, Open): which button "The “Checkout” button will not be visible" means — the header "Generate Contract" of AC block 1, or a control labelled "Checkout". Posted 2026-11-19 (comment 19596), no reply on 2026-11-23 | The ticket author answers Q-002 on AP-2551; then re-run AP2551_008 (it builds its own quote, warranty + Esthetic only) |

---

## Environment Observations

- **Check-out is a step wizard on Dev (AP-2567).** The header link goes to `/quote/{id}/checkout`, which answers 302 to the first product step that still needs data (`/checkout/product/warranty` on a quote without financing, `/checkout/product/roadside` when the quote has financing). Steps: Vehicle · Client · Products · Summary. Each product step posts to its own address and "Next" saves only that step; contracts are made only by the red **"Generate Contract"** on the Summary step (`POST /quote/{id}/checkout` → 302 → details, "The contracts have been generated successfully").
- **Required fields seen on the check-out steps (Q-007 record):** warranty — Financing company* (pre-selected from the quote financing when there is one); Esthetic protection — Financing company*; roadside — Policy Sale price*, Purchase type*, Stock number*, In service date* ("The date must be the same year as the vehicle's year."). GAP and creditor asked for nothing; the Summary went straight to "Generate Contract".
- **After generation, the check-out page still offers a submit.** `/quote/7009/checkout` opened by address after all five contracts existed shows the Summary with every contract number and an enabled "Generate Contract". It was not clicked, so whether it would make duplicates is not known. The quote page header no longer links there. Recorded for R3 as input to Q-002 / REQ-005 and Q-005.
- **Roadside purchase type:** the roadside step and AutoShield contracts 2839 and 2840 show purchaseType CASH (and purchaseState "New", isNew 1) on financed quotes with a used vehicle — matches AP-2554; not judged by AP-2551.
- **Warranty contract numbers from the check-out use the "26df1-" prefix** (26df1-865, 26df1-866) while the per-product page earlier today made APOP01-863 / -864 (AP-2550, program "Garantie de base AP"). The number sequence is shared. The prefix likely follows the program (this run used "Automation Test Program", whose program id is 26); recorded only.
- **AutoShield environment (Q-012):** both roadside contracts' PDF links point to AutoShield's test storage container (`autoshieldcontarinertest`); nothing showed the production system, so the stop rule did not trigger.
- **No invoice** was shown after either generate-all submit; the per-product Esthetic contract (AP2551_007 set-up) showed "Invoice #995 ($80) is created".
- The roadside step's Financing company list holds AutoShield lenders (Desjardins, BMO, Banque Scotia, …) and no "AutoCapital Canada"; it is not required and was left on "Choose".
- Knowledge lookup: none needed — every step was covered by the case text or the R2 rulings.
