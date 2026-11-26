# Execution Log — AP-2428 Dealer Permaplate Contract

---

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, stage execute of `stlc-ticket-pipeline`; batch 2026-11-23, Wave 2)
**Ticket:** AP-2428 · **Spec ID:** AP2428 · **Run folder:** no-sprint
**Environment:** Dev
**Date:** 2026-11-23
**Base URL:** `https://v2dev.garantieavantageplus.ca`
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800
**Duration:** 2026-11-23T12:13Z → 12:23Z
**Revisions:** 2026-11-23 — after qa-reviewer R3 round 1 (PARK, 0/1/5): AP2428_007 moved from FAIL to BLOCKED (author conflict "Cost Price" vs "Total"); counts now 9 PASS / 3 FAIL / 4 BLOCKED, 56%. No step re-run
**Account:** the shared QA accounts from the `env` source, "Dev Environment" section (Dealer and Admin portals, dealership 1380). Credentials are not reproduced here.
**Test-case files:** `AP2428_TestCases_001-005.md`, `AP2428_TestCases_006-010.md`, `AP2428_TestCases_011-014.md`, `AP2428_TestCases_015-015.md`, `AP2428_TestCases_016-016.md` (16 cases, approved by qa-reviewer R2 round 2, 2026-11-19T04:34:35Z)

| Metric | Value |
|---|:---:|
| Total test cases | 16 |
| Passed | 9 |
| Failed | 3 |
| Blocked | 4 |
| Skipped | 0 |
| **Pass rate** | **56% (9 of 16)** |

**Before execution.** The ticket comments were re-read on 2026-11-23 (read only): the latest comment is
still the QA comment of 2026-11-08 (19538). Q-001 and Q-003 have no answer, so AP2428_004 and
AP2428_008 ship BLOCKED as designed; what the page shows is recorded against each question. The
linked bugs AP-2512, AP-2513, AP-2514 and AP-2515 are in Backlog (orchestrator read, 2026-11-23); the
affected steps were re-run anyway.

**Execution Context check.** Every fact in the five Execution Context sections held on Dev, with these
differences (the sources win; recorded so the next design pass can update them):
- The owner card's company field is labelled **"Company"** (not "Other name on file") and is prefilled.
- The owner card's phone fields are labelled **"Home phone"** and **"Work phone"** (Q-007's "Phone (res)" / "Phone (cell)" labels no longer exist); home → Home phone, work → Work phone.
- The contract page reached by the contract-number link (`/quote/{id}/permaplate-contract`) shows **no owner, vehicle or amount fields**. It holds a "Cancel" button, a "Details" tab, a "Quote" button, an "Open PDF in new tab" link and an `<embed>` of `/quote/{id}/permaplate-contract-download`, which answers HTTP 500. This decides AP2428_012 (BLOCKED) and limits AP2428_014 to the dealer list and the quote row.
- `/quote/new/client?fromVehicleId=915` attaches vehicle 915 and pre-fills the vehicle step with Delivered at = the run date (2026-11-23) and Price 20000; Save was still clicked on the vehicle step as each case says.
- The quote page header's "Generate Contract" button (to `/quote/{id}/checkout`) is shown only while the quote has a product with no contract; it disappeared after the Permaplate contract was generated. It was never used.

### Records this run left on Dev

| Record | Id | Made by |
|---|---|---|
| Quote "AP2428 quote A" (Perma Contrat2428, inbox `client.stage.2428001@yopmail.com`) | **6914** | AP2428_001 |
| Permaplate contract on quote 6914 | **PNA-0000000031**, invoice **#968** ($225 → $258.69) | AP2428_009 |
| Quote Sans Permaplate2428 (`client.stage.2428002@yopmail.com`), no product | **6915** | AP2428_002 |
| Quote Vide Champs2428 (`client.stage.2428011@yopmail.com`), Esthetic protection saved, **no contract** | **6916** | AP2428_011 |
| Quote Adresse Modifiee2428 (`client.stage.2428012@yopmail.com`) | **6917** | AP2428_012 |
| Permaplate contract on quote 6917 | **PNA-0000000032**, invoice **#969** ($258.69) | AP2428_012 |
| Quote Double Clic2428 (`client.stage.2428015@yopmail.com`) | **6918** | AP2428_015 |
| Permaplate contract on quote 6918 | **PNA-0000000033**, invoice **#970** ($258.69) | AP2428_015 |
| Quote Retour Arriere2428 (`client.stage.2428016@yopmail.com`) | **6919** | AP2428_016 |
| Permaplate contract on quote 6919 | **PNA-0000000034**, invoice **#971** ($258.69) | AP2428_016 |

