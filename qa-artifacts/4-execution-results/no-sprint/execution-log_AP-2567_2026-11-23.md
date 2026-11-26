# Execution Log — AP-2567: Quote checkout : Add a step wizard

---

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, batch 2026-11-23, Wave 2 slot 15)
**Environment:** Dev
**Date:** 2026-11-23 (batch date; real clock 2026-11-24 UTC)
**Base URL:** Dev dealer portal from the `env` source, "Dev Environment" section (`v2dev`)
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800
**Duration:** 2026-11-24T02:48:27Z → 2026-11-24T03:04:20Z
**Account:** shared dealer account (dealer 1380) from the `env` source; the password is not written here
**Test cases:** `qa-artifacts/3-test-cases/AP2567_TestCases_001-005.md`, `AP2567_TestCases_006-010.md`, `AP2567_TestCases_011-015.md`
**Before execution:** AP-2567 was re-read in Jira (read-only) at 2026-11-24T02:47Z. It is in QC and has one comment, 19601 (QA, Q-001 – Q-003), with no reply. No one outside `not_developers` has answered Q-001, Q-002 or Q-003, so AP2567_002, _010 and _011 ship BLOCKED and the other 12 cases were run.
**env-check source:** missing. No smoke check was run; the login and the first quote build served as the check.

| Metric | Value |
|---|:---:|
| Total test cases | 15 |
| Passed | 7 |
| Failed | 4 |
| Blocked | 4 |
| Skipped | 0 |
| **Pass rate** | **46.7% (7 of 15)** |

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2567_001 | "Generate Contract" on a complete quote opens the checkout on the Summary step and creates no contract | High | 🚫 | 3 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_001-step4-ProductsStepFinancingRequired_Nov23_blocked.png` | Case's own rule: Products step asked for Esthetic "Financing company*" → BLOCKED |
| AP2567_002 | A quote with no VIN and no client is sent to the Vehicle step, then the Client step | High | 🚫 | 0 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP-2567_Q-003_highlighted.png` | Blocked by Q-003 (comment 19601, no reply) |
| AP2567_003 | "Generate Contract" on a quote missing the VIN and the client creates no contract and shows no error page | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_003-step5-EstheticRowNoContract_Nov23_pass.png` | Vehicle step shown, no Generate Contract there, no contract |
| AP2567_004 | A quote with a client but no VIN shows the VIN error to the dealer and creates no contract | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_004-step4-VinErrorOnVehicleStep_Nov23_pass.png` | VIN error on Vehicle step (raw key text, recorded); no contract |
| AP2567_005 | Saving a VIN on the checkout keeps it as typed, clears the VIN error, closes the form and confirms the save | High | ❌ | 3 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_005-step4-VehicleFormStillShownKilometersKey_Nov23_fail.png` | VIN saved, but form stays: Vehicle step asks for kilometers it lacks |
| AP2567_007 | Saving the client on the checkout keeps every value, clears the client errors, closes the form and confirms | High | ❌ | 3 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_007-step2-NoWayToClientFromVehicleStep_Nov23_fail.png` | No checkout control reaches the client form (stuck on Vehicle step) |
| AP2567_009 | A quote with a VIN but no client shows each missing client field to the dealer and creates no contract | High | ❌ | 3 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_009-step4-NoClientErrorVehicleStepShown_Nov23_fail.png` | No client error shown: Vehicle step with kilometers raw key instead |
| AP2567_010 | An invalid VIN sends the dealer to the Vehicle step, and saving it there returns the dealer to the Summary | High | 🚫 | 0 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP-2567_Q-001_highlighted.png` | Blocked by Q-001 (comment 19601, no reply) |
| AP2567_011 | A missing client sends the dealer to the Client step, and saving it there returns the dealer to the Summary | High | 🚫 | 0 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP-2567_Q-002_highlighted.png` | Blocked by Q-002 (comment 19601, no reply) |
| AP2567_012 | A Roadside product without stock number and in-service date sends the dealer to the Products step, no contract | High | ❌ | 4 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_012-step4-ProductsStepNoFieldErrors_Nov23_fail.png` | Products step current but no error for Stock number / In service date |
| AP2567_013 | Completing the products in one form and one "Save" keeps the values and returns the dealer to the Summary | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_013-step4-ProductsValuesKept_Nov23_pass.png` | One "Next", Summary current, STK2567013 / 2022-06-01 kept, no contract |
| AP2567_015 | A quote with nothing invalid shows the Summary, and one "Generate Contract" issues every contract | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_015-step5-OneContractPerProduct_Nov23_pass.png` | PNA-0000000061 + AutoShield #2850 (RHTWQ-2850); stock/date match |
| AP2567_006 | Saving the checkout vehicle form with the VIN left empty is refused with a VIN error and stores no VIN | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_006-step4-VinStillEmptyNoContract_Nov23_pass.png` | VIN error under field, VIN still empty, no contract |
| AP2567_008 | Saving the checkout client form with Last name left empty is refused with an error and stores no client | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_008-step4-NoClientStoredNoContract_Nov23_pass.png` | Last name error, no client stored; Client step reached by address |
| AP2567_014 | Saving the Products step with the in-service date left empty is refused with an error and no contract | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_014-step3-InServiceDateBlankError_Nov23_pass.png` | In service date error, stayed on Products, no contract |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

Run order: High priority first (001, 003, 004, 005, 007, 009, 012, 013, 015), then Medium (006, 008, 014). The quotes were built in batches before their cases ran (vehicle-first quotes 003–009 first, then the inventory quotes), so the build order differs slightly from the run order.

**Highlights:** every magenta box in a screenshot is a **QA-added** CSS outline (`outline: 3px solid magenta`), drawn to point at the element checked. It is not part of the application.

**Suspected new bug (for R3), behind AP2567_005, _007 and _009:** on a quote built with the "Create a quote" form (`/quote/new/edit-vehicle`), the check-out Vehicle step (Step 1) shows the alert `vehicle.vehicle.kilometersThis value should not be blank.` once the VIN is present (`vehicle.vehicle.VINThis value should not be blank.` while it is empty). The step offers only VIN and Delivery date, so the dealer cannot fix the kilometers there. Its "Next" saves ("Vehicle saved") and sends the dealer back to the same Vehicle step, and no checkout control leads to the Client or Products step. The alert shows a raw translation key. This is the AP-2560 R3 hand-over ("AP-2567 Step 1 owns this"); AP-2560 saw `…price…` on its quotes, these quotes show `…kilometers…`. A duplicate search was done at AP-2560 R3 (no existing bug); none was repeated here (no Jira writes).

---

## Test Data Created on Dev

The `cleanup` source is missing, so nothing was removed. Nothing was voided or cancelled. Contracts were created only in AP2567_015.

| Case | Vehicle id | VIN | Quote id (name) | Client | Products | Contracts |
|---|---|---|---|---|---|---|
| AP2567_001 | 1514 | `2T1BURHE0NC567001` | 7076 (inventory path, client named) | Wizard Client2567-001, `client.stage.2567001@yopmail.com` (consent ticked on the full form) | Esthetic protection 10 ans + Antirouille – Rust+Sound (combo), CA$80.00 | none |
| AP2567_003 | 1507 | empty | 7069 (`AP2567-003`) | none | Esthetic protection (as above), CA$80.00 | none |
| AP2567_004 | 1508 | empty | 7070 (`AP2567-004`) | Wizard Client2567-004, `client.stage.2567004@yopmail.com` (details "Add" modal, consent ticked) | Esthetic protection, CA$80.00 | none |
| AP2567_005 | 1509 | `2T1BURHE0NC567005` (saved on the checkout) | 7071 (`AP2567-005`) | none | Esthetic protection, CA$80.00 | none |
| AP2567_006 | 1510 | empty (refused save) | 7072 (`AP2567-006`) | none | Esthetic protection, CA$80.00 | none |
| AP2567_007 | 1511 | `2T1BURHE0NC567007` | 7073 (`AP2567-007`) | Wizard Client2567-007, `client.stage.2567007@yopmail.com` (saved on the checkout Client step, no consent box) | Esthetic protection, CA$80.00 | none |
| AP2567_008 | 1512 | `2T1BURHE0NC567008` | 7074 (`AP2567-008`) | none (refused save) | Esthetic protection, CA$80.00 | none |
| AP2567_009 | 1513 | `2T1BURHE0NC567009` | 7075 (`AP2567-009`) | none | Esthetic protection, CA$80.00 | none |
| AP2567_012 | 1515 | `2T1BURHE0NC567012` | 7077 | Wizard Client2567-012, `client.stage.2567012@yopmail.com` | Roadside Protection "PNEU + ROUE \| Standard \| 12 months \| 200$", Policy Sale price 250 (Stock number, In service date empty) | none |
| AP2567_013 | 1516 | `2T1BURHE0NC567013` | 7078 | Wizard Client2567-013, `client.stage.2567013@yopmail.com` | Roadside as above; Stock number `STK2567013`, In service date `2022-06-01` saved on the check-out | none |
| AP2567_014 | 1517 | `2T1BURHE0NC567014` | 7079 | Wizard Client2567-014, `client.stage.2567014@yopmail.com` | Roadside as above (refused products save; Stock number not stored) | none |
| AP2567_015 | 1518 | `2T1BURHE0NC567015` | 7080 | Wizard Client2567-015, `client.stage.2567015@yopmail.com`, Home phone 514-555-0015 | Esthetic protection CA$80.00 (Financing company "AutoCapital Canada" chosen on its step); Roadside as above, Stock number `STK2567015`, In service date `2022-06-01` | Esthetic **PNA-0000000061**; AutoShield **#2850**, App Number **RHTWQ-2850**, status OPEN_SUBMITTED; no invoice message or number shown. Quote 7080 now shows a Financing card "AutoCapital Canada" |

Inventory-path quotes (7076–7080) had their vehicle step saved on `/quote/{id}/vehicle` with Delivered at 2026-11-23 (RUN_DATE, Montréal date) and Price 25000. No VIN was refused, so no `…567101`-style fallback was used. No vehicle 915, 1370–1392, or another ticket's VIN, inbox or quote was touched. No record was picked by "newest". AutoShield storage on the contract page is the test container (`autoshieldcontarinertest`), so the Q-016 stop rule did not fire.

---

## Step-by-Step Results

### AP2567_001 — "Generate Contract" on a complete quote opens the checkout on the Summary step and creates no contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Log in; build the inventory-path quote for `001` | Details show Toyota Corolla 2022, VIN, client; ids recorded | Login succeeded. Vehicle 1514 saved ("Vehicle saved"); Create quote → client form (16 inputs, consent ticked) → `/quote/7076/details` "Client saved", VIN `2T1BURHE0NC567001`, client "Wizard Client2567-001"; `/quote/7076/vehicle` already held Delivered at 2026-11-23 and Price 25000 → Save ("Vehicle saved") | ✅ | — |
| 2 `[Pre-Condition]` | Add the Esthetic protection | Row with an amount and "⋯", no contract | `/quote/7076/permaplate`: "10 ans", option "Antirouille – Rust+Sound (combo) Cost: 80$" → Save → "Esthetic protection quote saved successfully"; row CA$80.00 with "⋯", no contract number | ✅ | Header now shows "Generate Contract" |
| 3 | Open the checkout (header "Generate Contract") | Not an error page or 5xx; not left on details; the checkout of this quote | `GET /quote/7076/checkout` 302 → `GET /quote/7076/checkout/product/permaplate` 200. H1 "Checkout quote #7076"; step bar Vehicle ✓ · Client ✓ · 3 Products (current, pulsing) · 4 Summary | ✅ | Checkout of this quote reached |
| 4 `[Verification]` | Read the wizard; read the Esthetic row on details | Summary current … ; if the Products step is shown with Esthetic fields → record and mark BLOCKED | The **Products** step is current, not the Summary. The Esthetic protection card asks for one field: "Financing company" (label class `required`, `required` attribute, value "Choose"); no error message is printed under it. Details row 7076: Esthetic CA$80.00, "⋯", **no contract number**. Not filled, per the case | 🚫 | BLOCKED "no fully valid quote on Dev: Esthetic protection needs checkout fields" (case's own rule; Q-008 required list = Financing company) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_001-step4-ProductsStepFinancingRequired_Nov23_blocked.png` — the Products step opened first, Esthetic protection "Financing company*" outlined (QA-added)

