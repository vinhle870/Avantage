# Execution Log — AP-2545: Standardize the owner form when generating a contract

---

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, batch 2026-11-23, Wave 2 slot 8)
**Date:** 2026-11-23
**Environment:** Dev
**Base URL:** https://v2dev.garantieavantageplus.ca/ (dealer portal, dealer 1380, shared dealer account from the `env` source's Dev section — password not written here)
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800
**Duration:** 2026-11-23T14:38:22Z → 2026-11-23T14:51:47Z (browser closed at the end)
**Test cases:** `AP2545_TestCases_001-005.md`, `AP2545_TestCases_006-010.md`, `AP2545_TestCases_011-012.md` (12 cases, Gate B rule B3 by reviewer, R2 round 2)
**Ticket read first (read-only):** AP-2545 is in QC, 0 comments, last updated 2026-11-18 — nothing new since design.
**Set-up order (R3 F-3):** the set-up for all 12 cases was built first, 14:38–14:42Z (clients and quotes 6965–6976, then products and financing); the cases then ran odd first (001–009, 14:42–14:46Z), then even and 011–012 (14:46–14:51Z). Each set-up step is judged on the saved state it names.
**Health check:** the Dev login page loaded and the dealer account signed in on the first try (HTTP 200 on every page used). `env-check` source is missing — no scripted smoke test exists.

| Metric | Value |
|---|:---:|
| Total test cases | 12 |
| Passed | 7 |
| Failed | 5 |
| Blocked | 0 |
| Skipped | 0 |
| **Pass rate** | **58.3% (7 of 12)** |

**Headline.** Everything AP-2545 says about **saving** works on all five products: after a successful
generation the quote's client carries every owner value edited on the page (warranty, Esthetic, GAP,
creditor and roadside), the four client-only values are kept unchanged, a refused submit shows its
error inside the owner card with a count and changes nothing, and a second product's page pre-fills
the owner the first one saved. What fails is the **owner card itself**: no page matches the client
form yet. Four of the five pages still head the card "Owner identification"; the warranty, GAP,
creditor and roadside pages still show the Indian status certificate and/or Drivers license; and
every page is missing at least one client-form input or adds one the client form does not have.

**Owner card per page (2026-11-23, Dev):**

| Page | Heading | Client-only items shown in the card | Client-form inputs missing | Inputs the client form lacks | Known bug |
|---|---|---|---|---|---|
| Extended warranty `/quote/6965/warranty/generate-contract` | "Owner identification" ❌ | Indian status certificate, Drivers license | Distributor name | — | none matches yet |
| Esthetic protection `/quote/6967/permaplate-create-contract` | "Owner identification" ❌ | none ✅ | Distributor name, Address2 | — | AP-2555 (heading) |
| GAP `/quote/6969/insurance/create-contract/gap` | "Owner identification" ❌ | Indian status certificate, Drivers license | — | Date of birth (required) | AP-2504 run's draft BUG-005 (heading) |
| Creditor `/quote/6971/insurance/create-contract` | "Owner identification" ❌ | Indian status certificate, Drivers license | — | Date of birth (required) | AP-2504 run's draft BUG-005 (heading) |
| Roadside `/quote/6973/road-side-protection-create-contract` | "Owner information" ✅ | Drivers license | Company, Distributor name, Work phone | Tax exemption band | none matches yet |

The two checkboxes (FORM-L25 and "Send a copy of the privacy policy…") are absent from every page.
Every shown input is pre-filled with the client's value and accepts typing; Province is a select
with the client form's option list on all five pages.