Six client records (one per quote). No inbox was refused, so no +100 fallback was used. No
AutoShield/roadside contract was created. Configuration: dealer 1380 already had product 3 "10 ans"
linked (nothing linked, nothing to unlink); option 20 Dealer Cost was changed 80.00 → 90.00 and
**restored to 80.00** (read back on `/admin/permaplate/3/details`). The dealer UI language was set
back to French (`?_locale=fr`) at the end. Quote 6915 has no vehicle step saved (the case does not
ask for one).

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2428_001 | A quote with a saved Permaplate selection offers a Generate Contract control on the quote page, which opens the contract page | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_001-step5-ContractPageSections_Nov23_pass.png` | Row ⋯ → Generate Contract opens the contract page with all sections (Q-004 unchanged) |
| AP2428_002 | A quote with no Permaplate selection offers no contract action, and the contract page address sends the dealer back | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_002-step4-PleaseCreateQuoteFirst_Nov23_pass.png` | No ⋯ menu; direct URL → details with "Please create a quote first" |
| AP2428_003 | The contract page shows the quote vehicle's make, model, VIN, odometer and delivery date | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_003-step4-VehicleDetailsValues_Nov23_pass.png` | Ford, Focus, VIN, 5000, 2026-11-23 all correct; only VIN editable |
| AP2428_004 | The contract page's Year field is prefilled with the value the ticket specifies | Medium | 🚫 | 0 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_004-step4-YearRecordedQ001_Nov23_blocked.png` | Q-001 unanswered; Year shows 2008 as read-only text (recorded) |
| AP2428_005 | The contract page's Owner information card is prefilled with the client's name, company, address, province, phones and email | High | ❌ | 3 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_005-step4-OwnerIdentificationHeading_Nov23_fail.png` | AP-2555: heading "Owner identification"; AP-2513, AP-2514 no longer reproduce |
| AP2428_006 | The program summary shows term, start date equal to delivery date and end date as plain text, and the selected options in a table | Medium | ❌ | 3 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_006-step4-SelectedProductsBulletList_Nov23_fail.png` | Options are a bullet list, not a table (AC "Table") — no bug yet |
| AP2428_007 | The contract page shows a Cost Price for the selected Permaplate options | High | 🚫 | 2 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_007-step3-NoCostPriceOnlyTotal_Nov23_fail.png` | Only "Total CA$225.00"; AC 1 "Cost Price" vs AP-2506 AC 2 "Total" — author question (R3 PARK) |
| AP2428_008 | The contract page shows retail price, subtotal, taxes for the client's province and grand total as the ticket specifies | High | 🚫 | 0 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_008-step4-PricingRecordedQ003_Nov23_blocked.png` | Q-003 unanswered; page shows only "Total CA$225.00" (recorded) |
| AP2428_009 | Submitting Generate Contract returns the dealer to the quote details page with a PDF download button | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_009-step4-ContractGeneratedPdfLink_Nov23_pass.png` | PNA-0000000031, invoice #968; PDF icon link shown |
| AP2428_010 | The downloaded contract PDF opens and never shows a vehicle or owner different from the contract page | High | ❌ | 1 | 2 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_010-step2-PdfDownloadHttp500_Nov23_fail.png` | AP-2512: PDF download still HTTP 500 error page |
| AP2428_011 | Submitting the contract page with Last name and VIN cleared is refused with a message and creates no contract | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_011-step4-BlankLastNameVinRefused_Nov23_pass.png` | "This value should not be blank." at both fields; no contract |
| AP2428_012 | An address edited on the contract page is the address the generated contract carries | Medium | 🚫 | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_012-step5-PdfHttp500NoStoredAddress_Nov23_blocked.png` | No screen shows the stored address (contract page none; PDF AP-2512) |
| AP2428_013 | A quote whose contract was already generated offers no second Generate Contract and its contract page address sends the dealer back | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_013-step4-DirectUrlRedirectsNoControl_Nov23_pass.png` | No ⋯ menu after the contract; direct URL → details silently |
| AP2428_014 | An existing contract keeps its cost price after an administrator changes the option's Dealer Cost | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_014-step5-DealerCostRestored80_Nov23_pass.png` | Cost price stayed 225.00$ at +10.00; Dealer Cost restored to 80.00 |
| AP2428_015 | Double-clicking Generate Contract creates exactly one contract for the quote | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_015-step4-OneContractAfterDoubleClick_Nov23_pass.png` | One contract (PNA-0000000033), one invoice (#970) |
| AP2428_016 | Clicking Generate Contract again on the cached contract page reached with the browser's Back button creates no second contract | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_016-step5-OneContractFirstContract_Nov23_pass.png` | Back showed quote details, not the form; one contract PNA-0000000034 |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Step-by-Step Results

