# Execution Log — AP-2562: Quote checkout : Process update

---

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, batch 2026-11-23, Wave 2 slot 14)
**Environment:** Dev
**Date:** 2026-11-23 (batch date; real clock 2026-11-24 UTC)
**Base URL:** Dev dealer portal from the `env` source, "Dev Environment" section (`v2dev`)
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800
**Duration:** 2026-11-24T02:32:41Z → 2026-11-24T02:43:00Z
**Account:** shared dealer account (dealer 1380) from the `env` source; the password is not written here
**Test cases:** `qa-artifacts/3-test-cases/AP2562_TestCases_001-005.md`, `qa-artifacts/3-test-cases/AP2562_TestCases_006-007.md`
**Before execution:** AP-2562 was re-read in Jira (read-only) at 2026-11-24T02:31Z. It has one comment, 19600 (QA, Q-003), and no reply. AP-2559, AP-2560 and AP-2567 hold only QA comments (19597, 19599, 19601), with no answer that names the governing Story. Q-003 is still Open, so AP2562_001 ships BLOCKED.
**env-check source:** missing. No smoke check was run; the login and the first quote build served as the check.

| Metric | Value |
|---|:---:|
| Total test cases | 7 |
| Passed | 6 |
| Failed | 0 |
| Blocked | 1 |
| Skipped | 0 |
| **Pass rate** | **85.7% (6 of 7)** |

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2562_001 | "Generate contract" on a quote with no VIN and no client shows what the dealer still has to complete | High | 🚫 | 0 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP-2562_Q-003_highlighted.png` | Blocked by Q-003 (comment 19600, no answer): AP-2562 vs AP-2567 Step 4 |
| AP2562_002 | "Generate contract" on a quote missing the VIN and the client creates no contract and stays off the quote details page | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_002-step5-EstheticRowNoContract_Nov23_pass.png` | Refused click: no contract, stayed on the Vehicle step, no 5xx |
| AP2562_003 | Saving a VIN typed on the checkout confirms with a flash, hides the vehicle form and keeps the VIN as typed | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_003-step4-VehicleSavedFormHidden_Nov23_pass.png` | "Vehicle saved", form gone, VIN kept on the quote and the vehicle |
| AP2562_005 | Saving the client typed on the checkout confirms with a flash, hides the client form and keeps every value | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_005-step4-ClientSavedFormHidden_Nov23_pass.png` | "Client saved", form gone, every value kept |
| AP2562_007 | A client saved on the checkout reaches the contracts: one "Generate contract" creates a contract for each product with that client and returns to the quote details | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_007-step5-OneContractPerProduct_Nov23_pass.png` | 26df1-880 + PNA-0000000060; name and email right on both PDFs |
| AP2562_004 | Saving the checkout vehicle form with the VIN left empty is refused with a VIN error and stores no VIN | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_004-step4-VinStillEmpty_Nov23_pass.png` | VIN error shown, no flash, VIN still empty |
| AP2562_006 | Saving the checkout client form with the email left empty is refused with an email error and stores no email | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_006-step4-NoClientStored_Nov23_pass.png` | Email error shown, no client stored |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

Run order: High priority first (002, 003, 005, 007), then Medium (004, 006). AP2562_001 was not run.

**Highlights:** every magenta box in a screenshot is a **QA-added** CSS outline (`outline: 3px solid magenta`), drawn to point at the element checked. It is not part of the application. The two contract images in AP2562_007 step 5 are pages of the real PDFs drawn by QA with pdf.js inside the portal tab (the portal shows PDFs only in an embedded viewer that headless Chromium does not paint).

---

## Test Data Created on Dev

The `cleanup` source is missing, so nothing was removed. Nothing was voided or cancelled.

| Case | Vehicle id | VIN | Quote id (name) | Client | Products | Contracts |
|---|---|---|---|---|---|---|
| AP2562_002 | 1501 | empty | 7063 (`AP2562-002`) | none | Esthetic protection 10 ans + Antirouille – Rust+Sound (combo), CA$80.00 | none |
| AP2562_003 | 1502 | `2T1BURHE0NC562003` (saved on the checkout) | 7064 (`AP2562-003`) | none | none | none |
| AP2562_005 | 1503 | `2T1BURHE0NC562005` | 7065 (`AP2562-005`) | Checkout Client2562-005, `client.stage.2562005@yopmail.com` (saved on the checkout) | none | none |
| AP2562_006 | 1504 | `2T1BURHE0NC562006` | 7066 (`AP2562-006`) | none (refused save) | none | none |
| AP2562_007 | 1505 (Kilometers 15000, Fuel type GASOLINE, Price 20000, Cylinders 4, Engine size 1.8 added — see step 2 and 3) | `2T1BURHE0NC562007` | 7067 (`AP2562-007`) | Checkout Client2562-007, `client.stage.2562007@yopmail.com` (saved on the checkout) | Extended warranty — Automation Test Program, 20m/20000km, CA$1,500.00; Esthetic protection 10 ans + Antirouille, CA$80.00 | Warranty **26df1-880** (`/warranty/880`); Esthetic protection **PNA-0000000060**; no invoice number shown. A Financing card "AutoCapital Canada" now shows on quote 7067 |
| AP2562_004 | 1506 | empty | 7068 (`AP2562-004`) | none | none | none |

Set-up used by AP2562_007: **vehicle-first, client saved on the checkout**. The inventory-path fallback was not needed, so `…562107` was not used. No AutoShield or Chubb product was added anywhere. No vehicle 915, 1370–1377, or another ticket's VIN, quote or inbox was touched. No record was picked by "newest".

---

## Step-by-Step Results

### AP2562_001 — "Generate contract" on a quote with no VIN and no client shows what the dealer still has to complete — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Log in and build the quote with no client and an empty VIN (`001`) | Quote with no VIN and no client | Not run. The case ships BLOCKED by Q-003 | 🚫 | Blocked by Q-003 (comment 19600, 2026-11-19); no reply on AP-2562 when re-read at 02:31Z |
| 2 `[Pre-Condition]` | Add the Esthetic protection | Row with an amount, no contract | Not run | 🚫 | Same reason |
| 3 | Open the checkout; Submit guard; click once | A checkout page of this quote, no 5xx | Not run | 🚫 | Same reason |
| 4 `[Verification]` | Verify what the checkout shows as still to be completed | Not known — Q-003 decides between AP-2562 (one page, both errors) and AP-2567 (Vehicle step, then Client step) | Not run. The AP2562_002 observation below shows what the build does today; it is not used to choose between the Stories | 🚫 | The author must say which Story governs; the existing `AP-2562_Q-003_highlighted.png` covers this question, so no new question screenshot was made |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP-2562_Q-003_highlighted.png` — existing Q-003 screenshot (2026-11-19): AP-2562's own AC image with the Vehicle and Client errors on one page