### AP2567_002 — A quote with no VIN and no client is sent to the Vehicle step, then the Client step — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | Build, add Esthetic, open checkout, save VIN, read wizard | Not known — Q-003 | Not run. The case ships BLOCKED by Q-003 | 🚫 | Q-003 open (comment 19601, no reply at 02:47Z). AP2567_003 below records what the build does; it does not decide Q-003 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP-2567_Q-003_highlighted.png` — existing Q-003 screenshot (2026-11-19); not re-made

### AP2567_003 — "Generate Contract" on a quote missing the VIN and the client creates no contract and shows no error page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2567-003` on "Create a quote" with an empty VIN | Details with no VIN, no client; ids recorded | `/quote/7069/details`, flash "Vehicle saved"; Vehicle card "VIN:" empty; Client card only "Add". Vehicle 1507 | ✅ | Empty-VIN fallback not needed: Dev saves the quote |
| 2 `[Pre-Condition]` | Add the Esthetic protection | Row with amount and "⋯", no contract | First Save went out without the option (operator slip, see notes) and stored CA$0.00; re-saved with "10 ans" + Antirouille → row CA$80.00, "⋯", no contract number | ✅ | Final state as the case asks |
| 3 | Open the checkout | No error page / 5xx; not on details; record page, step, errors | `GET /quote/7069/checkout` 302 → `GET /quote/7069/checkout/vehicle` 200. Step bar: 1 Vehicle current; Client, Products, Summary not reached. Page alert: `vehicle.vehicle.VINThis value should not be blank.`. Vehicle card: "VIN" (required) empty, "Delivery date" 2026-11-23; buttons Back, Next. No client error on the page | ✅ | Q-003 recorded: Vehicle step only, VIN problem only |
| 4 | If the page offers its own "Generate Contract": Submit guard, click once | No error page, not on details, no "generated" message | The page has no "Generate Contract" (buttons: Back, Next). Recorded "no Generate Contract on the page shown"; no click | ✅ | Per the case, the click is skipped |
| 5 `[Verification]` | Open details, read the Esthetic row | "⋯" and no contract number | Row "Esthetic protection Antirouille – Rust+Sound (combo) Cost: CA$80.00$ CA$80.00", "⋯", no contract link on any row | ✅ | Refused-click rule holds |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_003-step3-VehicleStepRawKeyAlert_Nov23_pass.png` — Vehicle step opened first, raw-key VIN alert
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_003-step5-EstheticRowNoContract_Nov23_pass.png` — quote 7069; Esthetic row (QA-added outline) has no contract