### AP2428_001 — A quote with a saved Permaplate selection offers a Generate Contract control on the quote page, which opens the contract page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Admin `/admin/dealer/1380/permaplate`: record linked products | At least one product linked; whether this step linked it recorded | Table "Eligible Esthetic protection products" has one row: id 3 "10 ans", 120 months, Enabled Yes, "Unlink" | ✅ | Already linked; nothing linked by this run, nothing to unlink later |
| 2 `[Pre-Condition]` | Dealer: `/vehicle/915/details?_locale=en` → Create quote; client values; agree → Save; vehicle step Save | `/quote/{id}/details` with `#{id} - Perma Contrat2428 …`; quote id recorded | URL = `/quote/6914/details`; heading = "#6914 - Perma Contrat2428 1FAHP35NX8W239204"; vehicle step: vehicle 915, Delivered at = 2026-11-23, Price = 20000 → "Vehicle saved" | ✅ | "AP2428 quote A" = 6914; DELIVERY_DATE = 2026-11-23 |
| 3 `[Pre-Condition]` | `/quote/6914/permaplate`: "10 ans", tick every enabled option → Save | "Esthetic protection quote saved successfully"; row names options and cost | Alert = "Esthetic protection quote saved successfully"; row lists Antirouille – Rust+Sound (combo) 80$, Peinture – Céramique + Graphene 75$, Extra care (5 ans couverture ) 70$; "Cost: CA$225.00$"; amount CA$225.00 | ✅ | Ticking option 17 enabled and ticked option 18, as documented |
| 4 | Esthetic protection row ⋯ → record items → Generate Contract | Control place recorded (Q-004); contract page opens, no error | ⋯ menu items = "Edit", "Generate Contract" (`/quote/6914/permaplate-create-contract`), "Delete"; click → URL = `/quote/6914/permaplate-create-contract`, HTTP 200 | ✅ | Control in the same place as Q-004's accepted value. Header "Generate Contract" → `/quote/6914/checkout` not used |
| 5 `[Verification]` | Verify contract page sections and Generate Contract submit button; record headings | Vehicle, owner and summary sections and submit button present; no error | H1 = "Esthetic protection Contract"; H4 = "Vehicle identification"; H4 = "Owner identification"; H3 = "Product Summary"; button "Generate Contract" visible | ✅ | Headings recorded here, judged in AP2428_003, _005, _006 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_001-step4-RowMenuGenerateContract_Nov23_pass.png` — the Esthetic protection row's ⋯ menu open with Edit, Generate Contract and Delete
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_001-step5-ContractPageSections_Nov23_pass.png` — the full contract page with its three sections and the red Generate Contract button

