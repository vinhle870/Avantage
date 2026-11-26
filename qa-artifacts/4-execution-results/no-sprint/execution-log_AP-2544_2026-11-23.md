# Execution Log — AP-2544: Standardize the vehicule section when generating a contract

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, batch 2026-11-23 Wave 2 slot 7)
**Date:** 2026-11-23
**Environment:** Dev
**Base URL:** https://v2dev.garantieavantageplus.ca/ (dealer portal, dealer 1380 "Test QA staging"; account from the `env` source, Dev section — not written here)
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800
**Duration:** 2026-11-23T14:01Z → 2026-11-23T14:23Z
**Test cases:** qa-artifacts/3-test-cases/AP2544_TestCases_001-005.md, _006-010.md, _011-014.md (approved at R2 round 2, 2026-11-19T05:14:28Z)
**Ticket check:** AP-2544 read in Jira at 14:00Z (read-only): status QC, one comment (Ken Nguyen, 2026-11-05) — no new comment since design.
**Smoke check:** the `env-check` source is missing; login and the dealer dashboard loaded at 14:02Z, used as the smoke check.

| Metric | Value |
|---|:---:|
| Total test cases | 14 |
| Passed | 8 |
| Failed | 6 |
| Blocked | 0 |
| Skipped | 0 |
| **Pass rate** | **57.1% (8 of 14)** |

**Main finding.** The AP-2544 change is only partly on Dev. On all five Generate Contract pages the vehicle card is still headed **"Vehicle identification"**, and on the Extended warranty, Esthetic protection, GAP and Creditor pages there is **no In service date input at all**. On the Roadside page the vehicle card is in the right-hand column (the owner card is on the left), and the In service date input is only in "Program Summary". What works: the card is pre-filled from the quote (price CA$22,000, not the inventory CA$18,000, on every page), every vehicle value except the VIN is read-only text, a changed VIN is saved on the inventory vehicle (warranty and roadside), and a blank VIN or a blank roadside In service date is refused with the message inside the card that holds the input.

**Batch ruling Q-015 (2026-11-23, Blocking, Open; scope widened by R3 round 1 F-1).** The vehicle-card heading check is recorded and marked BLOCKED by Q-015 — not judged — on the GAP (AP2544_003) and Creditor (AP2544_004) pages (AP-2504 AC 2 vs AP-2544 AC 1), on the Esthetic page (AP2544_002, AP-2506 AC 2 "Vehicle identification" in a left column vs AP-2544 AC 1) and on the Roadside page (AP2544_005, AP-2505 AC 2 "Vehicle identification" in a right column vs AP-2544 AC 1; the Roadside column check is BLOCKED too — see also AP-2505 Q-001). All four cases still FAIL on the missing In service date input in the vehicle card (REQ-004), which does not depend on Q-015. The Extended warranty heading (AP2544_001) stays a FAIL under REQ-001: AP-2503 names no vehicle-card heading, so AP-2544 is the only source.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2544_001 | Extended warranty page: Vehicle information card | High | ❌ | 3 | 2 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_001-step5-WarrantyVehicleIdentificationNoServiceDate_Nov23_fail.png` | Heading "Vehicle identification"; no In service date input |
| AP2544_002 | Esthetic protection page: Vehicle information card | High | ❌ | 3 | 2 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_002-step5-EstheticVehicleIdentificationNoServiceDate_Nov23_fail.png` | No In service date input (REQ-004); heading check BLOCKED by Q-015 (AP-2506 AC 2); price OK (AP-2556 not seen) |
| AP2544_003 | GAP page: Vehicle information card | High | ❌ | 3 | 2 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_003-step5-GapVehicleCardNoServiceDate_Nov23_fail.png` | No In service date input; heading check BLOCKED by Q-015 |
| AP2544_004 | Creditor page: Vehicle information card | High | ❌ | 3 | 2 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_004-step5-CreditorVehicleCardNoServiceDate_Nov23_fail.png` | No In service date input; heading check BLOCKED by Q-015 |
| AP2544_005 | Roadside page: Vehicle information card | High | ❌ | 4 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_005-step5-RoadsideVehicleCardRightColumnServiceDateInSummary_Nov23_fail.png` | In service date only in Program Summary (REQ-004); heading and column checks BLOCKED by Q-015 (AP-2505 AC 2) |
| AP2544_006 | Warranty contract with a changed VIN saves the VIN on the vehicle | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_006-step4-VehicleHeadingNewVin_Nov23_pass.png` | Vehicle 1406 now "…544906"; APOP01-859. No In service date input to fill |
| AP2544_007 | New quote on that vehicle shows the saved VIN | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_007-step4-NewQuoteCardNewVinNoServiceDate_Nov23_pass.png` | VIN …544906 carried over; In service date not observable (Q-009) |
| AP2544_008 | Esthetic page refuses a blank VIN, then generates | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_008-step3-BlankVinRefusedInVehicleCard_Nov23_pass.png` | Message in vehicle card; one contract PNA-0000000044 |
| AP2544_009 | GAP contract with In service date blank | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_009-step5-QuoteGapContractBlankDate_Nov23_pass.png` | AVPG000091 generated; no In service date input exists |
| AP2544_010 | Creditor contract generated as usual | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_010-step5-QuoteCreditorContract_Nov23_pass.png` | AVP000198 generated; In service date could not be typed (no input) |
| AP2544_011 | Roadside page refuses blank In service date and blank VIN | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_011-step4-BlankVinRefusedInVehicleCard_Nov23_pass.png` | Both refused; no contract created |
| AP2544_012 | Roadside Purchase/Delivery dates in Product Summary, saved on the quote | High | ❌ | 4 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_012-step5-QuoteDeliveryDateNov9NotNov10_Nov23_fail.png` | Delivery date typed 2026-11-10 saved as 2026-11-09 |
| AP2544_013 | VIN of another inventory vehicle | Low | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_013-step5-OtherVehicleUnchanged_Nov23_pass.png` | Generated; both vehicles now carry …544001; other vehicle unchanged |
| AP2544_014 | Roadside contract with a changed VIN saves it on the vehicle | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_014-step4-VehicleHeadingNewVin_Nov23_pass.png` | Vehicle 1413 now "…544914"; AutoShield Contract #2828; In service date not observable |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Step-by-Step Results