### AP2567_004 — A quote with a client but no VIN shows the VIN error to the dealer and creates no contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2567-004` with an empty VIN | No VIN, no client | `/quote/7070/details`, VIN empty, no client. Vehicle 1508 | ✅ | — |
| 2 `[Pre-Condition]` | Add the client with the control the page offers; add Esthetic | Client shown, no VIN, Esthetic row, no contract | Control used: Client card **"Add"** (`/quote/7070/client?redirect=…`), which opened a **"Client" modal** on the details page (16 inputs incl. FORM-L25 consent). Typed the `004` values, ticked consent → Save → "Client saved"; client "Wizard Client2567-004 … 514-555-0004". Esthetic row CA$80.00, no contract | ✅ | Esthetic was added before the client (build batch); end state as required. URL fallback not needed |
| 3 | Open the checkout; Submit guard if a Summary with "Generate Contract" | No error page / 5xx; not on details; record page and where the vehicle error sits | `GET /quote/7070/checkout` 302 → `/quote/7070/checkout/vehicle` 200. 1 Vehicle current. Page alert above the step bar: `vehicle.vehicle.VINThis value should not be blank.`; Vehicle card with "VIN" (required) empty and Delivery date 2026-11-23; buttons Back, Next. Not a Summary, so no click | ✅ | Q-001 recorded: Vehicle step page; the error is a page alert, not under the field |
| 4 `[Verification]` | Read the vehicle part; read the Esthetic row on details | (a) VIN error inside a vehicle card, section or step (wording recorded); (b) no contract; (c) no 5xx | (a) A VIN error is shown on the Vehicle step: wording `vehicle.vehicle.VINThis value should not be blank.` — a raw translation key joined to the message, in a page alert above the wizard, with no message under the VIN field until "Next" is pressed. (b) Esthetic row: no contract number. (c) No 5xx | ✅ | Passed on the case's wording (error shown on the step; wording recorded). The raw-key display is flagged for R3 with the suspected bug above |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_004-step4-VinErrorOnVehicleStep_Nov23_pass.png` — Vehicle step, raw-key VIN alert outlined (QA-added)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_004-step4-EstheticRowNoContract_Nov23_pass.png` — quote 7070, Esthetic row (QA-added outline) without contract, client shown

### AP2567_005 — Saving a VIN on the checkout keeps it as typed, clears the VIN error, closes the form and confirms the save — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2567-005` with an empty VIN, add Esthetic | No VIN, no client, Esthetic row, no contract | `/quote/7071/details`, VIN empty, no client, Esthetic CA$80.00, no contract. Vehicle 1509 | ✅ | — |
| 2 `[Verification]` | Open the checkout and reach the vehicle form | Vehicle form with empty VIN; container and current step recorded | `GET /quote/7071/checkout` 302 → `/quote/7071/checkout/vehicle` 200; container = the **Vehicle step page** (card "Vehicle" with the form open, no modal); 1 Vehicle current; VIN empty; alert `vehicle.vehicle.VINThis value should not be blank.` | ✅ | Q-001 recorded: separate Vehicle step page |
| 3 | Type `2T1BURHE0NC567005`, click "Next" once | No 5xx; (d) a flash confirms the save | Delivery date already 2026-11-23 (left). `POST /quote/7071/checkout/vehicle` 302 → `GET /quote/7071/checkout` 302 → `GET /quote/7071/checkout/vehicle` 200. Flash **"Vehicle saved"** | ✅ | The button is labelled "Next", not "Save" (recorded) |
| 4 `[Verification]` | Check the vehicle part; read VIN on details and on the vehicle | (a) VIN exact; (b) no VIN error; (c) no vehicle form still displayed | (a) VIN `2T1BURHE0NC567005` in the checkout field, on `/quote/7071/details` and on `/vehicle/1509/details` — exact. (b) No VIN error. (c) **The vehicle form is still displayed**: the dealer is back on the same Vehicle step (1 Vehicle still current) with a new alert `vehicle.vehicle.kilometersThis value should not be blank.`; the step has no kilometers field, and no control leads on | ❌ | FAIL on (c). Suspected new bug (see summary): the Vehicle step demands a value it does not offer. A dealer who saved a valid VIN cannot leave Step 1 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_005-step2-VehicleStepEmptyVin_Nov23_pass.png` — Vehicle step with the empty VIN form (QA-added outline on the form)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_005-step4-VehicleFormStillShownKilometersKey_Nov23_fail.png` — after the save: "Vehicle saved" plus the kilometers raw-key alert, form still open (QA-added outlines)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_005-step4-VinKeptOnVehicleRecord_Nov23_pass.png` — vehicle 1509 shows VIN `2T1BURHE0NC567005` (QA-added outline)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_005-step4-values_Nov23.txt` — Step 2d values file (VIN on checkout, quote and vehicle; flash; request lines)

### AP2567_006 — Saving the checkout vehicle form with the VIN left empty is refused with a VIN error and stores no VIN — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2567-006` with an empty VIN, add Esthetic | No VIN, no client, Esthetic row | `/quote/7072/details`; vehicle 1510; Esthetic CA$80.00, no contract | ✅ | — |
| 2 `[Pre-Condition]` | Open the checkout, reach the vehicle form | Empty VIN; required marker, container, step recorded | `/quote/7072/checkout/vehicle`; "VIN" label class `required` (and `required` attribute); container = Vehicle step page; 1 Vehicle current | ✅ | Submit guard satisfied: VIN carries a required marker |
| 3 | Leave VIN empty, click "Next" once | No 5xx; an error for the VIN | `POST /quote/7072/checkout/vehicle` 200; "ERROR This value should not be blank." under VIN; no flash; still on the Vehicle step | ✅ | Wording matches the AC image |
| 4 `[Verification]` | Read the VIN and the Esthetic row on details | VIN still empty; no contract | "VIN:" empty; Esthetic row CA$80.00, no contract number | ✅ | Nothing stored |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_006-step3-VinBlankErrorUnderField_Nov23_pass.png` — VIN error under the field after "Next"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_006-step4-VinStillEmptyNoContract_Nov23_pass.png` — quote 7072, VIN empty and Esthetic row without contract (QA-added outlines)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_006-step4-values_Nov23.txt` — Step 2d values file

### AP2567_007 — Saving the client on the checkout keeps every value, clears the client errors, closes the form and confirms — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2567-007` with VIN, no client, add Esthetic | VIN, no client, Esthetic row | `/quote/7073/details`, VIN `2T1BURHE0NC567007`, no client, Esthetic CA$80.00. Vehicle 1511 | ✅ | — |
| 2 `[Verification]` | Open the checkout, reach the client form with the control the page offers | Client form shown; FAIL if no checkout page offers a way to enter the client | `/quote/7073/checkout` 302 → `/checkout/vehicle` 200 with alert `vehicle.vehicle.kilometersThis value should not be blank.`. The only controls are "Back" (to details) and "Next"; the step bar items are not links. "Next" clicked once: "Vehicle saved", then 302 back to the same Vehicle step with the same alert. **No checkout control reaches the client form** | ❌ | FAIL as written in the case. Same root cause as AP2567_005 |
| 3 | Type the `007` client values, click the client form's save once | No 5xx; (d) a flash confirms | Continued for information by opening `/quote/7073/checkout/client` by address (deviation, not a dealer control). Step bar there: Vehicle ✓ (although Step 1 is not complete), 2 Client current. Fields marked required: Email, First name, Last name, Address, City, Province, Postal code, Home phone, Work phone (no consent box). Typed `007` values → "Next": `POST /checkout/client` 302 → `/checkout` 302 → `/checkout/vehicle` 200; flash **"Client saved"** | ✅ | Q-005 wording "Client saved"; landing (Q-002) = the Vehicle step, because of the kilometers alert |
| 4 `[Verification]` | Check the client part after the save and on details | (a) values equal, phones by digits; (b) no client error; (c) no client form | (a) Details Client card and `/quote/7073/client`: Wizard / Client2567-007 / `client.stage.2567007@yopmail.com` / 300 Rue Test / Montréal / Québec / H2X 1Y4 / 514-555-0007 (5145550007) / 514-555-1007 (5145551007). (b) No client error. (c) No client form on the landing page | ✅ | Consent stays unticked (no box on the step) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_007-step2-NoWayToClientFromVehicleStep_Nov23_fail.png` — Vehicle step with kilometers raw-key alert; step bar without links (QA-added outlines)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_007-step3-ClientSavedFlashBackOnVehicle_Nov23_pass.png` — "Client saved" flash, dealer returned to the Vehicle step
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_007-step4-ClientKeptOnQuote_Nov23_pass.png` — quote 7073 Client card with the saved values (QA-added outline)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_007-step4-values_Nov23.txt` — Step 2d values file