**Sibling Stories checked (batch ruling):** the captures of AP-2503, AP-2504, AP-2505 and AP-2506
were searched for owner-card wording. All four name the card "Owner information" and say only that
owner values are pre-filled (and editable). None names Date of birth, Indian status certificate,
Drivers license, Tax exemption band or the input list, so no AP-2545 expected result is
contradicted by a sibling AC — no check is BLOCKED for a conflict.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2545_001 | Warranty page owner card | High | ❌ | 3 | 2 | `AP2545_001-step4-WarrantyOwnerIdentificationHeadingIscDl_Nov23_fail.png` | "Owner identification"; ISC + DL shown; no Distributor name |
| AP2545_002 | Warranty generation updates the client | High | ✅ | 5 | 0 | `AP2545_002-step5-ClientAfterReadingUpdated_Nov23_pass.png` | All 7 edits incl. Province Ontario saved; contract 26df1-861 |
| AP2545_003 | Esthetic page owner card | High | ❌ | 3 | 2 | `AP2545_003-step4-EstheticOwnerIdentificationHeading_Nov23_fail.png` | "Owner identification" (AP-2555); no Address2, no Distributor name |
| AP2545_004 | Esthetic generation updates the client | High | ✅ | 5 | 0 | `AP2545_004-step5-ClientAfterReadingUpdated_Nov23_pass.png` | All 5 edits saved; PNA-0000000047 |
| AP2545_005 | GAP page owner card | High | ❌ | 3 | 2 | `AP2545_005-step5-GapOwnerCardDateOfBirth_Nov23_fail.png` | "Owner identification"; ISC + DL shown; extra Date of birth |
| AP2545_006 | GAP generation updates the client | High | ✅ | 5 | 0 | `AP2545_006-step5-ClientAfterReadingUpdated_Nov23_pass.png` | All 5 edits saved; AVPG000092 |
| AP2545_007 | Creditor page owner card | High | ❌ | 3 | 2 | `AP2545_007-step5-CreditorOwnerCardDateOfBirth_Nov23_fail.png` | Same as GAP page |
| AP2545_008 | Creditor generation updates the client | High | ✅ | 5 | 0 | `AP2545_008-step5-ClientAfterReadingUpdated_Nov23_pass.png` | All 5 edits saved; AVP000199 |
| AP2545_009 | Roadside page owner card | High | ❌ | 3 | 2 | `AP2545_009-step5-RoadsideOwnerCardNoWorkPhoneTaxBand_Nov23_fail.png` | Heading OK; DL shown; no Company/Distributor/Work phone; extra Tax exemption band |
| AP2545_010 | Roadside generation updates the client | High | ✅ | 5 | 0 | `AP2545_010-step5-ClientAfterReadingUpdated_Nov23_pass.png` | 3 edits the card offers saved; contract 2832 |
| AP2545_011 | Emptied last name refused in the owner card | Medium | ✅ | 5 | 0 | `AP2545_011-step4-LastNameErrorInOwnerCardCount1_Nov23_pass.png` | Error + count "1" in owner card; no contract; client unchanged |
| AP2545_012 | Second product pre-fills the edited owner | Medium | ✅ | 5 | 0 | `AP2545_012-step5-EstheticCardPrefilledEditedOwner_Nov23_pass.png` | Esthetic card shows the values saved by warranty 26df1-862 |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED
> All screenshots are under `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/`. Screenshots do not show the address bar; the URL is in each caption and in the matching `-values_Nov23.txt` / `-network_Nov23.txt` file.

---

## Step-by-Step Results

### AP2545_001 — The extended-warranty contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote from vehicle 915 (`NNN` 001), add the shared warranty | Quote heading and warranty row with amount and "⋯" | Quote **6965**, heading "#6965 - Contract Owner2545-001 1FAHP35NX8W239204"; Extended warranty row "CA$1,500.00" with "⋯" (Edit · Generate Contract · Delete), no contract number. Term "20m/20000km" (the only term offered), Sale price 1500 | ✅ | Client saved 14:38:48Z; warranty saved 14:39–14:40Z |
| 2 `[Pre-Condition]` | Read `/quote/6965/client` (reference) | Form loads; every input recorded | HTTP 200. Email, First name, Last name, "Secondary owner or company" = `Societe2545-001`, Distributor name = `Distrib2545`, Address, Address2 = `Bureau 5`, City `Montréal`, Province select = Québec (14 options incl. "Nanavut"), Postal code, Tel home `514-555-1001`, Tel work `514-555-2001`, Indian status certificate `ISC2545001`, Drivers license `DL2545001`, FORM-L25 checkbox = ticked, privacy-policy checkbox = ticked | ✅ | Values file `AP2545_001-step2-values_Nov23.txt` |
| 3 | Row "⋯" → "Generate Contract" | `/quote/6965/warranty/generate-contract`, no error | Menu offered "Generate Contract"; same tab; GET 200; H1 "Extended Warranty Contract" | ✅ | Network line in `AP2545_001-step3-network_Nov23.txt` |
| 4 `[Verification]` | Read the owner card heading; look for the four items | Heading "Owner information"; none of the four items in the card | Card H4 = **"Owner identification"**. Inside it: **Indian status certificate** input = `ISC2545001` and **Drivers license** input = `DL2545001`. FORM-L25 and privacy-policy checkboxes: absent from the page. No collapsed part in the card | ❌ | FAIL on the heading (AP-2545 AC 1 "Owner information"; same wording in AP-2503) and on the two inputs AC 1 says are "not shown". No existing bug covers the warranty page — Gate C |
| 5 `[Verification]` | Compare the card with the reference; type `x` and remove it in each input | Every reference input except the four items, same kind, pre-filled, editable; nothing extra | Card inputs: First name, Last name, Company (`Societe2545-001`), Address, Address 2 (`Bureau 5`), City, Province (select, same 14 options), Postal code, Email, Home phone `514-555-1001`, Work phone `514-555-2001`, ISC, DL — all pre-filled with the client values and all accepted and dropped the typed `x`. **Distributor name is missing** from the card (client value `Distrib2545`). No input the client form lacks | ❌ | FAIL: missing Distributor name (AC 1 "the same input"). Record-and-accept: labels "Company" (client: "Secondary owner or company"), "Home phone"/"Work phone" (client: "Tel home"/"Tel work"), "Address 2"; Email moved after Postal code; required marks as on the client form. Phones dashed. "Nanavut" in both lists → AP-2490, not an AP-2545 fault |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_001-step2-ClientFormReference_Nov23_pass.png` — `/quote/6965/client`: the reference client form with all values and both boxes ticked
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_001-step2-values_Nov23.txt` — reference values, captured 14:42:57Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_001-step3-network_Nov23.txt` — GET line of the contract page (200)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_001-step4-WarrantyOwnerIdentificationHeadingIscDl_Nov23_fail.png` — `/quote/6965/warranty/generate-contract`: card headed "Owner identification" with Indian status certificate and Drivers license at its foot
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_001-step5-WarrantyOwnerCardNoDistributor_Nov23_fail.png` — same page, full length: the owner card has no Distributor name input
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_001-step5-values_Nov23.txt` — every input on the page, captured 14:44:05Z, plus the edit check

