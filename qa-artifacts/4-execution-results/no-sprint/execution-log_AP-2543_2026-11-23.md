# Execution Log — AP-2543 Voiding a quote's Roadside protection

---

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, stage execute of `stlc-ticket-pipeline`; batch 2026-11-23, Wave 2 slot 6)
**Ticket:** AP-2543 · **Spec ID:** AP2543 · **Run folder:** no-sprint
**Environment:** Dev
**Date:** 2026-11-23
**Base URL:** `https://v2dev.garantieavantageplus.ca`
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800
**Duration:** 2026-11-23T13:44Z → 13:53Z
**Account:** the shared QA dealer account from the `env` source, "Dev Environment" section (dealership 1380 "Test QA staging"). Credentials are not reproduced here.
**Test-case files:** `AP2543_TestCases_001-005.md`, `AP2543_TestCases_006-009.md` (9 cases, approved by qa-reviewer R2 round 2, 2026-11-19T05:06:17Z, Gate B rule B3, no promotion)

| Metric | Value |
|---|:---:|
| Total test cases | 9 |
| Passed | 5 |
| Failed | 0 |
| Blocked | 4 |
| Skipped | 0 |
| **Pass rate** | **55.6% (5 of 9)** |

**Before execution.**
- AP-2543 was read in Jira (read-only) at 13:43Z: status QC, 4 comments, the newest is still 19606 (Ken Nguyen). Neither Minh Lưu nor Nicolas-Eric Tain has confirmed "test server only", so Q-001 stays Open (Gate A, R1 2026-11-23) and no "Submit" was pressed anywhere.
- The environment check passed: the Dealer login and `/vehicle/915/details` answered normally. The `env-check` source is missing, so this login and first page load served as the smoke check.
- AP2543_006, 007 and 008 shipped BLOCKED by Q-001. Their set-up rows were **not** run, so they generated no contract.
- The `cleanup` source is missing, so nothing was removed. Every record made is listed below.

**Reviewer notes applied.**
- R2 round 2 F-1 (002 step 5 and 003 step 5): this rule would have applied only if a generated contract showed a status that does not start with `OPEN_`. All five contracts showed `OPEN_SUBMITTED`, so the rule never applied.
- R2 round 2 F-2: AP2543_001 used the address fallback for Generate Contract, as the Execution Context allows.
- R1 2026-11-23 Ruling 4: Ken Nguyen's failure-path sentence (comment 19606) was not used to judge anything. No step reached the failure path.

**Execution Context check.** Every fact in the two Execution Context sections held on Dev, with these differences (the sources win; recorded so the next design pass can update them):
- **No Make / Model / Year step.** On vehicle 915 the red **+** of "Roadside Protection" opens straight on "Product info" (5 tiers and Policy Sale price). The `domain` note from AP-2494 (2026-11-19 06:10Z) already says this; the timing note in the Execution Context (choose Make on the native select) is out of date.
- **Generate Contract was quick.** Each submit took 6–7 s on Dev (`POST … => 302` → `/quote/{id}/details`), not 20–30 s. Home phone pre-filled already dashed (`514-555-0543`).
- **Generate Contract was always reached at its address.** For every case the form was opened at `/quote/{id}/road-side-protection-create-contract?_locale=en`. This is the Execution Context fallback and the exact link of the row's ⋯ → "Generate Contract" item. The product was added through the red **+** link in every case.
- **A saved product shows the VIN warning twice.** Saving the product shows "Warning: There’s already a contract created for the same VIN. Contract #2697, 2698, 2793, 2795, …" twice, above the green "The Roadside protection coverage has been saved successfully". This was recorded word for word and not judged.
- **Quote numbers are not consecutive.** Quote 6943 was not made by this run. Another user or session created it between 6942 and 6944, and this run never touched it.

### Records this run left on Dev

Every client was created with First name `Void`, address 300 Rue Test, Montréal, Québec, H2X 1Y4, Home phone 514-555-0543, Work phone 514-555-0544, on vehicle 915 (Ford Focus 2008, VIN `1FAHP35NX8W239204`; Delivered at 2026-11-23, Price 20000). Each Roadside product used tier "Protection Hasards PNEU + ROUE | Standard | 12 months | 200$" and Policy Sale price 250. Each contract used In service date 2008-06-01.

