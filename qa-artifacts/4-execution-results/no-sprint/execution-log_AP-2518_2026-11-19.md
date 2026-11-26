# Execution Log — AP-2518

> Written by the **stlc-manual-executor** skill (run by `stlc-worker`, QA batch 2026-11-19, Wave 2 slot 2).

---

## Execution Summary

**Ticket:** AP-2518 — [BUG-002][AP2494_005, AP2494_008] Opening the roadside "Generate Contract" page of a quote returns an HTTP 500 error page (bug re-test)
**Environment:** Dev
**Executed by:** QA Agent — Manual Executor Skill
**Date:** 2026-11-19
**Base URL:** https://v2dev.garantieavantageplus.ca/
**Browser:** Chromium (Playwright), viewport 1280 × 800
**Duration:** 2026-11-19T04:21:44Z → 2026-11-19T04:28:59Z
**Account:** Dealer account of the `env` "Dev Environment" section, dealership 1380 shown as "Test QA staging". The shared browser was already signed in to the dealer portal when the run started, so no login form was filled.
**Test-case files:** `qa-artifacts/3-test-cases/AP2518_TestCases_001-005.md`, `qa-artifacts/3-test-cases/AP2518_TestCases_006-006.md`
**Gate B:** decided by qa-reviewer (R2 round 3), rule B3 — execute AP2518_001–004; AP2518_005 and AP2518_006 stay retired as SKIPPED.
**Smoke check (`env-check`):** source missing on this project; the orchestrator's environment health check passed at 04:04Z.

| Metric | Value |
|---|:---:|
| Total test cases | 6 |
| Passed | 4 |
| Failed | 0 |
| Blocked | 0 |
| Skipped | 2 (AP2518_005, AP2518_006 — retired by review R2 F-1) |
| **Pass rate** | **100% (4 PASS of 4 cases run; 6 cases − 2 SKIPPED)** |

**Did this re-test reproduce the HTTP 500 on `/quote/{id}/road-side-protection-create-contract`?** **No.** Every load of that address in this run answered HTTP 200 — 3 opens from the ⋯ menu and 2 typed addresses, on new quotes 6856 and 6857 and on the earlier-failing quote 6479 — and both submits answered 302 to the quote page with a contract created. The browser console showed no 500 for that address.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2518_001 | Roadside contract page opens from the ⋯ menu and by its address on a new quote for vehicle 915, with no HTTP 500 | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_001-step5-BothEntryPointsOpen_Nov19_pass.png` | Quote 6856: both entry points open the contract form at HTTP 200 |
| AP2518_002 | Generating a roadside contract for vehicle 915, whose VIN already has contracts, gives a contract or a clear message | High | ✅ | 3 (+1 not needed) | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_002-step4-RoadsideContract2793_Nov19_pass.png` | Contract #2793 created on quote 6856 at the first submit |
| AP2518_003 | A dealer generates a roadside contract for a new vehicle with no earlier roadside contract | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_003-step5-ContractListRow2794_Nov19_pass.png` | New VIN 2T1BURHE0NC518003: contract #2794, listed on the contract list |
| AP2518_004 | The roadside contract page opens without an error on a quote that returned HTTP 500 earlier in November | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_004-step4-Quote6479RowUnchanged_Nov19_pass.png` | Quote 6479 (failed 4 of 4 tries in the report) now opens at HTTP 200; nothing submitted |
| AP2518_005 | The quote list's Contracts cell shows the roadside contract just generated (AP2494_005 trigger) | Medium | ⏭️ | — | — | — | Retired (R2 F-1); AP-2494 re-runs AP2494_005 in this batch |
| AP2518_006 | A quote holding a roadside and a creditor contract lists both in its Contracts cell (AP2494_008 trigger) | Medium | ⏭️ | — | — | — | Retired (R2 F-1); AP-2494 re-runs AP2494_008 in this batch |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Step-by-Step Results