### AP2545_002 — Generating an extended-warranty contract saves the owner values edited on the page, including a new province, to the quote's client — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote (`NNN` 002, Company empty), add warranty | Heading and warranty row with "⋯" | Quote **6966**, "#6966 - Contract Owner2545-002 …"; warranty row CA$1,500.00 with "⋯" | ✅ | |
| 2 `[Pre-Condition]` | Before reading of `/quote/6966/client` | All values recorded | Company empty, Province Québec, Postal `H2X 1Y4`, Tel work `514-555-2002`, ISC `ISC2545002`, DL `DL2545002`, both boxes ticked | ✅ | `AP2545_002-step2-before-values_Nov23.txt` (14:46:40Z) |
| 3 | Open the contract page; type the owner values; Financing company | Each typed value shown | GET 200. Shown: Last name `Owner2545-002-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Province **Ontario**, Postal `K1A 0B1`, Work phone `514-555-3002`; Financing company was "Choose" → "AutoCapital Canada". No other empty required field | ✅ | Delivery-date alert shown (recorded) |
| 4 | Click "Generate Contract" | `/quote/6966/details`, contract number on the row | POST 302 after 4.9 s → `/quote/6966/details`; flash "Invoice #986 ($1000.00) is created"; row "Extended warranty **26df1-861** CA$1,500.00" (link `/warranty/861`, PDF icon), no "⋯" | ✅ | PDF not opened (AP-2563 area) |
| 5 `[Verification]` | After reading of `/quote/6966/client` | Typed values saved; others and hidden values unchanged | Last name `Owner2545-002-Edit`, "Secondary owner or company" `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Province **Ontario**, Postal `K1A 0B1`, Tel work `514-555-3002`. Unchanged: Email, First name, Distributor name, Address2 `Bureau 5`, Tel home `514-555-1002`, ISC `ISC2545002`, DL `DL2545002`, FORM-L25 ticked, privacy-policy ticked | ✅ | `AP2545_002-step5-after-values_Nov23.txt` (14:47:12Z). Privacy-policy choice is stored (ticked in both readings) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_002-step2-ClientBeforeReading_Nov23_pass.png` — `/quote/6966/client` before generation (Company empty, Québec)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_002-step2-before-values_Nov23.txt` — before values, 14:46:40Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_002-step3-WarrantyOwnerValuesTyped_Nov23_pass.png` — `/quote/6966/warranty/generate-contract` with the edited owner values and AutoCapital Canada
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_002-step4-WarrantyContract26df1-861Created_Nov23_pass.png` — `/quote/6966/details`: invoice flash and contract 26df1-861 on the warranty row
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_002-step5-ClientAfterReadingUpdated_Nov23_pass.png` — `/quote/6966/client` after generation: Owner2545-002-Edit, Compagnie2545, 250 Rue Modifiee, Laval, Ontario, K1A 0B1, 514-555-3002
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_002-step5-after-values_Nov23.txt` — after values, 14:47:12Z

### AP2545_003 — The Esthetic protection contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote (`NNN` 003), add Esthetic "10 ans" + Antirouille | Esthetic row with "⋯" | Quote **6967**; flash "Esthetic protection quote saved successfully"; row "Antirouille – Rust+Sound (combo) Cost: CA$80.00$ CA$80.00" with "⋯" | ✅ | |
| 2 `[Pre-Condition]` | Read `/quote/6967/client` | Recorded | Same layout as 001; Company `Societe2545-003`, Distributor `Distrib2545`, Address2 `Bureau 5`, phones `514-555-1003` / `514-555-2003`, ISC/DL set, both boxes ticked | ✅ | `AP2545_003-step2-values_Nov23.txt` (14:44:15Z) |
| 3 | Row "⋯" → "Generate Contract" | `/quote/6967/permaplate-create-contract` | Same tab; GET 200; H1 "Esthetic protection Contract" | ✅ | |
| 4 `[Verification]` | Heading; the four items | "Owner information"; none of the four | Card H4 = **"Owner identification"**. Indian status certificate, Drivers license, FORM-L25 and privacy-policy: absent from the whole page | ❌ | FAIL on the heading only — known bug **AP-2555** (link at Gate C). The four-item check passes |
| 5 `[Verification]` | Compare with the reference; type `x` in each input | Every reference input, same kind, pre-filled, editable; nothing extra | Card inputs: First name, Last name, Company (`Societe2545-003`), Address, City, Province (select, same 14 options, Québec), Postal code, Email, Home phone `514-555-1003`, Work phone `514-555-2003` — all pre-filled, all accept typing. **Address2 missing** (client `Bureau 5`) and **Distributor name missing** (client `Distrib2545`). No extra input | ❌ | FAIL: two client-form inputs missing (AC 1). Record-and-accept: Email, Home phone and Work phone are not marked required here (required on the client form); labels as in 001. Province is a select now (not free text) and Company is pre-filled |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_003-step2-ClientFormReference_Nov23_pass.png` — `/quote/6967/client` reference
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_003-step2-values_Nov23.txt` — reference values, 14:44:15Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_003-step3-network_Nov23.txt` — GET line (200)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_003-step4-EstheticOwnerIdentificationHeading_Nov23_fail.png` — `/quote/6967/permaplate-create-contract`: owner card headed "Owner identification", no ISC/DL
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_003-step5-EstheticOwnerCardNoAddress2NoDistributor_Nov23_fail.png` — same page, full length: no Address 2 and no Distributor name input in the owner card
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_003-step5-values_Nov23.txt` — every input on the page with its card, 14:44:30Z