| Case | Quote | Client email | Stock number | AutoShield contract (generated) | State left |
|---|---|---|---|---|---|
| AP2543_001 | 6942 | client.stage.2543001.134432@yopmail.com | STK2543-001 | **2822** (App Number RHTWQ-2822) | open, `OPEN_SUBMITTED` |
| AP2543_002 | 6944 | client.stage.2543002.134617@yopmail.com | STK2543-002 | **2823** (RHTWQ-2823) | open, `OPEN_SUBMITTED` |
| AP2543_005 | 6945 | client.stage.2543005.134847@yopmail.com | STK2543-005 | **2824** (RHTWQ-2824) | open, `OPEN_SUBMITTED` |
| AP2543_003 (quote A) | 6946 | client.stage.2543003.135026@yopmail.com | STK2543-003 | **2825** (RHTWQ-2825) | open, `OPEN_SUBMITTED` |
| AP2543_003 (quote B) | 6947 | client.stage.2543003b.135026@yopmail.com | — | none (Roadside product CA$250.00 only) | product, no contract |
| AP2543_009 | 6948 | client.stage.2543009.135204@yopmail.com | STK2543-009 | **2826** (RHTWQ-2826) | open, `OPEN_SUBMITTED` |

**Generated contract ids: 2822, 2823, 2824, 2825, 2826** (five, as the R2 generation-safety ruling allows). No contract was voided or cancelled. "Submit" was never pressed, and nothing touched 2697, 2698, 2782, 2793, 2794, 2803 or 2804 beyond the read-only status reads of AP2543_004. Every generated contract's documents link to the AutoShield storage container `autoshieldcontarinertest`. No page showed an AutoShield production host, so the stop condition of the generation-safety ruling did not fire. No invoice was raised.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2543_001 | The Roadside contract number on the quote page is a red link that opens that contract's page | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_001-step5-ContractPageId2822_Nov23_pass.png` | Red "Contract #2822" link with an external-link icon opens contract 2822 in the same tab |
| AP2543_002 | An open Roadside contract's page is titled "Roadside protection contract" and offers "Cancel" | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_002-step5-TitleStatusCancel_Nov23_pass.png` | Title word for word; "Cancel" enabled; OPEN_SUBMITTED shown; no badge |
| AP2543_003 | A contract address with the wrong quote or an unknown contract id answers without an error page | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_003-step5-QuoteAContractOpen_Nov23_pass.png` | Both bad addresses answer 404 "Page non trouvée"; quote A's contract unchanged |
| AP2543_004 | What a Roadside contract whose status does not start with OPEN_ offers instead of "Cancel" | High | 🚫 | 1 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_004-step2-LastContract2697Open_Nov23_blocked.png` | Test data not on Dev: all 19 Roadside contracts are OPEN_SUBMITTED (Q-004) |
| AP2543_005 | "Cancel" opens a confirmation modal with "Submit", and closing it leaves the contract open | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_005-step3-CancelModalWithSubmit_Nov23_pass.png` | Modal "Cancel contract" with Submit and No; "No" closes it; contract 2824 still open |
| AP2543_006 | "Submit" voids the open contract: success message, cancellation info, red "voided" badge and no more "Cancel" | High | 🚫 | 0 | 0 | — | BLOCKED by Q-001: no "Submit" on Dev until the AutoShield test server is confirmed |
| AP2543_007 | After a void the quote page marks the Roadside contract as cancelled, like a cancelled extended warranty | High | 🚫 | 0 | 0 | — | BLOCKED by Q-001: needs a voided contract; set-up rows not run |
| AP2543_008 | "Submit" from a second tab opened before the void gives no error page and no second void | Medium | 🚫 | 0 | 0 | — | BLOCKED by Q-001: presses "Submit" twice; set-up rows not run |
| AP2543_009 | Leaving the void modal with the Escape key or a click beside it keeps the contract open | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_009-step5-ContractStillOpenAfterEscOutside_Nov23_pass.png` | Escape and an outside click both close the modal; nothing posted; 2826 still open |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Step-by-Step Results