### AP2567_008 — Saving the checkout client form with Last name left empty is refused with an error and stores no client — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2567-008` with VIN, no client, add Esthetic | VIN, no client, Esthetic row | `/quote/7074/details`; vehicle 1512; Esthetic CA$80.00, no contract | ✅ | — |
| 2 `[Pre-Condition]` | Open the checkout, reach the client form with the control the page offers | Client form shown; Last name marker and container recorded | The header opened `/quote/7074/checkout/vehicle` with the kilometers raw-key alert and no control to the client (as in 007). The Client step was opened by address `/quote/7074/checkout/client` (deviation). "Last name" label class `required`; container = Client step page (card "Client", form open, no modal) | ✅ | Reached by address, not by a dealer control — flagged for R3 |
| 3 | Type the `008` values except Last name; Submit guard; click once | No 5xx; error for Last name; record other values | `POST /quote/7074/checkout/client` 200; "ERROR This value should not be blank." under Last name only; every other typed value kept in the form; no flash; still on the Client step | ✅ | Wording matches the AC image |
| 4 `[Verification]` | Read client and Esthetic row on details | No client; no contract | Client card shows only "Add" (no client stored); Esthetic row CA$80.00, no contract | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_008-step3-LastNameBlankError_Nov23_pass.png` — Last name error on the Client step (QA-added outline)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_008-step4-NoClientStoredNoContract_Nov23_pass.png` — quote 7074 with no client and the Esthetic row without contract (QA-added outlines)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_008-step4-values_Nov23.txt` — Step 2d values file

### AP2567_009 — A quote with a VIN but no client shows each missing client field to the dealer and creates no contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2567-009` with VIN, no client | VIN, no client | `/quote/7075/details`, VIN `2T1BURHE0NC567009`, no client. Vehicle 1513 | ✅ | — |
| 2 `[Pre-Condition]` | Add the Esthetic protection | Row with amount, no contract | CA$80.00, "⋯", no contract | ✅ | — |
| 3 | Open the checkout; Submit guard if a Summary with "Generate Contract" | No 5xx; not on details; page, step and client errors recorded | `GET /quote/7075/checkout` 302 → `/checkout/vehicle` 200; 1 Vehicle current; alert `vehicle.vehicle.kilometersThis value should not be blank.`; cards "Vehicle" and "Summary of products" only; buttons Back, Next. Not a Summary, no click | ✅ | Q-002 recorded: the client errors sit nowhere on this page |
| 4 `[Verification]` | Read the client part; read the Esthetic row | (a) each missing client field reported; (b) no contract; (c) no 5xx | (a) **No client error at all** — the page has no Client card and no client message; the dealer sees only the kilometers raw-key alert. (b) Esthetic row: no contract. (c) No 5xx | ❌ | FAIL on (a). Same root cause as AP2567_005 (dealer held on Step 1 by a field Step 1 does not offer) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_009-step4-NoClientErrorVehicleStepShown_Nov23_fail.png` — Vehicle step instead of client errors (QA-added outlines on the alert and step bar)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_009-step4-EstheticRowNoContract_Nov23_pass.png` — quote 7075, Esthetic row without contract (QA-added outline)

### AP2567_010 — An invalid VIN sends the dealer to the Vehicle step, and saving it there returns the dealer to the Summary — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | Build, add client and Esthetic, open checkout, save VIN, read wizard | Not known — Q-001 | Not run. The case ships BLOCKED by Q-001 | 🚫 | Q-001 open (comment 19601, no reply) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP-2567_Q-001_highlighted.png` — existing Q-001 screenshot (2026-11-19); not re-made

### AP2567_011 — A missing client sends the dealer to the Client step, and saving it there returns the dealer to the Summary — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–4 | Build, open checkout, save client, read wizard | Not known — Q-002 | Not run. The case ships BLOCKED by Q-002 | 🚫 | Q-002 open (comment 19601, no reply) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP-2567_Q-002_highlighted.png` — existing Q-002 screenshot (2026-11-19); not re-made