### AP2518_001 — Roadside contract page opens from the ⋯ menu and by its address on a new quote for vehicle 915, with no HTTP 500 — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open `/vehicle/915/details?_locale=en` → Create quote; client Retest / Roadside2518-001 / `client.stage.2518001.042213@yopmail.com` → Save; `/quote/{id}/vehicle` Delivery date 2026-11-19, Price 20000 → Save | `/quote/{id}/details` loads with no error page; the vehicle step saves with no "This value should not be blank."; record quote id, email and any flash | URL = `/quote/6856/details`; H1 = "#6856 - Retest Roadside2518-001 1FAHP35NX8W239204"; flash after the client save = "Client saved". Vehicle step: `POST /quote/6856/vehicle` → 302 → `/quote/6856/details` (200), flash = "Vehicle saved", no "This value should not be blank." | ✅ | Quote 6856 created. The Delivery date field was pre-filled 2026-11-18 and was set to 2026-11-19 (UTC today) |
| 2 `[Pre-Condition]` | Roadside row red + → Make Ford, Model Focus, Year 2008 → Continue; tier "PNEU + ROUE \| Standard \| 12 months \| 200$", Policy Sale price 25000 → Save | Roadside row shows a price and a ⋯ menu and no "Contract #"; record any flash and any warning about existing contracts | The modal opened with VIN `1FAHP35NX8W239204` and Year 2008 pre-filled and Make/Model "Choose"; Ford / Focus chosen → Continue → 5 tiers listed. After Save: Roadside row = "CA$25,000.00" with a ⋯ button, no "Contract #". Flashes: "Warning: There’s already a contract created for the same VIN. Contract #2697, 2698" (shown 3 times) and "The Roadside protection coverage has been saved successfully" | ✅ | The existing-contract warning text is recorded as asked; it appears three times in a row (observation only) |
| 3 | Roadside row ⋯ → Generate Contract; wait up to 15 s; do not submit | Page-open rule met: roadside contract form for this quote with its product and a Generate Contract submit, or a reason message; record address, H1, status | Final URL = `/quote/6856/road-side-protection-create-contract` (same tab, full page, no modal); request `GET …/quote/6856/road-side-protection-create-contract` = 200; H1 = "Road Side protection program"; Back link = `/quote/6856/details`; "Road Side Protection Option" = "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; red "Generate Contract" submit button visible = true; owner fields pre-filled with Retest / Roadside2518-001 | ✅ | No "Loading..." dialog, no 500. Request lines in `AP2518_001-step3-network_Nov19.txt` |
| 4 | Open `/quote/6856/details?_locale=en`, then type `/quote/6856/road-side-protection-create-contract?_locale=en`; do not submit | Page-open rule met (same FAIL list as step 3); record address, H1 and every request status | `GET /quote/6856/details?_locale=en` = 200; `GET /quote/6856/road-side-protection-create-contract?_locale=en` = 200, no redirect hop; final URL = `/quote/6856/road-side-protection-create-contract?_locale=en`; H1 = "Road Side protection program"; same product option and "Generate Contract" submit as step 3 | ✅ | The typed address that answered 500 in the report now opens the form. Request lines in `AP2518_001-step4-network_Nov19.txt` |
| 5 `[Verification]` | Compare the pages of steps 3 and 4 and read the browser console | Both pages met the page-open rule; no HTTP 500 for `road-side-protection-create-contract` in the console | Both pages = the same roadside contract form for quote 6856 (H1 "Road Side protection program", product option, Generate Contract submit). Console errors for the session: none for `road-side-protection-create-contract`; the only 500 lines are for `/compliance-documents/send` and were logged before this run started (other tickets' sessions in the same browser) | ✅ | Screenshots of both final pages and of the step-5 comparison listed below |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_001-step3-RoadsideFormFromMenu_Nov19_pass.png` — full page of the contract form reached from the ⋯ menu on quote 6856
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_001-step4-RoadsideFormByAddress_Nov19_pass.png` — full page of the same form reached by typing its address
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_001-step5-BothEntryPointsOpen_Nov19_pass.png` — final state: the form open by address, H1 "Road Side protection program", Program Summary with the tier
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_001-step3-network_Nov19.txt` — request lines, step 3
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_001-step4-network_Nov19.txt` — request lines, step 4

### AP2518_002 — Generating a roadside contract for vehicle 915, whose VIN already has contracts, gives a contract or a clear message — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open `/quote/6856/details?_locale=en` (the quote AP2518_001 made) | Roadside row shows a price and a ⋯ menu and no "Contract #"; record the quote id | URL = `/quote/6856/details?_locale=en` (200); Roadside row = "CA$25,000.00" with a ⋯ button, no "Contract #" | ✅ | Reused quote 6856 as the case allows; nothing created in this step |
| 2 | ⋯ → Generate Contract; Stock number `STK2518-002`, In service date `2008-06-01`, Home phone `514-555-0518`; click Generate Contract once, wait up to 30 s | Before submit, page-open rule met; after submit a page within 30 s that is not an error page, blank, 5xx or stuck dialog; record address, statuses and any flash | Before submit: `GET /quote/6856/road-side-protection-create-contract` = 200, H1 "Road Side protection program", product option and Generate Contract submit visible; Home phone was already pre-filled `514-555-0518`. Submit: `POST /quote/6856/road-side-protection-create-contract` = 302 → `GET /quote/6856/details` = 200 within about 30 s; flash = "The Roadside protection coverage has been saved successfully" | ✅ | No validation refusal, no error page. Request lines in `AP2518_002-step2-network_Nov19.txt` |
| 3 | Only after a validation refusal: correct once and resubmit | Not needed when step 2 had no refusal | Not needed — step 2 had no field message and no page-level validation flash | ✅ | Recorded "not needed" as the case says; no second submit made |
| 4 `[Verification]` | Open `/quote/6856/details?_locale=en` and read the Roadside row | PASS when the row shows "Contract #N" (record N) or a readable "no contract for this VIN" message | Roadside row = "Roadside Protection Contract #2793 · CA$25,000.00"; link = `/quote/6856/auto-shield-contract/2793`; no ⋯ menu on the row any more | ✅ | Contract **2793** created on VIN `1FAHP35NX8W239204`, which already held 2697 and 2698 — the build creates a third contract rather than refusing |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_002-step4-RoadsideContract2793_Nov19_pass.png` — quote 6856, Roadside row showing "Contract #2793"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_002-step2-network_Nov19.txt` — page-open and submit request lines

### AP2518_003 — A dealer generates a roadside contract for a new vehicle with no earlier roadside contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open `/vehicle/new/edit/PASSENGER?_locale=en`; VIN `2T1BURHE0NC518003`, Toyota / Corolla / 2022, Price 20000, Kilometers 15000, used, GASOLINE, Automatic, 4 cylinders, 1.8 Litre, Particular → Save | `/vehicle/{vid}/details` opens with the VIN; record vehicle id, VIN and path | The direct address showed the "Add a vehicle" form (no UI fallback needed). After Save: URL = `/vehicle/1370/details`, H1 = "Vehicle VIN:2T1BURHE0NC518003", flash "Vehicle saved" | ✅ | Vehicle **1370**, VIN `2T1BURHE0NC518003` accepted (the reserved VIN; fallback VIN not used) |
| 2 `[Pre-Condition]` | Create quote; client Retest / Roadside2518-003 / `client.stage.2518003.042613@yopmail.com` → Save; `/quote/{id}/vehicle` Delivery date 2026-11-19, Price 20000 → Save | `/quote/{id}/details` loads with no error page; no "This value should not be blank."; record quote id and email | URL = `/quote/6857/details`; H1 = "#6857 - Retest Roadside2518-003 2T1BURHE0NC518003"; flash "Client saved". Vehicle step → `/quote/6857/details`, flash "Vehicle saved", no blank-value message | ✅ | Quote **6857** created |
| 3 `[Pre-Condition]` | Roadside row red + → Toyota / Corolla / 2022 → Continue; tier "PNEU + ROUE \| Standard \| 12 months \| 200$", Policy Sale price 250 → Save | Roadside row shows a price and a ⋯ menu and no "Contract #" | Modal opened with VIN `2T1BURHE0NC518003` and Year 2022 pre-filled, Make/Model empty; Toyota / Corolla → Continue → tiers listed. After Save: Roadside row = "CA$250.00" with ⋯, no "Contract #"; flash "The Roadside protection coverage has been saved successfully"; no existing-contract warning | ✅ | — |
| 4 | ⋯ → Generate Contract; check page-open rule; Stock number `STK2518-003`, In service date `2022-06-01`, Home phone `514-555-0538`; click Generate Contract once, wait up to 30 s | Page-open rule met; submit lands within 30 s on a page that is not an error page, blank or 5xx; record address and submit status | Page open: `GET /quote/6857/road-side-protection-create-contract` = 200, H1 "Road Side protection program", option "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", Generate Contract submit visible; no required field left empty before submit. Submit: `POST /quote/6857/road-side-protection-create-contract` = 302 → `GET /quote/6857/details` = 200 within about 30 s; flash "The Roadside protection coverage has been saved successfully" | ✅ | No validation refusal, so no resubmit. Request lines in `AP2518_003-step4-network_Nov19.txt` |
| 5 `[Verification]` | Read the Roadside row on `/quote/6857/details?_locale=en`, then open `/road-side-protection-contracts?_locale=en` | Row shows "Contract #N" **and** the contract list has a row with N and the step-1 VIN | Row = "Roadside Protection Contract #2794 · CA$250.00" (link `/quote/6857/auto-shield-contract/2794`). Contract list (H1 "Road side protection contracts") first row = `2794 · 2T1BURHE0NC518003 · Retest Roadside2518-003 · 514-555-0538 · 250.00 $ · Details → /quote/6857/auto-shield-contract/2794`; second row = 2793 (AP2518_002) | ✅ | End-to-end path the bug blocked now works for a VIN with no roadside history |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_003-step5-RoadsideContract2794Row_Nov19_pass.png` — quote 6857, Roadside row showing "Contract #2794"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_003-step5-ContractListRow2794_Nov19_pass.png` — dealer contract list with row 2794 for VIN 2T1BURHE0NC518003 (final state)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_003-step4-network_Nov19.txt` — page-open and submit request lines

### AP2518_004 — The roadside contract page opens without an error on a quote that returned HTTP 500 earlier in November — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open `/quote/{id}/details?_locale=en` for the candidates in order, stop at the first usable one | A usable quote is found; record each candidate opened and why | Candidate **6479** (first in order): `GET /quote/6479/details?_locale=en` = 200, H1 "#6479 - Roadie Contrat-956 1FAHP35NX8W239204", no error page, Roadside row = "CA$200.00" with ⋯ (Edit · Generate Contract · Delete), no "Contract #" → usable. Candidates 6480 and 6568–6573 were not opened (stop at first usable) | ✅ | 6479 is one of the two quotes the report says failed 4 of 4 tries |
| 2 | ⋯ → Generate Contract; wait up to 15 s; do not submit | Page-open rule met; record address, H1, status | `GET /quote/6479/road-side-protection-create-contract` = 200; final URL = `/quote/6479/road-side-protection-create-contract`; H1 = "Road Side protection program"; Back = `/quote/6479/details`; option = "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; Generate Contract submit present | ✅ | Not submitted. Request lines in `AP2518_004-step2-network_Nov19.txt` |
| 3 | Open `/quote/6479/details?_locale=en`, then type `/quote/6479/road-side-protection-create-contract?_locale=en`; do not submit | Page-open rule met; record address, H1, every request status | `GET /quote/6479/details?_locale=en` = 200; `GET /quote/6479/road-side-protection-create-contract?_locale=en` = 200, no redirect hop; final URL as typed; H1 "Road Side protection program"; same option and submit | ✅ | Not submitted. Request lines in `AP2518_004-step3-network_Nov19.txt` |
| 4 `[Verification]` | Read the console for steps 2–3; open `/quote/6479/details?_locale=en` and read the Roadside row | Both entry points met the rule; no 500 for the address in the console; row still shows ⋯ and no "Contract #" | Console: no error for `road-side-protection-create-contract` (only the pre-run `/compliance-documents/send` 500 lines and `/login` "$ is not defined" lines from earlier sessions). Row = "Roadside Protection CA$200.00 Edit Generate Contract Delete", contract shown = false | ✅ | Quote 6479 left exactly as found — its Contracts cell for the AP-2494 automation is unchanged |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_004-step2-Quote6479FormFromMenu_Nov19_pass.png` — contract form for quote 6479 reached from the ⋯ menu
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_004-step3-Quote6479FormByAddress_Nov19_pass.png` — the same form reached by typing its address
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_004-step4-Quote6479RowUnchanged_Nov19_pass.png` — quote 6479 after the check: Roadside row CA$200.00 with ⋯, no contract (final state)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_004-step2-network_Nov19.txt` — request lines, step 2
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_004-step3-network_Nov19.txt` — request lines, steps 3–4

---

## Blocked / Skipped Test Cases

| TC ID | Status | Reason |
|---|:---:|---|
| AP2518_005 | ⏭️ | Retired by review R2 F-1: it judges AP-2494 REQ-002 AC 3 (the `/quotes` Contracts cell), not this bug's Expected line; AP-2494 re-runs AP2494_005 later in this batch |
| AP2518_006 | ⏭️ | Retired by review R2 F-1: duplicate of AP2494_008, re-run by AP-2494 later in this batch |

---

## Records left behind on Dev

| Record | Id | Made by |
|---|---|---|
| Quote on vehicle 915 (client `client.stage.2518001.042213@yopmail.com`, Retest Roadside2518-001), roadside product CA$25,000.00 | quote **6856** | AP2518_001 |
| AutoShield roadside contract on VIN `1FAHP35NX8W239204` (third on this VIN after 2697, 2698) | contract **2793** (quote 6856) | AP2518_002 |
| Inventory vehicle Toyota Corolla 2022, VIN `2T1BURHE0NC518003` | vehicle **1370** | AP2518_003 |
| Quote (client `client.stage.2518003.042613@yopmail.com`, Retest Roadside2518-003), roadside product CA$250.00 | quote **6857** | AP2518_003 |
| AutoShield roadside contract on VIN `2T1BURHE0NC518003` | contract **2794** (quote 6857) | AP2518_003 |

Quote 6479 was opened read-only and not changed. Quote 6597 was not touched. Invoices were not checked (not part of these cases).

---

## Environment Observations

- **The HTTP 500 was not reproduced.** All five loads of `/quote/{id}/road-side-protection-create-contract` (quotes 6856, 6857, 6479; ⋯ menu and typed address) answered 200, and both submits answered 302 with a contract created. Later slots (AP-2553, AP-2494) should not mark an HTTP 500 on this address "BLOCKED — AP-2518" on the strength of this run: this re-test did not see it.
- **The contract page layout differs from the 2026-11-07 notes** (recorded, not judged — the check-out Stories own the layout): left card "Owner information" (not "Owner identification"); right column "Vehicle identification" card with the summary "Ford · Focus · 2008 · 1FAHP35NX8W239204 · CA$20,000.00", then "Program Summary" (the 11-07 notes say there was no "Program Summary" heading) and a "Financing information" group. Home phone now pre-fills in the dashed form (`514-555-0518`), so the 11-07 phone-format refusal did not occur.
- **Existing-contract warning:** saving a roadside product on vehicle 915 shows "Warning: There’s already a contract created for the same VIN. Contract #2697, 2698" three times in a row above the success flash. Generating a contract on that VIN is still allowed (contract 2793 created).
- The Delivery date on `/quote/{id}/vehicle` was pre-filled with 2026-11-18 (the day before, UTC) on both new quotes; it was set to 2026-11-19 as the cases ask.
- The add-roadside modal's Make and Model are Bootstrap-select controls; the hidden native `select` accepts the choice and the models list loads (`GET …/road-side-protection/get-models?make=30%3AFord` = 200).
- Each contract submit took close to the 30 s wait (as on 2026-11-07, about 20 s).
- `env-check` and `cleanup` sources are missing on this project; nothing was cleaned up.