### AP2543_001 — The Roadside contract number on the quote page is a red link that opens that contract's page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Log in; `/vehicle/915/details` → Create quote, client 2543001 → Save; vehicle step Delivered at today, Price 20000 → Save | `/quote/{id}/details` loads; no "This value should not be blank." | URL = `/quote/6942/details`; flash "Vehicle saved"; "This value should not be blank." count = 0; email `client.stage.2543001.134432@yopmail.com` | ✅ | Quote 6942 created; Delivered at was pre-filled with 2026-11-23 |
| 2 `[Pre-Condition]` | Red **+** → tier PNEU + ROUE 12 m 200$, Policy Sale price 250 → Save; Generate Contract form (address fallback), Stock number STK2543-001, In service date 2008-06-01 → Generate Contract | Row shows "Contract #N", N not a forbidden id | Product flash: VIN warning listing "#2697, 2698, 2793, 2795, 2797, 2799, 2801, 2803, 2804, 2805, 2806" (twice) + "The Roadside protection coverage has been saved successfully"; after Generate Contract (6.9 s) URL = `/quote/6942/details`, flash "The Roadside protection coverage has been saved successfully", row = "Contract #2822  CA$250.00" | ✅ | Contract 2822 generated; not a forbidden id; Home phone pre-filled `514-555-0543` |
| 3 `[Verification]` | Read the Roadside row: link text, target, colour, icon | Link to `/quote/6942/auto-shield-contract/2822`, red text with an external-link icon | Link text = "Contract #2822"; href = `/quote/6942/auto-shield-contract/2822`; target attribute = none (same tab); computed colour = rgb(219, 0, 29) (red); icon = `<i class="fal fa-external-link">`; row also shows CA$250.00 and a download icon (`/quote/6942/road-side-protection-contract-download`, `target=_blank`); no status shown in the row | ✅ | Matches image A1's style (Q-010: nothing else shown in the row) |
| 4 | Click "Contract #2822" | Contract page opens within 15 s, no error page | GET `/quote/6942/auto-shield-contract/2822` => 200 in 3.2 s; same tab (1 tab open); heading "Roadside protection contract" | ✅ | Request line saved in `AP2543_001-step4-network_Nov23.txt` |
| 5 `[Verification]` | Read the contract page | Contract id on the page = 2822 | "Contract ID: 2822"; heading = "Roadside protection contract"; App Number RHTWQ-2822; Status Code OPEN_SUBMITTED | ✅ | The heading is judged in AP2543_002 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_001-step3-RedContractLinkRow_Nov23_pass.png` — quote 6942's Roadside row with the red "Contract #2822" link and its external-link icon outlined
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_001-step5-ContractPageId2822_Nov23_pass.png` — contract page with the heading and "Contract ID: 2822" outlined
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_001-step4-network_Nov23.txt` — request line, status and tab for the click

### AP2543_002 — An open Roadside contract's page is titled "Roadside protection contract" and offers "Cancel" — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote, client 2543002; vehicle step → Save | `/quote/{id}/details`; no blank-value message | Quote 6944; flashes "Client saved", "Vehicle saved"; blank-value message count = 0; email `client.stage.2543002.134617@yopmail.com` | ✅ | — |
| 2 `[Pre-Condition]` | Add the Roadside product (red **+**), Generate Contract (address fallback), STK2543-002 | Row shows "Contract #N" | Row = "Contract #2823  CA$250.00" after 6.2 s; flash "The Roadside protection coverage has been saved successfully" | ✅ | Contract 2823 generated |
| 3 | Type `/quote/6944/auto-shield-contract/2823?_locale=en` | Answers within 15 s, no error page | GET => 200; heading "Roadside protection contract" | ✅ | `AP2543_002-step3-network_Nov23.txt` |
| 4 | Reload (F5); do not click "Cancel" | Loads again, no error | GET => 200; Status Code shown = OPEN_SUBMITTED | ✅ | Status is displayed on this build (Q-002) |
| 5 `[Verification]` | Read title, status, buttons | (a) title "Roadside protection contract"; (b) status recorded; (c) "Cancel" shown and enabled; (d) no cancellation info, no red badge | (a) H1 = "Roadside protection contract"; (b) Status Code = OPEN_SUBMITTED; (c) link "Cancel" visible, class `btn btn-primary`, not disabled, href `/quote/6944/auto-shield-contract/2823/cancel`, `data-toggle="modal"`; (d) `.badge` count = 0, no "cancelled / voided" text | ✅ | Q-002 layout recorded below |

**Q-002 layout (recorded, not judged).** The top bar holds "Back" (→ `/quote/6944/details`), "Cancel", and "en" and "fr" PDF buttons (`/auto-shield-contract-pdf?pdfLink=…/autoshieldcontarinertest/…`). Below them come "Contract ID", an embedded PDF iframe, then the AutoShield field list: App Number, Status Code, Effective / Expiry Date, Term In Months, Tier, Product Name, about 15 Client fields, about 30 Vehicle fields, Coverage Km, Provincial Sales Tax, Total Tax CAD, Sale Price With Tax CAD, Deductible and Is Payed. The page has no "Details" tab, no "Quote" button and no "Open PDF in new tab" button, so it does not follow the image A2 layout.

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_002-step5-TitleStatusCancel_Nov23_pass.png` — contract 2823 after reload: title, Contract ID, Status Code OPEN_SUBMITTED and the enabled "Cancel" outlined
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_002-step3-network_Nov23.txt` — request lines for the typed address and the reload

### AP2543_003 — A contract address with the wrong quote or an unknown contract id answers without an error page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote A (client 2543003) | Loads, vehicle step saves | Quote 6946; "Vehicle saved"; blank-value message count = 0; email `client.stage.2543003.135026@yopmail.com` | ✅ | — |
| 2 `[Pre-Condition]` | Add product, Generate Contract on quote A (STK2543-003) | "Contract #N" | Row = "Contract #2825  CA$250.00" | ✅ | Contract 2825 generated |
| 3 `[Pre-Condition]` | Create quote B (client 2543003b), add the product, no contract | Price and ⋯ menu, no "Contract #" | Quote 6947; row = "Roadside Protection  CA$250.00"; menu = Edit · Generate Contract · Delete (`/quote/6947/cancel-product/roadside`); no "Contract #" | ✅ | email `client.stage.2543003b.135026@yopmail.com` |
| 4 | Type `/quote/6947/auto-shield-contract/2825?_locale=en`, then `/quote/6946/auto-shield-contract/999999999?_locale=en` | Each answers within 15 s; record final address, status, heading, contract details, "Cancel" | (1) GET => **404** in 0.5 s, no redirect; H1 "Page non trouvée", "Désolé, la page recherchée est introuvable"; contract 2825 details not shown; no "Cancel". (2) GET => **404** in 0.5 s, no redirect; same "Page non trouvée" page; no contract details; no "Cancel" | ✅ | Recorded for the product owner; the 404 page is French even with `?_locale=en` (known Dev behaviour) |
| 5 `[Verification]` | Review step 4; open `/quote/6946/auto-shield-contract/2825?_locale=en` | No 5xx, no technical-error page, no blank page; quote A's page: "Cancel" offered, no cancellation info, no red badge | Neither address gave 5xx, the "Erreur — Désolé, l'application éprouve des difficultés techniques" page or a blank page. Quote A: GET => 200, H1 "Roadside protection contract", Contract ID 2825, Status Code OPEN_SUBMITTED, "Cancel" count = 1, `.badge` count = 0, no cancellation text | ✅ | The page checks that the contract belongs to the quote (404 for the wrong quote) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_003-step5-WrongQuote404_Nov23_pass.png` — contract 2825 under quote B: "Page non trouvée" heading outlined
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_003-step5-UnknownContractId404_Nov23_pass.png` — contract 999999999 under quote A: "Page non trouvée" heading outlined
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_003-step5-QuoteAContractOpen_Nov23_pass.png` — quote A's contract 2825: Contract ID, Status Code and "Cancel" outlined
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_003-step4-network_Nov23.txt` — request lines and statuses for the three addresses (a screenshot cannot show the 404 status)

### AP2543_004 — What a Roadside contract whose status does not start with OPEN_ offers instead of "Cancel" — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open `/road-side-protection-contracts?_locale=en`, list every contract (all pages) | List loads; record count and ids | GET => 200; heading "Road side protection contracts"; columns Autoshield contract ID · VIN · Client · Phone · Price · Actions; 2 pages (10 + 9 rows) = 19 contracts: 2823, 2822, 2806, 2805, 2804, 2803, 2802, 2801, 2800, 2799, 2798, 2797, 2796, 2795, 2794, 2793, 2782, 2698, 2697 | ✅ | — |
| 2 `[Pre-Condition]` | Open each contract's Details page in list order, read the status only, never click "Cancel" | A contract with a non-`OPEN_` status is found | Every one of the 19 contract pages answered 200 and showed Status Code = OPEN_SUBMITTED. No contract had a status not starting with `OPEN_` | 🚫 | BLOCKED "test data not on Dev: no Roadside contract with a status not starting with OPEN_ (Q-004)"; per-contract list in `AP2543_004-step2-values_Nov23.txt` |
| 3 | Re-open the found contract and reload | — | Not run: no such contract | 🚫 | Blocked by step 2 |
| 4 `[Verification]` | Read status and buttons | — | Not run: no such contract | 🚫 | Blocked by step 2; "Cancel" was never clicked on any contract |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_004-step2-LastContract2697Open_Nov23_blocked.png` — the last contract read (2697), Contract ID and Status Code OPEN_SUBMITTED outlined
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP-2543_Q-004_highlighted_Nov23.png` — page 2 of the dealer contract list, table outlined (Q-004 question screenshot)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_004-step2-values_Nov23.txt` — every contract id, its quote, the request status and the status read