### AP2567_012 — A Roadside product without stock number and in-service date sends the dealer to the Products step, no contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the inventory-path quote for `012` | VIN and client shown; ids recorded | Vehicle 1515, quote 7077, client "Wizard Client2567-012", VIN `2T1BURHE0NC567012` | ✅ | — |
| 2 `[Pre-Condition]` | Add the Roadside Protection | Row CA$250.00, "⋯", no contract | Modal: Edit expanded; Make Toyota, Model Corolla, Year 2022 → Continue → tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", Policy Sale price 250 → Save → "The Roadside protection coverage has been saved successfully"; row CA$250.00, no contract | ✅ | Only AutoShield's product list was called |
| 3 | Open the checkout | No 5xx; not on details; address sequence | `GET /quote/7077/checkout` 302 → `GET /quote/7077/checkout/product/roadside` 200 (no Summary page in between in the document requests) | ✅ | Q-004: the 302 goes straight to the step |
| 4 `[Verification]` | Read the wizard, product cards, errors and Roadside values | (1) Products step current; (2) errors for Stock number and In service date; (3) Policy Sale price 250, nothing changed | (1) Vehicle ✓ · Client ✓ · 3 Products current · 4 Summary — PASS. (2) **No error is shown**: "Stock number*" and "In service date*" are empty with only their required `*` and the hint "The date must be the same year as the vehicle's year."; no alert, no message under either field. (3) Policy Sale price 250.00, Purchase type CASH, Delivery / Purchase date 2026-11-23 — unchanged. Products listed (Q-013): one card, Roadside Protection. A hidden "Generate Contract" submit sits in the form (`d-none`, not visible) | ❌ | FAIL on (2): the dealer is sent to Step 3 but not told which fields are missing (the AC image shows "This value should not be blank." on both). Errors appear only after pressing "Next" (seen in 014) |
| 5 `[Verification]` | Read the Roadside row; look for the VIN in the roadside list | No contract; no list row | Row CA$250.00, no contract; `/road-side-protection-contracts` (newest id 2849) has no row for `2T1BURHE0NC567012` | ✅ | Refused-click rule holds |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_012-step4-ProductsStepNoFieldErrors_Nov23_fail.png` — full page of the Products step: Stock number and In service date empty with no error (QA-added outlines)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_012-step5-RoadsideListNoRowForVin_Nov23_pass.png` — roadside contract list, no row for the VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_012-step5-RoadsideRowNoContract_Nov23_pass.png` — quote 7077 Roadside row without contract (QA-added outline)

### AP2567_013 — Completing the products in one form and one "Save" keeps the values and returns the dealer to the Summary — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `013`, add Roadside | VIN, client, Roadside CA$250.00, no contract | Vehicle 1516, quote 7078; Roadside tier as in 012, CA$250.00, no contract | ✅ | — |
| 2 `[Pre-Condition]` | Open the checkout | Products step with the Roadside fields | `/quote/7078/checkout` 302 → `/checkout/product/roadside` 200; same fields as 012 (no error printed) | ✅ | Error display judged in 012 |
| 3 | Count the save buttons; type STK2567013 / 2022-06-01; click once | One save for all product cards; no 5xx; flash recorded | One visible submit, **"Next"** (plus "Previous"), for the one product card. `POST /quote/7078/checkout/product/roadside` 302 → `GET /quote/7078/checkout` 200; flash **"Roadside Protection saved"** | ✅ | Q-013: one form, one submit (only one product on this quote) |
| 4 `[Verification]` | Read the wizard; reopen the Products step; read the two fields | (1) Summary current, no product error; (2) values exact | (1) Vehicle ✓ · Client ✓ · Products ✓ · 4 Summary current; cards Vehicle, Client, Summary of products; a visible "Generate Contract"; no error. (2) Reopened with the Summary row's **"Edit"** pencil (`/quote/7078/checkout/product/roadside`; step bar items are not links): Stock number `STK2567013`, In service date `2022-06-01` | ✅ | "Generate Contract" not pressed. No "quote could not be refreshed" banner on this Summary |
| 5 `[Verification]` | Read the Roadside row on details | No contract | CA$250.00, no contract | ✅ | Saving a step issues nothing |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_013-step4-SummaryCurrentAfterProductsSave_Nov23_pass.png` — Summary current after the products save (QA-added outline on the step bar)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_013-step4-ProductsValuesKept_Nov23_pass.png` — reopened Products step with STK2567013 / 2022-06-01 (QA-added outlines)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_013-step4-values_Nov23.txt` — Step 2d values file
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_013-step5-RoadsideRowNoContract_Nov23_pass.png` — quote 7078 Roadside row without contract (QA-added outline)

### AP2567_014 — Saving the Products step with the in-service date left empty is refused with an error and no contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `014`, add Roadside | VIN, client, Roadside CA$250.00 | Vehicle 1517, quote 7079; Roadside CA$250.00, no contract | ✅ | — |
| 2 `[Pre-Condition]` | Open the checkout, reach the Products step | Roadside fields; In service date marker recorded | `/checkout/product/roadside`; "In service date" label class `required` | ✅ | Submit guard satisfied |
| 3 | Type STK2567014, leave In service date empty, click once | No 5xx; error for In service date; not the Summary | `POST /quote/7079/checkout/product/roadside` 200; red box "In service date: This value should not be blank." and "ERROR This value should not be blank." under the field; still on 3 Products (current); Stock number kept `STK2567014` in the form | ✅ | Wording matches the AC image |
| 4 `[Verification]` | Read the Roadside row; look for the VIN in the roadside list | No contract; no list row | Row CA$250.00, no contract; list (newest 2849) has no row for `2T1BURHE0NC567014` | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_014-step3-InServiceDateBlankError_Nov23_pass.png` — full page, In service date error (QA-added outline)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_014-step4-RoadsideRowNoContract_Nov23_pass.png` — quote 7079 Roadside row without contract (QA-added outline)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_014-step4-RoadsideListNoRowForVin_Nov23_pass.png` — roadside list without the VIN

### AP2567_015 — A quote with nothing invalid shows the Summary, and one "Generate Contract" issues every contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `015`; add Esthetic and Roadside | VIN, client, both rows, no contract | Vehicle 1518, quote 7080; Esthetic CA$80.00 and Roadside CA$250.00, no contract | ✅ | — |
| 2 `[Pre-Condition]` | Open the checkout; fill each step the build shows; reach the Summary | Summary reached, no 5xx | `/checkout` 302 → `/checkout/product/permaplate`: "Financing company*" → **AutoCapital Canada** → Next → "Esthetic protection saved" → `/checkout/product/roadside`: Stock number `STK2567015`, In service date `2022-06-01` → Next → "Roadside Protection saved" → `/quote/7080/checkout` 200 (Summary) | ✅ | Pages and fields filled recorded |
| 3 `[Verification]` | Read the Summary | (1) Summary current, no error, vehicle, client, products, Subtotal; (2) "Generate Contract" enabled | (1) Vehicle ✓ · Client ✓ · Products ✓ · 4 Summary current; Vehicle "Toyota Corolla 2022, VIN 2T1BURHE0NC567015, 15000 km"; Client "Wizard Client2567-015 … 514-555-0015 514-555-1015"; Summary of products: Esthetic CA$80.00, Roadside CA$250.00, Subtotal CA$25,330.00; no error message. (2) "Generate Contract" submit, enabled. Other cards: none (no Financing card). A warning banner showed: "The quote could not be refreshed. Showing saved amounts. Reload the page to retry." — no failing request in the request list | ✅ | Banner recorded as an observation (coordinator point 2), not an error of this step |
| 4 | Click "Generate Contract" once, wait up to 60 s | No 5xx; lands on `/quote/{id}/details`; message recorded | Click 2026-11-24T03:03:17Z UTC (2026-11-23 22:03:17 Montréal). `POST /quote/7080/checkout` 302 → `GET /quote/7080/details` 200 in 6.5 s; flash "The contracts have been generated successfully" | ✅ | Stop rule not triggered (test storage) |
| 5 `[Verification]` | Read both rows; roadside list; open "Contract #N"; record Stock number and In service date | (a) one contract per row; (b) one list row; (c) values match if shown | (a) Esthetic **PNA-0000000061**; Roadside **Contract #2850**. (b) List: one row "2850 · 2T1BURHE0NC567015 · Wizard Client2567-015 · 514-555-0015 · 250.00 $". (c) `/quote/7080/auto-shield-contract/2850`: App Number RHTWQ-2850, status OPEN_SUBMITTED, **Vehicle stockNumber STK2567015**, **Vehicle inServiceDate 2022-06-01T00:00:00** — both match. Effective Date 2026-11-24T03:03:17.049, Expiry 2027-11-24T03:03:17.049. Header "Generate Contract" no longer shown (Q-012). No invoice shown | ✅ | No PDF was opened by QA; see operator notes for the embedded Esthetic PDF |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_015-step3-SummaryReadyGenerateEnabled_Nov23_pass.png` — full Summary with the step bar and "Generate Contract" outlined (QA-added); the refresh warning banner is visible
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_015-step4-LandedOnDetailsGenerated_Nov23_pass.png` — `/quote/7080/details` with "The contracts have been generated successfully"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_015-step4-network_Nov23.txt` — request lines of the generate click
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_015-step5-OneContractPerProduct_Nov23_pass.png` — both rows with their contract (QA-added outlines)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_015-step5-RoadsideListOneRow_Nov23_pass.png` — roadside list row 2850 (QA-added outline)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_015-step5-AutoShieldContractStockAndDate_Nov23_pass.png` — full contract page #2850 with stock number and in-service date
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_015-step5-values_Nov23.txt` — Step 2d values file

---

## Environment Observations

Recorded for the reviewer (R3). Only items 1–2 are behind a FAIL.