### AP2545_004 — Generating an Esthetic protection contract saves the owner values edited on the page to the quote's client — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote (`NNN` 004, Company empty), add Esthetic | Esthetic row with "⋯" | Quote **6968**; Esthetic row CA$80.00 with "⋯" | ✅ | |
| 2 `[Pre-Condition]` | Before reading | Recorded | Company empty, Address `200 Rue Test`, City `Montréal`, Tel work `514-555-2004`, ISC/DL set, both boxes ticked | ✅ | `AP2545_004-step2-before-values_Nov23.txt` (14:47:26Z) |
| 3 | Open the page; type owner values; Financing company | Values shown as typed | GET 200. Last name `Owner2545-004-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Work phone `514-555-3004`; Financing company "Choose" → "AutoCapital Canada". Every Test Data input exists on the card; no other empty required field | ✅ | |
| 4 | Click "Generate Contract" | Lands on details with the contract | POST 302 after 5.8 s → `/quote/6968/details`; flashes "Esthetic protection contract generated successfully" and "Invoice #987 ($80) is created"; row shows **PNA-0000000047** (link `/quote/6968/permaplate-contract`) and a download icon, no "⋯" | ✅ | PDF not opened (AP-2512) |
| 5 `[Verification]` | After reading | Typed values saved; others and hidden values unchanged | Last name `Owner2545-004-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Tel work `514-555-3004`. Unchanged: Email, First name, Distributor `Distrib2545`, Address2 `Bureau 5` (not on the card, kept), Province Québec, Postal `H2X 1Y4`, Tel home, ISC `ISC2545004`, DL `DL2545004`, both boxes ticked | ✅ | `AP2545_004-step5-after-values_Nov23.txt` (14:47:53Z) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_004-step2-ClientBeforeReading_Nov23_pass.png` — `/quote/6968/client` before
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_004-step2-before-values_Nov23.txt` — before values, 14:47:26Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_004-step3-EstheticOwnerValuesTyped_Nov23_pass.png` — `/quote/6968/permaplate-create-contract` with the edits
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_004-step4-EstheticContractPNA-0000000047Created_Nov23_pass.png` — `/quote/6968/details`: success flashes and PNA-0000000047
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_004-step5-ClientAfterReadingUpdated_Nov23_pass.png` — `/quote/6968/client` after: edited values, Address2 and ISC/DL kept
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_004-step5-after-values_Nov23.txt` — after values, 14:47:53Z