### AP2543_005 — "Cancel" opens a confirmation modal with "Submit", and closing it leaves the contract open — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote, client 2543005; vehicle step → Save | Loads; no blank-value message | Quote 6945; "Client saved", "Vehicle saved"; blank-value message count = 0; email `client.stage.2543005.134847@yopmail.com` | ✅ | — |
| 2 `[Pre-Condition]` | Add product, Generate Contract (STK2543-005); open `/quote/6945/auto-shield-contract/2824?_locale=en` | "Contract #N"; contract page with "Cancel" | Row = "Contract #2824  CA$250.00"; contract page GET => 200; Status Code = OPEN_SUBMITTED; "Cancel" link href `/quote/6945/auto-shield-contract/2824/cancel`, `data-toggle="modal"` | ✅ | Contract 2824 generated |
| 3 | Click "Cancel" | Modal opens within 5 s with "Submit"; record title, message, buttons, inputs | Modal `#myModal` visible: title (H1) "Cancel contract"; label "Are you sure you want to cancel this contract?"; buttons "Submit" (`button#form_save`, type submit) and "No" (link, `data-dismiss="modal"`, href `/quote/6945/details`); no visible input (hidden `form[text]` and token only); form POSTs to `/quote/6945/auto-shield-contract/2824/cancel` | ✅ | Q-005 recorded and accepted; "Submit" not clicked |
| 4 | Close the modal with "No" | Modal closes, no error page, no void flash | Modal visible = false; URL unchanged (`/quote/6945/auto-shield-contract/2824?_locale=en`); no flash; no request sent | ✅ | Close control used: "No" |
| 5 `[Verification]` | Reload the contract page; open the quote page | "Cancel" still offered; no cancellation info or badge; status same as step 2; quote row "Contract #N" with no cancelled marker | Reload GET => 200; Status Code = OPEN_SUBMITTED (same as step 2); "Cancel" count = 1; `.badge` count = 0; no cancellation text. Quote 6945 row = "Contract #2824  CA$250.00" + download icon; `fa-minus-circle` count = 0; no "Cancelled" | ✅ | `AP2543_005-step5-values_Nov23.txt` |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_005-step3-CancelModalWithSubmit_Nov23_pass.png` — the "Cancel contract" modal with "Submit" and "No", outlined
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_005-step5-ContractStillOpenAfterNo_Nov23_pass.png` — contract 2824 after reload: Status Code OPEN_SUBMITTED and "Cancel" outlined
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_005-step5-QuoteRowNoCancelledMarker_Nov23_pass.png` — quote 6945's Roadside row (outlined), "Contract #2824" with no cancelled marker
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_005-step5-values_Nov23.txt` — the values read before and after