1. **Vehicle step holds the dealer on a field it does not offer (AP2567_005, _007, _009).** On "Create a quote" quotes (no kilometers, no price), Step 1 shows `vehicle.vehicle.kilometersThis value should not be blank.` once the VIN is set. "Next" saves and returns to Step 1. The step bar items are not links, and the only other control is "Back". AP-2560 R3 handed this to AP-2567 Step 1. Treated here as a FAIL with a suspected new bug; R3 decides.
2. **Products step shows no field error on arrival (AP2567_012).** Errors show only after "Next" (AP2567_014).
3. **Raw translation keys** in the Step 1 alert: `vehicle.vehicle.VINThis value should not be blank.` and `vehicle.vehicle.kilometersThis value should not be blank.`.
4. **Step bar ticks a step that is not complete:** on `/quote/7073/checkout/client`, Vehicle showed ✓ while Step 1 still had the kilometers alert. This is close to coordinator point 1 (AP-2562 R3: the Summary ticks Vehicle and Client while data is missing; AP-2567 Step 4 governs). No step in this run reached the Summary with errors, so no step judged it. It is a different condition from AP-2551 Q-013.
5. **"The quote could not be refreshed. Showing saved amounts. Reload the page to retry."** showed on the 7080 Summary. No request failed. Generation worked with the amounts shown. It did not show on the 7078 Summary.
6. **Contract dates (coordinator point 3):** generation at 2026-11-24T03:03:17Z UTC = 2026-11-23 22:03:17 Montréal. The AutoShield contract shows Effective Date 2026-11-24T03:03:17.049, which is the UTC timestamp, while the quote shows "Delivery date: Nov 23, 2026". The Esthetic contract date was not read, because it is only in the PDF.
7. **AP-2512:** not reproduced on the check-out path; fix not confirmed. The Esthetic contract page `/quote/7080/permaplate-contract` embeds the PDF, and its load requested `/quote/7080/permaplate-contract-download`, which answered **200** twice. QA did not open the PDF or read it.
8. **Check-out creates a Financing record:** after generation, quote 7080 shows a Financing card "AutoCapital Canada" (Financed amount 0.00$, Term empty). The only input was the Esthetic step's required Financing company. AP-2562 saw the same on 7067.
9. **AutoShield contract #2850 data:** "Vehicle purchaseState: New", "isNew: 1" and "engineSize: 0" for a used vehicle with engine size 1.8. These are outside AP-2567 and only recorded.
10. **Inventory-path Esthetic quote (7076)** opens the Products step first, because Esthetic always asks for a Financing company at check-out. A "fully valid" Esthetic-only quote does not exist on Dev without filling that step, so AP2567_001 is BLOCKED by its own rule.
11. The full client form (details "Add" modal) has the FORM-L25 consent. The check-out Client step has no consent box. Both match the carried-in facts.
12. The Products step form holds a hidden (`d-none`) "Generate Contract" submit (`checkout_product_save[roadside][generateContract]`). It is not visible and was not used.

Knowledge lookup: none needed. Every unknown met (form container, landing page, flash wording, required lists) is covered by the cases' recorded or record-and-accept rules.

---

## Operator notes (not product behaviour)

- Quote 7069 (AP2567_003): the first Esthetic save went out without the option ticked, because a click on the checkbox input was blocked by its label. It stored the product at CA$0.00. The product was re-saved at once with the option (CA$80.00) before the case ran. This was a QA slip, not product behaviour.
- AP2567_004: the Esthetic protection was added before the client, because the quotes were built in a batch. The end state matches the precondition.
- AP2567_007 steps 3–4 and AP2567_008 step 2 opened `/quote/{id}/checkout/client` by address, which no dealer control offers. This was done to judge the client-save checks despite the Step 1 lock. It is flagged for R3.
- Helper scripts ran inline in the browser tool (Playwright code): building the quotes, collecting request lines and drawing the outlines. No credential passed through them. Login used the form-fill tool only.
- The question screenshots `AP-2567_Q-001/002/003_highlighted.png` already existed (2026-11-19) and were not re-made.
- The browser was closed at 2026-11-24T03:04:20Z.

---

## Re-run — 2026-11-24 (R3 round 1 REWORK F-1 – F-3, Environment: Dev)

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, same batch slot, after R3 round 1)
**Environment:** Dev
**Duration:** 2026-11-24T03:20:45Z → 2026-11-24T03:26:40Z
**Scope:** AP2567_001, _005, _007, _009 and _012 only, run as corrected at s3 on 2026-11-24T03:19Z (Revisions rows in the three case files). AP2567_008 was not re-run (R3 F-4). No other case changed.
**Data:** `{NNN}` + 100 for every new record (R3 F-1 – F-3). No contract was created; no case in this re-run generates one.
**Jira:** none (draft mode). Q-018 and Q-019 were added to the analysis as Judgement, Open; they are not posted at Gate A.

### Re-run result overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2567_001 | "Generate Contract" on a complete quote opens the checkout on the Summary step and creates no contract | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_001-step4-SummaryCurrentOnHeaderClick_Nov23rerun_pass.png` | Financing + warranty quote 7081: header → Summary (200), no contract |
| AP2567_005 | Saving a VIN on the checkout keeps it as typed, clears the VIN error, closes the form and confirms the save | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_005-step5-VehicleSavedFormClosed_Nov23rerun_pass.png` | Vehicle completed; "Vehicle saved", form closed, VIN exact (7083) |
| AP2567_007 | Saving the client on the checkout keeps every value, clears the client errors, closes the form and confirms | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_007-step5-ClientKeptOnQuote_Nov23rerun_pass.png` | Header → Client step; "Client saved", every value kept (7084) |
| AP2567_009 | A quote with a VIN but no client shows each missing client field to the dealer and creates no contract | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_009-step5-ClientErrorsAfterOneNext_Nov23rerun_pass.png` | 9 client fields flagged after one Next (none on arrival, Q-019); no contract (7085) |
| AP2567_012 | A Roadside product without stock number and in-service date sends the dealer to the Products step, no contract | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_012-step4-ProductsStepCurrentNoArrivalErrors_Nov23rerun_pass.png` | Products current; no error on arrival recorded (Q-019); no contract (7082) |

### Re-run test data created on Dev

The `cleanup` source is missing, so nothing was removed. Nothing was voided or cancelled, and no contract was created.

| Case | Vehicle id | VIN | Quote id (name) | Client | Products / other | Contracts |
|---|---|---|---|---|---|---|
| AP2567_001 | 1519 | `2T1BURHE0NC567101` | 7081 (inventory path) | Wizard Client2567-101, `client.stage.2567101@yopmail.com` | Financing AutoCapital Canada: Financing, 25,000.00$, residual 0, 60 months, 6.99 %, Monthly; applicant birth date 1985-01-15, province Québec. Extended warranty "Garantie de base AP" · option 1 · 100m/20000km, sale price 1500 (CA$1,500.00) | none |
| AP2567_005 | 1521 | `2T1BURHE0NC567105` (saved on the checkout) | 7083 (`AP2567-105`) | none | Esthetic protection 10 ans + Antirouille, CA$80.00. Vehicle Kilometers 15000 and Fuel type GASOLINE (warranty-modal "Update vehicle"); quote vehicle Price 25000 | none |
| AP2567_007 | 1522 | `2T1BURHE0NC567107` | 7084 (`AP2567-107`) | Wizard Client2567-107, `client.stage.2567107@yopmail.com` (saved on the checkout Client step) | Esthetic protection, CA$80.00. Vehicle completed on `/vehicle/1522/edit`: Price 25000, Kilometers 15000, GASOLINE, Cylinders 4, Engine size 1.8 | none |
| AP2567_009 | 1523 | `2T1BURHE0NC567109` | 7085 (`AP2567-109`) | none (refused Next) | Esthetic protection, CA$80.00. Vehicle completed as for 007 | none |
| AP2567_012 | 1520 | `2T1BURHE0NC567112` | 7082 (inventory path) | Wizard Client2567-112, `client.stage.2567112@yopmail.com` | Roadside "PNEU + ROUE \| Standard \| 12 months \| 200$", Policy Sale price 250 | none |