### AP2562_002 — "Generate contract" on a quote missing the VIN and the client creates no contract and stays off the quote details page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Log in; build `AP2562-002` with an empty VIN on `/quote/new/edit-vehicle` | Quote with no VIN and no client | Login succeeded. "Create a quote" saved with VIN empty → `/quote/7063/details`, flash "Vehicle saved", Vehicle card "Toyota Corolla 2022 · VIN: (empty)", Client card shows only "Add". Vehicle id 1501 | ✅ | The empty-VIN fallback was not needed: Dev saves a quote with no VIN |
| 2 `[Pre-Condition]` | Add the Esthetic protection | Row with an amount and a "⋯" menu, no contract number | `/quote/7063/permaplate`: term "10 ans", first enabled option "Antirouille – Rust+Sound (combo) Cost: 80$" ticked → Save → flash "Esthetic protection quote saved successfully"; row "Esthetic protection … CA$80.00" with menu Edit · Generate Contract · Delete; no contract number | ✅ | The header now shows "Generate Contract" → `/quote/7063/checkout` |
| 3 | Click the header "Generate Contract"; record address, heading and step indicator | Not on `/quote/{id}/details`; no error page or 5xx | `GET /quote/7063/checkout` → 302 → `GET /quote/7063/checkout/vehicle` → 200. H1 "#7063-AP2562-002", step bar Vehicle (1) · Client (2) · Products (3) · Summary (4) with Vehicle current. Page alert above the wizard: `vehicle.vehicle.VINThis value should not be blank.` (raw translation key). Vehicle card holds the open form: "VIN*" (empty) and "Delivery date" (2026-11-23), button "Next". No client error and no Client card on this page | ✅ | Q-002/Q-003 record-only: the build shows AP-2567's Vehicle step first, with only the VIN problem. Not judged; Q-003 is open |
| 4 | If the page offers its own Generate contract / Next / Submit: Submit guard, click once | Not on details, no 5xx, no contract success message | Submit guard: fields shown = "VIN*" (required marker and `required` attribute) and "Delivery date" (no marker). VIN is left empty and carries the marker, so "Next" was clicked once. `POST /quote/7063/checkout/vehicle` → 200; page stayed on `/quote/7063/checkout/vehicle` with "ERROR This value should not be blank." under VIN; no flash, no success message | ✅ | Q-002 record-only: this page has no "Generate contract" control; "Next" is the step's only submit |
| 5 `[Verification]` | Open `/quote/7063/details` and read the Esthetic protection row | Still "⋯", no contract number | Row text "Esthetic protection Antirouille – Rust+Sound (combo) Cost: CA$80.00$ CA$80.00"; menu Edit · Generate Contract · Delete; no contract number on any product row (read 02:33:57Z) | ✅ | Refused-click rule (Q-010) holds; values file saved |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_002-step3-HeaderOpensVehicleStep_Nov23_pass.png` — the header "Generate Contract" opened the Vehicle step with the raw-key VIN alert (Q-003 observation)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_002-step4-NextRefusedVinError_Nov23_pass.png` — "Next" refused: VIN error under the field, still on the Vehicle step
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_002-step5-EstheticRowNoContract_Nov23_pass.png` — quote 7063 after the refused click; Esthetic row (QA-added magenta outline) has no contract number
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_002-step4-network_Nov23.txt` — request lines for steps 3–4
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_002-step5-values_Nov23.txt` — Step 2d values file for the Esthetic row

### AP2562_003 — Saving a VIN typed on the checkout confirms with a flash, hides the vehicle form and keeps the VIN as typed — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2562-003` with an empty VIN | Quote with no VIN and no client | `/quote/7064/details`, vehicle 1502, "VIN:" empty, Client "Add" | ✅ | |
| 2 `[Verification]` | Open the checkout and reach the VIN form | A vehicle form with a VIN field | The quote has no product, so the header had no "Generate Contract"; `/quote/7064/checkout` opened directly → 200, the **Summary** step (step 4) with cards Vehicle (Edit) and Client (Edit), "Summary of products" (all "- None Selected -") and an enabled "Generate Contract" button (not clicked). Vehicle card "Edit" → `/quote/7064/checkout/vehicle`: form inside the Vehicle card with `VIN*` (empty, required) and Delivery date 2026-11-23, button "Next" | ✅ | Q-005 record-only: the form is inline in the Vehicle step page, reached by the card's "Edit" |
| 3 | Type `2T1BURHE0NC562003`, leave Delivery date (already filled), click "Next" once | No 5xx; a flash confirming the update | `POST /quote/7064/checkout/vehicle` → 302 → `GET /quote/7064/checkout` → 200; flash **"Vehicle saved"** | ✅ | Q-008 record-and-accept: wording "Vehicle saved", same as the AC image |
| 4 `[Verification]` | Check the page after the save, then `/quote/7064/details` and `/vehicle/1502/details` | No vehicle form; VIN exactly as typed on the checkout and the quote; no VIN error | Landed on the Summary step (`/quote/7064/checkout`, 02:34:43Z): no input field on the page, Vehicle card "Toyota Corolla 2022 · VIN: 2T1BURHE0NC562003 · Mileage: km · Designation:", no VIN error. `/quote/7064/details`: "VIN: 2T1BURHE0NC562003". `/vehicle/1502/details`: "VIN:2T1BURHE0NC562003" (02:34:54Z) | ✅ | Q-004 record-only: landed on the Summary step, not the Client step, although the quote still has no client. Q-015 accepted: the VIN is stored on the vehicle record |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_003-step2-VehicleStepVinForm_Nov23_pass.png` — the Vehicle step form with an empty VIN*
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_003-step4-VehicleSavedFormHidden_Nov23_pass.png` — "Vehicle saved" flash, no form, Vehicle card (QA-added magenta outline) with the typed VIN
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_003-step4-values_Nov23.txt` — Step 2d values file (checkout, quote details, vehicle details) with request lines

### AP2562_005 — Saving the client typed on the checkout confirms with a flash, hides the client form and keeps every value — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2562-005` with VIN `2T1BURHE0NC562005` | VIN set, no client | `/quote/7065/details`, vehicle 1503, "VIN: 2T1BURHE0NC562005", Client "Add" | ✅ | |
| 2 `[Verification]` | Open the checkout and reach the client form | The client form; container and required fields recorded | No product, so `/quote/7065/checkout` opened directly → Summary step (no vehicle error shown). Client card "Edit" → `/quote/7065/checkout/client`: form inside the "Client" card with 14 fields. Required (`*` and `required`): Email, First name, Last name, Address, City, Province, Postal code, Home phone, Work phone. Not required: Company, Distributor name, Address 2, Indian status certificate, Drivers license. No consent checkbox | ✅ | Q-005 record-only: inline in the Client step. Q-007 accepted: 9 required fields |
| 3 | Type the `005` client values and click "Next" once | No 5xx; a flash confirming the update | `POST /quote/7065/checkout/client` → 302 → `GET /quote/7065/checkout` → 200; flash **"Client saved"** | ✅ | Q-008: wording "Client saved", same as the AC image. No consent box to tick (as AP-2560 recorded) |
| 4 `[Verification]` | Check the page after the save, then `/quote/7065/details` | No client form; every value equals the one typed; phones by digits; no client error | Summary step (02:35:51Z): no input field on the page, no error. Client card "Checkout Client2562-005 · 300 Rue Test · Montréal Québec · H2X 1Y4 · client.stage.2562005@yopmail.com · 514-555-0005 · 514-555-1005". `/quote/7065/details` (02:35:58Z): same name, address, email and 514-555-0005 | ✅ | Phones: digits 5145550005 / 5145551005, shown dashed. The details card prints only the home phone (record-only). Q-004: landed on the Summary step |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_005-step2-ClientStepForm_Nov23_pass.png` — the Client step with the empty form and required markers
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_005-step4-ClientSavedFormHidden_Nov23_pass.png` — "Client saved" flash, no form, Client card (QA-added magenta outline) with every typed value
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_005-step4-values_Nov23.txt` — Step 2d values file with request lines

### AP2562_007 — A client saved on the checkout reaches the contracts: one "Generate contract" creates a contract for each product with that client and returns to the quote details — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2562-007` with VIN `2T1BURHE0NC562007`, no client | VIN set, no client | `/quote/7067/details`, vehicle 1505, "VIN: 2T1BURHE0NC562007", Client "Add" | ✅ | Vehicle-first set-up kept |
| 2 `[Pre-Condition]` | Add the Extended warranty and the Esthetic protection | Both rows with an amount, no contract number | Warranty "+" opened the modal with "There are no eligible program for the vehicle" and a Vehicle block asking for Kilometers* and Fuel type*. Typed Kilometers `15000` and chose Fuel type `GASOLINE` → "Update vehicle"; the programs appeared. Program "Automation Test Program", term "20m/20000km", Sale price `1500` → Save → "Warranty saved", row CA$1,500.00. Esthetic: 10 ans + Antirouille → "Esthetic protection quote saved successfully", row CA$80.00. Both rows: menu Edit · Generate Contract · Delete, no contract number | ✅ | Fuel type is not named in the case; it was the modal's second required field and is recorded here. No refusal, so no fallback |
| 3 | Open the checkout; save the `007` client on the Client step; fill every field the checkout marks required | No 5xx; client saved and shown as typed; every field filled recorded | Header "Generate Contract" → 302 → `/quote/7067/checkout/vehicle` with alert `vehicle.vehicle.priceThis value should not be blank.` (VIN already there). Client step `/quote/7067/checkout/client`: typed the `007` values → `POST` → 302, flash **"Client saved"**. The Vehicle step has no price field, so the vehicle's own form `/vehicle/1505/edit` was used: Vehicle Price `20000`, Cylinders `4`, Engine size `1.8` (all three required there) → "Vehicle saved". Back on `/quote/7067/checkout` → 302 → warranty step: Financing company* "Choose" → **AutoCapital Canada**; Warranty date start 2026-11-23 left as filled; owner fields carried the saved client → "Next" → "Extended warranty saved". Esthetic step: Financing company* → **AutoCapital Canada** (hidden delivery date pre-filled 2026-11-24, not editable) → "Next" → "Esthetic protection saved". Summary (02:38:35Z): Client card "Checkout Client2562-007 · 300 Rue Test · Montréal Québec · H2X 1Y4 · client.stage.2562007@yopmail.com · 514-555-0007 · 514-555-1007" | ✅ | Phones by digits 5145550007 / 5145551007, shown dashed. **Deviation for R3:** the price was set outside the check-out, on `/vehicle/1505/edit`, read as "saving any vehicle form it asks for". The Summary also showed the alert "The quote could not be refreshed. Showing saved amounts. Reload the page to retry."; it was still there after one reload (see Observations) |
| 4 | Click the Summary's "Generate Contract" once; wait up to 60 s | No 5xx; lands on `/quote/7067/details` | Clicked once at 02:38:43Z: `POST /quote/7067/checkout` → 302 → `GET /quote/7067/details` → 200 at 02:38:49Z, flash **"The contracts have been generated successfully"** | ✅ | Q-011 accepted: wording matches the AC image |
| 5 `[Verification]` | Read every product row; read the client on each contract | One contract per product; name and email on each contract equal the typed values | Rows (02:38:57Z): Extended warranty **26df1-880** (→ `/warranty/880`, PDF `/warranty/880/pdf`), Esthetic protection **PNA-0000000060** (→ `/quote/7067/permaplate-contract`, PDF `/quote/7067/permaplate-contract-download`); one each; no invoice number shown. `/warranty/880/pdf` → 200, 3 pages: owner "Client2562-007 Checkout 300 Rue Test Montréal Québec H2X 1Y4 514-555-0007 514-555-1007 client.stage.2562007@yopmail.com"; no "AutoShield" anywhere. `/quote/7067/permaplate-contract-download` → **200**, 5 pages: OWNER INFORMATION Last name Client2562-007, First name Checkout, Email client.stage.2562007@yopmail.com | ✅ | The Esthetic PDF answered 200, so AP-2512 (HTTP 500) was **not hit** and that client check was judged, not BLOCKED. Q-012: the header no longer shows "Generate Contract". `/permaplate-contracts` lists VIN 2T1BURHE0NC562007 with Client name "Checkout Client2562-007" (R2 F-1 observation). AutoShield stop rule not triggered |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_007-step3-SummaryClientSaved_Nov23_pass.png` — the Summary step before the click: Vehicle, Client (typed values) and products, with the "could not be refreshed" alert
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_007-step4-LandedOnDetailsSuccess_Nov23_pass.png` — `/quote/7067/details` with "The contracts have been generated successfully" and both contract numbers
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_007-step5-OneContractPerProduct_Nov23_pass.png` — product rows (QA-added magenta outline): one contract number each
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_007-step5-WarrantyContractClient_Nov23_pass.png` — page 1 of `/warranty/880/pdf`, drawn by QA with pdf.js (QA-added outline round the page): owner name and email
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_007-step5-EstheticContractClient_Nov23_pass.png` — page 1 of `/quote/7067/permaplate-contract-download`, drawn by QA with pdf.js (QA-added outline): OWNER INFORMATION with name and email. Bits of the embedded viewer behind it show at the top and bottom edges
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_007-step3-values_Nov23.txt` — Step 2d values file for the saved client
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_007-step5-values_Nov23.txt` — Step 2d values file: rows, contract ids and the client text read from both PDFs
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_007-step4-network_Nov23.txt` — request lines for steps 3–5, including both PDF statuses