### AP2543_006 — "Submit" voids the open contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | (set-up rows and void) | — | Not run. Designed BLOCKED; Q-001 is still Open (R1 2026-11-23: reply 19606 is from someone in `not_developers` and its part (b) reads two ways; no later comment) | 🚫 | BLOCKED by Q-001 — a comment from Minh Lưu or Nicolas-Eric Tain confirming the AutoShield test server is needed first |

### AP2543_007 — After a void the quote page marks the Roadside contract as cancelled — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | (set-up rows, void, quote page) | — | Not run. Needs a voided contract; set-up rows not run | 🚫 | BLOCKED by Q-001 |

### AP2543_008 — "Submit" from a second tab opened before the void — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | (set-up rows, two voids) | — | Not run. Presses "Submit" twice; set-up rows not run | 🚫 | BLOCKED by Q-001 |

### AP2543_009 — Leaving the void modal with the Escape key or a click beside it keeps the contract open — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote, client 2543009; vehicle step → Save | Loads; no blank-value message | Quote 6948; "Vehicle saved"; blank-value message count = 0; email `client.stage.2543009.135204@yopmail.com` | ✅ | — |
| 2 `[Pre-Condition]` | Add product, Generate Contract (STK2543-009); open the contract page | "Contract #N"; "Cancel", no cancellation info or badge | Row = "Contract #2826  CA$250.00"; contract page GET => 200; Status Code = OPEN_SUBMITTED; "Cancel" count = 1; `.badge` count = 0 | ✅ | Contract 2826 generated |
| 3 | Click "Cancel"; press Escape | Record whether Escape closes it; no void flash, no error | Modal opened ("Cancel contract / Are you sure you want to cancel this contract? / Submit No"); after Escape, modal visible = false; no flash; requests = GET `…/2826/cancel` only (modal content) | ✅ | Escape closes the modal (Q-005); fallback not needed |
| 4 | Click "Cancel" again; click the darkened area outside | Record whether the outside click closes it; no void flash, no error | Modal content box at y 28–216; click at (640, 516) hit `DIV#myModal.modal` (backdrop); modal visible = false; no flash; requests = GET `…/2826/cancel` only | ✅ | Outside click closes the modal (Q-005); fallback not needed |
| 5 `[Verification]` | Reload the contract page; open the quote page | "Cancel" still offered; no cancellation info or badge; status same as step 2; quote row with no cancelled marker | Reload GET => 200; Status Code = OPEN_SUBMITTED (same); "Cancel" count = 1; `.badge` count = 0; no cancellation text. Quote 6948 row = "Contract #2826  CA$250.00"; `fa-minus-circle` count = 0; no "Cancelled" | ✅ | `AP2543_009-step5-values_Nov23.txt` |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_009-step5-ContractStillOpenAfterEscOutside_Nov23_pass.png` — contract 2826 after reload: Status Code OPEN_SUBMITTED and "Cancel" outlined
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_009-step5-QuoteRowNoCancelledMarker_Nov23_pass.png` — quote 6948's Roadside row (outlined), "Contract #2826" with no cancelled marker
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_009-step5-values_Nov23.txt` — the values read, the close results and the requests seen
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP-2543_Q-002_highlighted_Nov23.png` — contract 2826's page with the "Status Code" field outlined (Q-002 question screenshot: this build displays the status)