### AP2567_001 (re-run) — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Log in; build the inventory-path quote for `101` | Details with VIN and client | Vehicle 1519 saved ("Vehicle saved"). Create quote → client form with consent → `/quote/7081/details`, VIN `2T1BURHE0NC567101`, client "Wizard Client2567-101". `/quote/7081/vehicle`: Delivered at 2026-11-23, Price 25000 → "Vehicle saved" | ✅ | — |
| 2 `[Pre-Condition]` | Add a financing (AutoCapital Canada), then an Extended warranty (first program) | Financing card AutoCapital Canada; warranty row with amount, "⋯", no contract | The financing form (`/quote/7081/financing`) required: Date of birth, Province, Type, Net amount financed, Residual, Payment frequency, Term months, Interest rate and Financing company. Given: 1985-01-15, Québec, Financing, 25000, 0, Monthly, 60, 6.99, "AutoCapital Canada 200-11, Church Street Toronto" → "Financing saved". The card reads "Financing 60 months AutoCapital Canada … Payment amount 494.91$ Monthly". Warranty "+" modal: first program "Garantie de base AP", option 1, term 100m/20000km, Sale price 1500 → "Warranty saved". The row reads "Extended warranty CA$1,500.00" with menu Edit · Generate Contract · Delete and no contract number | ✅ | AP-2532 not hit (financing present) |
| 3 | Open the checkout (header "Generate Contract") | No error page or 5xx; not left on details; checkout of this quote | `GET /quote/7081/checkout` → **200** (no redirect). H1 "Checkout quote #7081" | ✅ | Request line saved |
| 4 `[Verification]` | Read the wizard; read the warranty row on details | (1) Summary current in the 4-step wizard; (2) no contract number | (1) Vehicle ✓ · Client ✓ · Products ✓ · **4 Summary current**. Cards: Vehicle (VIN `…567101`, 15000 km), Client (Wizard Client2567-101 … 514-555-0101 514-555-1101), Summary of products (Extended warranty CA$1,500.00, Subtotal CA$26,500.00). An enabled "Generate Contract" (not clicked); no Financing card on the Summary; no alert. (2) Details row "Extended warranty CA$1,500.00", no contract link (read 03:22:29Z) | ✅ | Q-011 recorded: completed steps show ✓. REQ-001 criterion 1 now has a result |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_001-step4-SummaryCurrentOnHeaderClick_Nov23rerun_pass.png` — Summary current right after the header click (QA-added outline on the step bar)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_001-step4-WarrantyRowNoContract_Nov23rerun_pass.png` — quote 7081 warranty row without contract (QA-added outline)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_001-step3-network_Nov23rerun.txt` — request line of the header click

### AP2567_005 (re-run) — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2567-105` with an empty VIN; add Esthetic | No VIN, no client, Esthetic row | `/quote/7083/details`; vehicle 1521; VIN empty; Esthetic CA$80.00, no contract | ✅ | — |
| 2 `[Pre-Condition]` | Complete the vehicle except the VIN (warranty-modal "Update vehicle"; price on `/quote/{id}/vehicle`) | Mileage 15000km, vehicle row CA$25,000.00, VIN empty, no warranty | Warranty "+" modal, Vehicle block: Brand Toyota, Model Corolla, Year 2022, Kilometers empty, Fuel type "Choose". Entered Kilometers 15000 and GASOLINE → "Update vehicle" → "Vehicle saved", and the modal then listed the programs. Closed without saving a warranty. `/quote/7083/vehicle`: Price was 0, Delivered at 2026-11-23 → Price 25000 → Save → "Vehicle saved". Details: "VIN:" empty, "Mileage: 15000km", vehicle row CA$25,000.00, Extended warranty "- None Selected -" | ✅ | Dev accepted both values on a vehicle without a VIN, so the BLOCKED fallback was not needed |
| 3 `[Verification]` | Open the checkout; reach the vehicle form | Empty VIN form; no `vehicle.vehicle.<field>` alert for another field | `/quote/7083/checkout` 302 → `/checkout/vehicle` 200; 1 Vehicle current. Only alert: `vehicle.vehicle.VINThis value should not be blank.` (no kilometers or price alert). Container = Vehicle step page; VIN* empty, Delivery date 2026-11-23 | ✅ | Q-001 recorded: separate Vehicle step page |
| 4 | Type `2T1BURHE0NC567105`, click "Next" once | No 5xx; a flash confirms | `POST /quote/7083/checkout/vehicle` 302 → `/checkout` 302 → `/checkout/client` 200; flash **"Vehicle saved"** | ✅ | — |
| 5 `[Verification]` | Check the vehicle part; read the VIN on details and on the vehicle | (a) VIN exact; (b) no VIN error; (c) no vehicle form | (a) `2T1BURHE0NC567105` on `/quote/7083/details` (Mileage 15000km) and on `/vehicle/1521/details`. (b) No VIN error and no `vehicle.vehicle` alert. (c) No vehicle form: the page is the **Client step** (Vehicle ✓, 2 Client current) | ✅ | Q-001/Q-003 recorded: landing = Client step (AP-2567 expects the Summary, then the Client step; the 302 chain passed through `/checkout`) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_005-step3-VehicleStepEmptyVin_Nov23rerun_pass.png` — Vehicle step with only the VIN alert (QA-added outline on the form)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_005-step5-VehicleSavedFormClosed_Nov23rerun_pass.png` — "Vehicle saved", Client step current, no vehicle form (QA-added outlines)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_005-step5-VinKeptOnVehicleRecord_Nov23rerun_pass.png` — vehicle 1521 with VIN `2T1BURHE0NC567105` (QA-added outline)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_005-step5-values_Nov23rerun.txt` — Step 2d values file

### AP2567_007 (re-run) — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2567-107` with VIN, no client; add Esthetic | VIN, no client, Esthetic row | `/quote/7084/details`, VIN `2T1BURHE0NC567107`, no client, Esthetic CA$80.00. Vehicle 1522 | ✅ | — |
| 2 `[Pre-Condition]` | Complete the vehicle on `/vehicle/1522/edit` | "Vehicle saved"; Mileage 15000km; VIN unchanged | Before the edit: price, kilometers, cylinders and engine size were empty; condition "new", fuel GASOLINE. Saved Price 25000, Kilometers 15000, GASOLINE, Cylinders 4, Engine size 1.8 → "Vehicle saved". The quote shows Mileage 15000km and a vehicle row of CA$25,000.00; VIN unchanged | ✅ | Condition left at the form's "new" (not part of the instruction) |
| 3 `[Verification]` | Open the checkout; reach the client form with the control the page offers | Client form shown; container, step and required list recorded | Header "Generate Contract": `GET /quote/7084/checkout` 302 → `GET /quote/7084/checkout/client` 200. Vehicle ✓ · **2 Client current**; card "Client" with the form open on the page (no modal). Required-marked: Email, First name, Last name, Address, City, Province, Postal code, Home phone, Work phone. No error and no alert on arrival | ✅ | Reached by the dealer's own control. Q-002 recorded: Client step page. Q-019: no client error on arrival |
| 4 | Type the `107` client values, click "Next" once | No 5xx; a flash confirms | `POST /quote/7084/checkout/client` 302 → `/checkout` 302 → `/checkout/product/permaplate` 200; flash **"Client saved"** | ✅ | Q-005 wording "Client saved" |
| 5 `[Verification]` | Check the client part after the save and on details | (a) values equal (phones by digits); (b) no client error; (c) no client form | (a) Client card and `/quote/7084/client`: Wizard / Client2567-107 / `client.stage.2567107@yopmail.com` / 300 Rue Test / Montréal / Québec / H2X 1Y4 / 514-555-0107 (5145550107) / 514-555-1107 (5145551107). (b) No client error. (c) No client form: the landing page is the **Products step** (Vehicle ✓ · Client ✓ · 3 Products current), with Esthetic "Financing company*" | ✅ | Q-002 recorded: landing = next incomplete step (Q-004). No contract on the quote |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_007-step3-ClientStepOpenedByHeader_Nov23rerun_pass.png` — header click opened the Client step (QA-added outlines)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_007-step5-ClientSavedLandedProducts_Nov23rerun_pass.png` — "Client saved", Products step current, no client form
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_007-step5-ClientKeptOnQuote_Nov23rerun_pass.png` — quote 7084 Client card (QA-added outline)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_007-step5-values_Nov23rerun.txt` — Step 2d values file