### AP2544_001 — Extended warranty contract page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Add vehicle Build V, VIN `2T1BURHE0NC544001`, 2023, 18000, 12000 km | Details page "Vehicle VIN:2T1BURHE0NC544001"; record id and Condition | URL = /vehicle/1401/details; heading = "Vehicle VIN:2T1BURHE0NC544001"; Condition saved = "new" | ✅ | Vehicle 1401 |
| 2 `[Pre-Condition]` | Build Q (`Card2544-001`) price 22000, Build W | Vehicle row CA$22,000.00; Extended warranty row with "⋯" | Quote 6949; vehicle row "CA$22,000.00", Delivery date pre-filled 2026-11-23; Extended warranty row "CA$1,500.00" with a "⋯" button; program "Garantie de base AP — option 1" (100m/20000km) | ✅ | Flash "Vehicle saved" recorded |
| 3 | "⋯" → Generate Contract | `/quote/6949/warranty/generate-contract`, HTTP 200, no error | Menu shows Edit · Generate Contract · Delete; GET /quote/6949/warranty/generate-contract => 200; H1 = "Extended Warranty Contract"; red alert "The delivery date has passed the acceptable timeframe…" shown | ✅ | Alert is known Dev behaviour, not judged |
| 4 | Expand card; try to change every value; VIN `X` and back; In service date `2023-06-01` and clear | Only VIN and In service date accept a change; In service date takes the date | Card opened collapsed; toggle button "Vehicle details" (chevron). All 15 non-VIN values are plain text (dt/dd), not inputs; typing `9` on Kilometers left "12000"; the card has no drop-down and no tick-box. VIN input took `X` ("2T1BURHE0NC544001X") and was restored to "2T1BURHE0NC544001". **In service date: no such input anywhere on the page** — the form posts only vehicleVIN, the owner fields, dateStart and financingCompany | ❌ | REQ-004: the date input the Story adds does not exist on this page |
| 5 `[Verification]` | Check vehicle card and owner card | "Vehicle information"/"Vehicule information" above the owner card, same column; 16 fields; quote values; In service date input in the card | Heading = **"Vehicle identification"** (H4), left column, y = 200 px, above "Owner identification" (y = 888 px), same column. Fields: VIN, Make Toyota, Model Corolla, Year 2023, Kilometers 12000, Vehicle Price "22000.00", Condition new, Fuel type GASOLINE, Transmission Automatic, Cylinders 4, Engine size 1.8, Engine size unit Litre, Designation Particular, Turbo engine No, 4x4 No, All Wheel Drive No (16 of 16); extra: Delivery date 2026-11-23; no Manufacturer warranty part. Summary line "Toyota · Corolla · 2023 · 2T1BURHE0NC544001 · CA$22,000.00". **No In service date input** | ❌ | FAIL REQ-001 (heading) and REQ-004 (no date input). REQ-002 and REQ-003 pass |

**Starting value recorded for AP2544_007/_014 (Q-008):** none — the In service date input does not exist on a fresh warranty page on Dev.

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_001-step5-WarrantyVehicleIdentificationNoServiceDate_Nov23_fail.png` — full page: expanded card outlined in red, headed "Vehicle identification", no In service date anywhere, owner card below
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_001-step5-network_Nov23_fail.txt` — the page address and its HTTP 200, and the list of form fields (no In service date)