### AP2428_002 — A quote with no Permaplate selection offers no contract action, and the contract page address sends the dealer back — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote for Sans Permaplate2428 → Save | `/quote/{id}/details` for Sans Permaplate2428; no Permaplate saved | URL = `/quote/6915/details`; heading = "#6915 - Sans Permaplate2428 1FAHP35NX8W239204" | ✅ | Quote 6915 |
| 2 | Record the Esthetic protection row controls and the `/quote/6915/permaplate` buttons | Recorded | Row text = "Esthetic protection - None Selected -"; one control = red "+" link to `/quote/6915/permaplate`; no ⋯ menu. Permaplate page buttons = "Back", "Save"; "Cost: 0$" | ✅ | Nothing saved |
| 3 | Open `/quote/6915/permaplate-create-contract` by URL | Response recorded | Browser lands on `/quote/6915/details`; heading "#6915 - Sans Permaplate2428 …"; alert "Please create a quote first" | ✅ | Redirect, no error page |
| 4 `[Verification]` | Verify no Generate Contract item, redirect with "Please create a quote first", no error | As Q-005 accepted | No "Generate Contract" item anywhere on the row; URL = `/quote/6915/details`; alert text = "Please create a quote first"; no error page or 5xx | ✅ | Matches Q-005 Accepted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_002-step4-PleaseCreateQuoteFirst_Nov23_pass.png` — quote 6915 details after the direct URL, with the "Please create a quote first" alert

### AP2428_003 — The contract page shows the quote vehicle's make, model, VIN, odometer and delivery date — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | `/vehicle/915/details`: record Make, Model, Year, VIN, mileage | Ford, Focus, 2008, `1FAHP35NX8W239204`, 5000 km | Page shows "Ford Focus 2008", "VIN: 1FAHP35NX8W239204", "Mileage: 5000km", "Designation: COMMERCIAL" | ✅ | Vehicle not edited |
| 2 `[Pre-Condition]` | Quote 6914 → row ⋯ → Generate Contract | Contract page with vehicle section | `/quote/6914/permaplate-create-contract` opened (same visit as AP2428_001 step 4) | ✅ | Quote 6914 had no contract yet |
| 3 | Record heading and summary line; expand "Vehicle details"; record values and editability | Recorded | Heading = "Vehicle identification"; line = "Ford · Focus · 2008 · 1FAHP35NX8W239204 · CA$20,000.00"; expanded: Odometer at delivery 5000, Year 2008, Make Ford, Model Focus, Delivery date 2026-11-23, Cylinders 4, Engine size 2, Fuel type GASOLINE, Designation Commercial, Vehicle Price 20000.00, Transmission Manual, Condition new, Turbo/4x4/AWD/Diesel/Injection No — all plain text; the only input is VIN `#permaplate_contract_vehicleVIN` = 1FAHP35NX8W239204 (editable) | ✅ | Price in the line is the quote's price 20000 (AP-2556 territory, not judged) |
| 4 `[Verification]` | Verify Make, Model, VIN, Odometer, Delivery date | All five shown and equal | Make = "Ford"; Model = "Focus"; VIN = "1FAHP35NX8W239204"; Odometer at delivery = "5000"; Delivery date = "2026-11-23" | ✅ | Heading "Vehicle identification" (AC says "Vehicle information") recorded only |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_003-step4-VehicleDetailsValues_Nov23_pass.png` — full contract page with the "Vehicle details" panel expanded

### AP2428_004 — The contract page's Year field is prefilled with the value the ticket specifies — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Record Year and Model on `/vehicle/915/details` | Recorded | Year 2008, Model Focus | ✅ | — |
| 2 `[Pre-Condition]` | Open the contract page, expand Vehicle details | Panel expanded | Panel expanded on `/quote/6914/permaplate-create-contract` | ✅ | — |
| 3 | Read the Year field | Value, place, type recorded | Year = "2008", plain text (`<dd>`), not an input | ✅ | Recorded against Q-001 |
| 4 `[Verification]` | Verify Year equals Q-001's answer | Not known — Q-001 | Not judged: Q-001 still has no answer (latest ticket comment 19538, 2026-11-08) | 🚫 | BLOCKED by Q-001 — the author must say what value Year should hold |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_004-step4-YearRecordedQ001_Nov23_blocked.png` — Year value 2008 outlined in red
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP-2428_Q-001_highlighted.png` — question screenshot for Q-001

### AP2428_005 — The contract page's Owner information card is prefilled with the client's name, company, address, province, phones and email — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open quote 6914 contract page | Owner card shown | Owner card shown on `/quote/6914/permaplate-create-contract` | ✅ | — |
| 2 | Record heading and every field | Recorded | Heading = "Owner identification"; First name* (text) = "Perma"; Last name* (text) = "Contrat2428"; Company (text) = "Garage Test 2428 Inc"; Address* = "123 rue Principale"; City* = "Montréal"; Province* (drop-down) = "Québec"; Postal code* = "H2X 1Y4"; Email (email) = "client.stage.2428001@yopmail.com"; Home phone = "5145550100"; Work phone = "5145550101" | ✅ | All inputs editable |
| 3 | Open Province and record options | Recorded | Options in order: Choose, Québec, Ontario, British Columbia, Alberta, Manitoba, Saskatchewan, Nova Scotia, New Brunswick, Newfoundland and Labrador, Prince Edward Island, Northwest Territories, Yukon, Nanavut; selected = "Québec" | ✅ | "Nanavut" spelling recorded as AP-2490 (not failed) |
| 4 `[Verification]` | Verify heading "Owner information" and every value | Every value equals the client's; heading "Owner information" | Heading = **"Owner identification"**; every value equals the client's: company field = "Garage Test 2428 Inc", Province is a drop-down with "Québec" selected, Home phone = 5145550100, Work phone = 5145550101 | ❌ | FAIL on the heading only — open bug **AP-2555**. AP-2513 (company empty) and AP-2514 (Province text box) **no longer reproduce** |

**Consequence:** the card's title does not match the wording the story and AP-2544/AP-2545 ask for ("Owner information"); the dealer still sees every value correctly.

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_005-step4-OwnerIdentificationHeading_Nov23_fail.png` — owner card with the heading "Owner identification" outlined in red and the prefilled values below it