### AP2562_004 — Saving the checkout vehicle form with the VIN left empty is refused with a VIN error and stores no VIN — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2562-004` with an empty VIN | No VIN, no client | `/quote/7068/details`, vehicle 1506, "VIN:" empty, Client "Add" | ✅ | |
| 2 `[Pre-Condition]` | Open the checkout and reach the VIN form | Empty VIN field; required marker and container recorded | `/quote/7068/checkout` → Summary step (no product) → Vehicle "Edit" → `/quote/7068/checkout/vehicle`: VIN empty, label "VIN*", `required` attribute true; Delivery date 2026-11-23 | ✅ | Q-005: inline in the Vehicle step |
| 3 | Leave VIN empty, click "Next" once | No 5xx; an error under VIN; flash and form state recorded | `POST /quote/7068/checkout/vehicle` → 200 (the form has `novalidate`, so the browser sent it). "ERROR This value should not be blank." under VIN; no flash; the form stays shown; VIN still empty | ✅ | Wording matches the AC image |
| 4 `[Verification]` | Open `/quote/7068/details` and read the VIN | VIN still empty | Vehicle card "VIN: · Mileage: km · Designation:" — VIN empty (02:42:21Z) | ✅ | Nothing nobody typed was stored |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_004-step3-EmptyVinRefused_Nov23_pass.png` — the Vehicle step with the VIN error and no flash
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_004-step4-VinStillEmpty_Nov23_pass.png` — quote 7068 details, VIN line (QA-added magenta outline) still empty
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_004-step4-values_Nov23.txt` — Step 2d values file with request lines

### AP2562_006 — Saving the checkout client form with the email left empty is refused with an email error and stores no email — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build `AP2562-006` with VIN `2T1BURHE0NC562006` | VIN set, no client | `/quote/7066/details`, vehicle 1504, "VIN: 2T1BURHE0NC562006", Client "Add" | ✅ | |
| 2 `[Pre-Condition]` | Open the checkout and reach the client form | Client form; Email marker and container recorded | `/quote/7066/checkout` → Summary step → Client "Edit" → `/quote/7066/checkout/client`: "Email*", `required` true; inline in the Client card | ✅ | |
| 3 | Type every `006` value except Email; click "Next" once | No 5xx; an Email error; flash, form and kept values recorded | `POST /quote/7066/checkout/client` → 200; "ERROR This value should not be blank." under Email only; no flash; form stays shown with every typed value kept (Checkout, Client2562-006, 300 Rue Test, Montréal, Québec, H2X 1Y4, 514-555-0006, 514-555-1006) | ✅ | |
| 4 `[Verification]` | Open `/quote/7066/details` and read the client part | No email stored | Client card shows only "Add" — no client and no email stored (02:42:52Z) | ✅ | |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_006-step3-EmailErrorShown_Nov23_pass.png` — Client step with the Email error and the typed values kept
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_006-step4-NoClientStored_Nov23_pass.png` — quote 7066 details, Client card (QA-added magenta outline) with only "Add"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_006-step4-values_Nov23.txt` — Step 2d values file with request lines