### AP2544_002 — Esthetic protection contract page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build V `2T1BURHE0NC544002` | Details heading shows the VIN | URL = /vehicle/1402/details; heading = "Vehicle VIN:2T1BURHE0NC544002"; Condition = new | ✅ | Vehicle 1402 |
| 2 `[Pre-Condition]` | Build Q (`Card2544-002`) price 22000, Build E | Vehicle row CA$22,000.00; Esthetic row with "⋯" | Quote 6950; vehicle row CA$22,000.00; Esthetic protection term "10 ans", option "Antirouille – Rust+Sound (combo)" (CA$80.00); flash "Esthetic protection quote saved successfully" | ✅ | |
| 3 | "⋯" → Generate Contract | `/quote/6950/permaplate-create-contract`, HTTP 200 | GET => 200; H1 = "Esthetic protection Contract" | ✅ | |
| 4 | Try to change every value; VIN `X`; In service date | Only VIN and In service date change | All non-VIN values are plain text; card has no drop-down or tick-box; VIN took `X` and was restored to "2T1BURHE0NC544002". **No In service date input on the page** | ❌ | REQ-004 |
| 5 `[Verification]` | Check vehicle and owner cards | "Vehicle information" above owner card; 16 fields; price 22,000; In service date in card | (1) Heading recorded = "Vehicle identification", left column (y = 158 px) above "Owner identification" (y = 904 px) — **heading check 🚫 BLOCKED by Q-015 (AP-2506 AC 2 vs AP-2544 AC 1)**; position passes. 16 fields present; Kilometers labelled "Odometer at delivery" = 12000; Vehicle Price "22000.00" (quote price — AP-2556 not reproduced); extras: Delivery date 2026-11-23, Diesel No, Injection No. **No In service date input** | ❌ | FAIL REQ-004 only; heading not judged (Q-015, R3 round 1 F-1). Owner heading "Owner identification" is AP-2555, not judged |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_002-step5-EstheticVehicleIdentificationNoServiceDate_Nov23_fail.png` — full page at /quote/6950/permaplate-create-contract (HTTP 200): expanded card outlined, heading "Vehicle identification", price 22000.00, no In service date

### AP2544_003 — GAP insurance contract page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build V `2T1BURHE0NC544003` | Details heading shows the VIN | /vehicle/1403/details; heading "Vehicle VIN:2T1BURHE0NC544003"; Condition new | ✅ | Vehicle 1403 |
| 2 `[Pre-Condition]` | Build Q (`Card2544-003`), Build F, Build G | Vehicle row CA$22,000.00; Gap row with "⋯" | Quote 6951; financing "AutoCapital Canada", 60 months, CA$25,000; GAP premium CA$3,094.00 with "⋯"; flash "GAP insurance quote saved successfully" | ✅ | |
| 3 | "⋯" → Generate Contract | `/quote/6951/insurance/create-contract/gap`, HTTP 200 | GET => 200; H1 = "GAP insurance" | ✅ | |
| 4 | Try to change values; VIN; In service date | Only VIN and In service date change | All non-VIN values plain text; VIN took `X` and was restored to "2T1BURHE0NC544003". **No In service date input on the page** | ❌ | REQ-004 |
| 5 `[Verification]` | Check vehicle and owner cards | Card heading; same column above owner; 16 fields; price 22,000; In service date in card | (1) Heading recorded = "Vehicle identification", left column (y = 158) above "Owner identification" (y = 846) — **heading check 🚫 BLOCKED by Q-015** (batch ruling: AP-2504 vs AP-2544 conflict, Blocking + Open); position passes. (2) 16 fields; price labelled "Purchase price" = 22000; extra Delivery date. (3) Values equal the build. (4) **No In service date input** | ❌ | FAIL REQ-004 only; heading not judged (Q-015). Right column: "Financing information", H3 "Program Summary" (recorded) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_003-step5-GapVehicleCardNoServiceDate_Nov23_fail.png` — full page at /quote/6951/insurance/create-contract/gap: card outlined, no In service date
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP-2544_Q-015_highlighted.png` — Q-015: the "Vehicle identification" and "Program Summary" headings outlined in red on the GAP page (quote 6951)

### AP2544_004 — Creditor insurance contract page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build V `2T1BURHE0NC544004` | Details heading shows the VIN | /vehicle/1404/details; heading "Vehicle VIN:2T1BURHE0NC544004" | ✅ | Vehicle 1404 |
| 2 `[Pre-Condition]` | Build Q (`Card2544-004`), Build F, Build C | Creditors row with monthly premium and "⋯" | Quote 6952; financing AutoCapital Canada; Creditors insurance "CA$18.58 /m" with "⋯" | ✅ | |
| 3 | "⋯" → Generate Contract | `/quote/6952/insurance/create-contract`, HTTP 200 | GET => 200; H1 = "Creditor Insurance" | ✅ | |
| 4 | Try to change values; VIN; In service date | Only VIN and In service date change | Non-VIN values plain text; VIN took `X` and was restored. **No In service date input** | ❌ | REQ-004 |
| 5 `[Verification]` | Check vehicle and owner cards | As AP2544_003 | Heading recorded = "Vehicle identification" (left, y = 158) above "Owner identification" (y = 846) — **heading check 🚫 BLOCKED by Q-015**; 16 fields; "Purchase price" 22000; extra Delivery date; values equal the build; **no In service date input** | ❌ | FAIL REQ-004 only; heading not judged (Q-015) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_004-step5-CreditorVehicleCardNoServiceDate_Nov23_fail.png` — full page at /quote/6952/insurance/create-contract: card outlined, no In service date