### AP2567_009 (re-run) — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2567-109` with VIN, no client | VIN, no client | `/quote/7085/details`, VIN `2T1BURHE0NC567109`, no client. Vehicle 1523 | ✅ | — |
| 2 `[Pre-Condition]` | Add the Esthetic protection | Row with amount, no contract | CA$80.00, "⋯", no contract | ✅ | — |
| 3 `[Pre-Condition]` | Complete the vehicle on `/vehicle/1523/edit` | "Vehicle saved"; Mileage 15000km | Same values as 007 → "Vehicle saved"; Mileage 15000km, CA$25,000.00, VIN unchanged | ✅ | — |
| 4 | Open the checkout; Submit guard if a Summary with "Generate Contract" | No 5xx; not on details; page, step and client errors recorded | `GET /quote/7085/checkout` 302 → `/checkout/client` 200; Vehicle ✓ · 2 Client current; cards Client and Summary of products. No "Generate Contract" on the page, so no click. **No client error and no alert on arrival** | ✅ | Q-002 recorded: Client step page. No `vehicle.vehicle` alert |
| 5 `[Verification]` | Read the client part (one Next with fields empty if no error on arrival); read the Esthetic row | (a) each missing client field reported, on arrival or after one Next; (b) no contract; (c) no 5xx | Submit guard: all nine fields carry `*` and none is filled, so "Next" was clicked once: `POST /quote/7085/checkout/client` 200. (a) **9 fields flagged**, each "ERROR This value should not be blank.", all inside the Client card: Email, First name, Last name, Address, City, Province, Postal code, Home phone, Work phone. They first appear **after one Next**, not on arrival (Q-019). (b) Details: Client card shows only "Add"; Esthetic row CA$80.00 with no contract. (c) No 5xx | ✅ | Q-007 recorded: 9 required fields (the AC image shows 8; Province is the extra one) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_009-step5-ClientStepNoErrorsOnArrival_Nov23rerun_pass.png` — Client step on arrival, no error
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_009-step5-ClientErrorsAfterOneNext_Nov23rerun_pass.png` — full page after one Next: nine errors inside the Client card (QA-added outline)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_009-step5-EstheticRowNoContract_Nov23rerun_pass.png` — quote 7085, Esthetic row without contract, no client (QA-added outline)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_009-step5-values_Nov23rerun.txt` — Step 2d values file

### AP2567_012 (re-run) — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the inventory-path quote for `112` | VIN and client | Vehicle 1520, quote 7082, VIN `2T1BURHE0NC567112`, client "Wizard Client2567-112" | ✅ | — |
| 2 `[Pre-Condition]` | Add the Roadside Protection | Row CA$250.00, no contract | Tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", Policy Sale price 250 → "The Roadside protection coverage has been saved successfully"; row CA$250.00 | ✅ | — |
| 3 | Open the checkout | No 5xx; not on details | `GET /quote/7082/checkout` 302 → `GET /quote/7082/checkout/product/roadside` 200 | ✅ | Q-004: the 302 goes straight to the step |
| 4 `[Verification]` | Read the wizard, product cards, arrival errors and Roadside values | (1) Products current; (2) record-only (Q-019); (3) values unchanged | (1) Vehicle ✓ · Client ✓ · **3 Products current** · 4 Summary. (2) Recorded: **no error on arrival** for Stock number or In service date; `*` on Policy Sale price, Purchase type, Stock number and In service date. (3) Policy Sale price 250.00, Purchase type CASH, Delivery and Purchase date 2026-11-23 — unchanged. Products listed (Q-013): one card, Roadside Protection | ✅ | The errors after Next were seen in AP2567_014 |
| 5 `[Verification]` | Read the Roadside row; look for the VIN in the roadside list | No contract; no list row | Row CA$250.00, no contract; the list (newest 2850) has no row for `2T1BURHE0NC567112` | ✅ | Refused-click rule holds |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_012-step4-ProductsStepCurrentNoArrivalErrors_Nov23rerun_pass.png` — full page: Products step current, Stock number and In service date without a message (QA-added outlines)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_012-step5-RoadsideListNoRowForVin_Nov23rerun_pass.png` — roadside list, no row for the VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_012-step5-RoadsideRowNoContract_Nov23rerun_pass.png` — quote 7082 Roadside row without contract (QA-added outline)

### Recount after the re-run

The re-run results replace the first-run results for these five cases. The first-run rows above stay as the record of the first run.

| Metric | Value |
|---|:---:|
| Total test cases | 15 |
| Passed | 12 (003, 004, 006, 008, 013, 014, 015 from the first run; 001, 005, 007, 009, 012 from the re-run) |
| Failed | 0 |
| Blocked | 3 (002 Q-003, 010 Q-001, 011 Q-002) |
| Skipped | 0 |
| **Pass rate** | **80.0% (12 of 15)** |

### Re-run observations (record-only)

1. **Step 1 lets the dealer move on once the vehicle is complete.** On 005, Kilometers and Price were set before the check-out; on 007 and 009, Price, Kilometers, Cylinders and Engine size were set on `/vehicle/{id}/edit`. In all three, Step 1 then showed no `vehicle.vehicle.<field>` alert for another field. On 005 it showed only the VIN alert, and after the VIN save the dealer moved on to the Client step. On 007 and 009 the check-out opened straight on the Client step. This supports Q-018: the first-run lock came from a "Create a quote" vehicle with no kilometers or price.
2. **Q-019 (errors on arrival):** the Client step (009) and the Products step (012) show no error on arrival. The Client errors appear after one Next (9 fields), and the Products errors after Next (014). Step 1 shows its VIN problem as a page alert on arrival (005).
3. **Financed quote:** with an Extended warranty under financing AutoCapital Canada (7081), the Summary opens directly (`GET /checkout` 200). It shows no Financing card, as on AP-2559's quote 7050.
4. Vehicles completed through `/vehicle/{id}/edit` keep Condition "new", the edit form's default for a vehicle made by "Create a quote". Recorded only.
5. Coordinator points 1–4 are not touched by this re-run: no Summary was reached with errors, and nothing was generated or opened as a PDF.

Knowledge lookup: none needed.

### Operator notes for the re-run (not product behaviour)

- QA chose the warranty sale price for 001 (1500); the case asks only that it be recorded.
- For 005, the warranty modal was closed after "Update vehicle" without saving a warranty, as the case says. The quote still shows Extended warranty "- None Selected -".
- Helper scripts ran inline in the browser tool. No credential passed through them; login used the form-fill tool. The browser was closed at 2026-11-24T03:26:40Z.