### AP2428_006 — The program summary shows term, start date equal to delivery date and end date as plain text, and the selected options in a table — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Quote 6914 details: record term and options; open contract page | Summary section shown | Row: options Antirouille – Rust+Sound (combo), Peinture – Céramique + Graphene, Extra care (5 ans couverture ); contract page opened | ✅ | — |
| 2 | Record heading; Program Term, Start Date, End date values and element types | Recorded | H3 = "Product Summary"; Program Term = "10 ans" (`<dd>` text); Start Date = "2026-11-23" (text); End date = "2036-11-23" (text); no inputs | ✅ | End date = start + 10 years (Q-008 unchanged) |
| 3 | Record how "Selected protection products" is displayed | Recorded | Displayed as a bulleted list `<ul>` with 3 `<li>` items, no table and no column headings | ✅ | Recorded |
| 4 `[Verification]` | Verify heading, term, dates, and options in a table | Options in a table | Heading "Product Summary" ✓; Term "10 ans" ✓; Start Date = 2026-11-23 = DELIVERY_DATE ✓; End date 2036-11-23 is a date after the start ✓; "Selected protection products" = **bullet list, not a table** ✗ | ❌ | FAIL against AC text "Table with all the selected options". **No existing bug** — suspected new bug (Low/Medium) |

**Consequence:** the dealer sees every option, but not in the table form the story specifies; no data is lost.

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_006-step4-SelectedProductsBulletList_Nov23_fail.png` — Product Summary with the bullet list of options outlined in red

### AP2428_007 — The contract page shows a Cost Price for the selected Permaplate options — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Record quote cost; open contract page | Cost recorded | Quote 6914 row cost = CA$225.00 | ✅ | — |
| 2 | Record every money label and amount in the summary | Recorded | One money line only: "Total" = "CA$225.00"; the text "Cost Price" appears nowhere on the page | ✅ | — |
| 3 `[Verification]` | Verify a "Cost Price" label with an amount | "Cost Price" visible | No "Cost Price" label; only "Total CA$225.00" (equals the quote cost 225.00) | 🚫 | First recorded as FAIL (AP-2515). Changed to BLOCKED 2026-11-23 by qa-reviewer R3 round 1 PARK: AP-2428 AC 1 says "Cost Price", AP-2506 AC 2 says "Total" — the author must say which label applies |

**Why BLOCKED, not FAIL:** two sibling Stories give different labels for the same line, so the result cannot be judged until the author answers. The screenshot keeps its original `_fail` name; it shows the state that was judged.

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_007-step3-NoCostPriceOnlyTotal_Nov23_fail.png` — Product Summary with the "Total CA$225.00" line outlined in red

### AP2428_008 — The contract page shows retail price, subtotal, taxes for the client's province and grand total as the ticket specifies — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open contract page of quote 6914 | Opens | Opened | ✅ | — |
| 2 | Record every pricing label and amount | Recorded | Only "Total" = CA$225.00; no Retail price, Subtotal, Taxes or Grand Total line | ✅ | Recorded for Q-003 |
| 3 | Province → Ontario (no submit), record tax change, set back to Québec | Recorded; Province back to Québec | With Ontario the summary still shows only "Total CA$225.00" (nothing changes); Province set back to "Québec" | ✅ | Not submitted |
| 4 `[Verification]` | Verify pricing lines per Q-003 | Not known — Q-003 | Not judged: Q-003 still unanswered | 🚫 | BLOCKED by Q-003 — the author must say whether these lines belong on the page |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_008-step4-PricingRecordedQ003_Nov23_blocked.png` — the Total row outlined, no other pricing lines
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP-2428_Q-003_highlighted.png` — question screenshot for Q-003