### AP2544_005 — Roadside protection contract page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build V `2T1BURHE0NC544005`, 2022, 15000 km | Details heading shows the VIN | /vehicle/1405/details; heading "Vehicle VIN:2T1BURHE0NC544005"; Condition new | ✅ | Vehicle 1405 |
| 2 `[Pre-Condition]` | Build Q (`Card2544-005`), Build R | Roadside row with "⋯" | Quote 6953; roadside modal opened on the Make/Model step (Toyota/Corolla chosen on the native select, Year 2022); 5 tiers; first "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", Policy Sale price 250; row "CA$250.00" with "⋯" | ✅ | |
| 3 | "⋯" → Generate Contract | `/quote/6953/road-side-protection-create-contract`, HTTP 200 | Menu link is a plain link (no modal); GET => 200; H1 = "Road Side protection program" | ✅ | |
| 4 | Try to change values; VIN; In service date `2022-06-01` and clear | Only VIN and In service date change; record where the date input is | Non-VIN values plain text; VIN took `X` and was restored. In service date input found **only in "Program Summary"** (datepicker, empty, hint "The date must be the same year as the vehicle's year."); it took `2022-06-01` and was cleared | ✅ | Its place is judged in step 5 |
| 5 `[Verification]` | Check vehicle and owner cards | "Vehicle information" above owner, same column; 16 fields; price 22,000; In service date inside the vehicle card | (1) Recorded: left column "Owner information" (y = 157). Right column: **"Vehicle identification"** (y = 158), then H3 "Program Summary" (y = 817) — **heading and column checks 🚫 BLOCKED by Q-015 (AP-2505 AC 2 vs AP-2544 AC 1; see also AP-2505 Q-001)**. 16 fields (Kilometers labelled "Mileage", price "Purchase price" 22000); no Delivery date in the card. In service date, Delivery date (2026-11-23) and Purchase date (2026-11-23) inputs are in "Program Summary"; **none in the vehicle card** | ❌ | FAIL REQ-004 only (date input only in Program Summary — Q-013); heading and column not judged (Q-015, R3 round 1 F-1) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_005-step5-RoadsideVehicleCardRightColumnServiceDateInSummary_Nov23_fail.png` — full page at /quote/6953/road-side-protection-create-contract: vehicle card (outlined) in the right column, owner card on the left, In service date (outlined) in Program Summary

### AP2544_006 — Warranty contract with a changed VIN — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build V `2T1BURHE0NC544006` | Details heading shows the VIN | /vehicle/1406/details; heading "Vehicle VIN:2T1BURHE0NC544006" | ✅ | Vehicle 1406 |
| 2 `[Pre-Condition]` | Build Q (`Card2544-006`), Build W; open Generate Contract | Page HTTP 200, card VIN …544006 | Quote 6954; GET /quote/6954/warranty/generate-contract => 200; VIN input = "2T1BURHE0NC544006" | ✅ | |
| 3 | VIN → `2T1BURHE0NC544906`; In service date `2023-06-01`; Financing company; Generate Contract | Lands on details; contract number; no message | VIN typed "2T1BURHE0NC544906"; **In service date could not be typed — the page has no such input** (REQ-004, counted in AP2544_001); Financing company "Avantage Plus Testing"; Start Date kept 2026-11-23. Landed on /quote/6954/details; Extended warranty row "APOP01-859", no "⋯"; quote header "#6954 - Vehicule Card2544-006 2T1BURHE0NC544906"; no error | ✅ | Invoice #981 (listed at /invoice/all). The In service date is optional (AC 5), so the submit is the AC 5 path |
| 4 `[Verification]` | Vehicle details and Quotes tab; quote warranty row | Heading "Vehicle VIN:2T1BURHE0NC544906"; Quotes tab lists the quote; contract exists | /vehicle/1406/details heading = "Vehicle VIN:2T1BURHE0NC544906"; Quotes tab row "Vehicule Card2544-006 · VIN 2T1BURHE0NC544906 · AP-1017 option 1 Pending approval · Nov 23, 2026"; quote row APOP01-859. The quote page heading shows the new VIN | ✅ | REQ-005 VIN save proven |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_006-step4-VehicleHeadingNewVin_Nov23_pass.png` — vehicle 1406 heading "Vehicle VIN:2T1BURHE0NC544906"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_006-step4-VehicleQuotesTab_Nov23_pass.png` — Quotes tab listing quote of Card2544-006 with the new VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_006-step4-QuoteWarrantyContractRow_Nov23_pass.png` — quote 6954, Extended warranty row with APOP01-859 (outlined)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_006-step4-values.txt` — values read after the save

### AP2544_007 — New quote on the saved vehicle — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Use AP2544_006's vehicle | Heading shows the changed VIN | Route taken: reuse. Vehicle 1406, heading "Vehicle VIN:2T1BURHE0NC544906" (contract APOP01-859 generated without an In service date — no input exists) | ✅ | |
| 2 `[Pre-Condition]` | Create quote `Card2544-007`, price 22000, Build W | Vehicle row CA$22,000.00; warranty "⋯" | Quote 6955 on vehicle 1406 (quote_vehicle[vehicle] = 1406); Delivery date pre-filled 2026-11-23; vehicle row CA$22,000.00; Extended warranty CA$1,500.00 with "⋯" | ✅ | |
| 3 | "⋯" → Generate Contract; expand card | HTTP 200, fields visible | GET /quote/6955/warranty/generate-contract => 200; card expanded | ✅ | |
| 4 `[Verification]` | Read VIN and In service date | VIN = …544906; date record-only (Q-009) | VIN input = "2T1BURHE0NC544906". In service date: **no input on the page** → recorded "In service date not observable on a new quote (Q-009)" | ✅ | REQ-005 VIN part proven; date part not observable |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_007-step4-NewQuoteCardNewVinNoServiceDate_Nov23_pass.png` — quote 6955 warranty page, expanded card (outlined) with VIN 2T1BURHE0NC544906, no In service date
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_007-step4-values.txt` — values read on the new quote

### AP2544_008 — Esthetic page refuses a blank VIN — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build V `2T1BURHE0NC544008` | Details heading shows the VIN | /vehicle/1408/details; heading "Vehicle VIN:2T1BURHE0NC544008" | ✅ | Vehicle 1408 (ids 1407 and quote 6956 were not created by this run) |
| 2 `[Pre-Condition]` | Build Q (`Card2544-008`), Build E; Generate Contract | HTTP 200 | Quote 6957; GET /quote/6957/permaplate-create-contract => 200 | ✅ | |
| 3 | Clear VIN; Financing company; Generate Contract | Not created; message next to VIN inside the vehicle card; other values kept | POST /quote/6957/permaplate-create-contract => 200, page stays at the same address; under VIN "ERROR This value should not be blank." inside "Vehicle identification", red badge "1" on that card; Financing company "AutoCapital Canada", First name "Vehicule", Last name "Card2544-008", Address "300 Rue Test" kept | ✅ | Q-012 location met |
| 4 | VIN back; In service date `2023-06-01`; Generate Contract | Lands on details; PNA contract; no "⋯" | VIN "2T1BURHE0NC544008" typed; In service date could not be typed (no input); landed on /quote/6957/details; flashes "Esthetic protection contract generated successfully" and "Invoice #982 ($80) is created"; row "PNA-0000000044" | ✅ | |
| 5 `[Verification]` | Quote row and vehicle details | Exactly one contract; vehicle heading unchanged | Esthetic row shows one contract link "PNA-0000000044" (/quote/6957/permaplate-contract) and a download icon, no "⋯"; /vehicle/1408/details heading "Vehicle VIN:2T1BURHE0NC544008" | ✅ | |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_008-step3-BlankVinRefusedInVehicleCard_Nov23_pass.png` — refused submit: message under the VIN inside the outlined vehicle card
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_008-step5-QuoteEstheticOneContract_Nov23_pass.png` — quote 6957, Esthetic row with PNA-0000000044 (outlined)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_008-step5-VehicleHeadingUnchanged_Nov23_pass.png` — vehicle 1408 heading unchanged
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_008-step5-values.txt`

### AP2544_009 — GAP contract with the In service date blank — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build V `2T1BURHE0NC544009` | Details heading shows the VIN | /vehicle/1409/details; heading "Vehicle VIN:2T1BURHE0NC544009" | ✅ | Vehicle 1409 |
| 2 `[Pre-Condition]` | Build Q, F, G | Financing and Gap row with premium | Quote 6958; financing AutoCapital Canada; Gap premium CA$3,094.00 with "⋯" | ✅ | |
| 3 | Generate Contract page; record In service date starting value | HTTP 200; starting value recorded | GET /quote/6958/insurance/create-contract/gap => 200; In service date input does not exist — no starting value (Q-008) | ✅ | |
| 4 | Keep VIN; In service date empty; Generate Contract | Lands on details; AVPG contract; no date message | Landed on /quote/6958/details after 11.8 s; flash "Chubb insurance contract created successfully" (plus the grey text "No applicant"); row "AVPG000091", no "⋯" | ✅ | |
| 5 `[Verification]` | Quote row and vehicle details | GAP contract exists; heading unchanged | Gap row "AVPG000091 · CA$3,094.00"; /vehicle/1409/details heading "Vehicle VIN:2T1BURHE0NC544009" | ✅ | No refusal for a blank date (there is no date field to refuse) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_009-step5-QuoteGapContractBlankDate_Nov23_pass.png` — quote 6958 Gap row with AVPG000091 (outlined)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_009-step5-VehicleHeadingUnchanged_Nov23_pass.png` — vehicle 1409 heading
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_009-step5-values.txt`