---

## Blocked / Skipped Test Cases

| TC ID | Status | Reason |
|---|:---:|---|
| AP2562_001 | 🚫 | Blocked by Q-003 (Blocking, Open). AP-2562 AC block 1 shows one checkout page with the VIN and client errors together, and AP-2567 Step 4 sends the dealer to the Vehicle step, then the Client step. Posted on AP-2562 as comment 19600 on 2026-11-19; no reply when re-read on 2026-11-24T02:31Z. The author must say which Story governs before the case can be run |

---

## Environment Observations

None of these is a failure of an AP-2562 step, so nothing is filed. They are recorded for the reviewer (R3).

1. **The check-out is AP-2567's step wizard on Dev** (Vehicle · Client · Products · Summary), as AP-2551 and AP-2560 found on 2026-11-23. On a quote with no VIN and no client (7063), the header "Generate Contract" opened only the Vehicle step, with the VIN problem, and showed no client errors. This is the Q-003 contradiction seen in the build. It is recorded, and it does not decide Q-003.
2. **Raw translation keys in the Vehicle step alert:** `vehicle.vehicle.VINThis value should not be blank.` (7063) and `vehicle.vehicle.priceThis value should not be blank.` (7067). Same as AP-2560's finding on 2026-11-23. Not filed.
3. **The Vehicle step cannot fix the price it asks for.** It offers only VIN and Delivery date. On 7067 the price, cylinders and engine size had to be set on `/vehicle/1505/edit` (AP-2560 recorded the same). Because of this, AP2562_007 step 3 used a vehicle form outside the check-out. That is a deviation from a check-out-only path and is flagged for R3.
4. **A quote with no product opens the Summary step directly**, with an enabled "Generate Contract" button, while the VIN and the client are still missing (7064, 7065, 7066, 7068). The button was not clicked. After a VIN save on 7064 the dealer also landed on the Summary step, not on the Client step, although the client was still missing (Q-004 record-only).
5. **New Summary alert on 7067:** "The quote could not be refreshed. Showing saved amounts. Reload the page to retry." It showed right after the Esthetic step and again after one reload. No request failed (no 4xx/5xx in the request list), and the contracts were generated with the shown amounts. No domain note or earlier log mentions it.
6. **Financing created by the check-out:** after generation, quote 7067 shows a Financing card "AutoCapital Canada" (it showed "You have not added financing details yet" before). The only financing input was the required Financing company select on the warranty and Esthetic steps.
7. **Dates on the contracts:** the warranty PDF shows "Start Date: 2026-11-23", and the Esthetic PDF shows delivery and start date 2026-11-24. The quote shows "Delivery date: Nov 23, 2026" (the run was at 21:38 Montréal time on 2026-11-23, 02:38 UTC on 2026-11-24). The Esthetic step's hidden delivery date was pre-filled 2026-11-24. The default delivery date being today is not a bug (batch instruction); the one-day difference is recorded only.
8. **AP-2512 not reproduced:** `/quote/7067/permaplate-contract-download` answered 200 with a 5-page PDF.
9. **The warranty modal on a vehicle-first vehicle** first said "There are no eligible program for the vehicle" and asked for Kilometers and Fuel type in an "Update vehicle" block. The programs showed after the update. (A direct visit to `/quote/{id}/warranty/edit` shows only that alert, with no form.)
10. The check-out Client step has no FORM-L25 consent box (as AP-2560 found), so the clients of 7065 and 7067 were saved without the consent ticked.
11. AP-2554 (roadside CASH) and AP-2539 (Chubb PDF 500) were not on this run's path: no roadside or Chubb product was used.

Knowledge lookup: none needed. Every unknown met (where the form lives, the landing page, the flash wording, the required fields) is covered by the cases' record-only or record-and-accept rules.