### AP2428_009 — Submitting Generate Contract returns the dealer to the quote details page with a PDF download button — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Quote 6914 → row ⋯ → Generate Contract; Financing company "AutoCapital Canada" | Page filled; company selected | All sections filled as in AP2428_003/_005; Financing company = "AutoCapital Canada" | ✅ | Run after AP2428_003–_008 |
| 2 | Click Generate Contract once | No error; messages recorded | Alerts: "Esthetic protection contract generated successfully"; "Invoice #968 ($225) is created" | ✅ | — |
| 3 | Record URL, heading, contract number and link targets | Recorded | URL = `/quote/6914/details`; heading "#6914 - Perma Contrat2428 1FAHP35NX8W239204"; row shows "PNA-0000000031" → `/quote/6914/permaplate-contract`; PDF icon → `/quote/6914/permaplate-contract-download` (`target=_blank`); ⋯ menu gone | ✅ | Invoice #968 lists $258.69 on `/invoice` |
| 4 `[Verification]` | Verify details page of the same quote with a PDF download control | Same quote, PDF control | Quote 6914 details shown; PDF download icon link present in the Esthetic protection row | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_009-step4-ContractGeneratedPdfLink_Nov23_pass.png` — success alerts, contract number PNA-0000000031 and the PDF icon in the row

### AP2428_010 — The downloaded contract PDF opens and never shows a vehicle or owner different from the contract page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open quote 6914 details | Contract number and PDF link shown | PNA-0000000031 and the PDF icon shown | ✅ | — |
| 2 | Click the PDF link; record URL, status, content type | HTTP 200, `application/pdf` | New tab `GET /quote/6914/permaplate-contract-download => 500`; content type text/html; French error page "Erreur — Désolé, l'application éprouve des difficultés techniques." | ❌ | Open bug **AP-2512** (High) |
| 3 | Open the PDF and record its contents | Contents recorded | No PDF was returned, so nothing could be read | 🚫 | Blocked by step 2 |
| 4 `[Verification]` | Verify the PDF opened with content matching the page | No download error | Download answers HTTP 500 error page; no PDF | ❌ | FAIL naming **AP-2512** |

**Consequence:** the dealer cannot give the client the contract to sign.

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_010-step2-PdfDownloadHttp500_Nov23_fail.png` — the technical-error page shown instead of the PDF
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_010-step2-PdfDownloadNetwork_Nov23_fail.txt` — the request line (GET, URL, status 500)

### AP2428_011 — Submitting the contract page with Last name and VIN cleared is refused with a message and creates no contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote Vide Champs2428; vehicle step Save | Quote id recorded | Quote 6916; vehicle 915, 2026-11-23, 20000 saved | ✅ | — |
| 2 `[Pre-Condition]` | Save "10 ans" + all options; open contract page; choose AutoCapital Canada | Page prefilled; company chosen | Saved (Cost 225$); contract page `/quote/6916/permaplate-create-contract` opened by its URL (the row menu item's address); Financing company = "AutoCapital Canada" | ✅ | Opened by the menu item's URL, not by clicking the menu |
| 3 | Clear Last name; expand Vehicle details, clear VIN; Generate Contract | Response recorded | First attempt: the VIN clear did not apply (panel not yet expanded), so the form was sent with Last name blank only → page stayed on the contract URL with "ERROR This value should not be blank." at Last name. Second attempt (panel expanded, both cleared, company kept): page stayed on `/quote/6916/permaplate-create-contract`; "This value should not be blank." shown at Last name and at VIN; browser bubble "Please fill out this field." on both; First name "Vide" and address kept | ✅ | Both submits refused; neither created a contract |
| 4 `[Verification]` | Verify refusal, no error, and the row still offers Generate Contract with no contract number | Refused; no contract | No error page; message "This value should not be blank." at both cleared fields; `/quote/6916/details` row = "Esthetic protection … CA$225.00", no contract number, ⋯ menu = Edit, Generate Contract, Delete | ✅ | Matches Q-006 Accepted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_011-step4-BlankLastNameVinRefused_Nov23_pass.png` — full contract page with the two "This value should not be blank." errors