### AP2544_010 — Creditor contract generated as usual — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build V `2T1BURHE0NC544010` | Details heading shows the VIN | /vehicle/1410/details; heading "Vehicle VIN:2T1BURHE0NC544010" | ✅ | Vehicle 1410 |
| 2 `[Pre-Condition]` | Build Q, F, C | Creditors row with monthly premium | Quote 6959; Creditors insurance "CA$18.58 /m" with "⋯" | ✅ | |
| 3 | Generate Contract page | HTTP 200, VIN …544010 | GET /quote/6959/insurance/create-contract => 200; VIN input "2T1BURHE0NC544010" | ✅ | |
| 4 | Keep VIN; In service date `2023-06-01`; Generate Contract | Lands on details; AVP contract; no message | In service date could not be typed (no input on the page — REQ-004 counted in AP2544_004); landed on /quote/6959/details after 9.7 s; flash "Chubb insurance contract created successfully"; row "AVP000198", no "⋯" | ✅ | Generation "as usual" proven; date part not possible |
| 5 `[Verification]` | Quote row and vehicle details | Contract exists; heading unchanged | Creditors row "AVP000198 · CA$18.58 /m"; /vehicle/1410/details heading "Vehicle VIN:2T1BURHE0NC544010" | ✅ | |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_010-step5-QuoteCreditorContract_Nov23_pass.png` — quote 6959 Creditors row with AVP000198 (outlined)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_010-step5-VehicleHeadingUnchanged_Nov23_pass.png` — vehicle 1410 heading
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_010-step5-values.txt`

### AP2544_011 — Roadside refuses blank In service date and blank VIN — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build V `2T1BURHE0NC544011`, 2022, 15000 km | Details heading shows the VIN | /vehicle/1411/details; heading "Vehicle VIN:2T1BURHE0NC544011" | ✅ | Vehicle 1411 |
| 2 `[Pre-Condition]` | Build Q, R; Generate Contract | HTTP 200 | Quote 6960; tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", 250; GET /quote/6960/road-side-protection-create-contract => 200; Home phone pre-filled "5145550544" | ✅ | |
| 3 | Stock `STK2544011`, Home phone `514-555-0544`, VIN kept, In service date empty; Generate Contract | No contract; message next to the In service date; its place recorded; other values kept | POST => 200 after 5.3 s, same address; "ERROR This value should not be blank." under In service date, which is in **"Program Summary"** (badge "1" on that card); VIN, Stock number "STK2544011", Home phone "514-555-0544", owner names kept | ✅ | Input is outside the vehicle card — REQ-004 failure counted in AP2544_005 |
| 4 | In service date `2022-06-01`, clear VIN; Generate Contract | No contract; message next to VIN inside the vehicle card; date and stock kept | POST => 200, same address; "ERROR This value should not be blank." under VIN inside "Vehicle identification" (badge "1"); In service date "2022-06-01" and Stock "STK2544011" kept | ✅ | No contract created at step 3, so step 4 ran normally (F-3 note not needed) |
| 5 `[Verification]` | Quote page and `/road-side-protection-contracts` | Row still "⋯", no Contract #; list has no row for the VIN | Roadside row "CA$250.00" with "⋯" (Generate Contract still offered), no "Contract #"; dealer list pages 1–3 have no row for 2T1BURHE0NC544011 | ✅ | No AutoShield contract created |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_011-step3-BlankServiceDateRefusedInProgramSummary_Nov23_pass.png` — message under In service date in Program Summary (outlined)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_011-step4-BlankVinRefusedInVehicleCard_Nov23_pass.png` — message under VIN inside the outlined vehicle card
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_011-step5-QuoteRoadsideNoContract_Nov23_pass.png` — quote 6960 Roadside row still with "⋯"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_011-step5-RoadsideContractListNoRow_Nov23_pass.png` — dealer roadside contract list page 1
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_011-step5-values.txt`