### AP2545_005 — The GAP contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote (`NNN` 005) | Heading with the quote id | Quote **6969**, "#6969 - Contract Owner2545-005 …" | ✅ | |
| 2 `[Pre-Condition]` | Shared financing + GAP quote; read the client form | GAP row premium and "⋯"; reference recorded | Financing saved (CA$25,000.00, DOB 1985-06-15, AutoCapital Canada); flash "GAP insurance quote saved successfully"; Gap Insurance row CA$3,094.00 with "⋯". Client form as in 001 with `…005` values | ✅ | `AP2545_005-step2-values_Nov23.txt` (14:44:47Z). Details page also shows a "No applicant" alert (recorded) |
| 3 | Row "⋯" → "Generate Contract" | `/quote/6969/insurance/create-contract/gap` | Same tab; GET 200; H1 "GAP insurance" | ✅ | |
| 4 `[Verification]` | Heading; the four items | "Owner information"; none of the four | Card H4 = **"Owner identification"**. In the card: **Indian status certificate** `ISC2545005` and **Drivers license** `DL2545005`. No checkbox on the page. Record only: no "Co-owner information" card | ❌ | FAIL on the heading (same as the AP-2504 run's draft bug BUG-005) and on ISC/DL shown (AC 1) |
| 5 `[Verification]` | Compare with the reference; type `x` in each input | Same inputs, pre-filled, editable; nothing extra | First name, Last name, Company `Societe2545-005`, Distributor name `Distrib2545`, Address, Address 2 `Bureau 5`, City, Province (select, same 14 options), Postal code, Email, Home phone, Work phone, ISC, DL — all pre-filled and editable. **Extra: "Date of birth"** (date input, required, `1985-06-15`, from the financing applicant) inside the owner card; it appears nowhere else on the page | ❌ | FAIL: an input the client form does not have (Q-005, AC 1 + AP-2550 "specific field … in the Product summary"). Labels/order record-and-accept as in 001 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_005-step2-ClientFormReference_Nov23_pass.png` — `/quote/6969/client` reference
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_005-step2-values_Nov23.txt` — reference values, 14:44:47Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_005-step3-network_Nov23.txt` — GET line (200)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_005-step4-GapOwnerIdentificationHeadingIscDl_Nov23_fail.png` — `/quote/6969/insurance/create-contract/gap`: "Owner identification" card with ISC and DL
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_005-step5-GapOwnerCardDateOfBirth_Nov23_fail.png` — same page (reloaded so the date shows its saved value), full length: Date of birth* inside the owner card
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_005-step5-values_Nov23.txt` — every input with its card, 14:45:02Z

### AP2545_006 — Generating a GAP contract saves the owner values edited on the page to the quote's client — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote (`NNN` 006, Company empty) | Heading | Quote **6970** | ✅ | |
| 2 `[Pre-Condition]` | Financing + GAP quote; before reading | GAP row with "⋯"; values recorded | Gap Insurance CA$3,094.00 with "⋯"; client Company empty, Tel work `514-555-2006`, ISC/DL set, boxes ticked | ✅ | `AP2545_006-step2-before-values_Nov23.txt` (14:48:12Z) |
| 3 | Open the page; type owner values | Values shown as typed | GET 200. Last name `Owner2545-006-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Work phone `514-555-3006`. Date of birth already `1985-06-15`; no empty required field | ✅ | |
| 4 | Click "Generate Contract" | Details with the contract, no refusal | POST 302 after 6.6 s → `/quote/6970/details`; flash "Chubb insurance contract created successfully"; row "Gap Insurance **AVPG000092** CA$3,094.00" (PDF link), no "⋯" | ✅ | PDF not opened (AP-2539) |
| 5 `[Verification]` | After reading | Typed values saved; others and hidden values unchanged | Last name, Company, Address, City, Tel work = the typed values. Unchanged: Email, First name, Distributor, Address2, Province, Postal, Tel home, ISC `ISC2545006`, DL `DL2545006`, both boxes ticked | ✅ | `AP2545_006-step5-after-values_Nov23.txt` (14:48:37Z) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_006-step2-ClientBeforeReading_Nov23_pass.png` — `/quote/6970/client` before
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_006-step2-before-values_Nov23.txt` — before values, 14:48:12Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_006-step3-GapOwnerValuesTyped_Nov23_pass.png` — `/quote/6970/insurance/create-contract/gap` with the edits
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_006-step4-GapContractAVPG000092Created_Nov23_pass.png` — `/quote/6970/details`: Chubb flash and AVPG000092
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_006-step5-ClientAfterReadingUpdated_Nov23_pass.png` — `/quote/6970/client` after
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_006-step5-after-values_Nov23.txt` — after values, 14:48:37Z

### AP2545_007 — The creditor insurance contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote (`NNN` 007) | Heading | Quote **6971** | ✅ | |
| 2 `[Pre-Condition]` | Financing + creditor quote; read the client form | Creditor row with premium and "⋯"; reference recorded | Flash "Chubb insurance quote saved successfully"; Creditors insurance "CA$18.58 /m" with "⋯". Client form as in 001 with `…007` values | ✅ | `AP2545_007-step2-values_Nov23.txt` (14:45:31Z) |
| 3 | Row "⋯" → "Generate Contract" | `/quote/6971/insurance/create-contract` | Same tab; GET 200; H1 "Creditor Insurance" | ✅ | |
| 4 `[Verification]` | Heading; the four items | "Owner information"; none of the four | Card H4 = **"Owner identification"**; ISC `ISC2545007` and DL `DL2545007` in the card; no checkbox; no "Co-owner information" card | ❌ | FAIL on the heading (the AP-2504 run's draft BUG-005) and ISC/DL shown |
| 5 `[Verification]` | Compare; type `x` | Same inputs, pre-filled, editable; nothing extra | Same input set as the GAP page, all pre-filled and editable; **extra "Date of birth"** (date, required, `1985-06-15`) in the owner card | ❌ | FAIL: input the client form lacks (Q-005) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_007-step2-ClientFormReference_Nov23_pass.png` — `/quote/6971/client` reference
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_007-step2-values_Nov23.txt` — reference values, 14:45:31Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_007-step3-network_Nov23.txt` — GET line (200)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_007-step4-CreditorOwnerIdentificationHeadingIscDl_Nov23_fail.png` — `/quote/6971/insurance/create-contract`: "Owner identification" card with ISC and DL
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_007-step5-CreditorOwnerCardDateOfBirth_Nov23_fail.png` — same page, full length: Date of birth* in the owner card
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_007-step5-values_Nov23.txt` — every input with its card, 14:45:46Z

### AP2545_008 — Generating a creditor insurance contract saves the owner values edited on the page to the quote's client — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote (`NNN` 008, Company empty) | Heading | Quote **6972** | ✅ | |
| 2 `[Pre-Condition]` | Financing + creditor quote; before reading | Creditor row with "⋯"; values recorded | Creditors insurance CA$18.58 /m with "⋯"; client Company empty, Tel work `514-555-2008`, ISC/DL set, boxes ticked | ✅ | `AP2545_008-step2-before-values_Nov23.txt` (14:48:56Z) |
| 3 | Open the page; type owner values | Values shown | GET 200. Last name `Owner2545-008-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Work phone `514-555-3008`; DOB pre-filled; no empty required field | ✅ | |
| 4 | Click "Generate Contract" | Details with the contract | POST 302 after 7.3 s → `/quote/6972/details`; "Chubb insurance contract created successfully"; row "Creditors insurance **AVP000199** CA$18.58 /m", no "⋯" | ✅ | PDF not opened (AP-2539) |
| 5 `[Verification]` | After reading | Typed values saved; others and hidden values unchanged | The five typed values saved; Email, First name, Distributor, Address2, Province, Postal, Tel home, ISC `ISC2545008`, DL `DL2545008`, both boxes unchanged | ✅ | `AP2545_008-step5-after-values_Nov23.txt` (14:49:20Z) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_008-step2-ClientBeforeReading_Nov23_pass.png` — `/quote/6972/client` before
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_008-step2-before-values_Nov23.txt` — before values, 14:48:56Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_008-step3-CreditorOwnerValuesTyped_Nov23_pass.png` — `/quote/6972/insurance/create-contract` with the edits
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_008-step4-CreditorContractAVP000199Created_Nov23_pass.png` — `/quote/6972/details`: Chubb flash and AVP000199
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_008-step5-ClientAfterReadingUpdated_Nov23_pass.png` — `/quote/6972/client` after
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_008-step5-after-values_Nov23.txt` — after values, 14:49:20Z

### AP2545_009 — The roadside protection contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote (`NNN` 009), add roadside | Roadside row with price and "⋯", no contract | Quote **6973**. The "+" modal opened on "Product info" (VIN/Make/Model/Year block also present); tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", price 250 → flash "The Roadside protection coverage has been saved successfully" plus the warning "There's already a contract created for the same VIN. Contract #2697, 2698, 2793, 2795, 2797, 2799, 2801, 2803, 2804, 2805, 2806, 2822, 2823, 2824, 2825, 2826" (twice); row CA$250.00 with "⋯" | ✅ | Same-VIN warning recorded, not judged |
| 2 `[Pre-Condition]` | Read the client form | Recorded | As in 001 with `…009` values (Company `Societe2545-009`, Tel work `514-555-2009`) | ✅ | `AP2545_009-step2-values_Nov23.txt` (14:46:01Z) |
| 3 | Row "⋯" → "Generate Contract" | `/quote/6973/road-side-protection-create-contract` | Same tab; GET 200; H1 "Road Side protection program" | ✅ | |
| 4 `[Verification]` | Heading; the four items | "Owner information"; none of the four | Card H4 = **"Owner information"** ✅. In the card: **Drivers license** `DL2545009` ❌. Indian status certificate and both checkboxes absent | ❌ | FAIL on Drivers license shown (AC 1 "not shown"). Heading passes |
| 5 `[Verification]` | Compare; type `x` | Same inputs, pre-filled, editable; nothing extra | Card: First name, Last name, Address, Address 2, City, Province (select, same 14 options), Postal code, Email, Home phone `514-555-1009` (dashed), Drivers license, **Tax exemption band** (empty text input). All pre-filled and editable. **Missing: Company** (client `Societe2545-009`), **Distributor name**, **Work phone** (client `514-555-2009`) | ❌ | FAIL: three client-form inputs missing and one the client form lacks (Tax exemption band — Q-005). Record-and-accept (Q-009): Home phone shown dashed `514-555-1009`. No AutoShield production sign on the page |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_009-step2-ClientFormReference_Nov23_pass.png` — `/quote/6973/client` reference
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_009-step2-values_Nov23.txt` — reference values, 14:46:01Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_009-step3-network_Nov23.txt` — GET line (200)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_009-step4-RoadsideOwnerInformationDriversLicense_Nov23_fail.png` — `/quote/6973/road-side-protection-create-contract`: "Owner information" card with Drivers license and Tax exemption band, no Company or Work phone
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_009-step5-RoadsideOwnerCardNoWorkPhoneTaxBand_Nov23_fail.png` — same page, full length
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_009-step5-values_Nov23.txt` — every input with its card, 14:46:18Z

### AP2545_010 — Generating a roadside protection contract saves the owner values edited on the page to the quote's client — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote (`NNN` 010, Company empty), add roadside | Row with price and "⋯", no contract | Quote **6974**; same flow and same-VIN warning as 009; row CA$250.00 with "⋯" | ✅ | |
| 2 `[Pre-Condition]` | Before reading | Recorded | Company empty, Tel work `514-555-2010`, ISC/DL set, boxes ticked | ✅ | `AP2545_010-step2-before-values_Nov23.txt` (14:49:40Z) |
| 3 | Open page; type owner values + Stock number + In service date; check for AutoShield production | Values shown; no production sign | GET 200. Typed: Last name `Owner2545-010-Edit`, Address `250 Rue Modifiee`, City `Laval`, Stock number `STK2545-010`, In service date `2008-06-01`. **Company and Work phone: no input on the card — recorded and skipped** (judged in 009). Home phone already dashed `514-555-1010`. No other empty required field. No "autoshield" production address in the page source | ✅ | |
| 4 | Click "Generate Contract" once | Details with "Contract #N", no refusal | POST 302 after 8.0 s → `/quote/6974/details`; "The Roadside protection coverage has been saved successfully"; row "**Contract #2832** CA$250.00" (link `/quote/6974/auto-shield-contract/2832`) | ✅ | Contract left open — never voided |
| 5 `[Verification]` | After reading | Typed values saved; others and hidden values unchanged | Last name `Owner2545-010-Edit`, Address `250 Rue Modifiee`, City `Laval` saved. Unchanged: Company empty, Tel work `514-555-2010` (not editable on this page), Email, First name, Distributor, Address2, Province, Postal, Tel home, ISC `ISC2545010`, DL `DL2545010`, both boxes ticked | ✅ | `AP2545_010-step5-after-values_Nov23.txt` (14:50:08Z) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_010-step2-ClientBeforeReading_Nov23_pass.png` — `/quote/6974/client` before
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_010-step2-before-values_Nov23.txt` — before values, 14:49:40Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_010-step3-RoadsideOwnerValuesTyped_Nov23_pass.png` — `/quote/6974/road-side-protection-create-contract` with the edits, STK2545-010 and 2008-06-01
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_010-step4-RoadsideContract2832Created_Nov23_pass.png` — `/quote/6974/details`: success flash and Contract #2832
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_010-step5-ClientAfterReadingUpdated_Nov23_pass.png` — `/quote/6974/client` after
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_010-step5-after-values_Nov23.txt` — after values, 14:50:08Z

### AP2545_011 — Submitting the extended-warranty contract page with the owner's last name emptied shows the error in the owner card and creates no contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote (`NNN` 011, Company empty), add warranty | Warranty row with "⋯" | Quote **6975**; warranty row CA$1,500.00 with "⋯" | ✅ | |
| 2 `[Pre-Condition]` | Before reading | Recorded | Last name `Owner2545-011`, Tel work `514-555-2011`, ISC/DL set, boxes ticked | ✅ | `AP2545_011-step2-before-values_Nov23.txt` (14:50:27Z) |
| 3 | Clear Last name; Work phone `514-555-3011`; Financing company | Last name empty; Work phone shown | GET 200. Last name = "" (cleared), Work phone `514-555-3011`; Financing company "Choose" → "AutoCapital Canada". Only empty required field: Last name | ✅ | No fallback value needed |
| 4 | Click "Generate Contract" | Same address; error in the owner card with a count | POST 200 (no redirect), page stays on `/quote/6975/warranty/generate-contract`. In the "Owner identification" card: red count badge **"1"** next to the heading and "ERROR This value should not be blank." under Last name. No error in another card. Other alert: the delivery-date note in a pink alert box (recorded, not judged) | ✅ | Q-007 record: message "This value should not be blank."; required owner inputs marked * : First name, Last name, Address, City, Province, Postal code, Email, Home phone, Work phone |
| 5 `[Verification]` | Read the row; after reading | Row still offers "Generate Contract", no contract; client values as nobody else entered | Warranty row "CA$1,500.00" with "⋯ → Generate Contract", no contract link. Client after: Last name `Owner2545-011`, Tel work `514-555-2011` — **unchanged** by the refused submit; ISC, DL and both boxes equal the before reading | ✅ | Q-008 record: a refused submit does not change the client |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_011-step2-ClientBeforeReading_Nov23_pass.png` — `/quote/6975/client` before
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_011-step2-before-values_Nov23.txt` — before values, 14:50:27Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_011-step4-LastNameErrorInOwnerCardCount1_Nov23_pass.png` — `/quote/6975/warranty/generate-contract` after the refused submit: badge "1" and the Last name error in the owner card
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_011-step5-WarrantyRowNoContract_Nov23_pass.png` — `/quote/6975/details`: warranty row without a contract
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_011-step5-ClientAfterRefusedSubmit_Nov23_pass.png` — `/quote/6975/client` after: Owner2545-011 and 514-555-2011 unchanged
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_011-step5-after-values_Nov23.txt` — after values, 14:51:10Z

### AP2545_012 — After a warranty contract saves an edited owner, the same quote's Esthetic protection page pre-fills the owner card with the edited values — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build client + quote (`NNN` 012, Company empty), add warranty and Esthetic | Both rows with "⋯" | Quote **6976**; warranty CA$1,500.00 and Esthetic CA$80.00, each with "⋯" | ✅ | |
| 2 | Warranty "Generate Contract": type owner values, Financing company, submit | Lands on details with a contract number | Typed Last name `Owner2545-012-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Work phone `514-555-3012`; Financing company "Choose" → AutoCapital Canada. POST 302 after 4.8 s; "Invoice #988 ($1000.00) is created"; row "**26df1-862**" | ✅ | |
| 3 `[Verification]` | After reading of the client | Client carries every typed value | Last name `Owner2545-012-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Tel work `514-555-3012`; ISC/DL and both boxes kept | ✅ | `AP2545_012-step3-after-values_Nov23.txt` (14:51:38Z) |
| 4 | Esthetic row "⋯" → "Generate Contract" | `/quote/6976/permaplate-create-contract` opens | Same tab; GET 200; H1 "Esthetic protection Contract" | ✅ | |
| 5 `[Verification]` | Read the Esthetic owner card | Each input shows the client's current value | First name `Contract`, Last name `Owner2545-012-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Province Québec, Postal `H2X 1Y4`, Email, Home phone `514-555-1012`, Work phone `514-555-3012` — all the client's current values. Address2/Distributor not on the card (recorded; judged in 003). Left without submitting | ✅ | `AP2545_012-step5-values_Nov23.txt` (14:51:46Z) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_012-step2-WarrantyContract26df1-862Created_Nov23_pass.png` — `/quote/6976/details`: invoice flash and 26df1-862
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_012-step3-ClientAfterWarrantyUpdated_Nov23_pass.png` — `/quote/6976/client` after the warranty contract
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_012-step3-after-values_Nov23.txt` — after values, 14:51:38Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_012-step5-EstheticCardPrefilledEditedOwner_Nov23_pass.png` — `/quote/6976/permaplate-create-contract`: owner card pre-filled with the edited owner
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_012-step5-values_Nov23.txt` — Esthetic card values, 14:51:46Z

---

## Failure index (for Gate C — nothing filed by this worker)

| TC / step | What failed | Existing bug that matches |
|---|---|---|
| 001 step 4 | Warranty card heading "Owner identification" | None found for the warranty page (AP-2555 is Esthetic; the AP-2504 draft BUG-005 is GAP/creditor) |
| 001 step 4 | Warranty card shows Indian status certificate and Drivers license | None known |
| 001 step 5 | Warranty card has no Distributor name | None known |
| 003 step 4 | Esthetic card heading "Owner identification" | **AP-2555** |
| 003 step 5 | Esthetic card has no Address2 and no Distributor name | None known |
| 005 / 007 step 4 | GAP and creditor heading "Owner identification" | **AP-2504 run's draft BUG-005** (heading part) |
| 005 / 007 step 4 | GAP and creditor cards show ISC and Drivers license | None known |
| 005 / 007 step 5 | GAP and creditor cards add a required Date of birth | None known |
| 009 step 4 | Roadside card shows Drivers license | None known |
| 009 step 5 | Roadside card lacks Company, Distributor name, Work phone; adds Tax exemption band | None known (AP-2505's 2026-11-07 run recorded the same card) |

---

## Records left on Dev (cleanup source is missing — nothing removed)

| Case | Quote | Client inbox | Products | Contract / invoice |
|---|---|---|---|---|
| 001 | 6965 | client.stage.2545001@yopmail.com | warranty | — |
| 002 | 6966 | client.stage.2545002@yopmail.com | warranty | **26df1-861**, invoice #986 ($1000.00) |
| 003 | 6967 | client.stage.2545003@yopmail.com | Esthetic | — |
| 004 | 6968 | client.stage.2545004@yopmail.com | Esthetic | **PNA-0000000047**, invoice #987 ($80) |
| 005 | 6969 | client.stage.2545005@yopmail.com | financing + GAP quote | — |
| 006 | 6970 | client.stage.2545006@yopmail.com | financing + GAP quote | **AVPG000092** (Chubb GAP) |
| 007 | 6971 | client.stage.2545007@yopmail.com | financing + creditor quote | — |
| 008 | 6972 | client.stage.2545008@yopmail.com | financing + creditor quote | **AVP000199** (Chubb creditor) |
| 009 | 6973 | client.stage.2545009@yopmail.com | roadside | — |
| 010 | 6974 | client.stage.2545010@yopmail.com | roadside | **AutoShield contract 2832** (open, not voided) |
| 011 | 6975 | client.stage.2545011@yopmail.com | warranty | — (refused submit) |
| 012 | 6976 | client.stage.2545012@yopmail.com | warranty + Esthetic | **26df1-862**, invoice #988 ($1000.00) |

Clients edited by the even cases now carry the `-Edit` last names, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval` and Work phone `514-555-3NNN` (002 also Province Ontario, Postal `K1A 0B1`; 010 keeps Work phone `514-555-2010`). Vehicle 915 was not changed (its VIN was never typed). No other ticket's record was opened for editing.

---

## Environment Observations

- Dev responded quickly: every page answered HTTP 200; generation took 4.8–8.0 s (Chubb 6.6–7.3 s, AutoShield 8.0 s).
- The warranty contract page shows, in a pink alert box, the note "The delivery date has passed the acceptable timeframe. Please update the delivery data and the warranty start date" on quotes created today (also seen by AP-2494); it did not stop generation.
- The roadside "+" modal on vehicle 915 opened with a VIN/Make/Model/Year block above "Product info"; choosing the tier and price was enough to save.
- The quote details page of GAP and creditor quotes shows an alert "No applicant" (recorded only).
- The privacy-policy checkbox is stored on Dev: it reads ticked on every client before and after generation.
- Knowledge lookup: none needed — every judged point traced to AC 1, AC 2 or an Answered question.
- The test-case Execution Context matched the sources; no stale fact found except the R2 F-1 citation (plan v1.0 → v1.1), corrected in the case headers.
- Helper code ran inline in the browser tool; the screenshots carry no injected labels.
- Values files: the `*-values_Nov23.txt` and `*-network_Nov23.txt` files were rebuilt at 14:52:12Z from the JSON-quoted `browser_evaluate` output (each keeps its true capture time on its first line); the raw output was not kept (R3 F-2).

**Revisions:** 2026-11-23T15:03:51Z — R3 round 1 minor findings applied: F-1 alert colour (pink, not yellow), F-2 values-file note, F-3 set-up order line. No result changed.