---

## Blocked / Skipped Test Cases

| TC ID | Status | Reason |
|---|:---:|---|
| AP2543_004 | 🚫 | Test data not on Dev: no Roadside contract with a status not starting with `OPEN_` (Q-004). All 19 contracts on the dealer list read OPEN_SUBMITTED on 2026-11-23. It can run once AutoShield reports a paid or voided contract for this dealer. |
| AP2543_006 | 🚫 | Q-001 (Blocking, Open): no "Submit" on Dev until Minh Lưu or Nicolas-Eric Tain confirms in a comment that Dev voids only at the AutoShield test server. Set-up rows not run. |
| AP2543_007 | 🚫 | Q-001, as above. The case needs a voided contract. |
| AP2543_008 | 🚫 | Q-001, as above. The case presses "Submit" twice. |

No Q-001 question screenshot was taken. Q-001 is about the environment, so there is no screen to show (R1 2026-11-23, Ruling 3).

---

## Environment Observations

- **Environment: Dev.** Every page answered quickly. Generate Contract took 6–7 s, and contract pages 0.5–3 s. No HTTP 5xx and no technical-error page were seen.
- **AutoShield storage.** Every generated contract's en/fr PDF links point to `autoshieldstorage.blob.core.windows.net/autoshieldcontarinertest/…`, the test container already seen by AP-2494 R3. This is the storage location only. It does not prove which host receives a void (R1 Ruling 2).
- **Observation outside this ticket's scope (not judged).** The embedded PDF of each generated contract shows on page 1 the title "Protection Hasards Routiers ILLIMITÉ — Contrat de service". The contract page itself reads Product Name "Protection Hasards PNEU + ROUE" and Tier "Standard", which is the tier that was chosen. This belongs to contract generation and the PDF (AP-2505 / AP-2518 area), not to the void. It is listed for the QA lead to route.
- **Observation outside this ticket's scope (not judged).** The quote page's vehicle line shows "Delivery date: Nov 22, 2026", but the vehicle step was saved with Delivered at = 2026-11-23 (pre-filled with the run date). This may be a time-zone display offset.
- **The roadside product modal on vehicle 915 no longer has the Make / Model step.** This matches `domain` (AP-2494 note, 2026-11-19).