### AP2544_012 — Roadside Purchase and Delivery dates — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build V `2T1BURHE0NC544012`, 2022, 15000 km | Details heading shows the VIN | /vehicle/1412/details; heading "Vehicle VIN:2T1BURHE0NC544012" | ✅ | Vehicle 1412 |
| 2 `[Pre-Condition]` | Build Q (record delivery date), Build R; Generate Contract | HTTP 200 | Quote 6961; pre-filled delivery date 2026-11-23; GET /quote/6961/road-side-protection-create-contract => 200 | ✅ | |
| 3 | Find Purchase date and Delivery date; type `2026-11-10` and `2026-11-05` | Both inputs in the summary card, not in the vehicle card; both accept the dates | Both inputs are in the H3 **"Program Summary"** card (heading recorded, not judged); none in the vehicle card; pre-filled Delivery date 2026-11-23 and Purchase date 2026-11-23 (Q-011); after typing: Delivery date "2026-11-10", Purchase date "2026-11-05" | ✅ | |
| 4 | Stock `STK2544012`, phone, In service date `2022-06-01`, Generate Contract | Lands on details; "Contract #N"; record id and App Number | POST => 302 after 10 s; /quote/6961/details; flash "The Roadside protection coverage has been saved successfully"; row "Contract #2827", no "⋯". App Number RHTWQ-2827, Status Code OPEN_SUBMITTED. Nothing on any page pointed at the AutoShield production server | ✅ | AutoShield contract #2827 |
| 5 `[Verification]` | Quote vehicle row delivery date; contract page dates | Vehicle row shows 2026-11-10; Purchase date place recorded | Quote vehicle row shows **"Delivery date: Nov 9, 2026"**; /quote/6961/vehicle Delivery date input = **2026-11-09** — neither the typed 2026-11-10 nor the step-2 value 2026-11-23. Purchase date 2026-11-05 is shown nowhere: the contract page /quote/6961/auto-shield-contract/2827 lists no purchase or delivery date (it shows Effective Date 2026-11-23T14:19:32, Vehicle inServiceDate 2022-06-01T00:00:00), and the quote vehicle step has no purchase date field (recorded, Q-011) | ❌ | FAIL REQ-006: the saved delivery date is one day earlier than typed — a value nobody entered. Same one-day-early pattern as AP-2541 (date of birth) — for Gate C |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_012-step3-DatesInProgramSummary_Nov23_pass.png` — Delivery date 2026-11-10 and Purchase date 2026-11-05 typed in Program Summary (outlined)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_012-step5-QuoteDeliveryDateNov9NotNov10_Nov23_fail.png` — quote 6961: vehicle row "Delivery date: Nov 9, 2026" (outlined), Contract #2827
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_012-step5-AutoShieldContractPageNoPurchaseDate_Nov23_fail.png` — contract 2827 page: no purchase or delivery date field
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_012-step5-values.txt` — typed values, the POST and the saved values (method, URL, status only)