### AP2428_012 — An address edited on the contract page is the address the generated contract carries — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote Adresse Modifiee2428; vehicle step Save | Quote id recorded | Quote 6917 | ✅ | — |
| 2 `[Pre-Condition]` | Save "10 ans" + options; row ⋯ → Generate Contract | Address = `10 rue Ontario Est` | Contract page opened; Address = "10 rue Ontario Est" | ✅ | — |
| 3 | Address → `99 avenue du Parc`; AutoCapital Canada; Generate Contract | Details page with success message | `/quote/6917/details`; "Esthetic protection contract generated successfully"; "Invoice #969 ($225) is created"; row "PNA-0000000032" | ✅ | — |
| 4 | Contract-number link: record owner values; `/quote/6917/client`: record address | Both recorded | `/quote/6917/permaplate-contract` shows only "Esthetic protection contract", "Cancel", tab "Details", "Quote", "Open PDF in new tab" and an embedded PDF — **no owner values**. Client form Address = "99 avenue du Parc"; quote Client card = "99 avenue du Parc" | ✅ | Client record updated — matches AP-2545, not Q-006's 2026-11-02 observation (recorded only) |
| 5 `[Verification]` | Contract page address; if none, PDF once | Contract carries `99 avenue du Parc` | Contract page shows no address; PDF link `GET /quote/6917/permaplate-contract-download => 500` | 🚫 | BLOCKED "no screen shows the contract's stored address (contract page shows none; PDF AP-2512)" |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_012-step4-ContractPageNoAddress_Nov23_blocked.png` — the contract page with no owner fields
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_012-step5-PdfHttp500NoStoredAddress_Nov23_blocked.png` — the error page the PDF link returns
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_012-step5-PdfDownloadNetwork_Nov23_blocked.txt` — the request line (GET, URL, status 500)

### AP2428_013 — A quote whose contract was already generated offers no second Generate Contract and its contract page address sends the dealer back — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open quote 6914 details | Contract number and PDF link shown | PNA-0000000031 and PDF icon shown | ✅ | — |
| 2 | Record row controls and `/quote/6914/permaplate` buttons | Recorded | Row controls = contract-number link, PDF icon link; no ⋯ menu; no "Generate Contract" link anywhere on the page. Permaplate page buttons = "Back", "Save" (still editable) | ✅ | Editability recorded only |
| 3 | Open `/quote/6914/permaplate-create-contract` by URL | Recorded | Lands on `/quote/6914/details`, no message other than the page's "No entities found" | ✅ | Silent redirect |
| 4 `[Verification]` | Verify no Generate Contract item, redirect to details, no error | As Q-005 | No item; URL = `/quote/6914/details`; no error page or 5xx | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_013-step4-DirectUrlRedirectsNoControl_Nov23_pass.png` — quote 6914 details after the direct URL, row with contract number and PDF icon only

### AP2428_014 — An existing contract keeps its cost price after an administrator changes the option's Dealer Cost — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | `/permaplate-contracts`: find the row; contract page values | Recorded | Row (Download link `/quote/6914/…`) = VIN 1FAHP35NX8W239204, Perma Contrat2428, Cell 5145550101, Home 5145550100, **225.00$** (page 1 of 2). Contract page `/quote/6914/permaplate-contract` shows no option names or amounts (only the embedded PDF, HTTP 500) | ✅ | Quote row also read: CA$225.00 with the three option names |
| 2 `[Pre-Condition]` | Admin option 20 Dealer Cost +10 → Save | "Option saved successfully" | Original = 80.00; set 90.00 → "Option saved successfully"; details row 20 = 90.00 | ✅ | Configuration change |
| 3 | Reload list and contract page | Recorded | List row = 225.00$; quote 6914 row = CA$225.00, same three options; contract page still no values | ✅ | — |
| 4 | Restore Dealer Cost to original | "Option saved successfully" | Set 80.00 → "Option saved successfully"; details row 20 = 80.00 | ✅ | Restored |
| 5 `[Verification]` | Verify values from step 3 equal step 1 and Dealer Cost restored | Unchanged; restored | Cost price 225.00$ before and after; option names and amount on the quote row unchanged; Dealer Cost = 80.00 | ✅ | Contract page has no amounts to compare — only the list and the quote row could be read |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_014-step5-DealerCostRestored80_Nov23_pass.png` — admin product 3 details with option 20 back at 80.00
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_014-step5-values.txt` — values before, during and after the change