### AP2544_013 — VIN of another inventory vehicle — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open AP2544_001's vehicle | Record id, VIN-B, make/model/year, mileage | Vehicle 1401: heading "Vehicle VIN:2T1BURHE0NC544001", Toyota Corolla 2023, Mileage 12000km, Designation PARTICULAR | ✅ | VIN-B = 2T1BURHE0NC544001 |
| 2 `[Pre-Condition]` | Build V `2T1BURHE0NC544013` | Details heading shows the VIN | /vehicle/1414/details; heading "Vehicle VIN:2T1BURHE0NC544013" | ✅ | Vehicle 1414 |
| 3 `[Pre-Condition]` | Build Q, E; Generate Contract | HTTP 200, VIN …544013 | Quote 6964; GET => 200; VIN input "2T1BURHE0NC544013" | ✅ | |
| 4 | VIN → VIN-B; In service date; Financing company; Generate Contract | Record refuse or generate; no error page | In service date could not be typed (no input). POST /quote/6964/permaplate-create-contract => 302; landed on /quote/6964/details; flashes "Esthetic protection contract generated successfully", "Invoice #985 ($80) is created"; row "PNA-0000000046"; quote header now "#6964 - Vehicule Card2544-013 2T1BURHE0NC544001" | ✅ | Record-and-accept (Q-010): generated, no refusal |
| 5 `[Verification]` | Both vehicles and the quote | Other vehicle unchanged; own heading recorded | Vehicle 1401 unchanged: "Vehicle VIN:2T1BURHE0NC544001", Toyota Corolla 2023, 12000km. Vehicle 1414 heading now "Vehicle VIN:2T1BURHE0NC544001" — two inventory vehicles now share that VIN (recorded, Q-010). Quote row PNA-0000000046 | ✅ | |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_013-step1-OtherVehicleBefore_Nov23_pass.png` — vehicle 1401 before
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_013-step5-QuoteEstheticRow_Nov23_pass.png` — quote 6964 Esthetic row with PNA-0000000046
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_013-step5-OtherVehicleUnchanged_Nov23_pass.png` — vehicle 1401 after, unchanged
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_013-step5-OwnVehicleHeading_Nov23_pass.png` — re-captured 2026-11-23T14:35:57Z (R3 round 1 F-2, read-only): address /vehicle/1414/quotes shown in a QA label at the top; heading "Vehicle VIN:2T1BURHE0NC544001"; Quotes tab lists Vehicule Card2544-013 (quote 6964) — this is vehicle 1414, not 1401
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_013-step5-values.txt`

### AP2544_014 — Roadside contract with a changed VIN — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build V `2T1BURHE0NC544014`, 2022, 15000 km | Details heading shows the VIN | /vehicle/1413/details; heading "Vehicle VIN:2T1BURHE0NC544014" | ✅ | Vehicle 1413 |
| 2 `[Pre-Condition]` | Build Q (`Card2544-014`), R; Generate Contract | HTTP 200, VIN …544014 | Quote 6962; GET => 200; VIN input "2T1BURHE0NC544014" | ✅ | |
| 3 | VIN → `2T1BURHE0NC544914`; In service date `2022-06-01` (Program Summary); Stock; phone; Generate Contract | Lands on details; Contract #N; no message; record id and App Number | POST => 302 after 9.4 s; /quote/6962/details; flash "The Roadside protection coverage has been saved successfully"; row "Contract #2828", no "⋯"; quote header "#6962 - Vehicule Card2544-014 2T1BURHE0NC544914". Contract page: App Number RHTWQ-2828, Status Code OPEN_SUBMITTED, Vehicle vin 2T1BURHE0NC544914, Vehicle inServiceDate 2022-06-01T00:00:00 | ✅ | AutoShield contract #2828; no production indication |
| 4 `[Verification]` | Vehicle details and Quotes tab | Heading "Vehicle VIN:2T1BURHE0NC544914"; Quotes tab lists the quote | /vehicle/1413/details heading "Vehicle VIN:2T1BURHE0NC544914"; Quotes tab row "Vehicule Card2544-014 · VIN 2T1BURHE0NC544914 · Nov 23, 2026" | ✅ | REQ-005 VIN save on the roadside page proven |
| 5 `[Verification]` | Second quote `Card2544-014b`, Build W; read VIN and In service date | VIN …544914; date record-only | Quote 6963 on vehicle 1413; delivery date pre-filled 2026-11-23; program "Garantie de base AP — option 1" offered for the 2022 Corolla; GET /quote/6963/warranty/generate-contract => 200; VIN input "2T1BURHE0NC544914"; In service date: no input on the page → "In service date not observable on a new quote (Q-009)" | ✅ | Nothing submitted on quote 6963 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_014-step4-VehicleHeadingNewVin_Nov23_pass.png` — vehicle 1413 heading with …544914
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_014-step4-VehicleQuotesTab_Nov23_pass.png` — Quotes tab listing Card2544-014
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_014-step4-values.txt`
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_014-step5-SecondQuoteCardNewVinNoServiceDate_Nov23_pass.png` — quote 6963 warranty page, expanded card (outlined) with VIN 2T1BURHE0NC544914
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_014-step5-values.txt`

---

## Blocked / Skipped Test Cases

No case is BLOCKED or SKIPPED. Four checks inside FAIL cases are BLOCKED by Q-015:

| TC ID | Check | Status | Reason |
|---|---|:---:|---|
| AP2544_003 step 5 (1) | GAP vehicle-card heading | 🚫 | Q-015 (batch 2026-11-23, Blocking + Open): AP-2504 AC 2 says "Vehicle identification", AP-2544 says "Vehicle information"; Dev shows "Vehicle identification". Needs the PO's answer |
| AP2544_004 step 5 (1) | Creditor vehicle-card heading | 🚫 | Q-015, as above |
| AP2544_002 step 5 (1) | Esthetic vehicle-card heading | 🚫 | Q-015: AP-2506 AC 2 "Vehicle identification" (left column) vs AP-2544 AC 1 "Vehicle information" (R3 round 1 F-1) |
| AP2544_005 step 5 (1) | Roadside vehicle-card heading and column | 🚫 | Q-015: AP-2505 AC 2 "Vehicle identification" in a right column vs AP-2544 AC 1 "Vehicle information" above "Owner information"; see also AP-2505 Q-001 (R3 round 1 F-1) |

---

## Records created on Dev (left behind — `cleanup` source missing)

| Case | Vehicle | Client / quote | Contract and invoice |
|---|---|---|---|
| 001 | 1401 (`2T1BURHE0NC544001`) | client.stage.2544001 · quote 6949 (warranty) | none |
| 002 | 1402 (`…544002`) | client.stage.2544002 · quote 6950 (Esthetic) | none |
| 003 | 1403 (`…544003`) | client.stage.2544003 · quote 6951 (financing, GAP) | none |
| 004 | 1404 (`…544004`) | client.stage.2544004 · quote 6952 (financing, creditor) | none |
| 005 | 1405 (`…544005`, 2022) | client.stage.2544005 · quote 6953 (roadside) | none |
| 006 | 1406 (`…544006` → now `…544906`) | client.stage.2544006 · quote 6954 | warranty **APOP01-859**, invoice **981** |
| 007 | 1406 (reused) | client.stage.2544007 · quote 6955 (warranty, no contract) | none |
| 008 | 1408 (`…544008`) | client.stage.2544008 · quote 6957 | Esthetic **PNA-0000000044**, invoice **982** |
| 009 | 1409 (`…544009`) | client.stage.2544009 · quote 6958 | GAP **AVPG000091** (Chubb test service) |
| 010 | 1410 (`…544010`) | client.stage.2544010 · quote 6959 | creditor **AVP000198** (Chubb test service) |
| 011 | 1411 (`…544011`, 2022) | client.stage.2544011 · quote 6960 (roadside, no contract) | none |
| 012 | 1412 (`…544012`, 2022) | client.stage.2544012 · quote 6961 | AutoShield **Contract #2827**, App Number **RHTWQ-2827** (OPEN_SUBMITTED) |
| 013 | 1414 (`…544013` → now `…544001`) | client.stage.2544013 · quote 6964 | Esthetic **PNA-0000000046**, invoice **985** |
| 014 | 1413 (`…544014` → now `…544914`, 2022) | client.stage.2544014 · quote 6962; client.stage.2544914 · quote 6963 (warranty, no contract) | AutoShield **Contract #2828**, App Number **RHTWQ-2828** (OPEN_SUBMITTED) |

Totals: 13 vehicles (1401–1406, 1408–1414), 16 quotes (6949–6955, 6957–6964), 8 contracts (APOP01-859, PNA-0000000044, PNA-0000000046, AVPG000091, AVP000198, AutoShield 2827 and 2828), 3 invoices (981, 982, 985). Nothing voided or cancelled. Vehicle 1407, quote 6956 and PNA-0000000045 were not made by this run. No other ticket's record was opened at a contract page or modified.

---

## Environment Observations

- **Environment: Dev.** All pages answered HTTP 200; no 5xx, no timeout, no retry needed.
- The roadside add modal opened on the Make/Model step for these new vehicles (it opens straight on "Product info" for vehicle 915) — Toyota/Corolla picked on the native select.
- Roadside contract generation took 9–10 s (POST 302); GAP and creditor 10–12 s.
- After a Chubb contract the quote page shows the grey text "No applicant" next to the success flash (recorded, not judged).
- The owner Home phone typed on the roadside page (`514-555-0544`) is written back to the quote's client (AP-2545 behaviour).
- An Esthetic invoice is flashed as "$80" and listed at /invoice/all as "$91.98" (with tax).
- AutoShield (AP-2543 Q-001): two contracts created (2827, 2828), both OPEN_SUBMITTED; no page, message or contract detail showed the AutoShield production server.
- Knowledge lookup: none needed — every unknown was covered by the cases' record-only rules.

---

## Revisions

| Date | Change | Reason |
|---|---|---|
| 2026-11-23T14:36Z | AP2544_002 step 5 heading check and AP2544_005 step 5 heading and column checks set to BLOCKED by Q-015; both cases stay FAIL on REQ-004; Q-015 paragraph, Result Overview and Blocked table updated. Counts unchanged (8/6/0, 57.1%) | R3 round 1 F-1 (AP-2506 AC 2 and AP-2505 AC 2 name the card "Vehicle identification") |
| 2026-11-23T14:36Z | AP2544_013 step 5 own-vehicle screenshot re-captured on /vehicle/1414/quotes (read-only) | R3 round 1 F-2 |
| 2026-11-23T14:34Z | "Captured" times in the 008–014 values files corrected to the time of each step's last screenshot | R3 round 1 F-3 |