### AP2428_015 — Double-clicking Generate Contract creates exactly one contract for the quote — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote Double Clic2428; vehicle step Save | Quote id recorded | Quote 6918 | ✅ | — |
| 2 `[Pre-Condition]` | Save options; count list rows for Double Clic2428; highest invoice | Recorded | Selection saved (225$). Highest invoice ID before = 969 (read at 12:20Z). The list row count was read after the submit, by quote: the one older "Double Clic2428" row belongs to quote 6457 (2026-11-02 run), so rows for quote 6918 before the submit = 0 | ✅ | Count done by quote id because the name was reused from the 2026-11-02 run |
| 3 | Row ⋯ → Generate Contract; AutoCapital Canada; double-click Generate Contract | Messages recorded | `/quote/6918/details`; "Esthetic protection contract generated successfully"; "Invoice #970 ($225) is created" | ✅ | — |
| 4 `[Verification]` | One contract number on the row; one list row; invoices above 969 | One contract | Row shows one contract number, PNA-0000000033; `/permaplate-contracts` pages 1–2: exactly one row linked to `/quote/6918/…`; invoices above 969 for this client: one (#970) | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_015-step4-OneContractAfterDoubleClick_Nov23_pass.png` — quote 6918 details with one contract number and the success alerts

### AP2428_016 — Clicking Generate Contract again on the cached contract page reached with the browser's Back button creates no second contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote Retour Arriere2428; vehicle step Save | Quote id recorded | Quote 6919 | ✅ | — |
| 2 `[Pre-Condition]` | Save options; count rows for Retour Arriere2428; highest invoice | Recorded | Selection saved; rows for Retour Arriere2428 across pages 1–3 = 0; highest invoice ID = 970 | ✅ | — |
| 3 `[Pre-Condition]` | Row ⋯ → Generate Contract; AutoCapital Canada; click once | Details page with contract number | `/quote/6919/details`; "Esthetic protection contract generated successfully"; "Invoice #971 ($225) is created"; FIRST_CONTRACT = PNA-0000000034 | ✅ | — |
| 4 | Press Back once; record page; submit only if the form shows | Page and response recorded | Back showed `/quote/6919/details` (navigation type back_forward) with the same two success alerts, heading "#6919 - Retour Arriere2428 …" and **no contract form**; no re-send prompt. Nothing submitted. A second Back also showed `/quote/6919/details` | ✅ | The dealer cannot reach the form again with Back |
| 5 `[Verification]` | One contract number = FIRST_CONTRACT; one list row; invoices above 970 | One contract | Row = PNA-0000000034 only; `/permaplate-contracts`: exactly one Retour Arriere2428 row (`/quote/6919/…`); invoices above 970 for this client: one (#971) | ✅ | Passes on one contract because Back never showed the form (R2 round 2 F-3) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_016-step4-BackShowsDetailsNoForm_Nov23_pass.png` — the page the Back button showed: quote 6919 details, no form
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_016-step5-OneContractFirstContract_Nov23_pass.png` — quote 6919 details with the single contract number

---

## Blocked / Skipped Test Cases

| TC ID | Status | Reason |
|---|:---:|---|
| AP2428_004 | 🚫 | Q-001 (Blocking) unanswered — which value the Year field should hold. Year shows "2008" as read-only text (recorded) |
| AP2428_008 | 🚫 | Q-003 (Blocking) unanswered — whether Retail price, Subtotal, Taxes and Grand Total belong on the page. Only "Total CA$225.00" is shown; changing Province changes nothing (recorded) |
| AP2428_007 | 🚫 | Author conflict (R3 round 1 PARK, 2026-11-23): AP-2428 AC 1 lists "Cost Price", AP-2506 AC 2 lists "Total"; the page shows "Total CA$225.00". Question drafted for AP-2428; no re-run |
| AP2428_012 | 🚫 | No screen shows the contract's stored address: the contract page `/quote/6917/permaplate-contract` shows no owner fields and the PDF answers HTTP 500 (AP-2512). Unblocks when AP-2512 is fixed |

---

## Knowledge lookups

None — every step's expected value was in the case or an Accepted question.

---

## Environment Observations

- Environment: Dev. No login problem, no timeout, no HTTP 5xx except the Permaplate PDF download (AP-2512), which failed for both contracts tried (quotes 6914 and 6917).
- Re-test of the linked bugs: **AP-2512** still reproduces (HTTP 500). **AP-2513** no longer reproduces — the owner card's "Company" field is prefilled with the client's company. **AP-2514** no longer reproduces — Province is a drop-down with Québec selected. only "Total" is shown (the AP-2515 behaviour), but AP2428_007 is BLOCKED by the author conflict with AP-2506 AC 2, so AP-2515 is left untouched. **AP-2555** reproduces — heading "Owner identification".
- Q-006 vs AP-2545: an address edited on the contract page **is** written back to the client record (`/quote/6917/client` and the quote's Client card show "99 avenue du Parc"), as AP-2545 describes; Q-006's 2026-11-02 observation no longer holds. Recorded only.
- Q-007: the phone labels are now "Home phone" / "Work phone"; mapping home → Home phone, work → Work phone.
- The quote page header "Generate Contract" (check-out, AP-2551) is gone once the Permaplate contract exists.
- Each Permaplate contract raised one invoice of $258.69 (225 + 14.975 %), status "Payment pending".
