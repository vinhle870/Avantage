# Execution Log — AP-2494

> Written by the **stlc-manual-executor** skill (stage s4 of `stlc-ticket-pipeline`, run `AP-2494 --from execute --until correct-cases`, QA batch 2026-11-19 Wave 2 slot 4).

---

## Execution Summary

**Ticket:** AP-2494 — Quotes list: replace "Produits" with "Contracts" and add quote search
**Environment:** Dev
**Executed by:** QA Agent — Manual Executor Skill
**Date:** 2026-11-19
**Base URL:** https://v2dev.garantieavantageplus.ca/ — the "Dev Environment" section of the `env` source, the registry's `execution_env`. Dealer portal `/login` and admin portal `/admin/login`, signed in with the Dev account from that section. The credentials were typed only into the two login forms and are not copied here. Staging was not opened.
**Browser:** Chromium (Playwright), viewport 1280 × 800
**Duration:** 2026-11-19T06:10:44Z → 2026-11-19T06:26:44Z
**Test cases:** qa-artifacts/3-test-cases/AP2494_TestCases_001-005.md · AP2494_TestCases_006-010.md · AP2494_TestCases_011-015.md · AP2494_TestCases_016-019.md (refreshed 2026-11-19, Gate B rule B3 by reviewer: run as designed, no promotion)

The orchestrator had already run the tracker preflight and the environment health check before this run. The `env-check` source is `missing` on this project, so no separate smoke check was run. The first page opened, `/quotes?_locale=en`, showed the new "Contracts" column and the search button, so AP-2494 is on this build.

| Metric | Value |
|---|:---:|
| Total test cases | 19 |
| Passed | 18 |
| Failed | 1 |
| Blocked | 0 |
| Skipped | 0 |
| **Pass rate** | **95% (18 of 19)** |

Compared with 2026-11-02 (14 PASS · 1 FAIL · 4 BLOCKED): AP2494_005, _008 and _012 are no longer blocked because the roadside contract page now opens (AP-2518 fixed), and AP2494_007 is no longer blocked because a GAP contract can now be created on Dev. AP2494_010 fails again for the same reason as before (known bug AP-2517).

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2494_001 | Active tab shows "Contracts", no "Produits" | High | ✅ | 3 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_001-step3-ActiveTabContractsHeader-Nov19_pass.png` | Headers Vehicle · Client · Contracts · Date Created |
| AP2494_002 | Archived tab shows "Contracts", no "Produits" | Medium | ✅ | 3 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_002-step3-ArchivedTabContractsHeader-Nov19_pass.png` | Same four headers; 39 pages of archived quotes |
| AP2494_003 | French list has no "Produits"; French label recorded | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_003-step5-LanguageRestoredEnglish-Nov19_pass.png` | French header reads "Contrats" (Q-006, record only); English restored |
| AP2494_004 | Warranty contract number in the Contracts cell | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_004-step4-WarrantyContractInCell-Nov19_pass.png` | Quote 6898 shows `26df1-852` as plain text |
| AP2494_005 | Roadside contract id in the Contracts cell | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_005-step4-RoadsideContractInCell-Nov19_pass.png` | Roadside page HTTP 200 (AP-2518 fixed); quote 6899 shows `2803` |
| AP2494_006 | Creditor contract number in the Contracts cell | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_006-step5-CreditorContractInCell-Nov19_pass.png` | Quote 6900 shows `AVP000188` |
| AP2494_007 | GAP contract number in the Contracts cell | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_007-step5-GapContractInCell-Nov19_pass.png` | Quote 6901 shows `AVPG000080` |
| AP2494_008 | Two contracts, one per line, no blank line | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_008-step4-TwoContractsTwoLines-Nov19_pass.png` | Quote 6900 lists `2804` and `AVP000188` on two lines |
| AP2494_009 | Permaplate contract number in the Contracts cell | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_009-step5-PermaplateContractInCell-Nov19_pass.png` | Quote 6902 shows `PNA-0000000030` |
| AP2494_010 | Sales contract number in the Contracts cell | Medium | ❌ | 3 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_010-step4-SaleNumberMissing-Nov19_fail.png` | AP-2517: saved sale `AP2494-S-2494003` missing from the cell |
| AP2494_011 | No contract → blank cell | High | ✅ | 3 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_011-step3-BlankContractsCell-Nov19_pass.png` | Quote 6903 cell is empty |
| AP2494_012 | Product without contract adds no entry | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_012-step4-NoEntryForUncontractedProduct-Nov19_pass.png` | Quote 6898 still lists only `26df1-852` |
| AP2494_013 | Partial, upper-case quote-name search | Medium | ✅ | 3 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_013-step3-QuoteNameSearchPHYRINE-Nov19_pass.png` | `PHYRINE` lists 6904 and 6482 (both "Zephyrine…" names) |
| AP2494_014 | First, last, email and full-name searches | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_014-step5-FullNameSearch-Nov19_pass.png` | Quote 6905 found by all four terms |
| AP2494_015 | Lower-case, partial and reversed-name searches | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_015-step4-ReversedNameSearch-Nov19_pass.png` | Quote 6905 found by all four terms |
| AP2494_016 | Partial VIN search, any letter case | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_016-step4-LowerCaseVinSearch-Nov19_pass.png` | 174 quotes for partial, full and lower-case VIN |
| AP2494_017 | No-match search shows no list and no error | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_017-step4-EmptySearchRestoresList-Nov19_pass.png` | "No entities found"; empty search restores the list |
| AP2494_018 | Archived-tab search scope; empty search restores | Low | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_018-step4-ActiveTabPage2Unfiltered-Nov19_pass.png` | Archived 6040 found; active quote not found from Archived |
| AP2494_019 | Other dealership's client is not found | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_019-step5-OtherDealerVinNoResult-Nov19_pass.png` | PNA-0000000016 client and VIN: "No entities found" |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Step-by-Step Results

### AP2494_001 — Quote list Active tab shows a "Contracts" column and no "Produits" column — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Log in to the dealer portal, open `/quotes?_locale=en` | "Quotes" page in English, tabs "Active" and "Archived", a table, no error | Login form at `/login` accepted the Dev account. `URL = /quotes?_locale=en`; heading = "Quotes"; tabs "Active" and "Archived"; table with 10 rows | ✅ | The page loaded on the first try |
| 2 | Click the "Active" tab; note the label and URL | "Active" selected at `/quotes`, at least one row (record-and-accept Q-004) | Tab "Active" has class `active`, link `/quotes`; 10 rows (quotes 6897 to 6888, made earlier today by another ticket's automation, all with blank Contracts cells) | ✅ | Q-004: first tab "Active" at `/quotes`, as accepted |
| 3 `[Verification]` | Read every column header | No "Produits"; exactly one "Contracts"; order Vehicle · Client · Contracts · Date Created | Headers = "Vehicle", "Client", "Contracts", "Date Created"; no "Produits" | ✅ | Q-005: "Contracts" is third of four, as accepted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_001-step3-ActiveTabContractsHeader-Nov19_pass.png` — Active tab with the four column headers

### AP2494_002 — Quote list Archived tab shows a "Contracts" column and no "Produits" column — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Log in, open `/quotes?_locale=en` | Quotes page in English, no error | Same session as AP2494_001; page loaded in English | ✅ | — |
| 2 | Open the "Archived" tab; note URL and row count | Archived tab selected; URL `/quotes/archived` (Q-004) | `URL = /quotes/archived?_locale=en` (the tab's link `/quotes/archived`, opened by its address); active tab = "Archived"; 10 rows on page 1, 39 pages; first row quote 6245 with contract `26df1-829` | ✅ | Q-004 as accepted |
| 3 `[Verification]` | Read every column header | No "Produits"; one "Contracts"; same order as Active | Headers = "Vehicle", "Client", "Contracts", "Date Created" | ✅ | Same order as the Active tab |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_002-step3-ArchivedTabContractsHeader-Nov19_pass.png` — Archived tab with the four column headers

### AP2494_003 — Quote list in French shows no "Produits" column; the new column's French label is recorded — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Record the current interface language | Original language recorded | English: the login page read "Login" with a "Français" link, and the list read "Quotes" / "Active" | ✅ | Original language = English |
| 2 | Open `/quotes?_locale=fr` | Heading "Cotations", tabs "Créé" and "Archivée" (Q-004), no error | Heading = "Cotations"; tabs "Créé" → `/quotes` and "Archivée" → `/quotes/archived` | ✅ | Q-004 French labels as accepted |
| 3 | Read headers on "Créé" and "Archivée" | No "Produits"; record the third header (Q-006, record only) | Both tabs: "Véhicule", "Client", "Contrats", "Date de création"; no "Produits" | ✅ | Q-006 recorded: the French header reads "Contrats" (same as 2026-11-02) |
| 4 | Open `/quotes?_locale=en` | List back in English | Heading = "Quotes"; tabs "Active" / "Archived" | ✅ | Language restored |
| 5 `[Verification]` | Check labels and headers again | Original language, no "Produits" | English labels; headers Vehicle · Client · Contracts · Date Created; the word "Produits" is nowhere on the page | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP-2494_Q-006_highlighted-Nov19.png` — French Archived tab with the "Contrats" header outlined in red (question screenshot for Q-006)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_003-step5-LanguageRestoredEnglish-Nov19_pass.png` — list back in English

### AP2494_004 — A quote with a generated extended-warranty contract lists that contract's number in its Contracts cell — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | `/vehicle/915/details` → Create quote; client `Warrantia Contrat-2494001`, `client.stage.2494001@yopmail.com` → Save | `/quote/{id}/details`, no error; record id | `URL = /quote/6898/details`; flash "Client saved"; heading "#6898 - Warrantia Contrat-2494001 1FAHP35NX8W239204" | ✅ | Quote **6898** |
| 2 `[Pre-Condition]` | Extended warranty red **+**; Automation Test Program, 20m/20000km, Sale price 1500 → Save | "Warranty saved"; row shows a ⋯ menu, no contract number | Flash "Warranty saved"; row "Extended warranty CA$1,500.00" with menu Edit · Generate Contract · Delete | ✅ | — |
| 3 `[Pre-Condition]` | Row ⋯ → Generate Contract; Financing company "Avantage Plus Testing"; Start Date left at default → submit | Contract page opens; then "Invoice #N … is created" and a contract number on the row | `/quote/6898/warranty/generate-contract` opened (heading "Extended Warranty Contract"). It showed a yellow note "The delivery date has passed the acceptable timeframe. Please update the delivery data and the warranty start date"; Start Date = 2026-11-19, End date = 2028-07-19. After submit: `/quote/6898/details`, flash "Invoice #958 ($1000.00) is created"; row "Extended warranty 26df1-852" (link `/warranty/852`) with a PDF icon | ✅ | Contract **26df1-852**, invoice **#958**. The delivery-date note did not stop the submit |
| 4 `[Verification]` | `/quotes?_locale=en`, row of quote 6898, Contracts cell | Lists `26df1-852` exactly; one plain-text list item, no link, no product name (Q-001) | Row 6898 on page 1; Contracts cell HTML = `<ul><li>26df1-852</li></ul>`; 0 links | ✅ | Q-001 as accepted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_004-step4-WarrantyContractInCell-Nov19_pass.png` — quote 6898's Contracts cell (outlined) showing 26df1-852

### AP2494_005 — A quote with a newly generated roadside contract lists that contract's id in its Contracts cell — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote on vehicle 915; client `Roadie Contrat-2494002`, `client.stage.2494002@yopmail.com`, phones `514-555-0101` | `/quote/{id}/details`, no error | `URL = /quote/6899/details`; flash "Client saved" | ✅ | Quote **6899** |
| 2 `[Pre-Condition]` | Roadside Protection red **+**; first tier; Policy Sale price 250 → Save | "The Roadside protection coverage has been saved successfully"; row "CA$250.00" with ⋯ | The modal did not ask for Make, Model or Year: it opened directly on "Product info" with 5 tiers. First tier = "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$". After Save: "Warning: There's already a contract created for the same VIN. Contract #2697, 2698, 2793, 2795, 2797, 2799, 2801" (shown twice) and "The Roadside protection coverage has been saved successfully"; row "CA$250.00" with menu Edit · Generate Contract · Delete | ✅ | The VIN warning is information, as the case says. The Make/Model/Year step in the case's Test Data no longer exists on Dev |
| 3 `[Pre-Condition]` | Row ⋯ → Generate Contract; record URL and status; Stock number, In service date 2008-06-01 → Generate Contract | Page opens with HTTP 200 (AP-2518 check); then "Contract #{id}" on the row | `GET /quote/6899/road-side-protection-create-contract` → **200**, heading "Road Side protection program". Home phone pre-filled `514-555-0101`; Purchase type CASH; Financing company left at "Choose" (not required). Stock number = `AP2494-RS-2494002`, In service date = `2008-06-01`. `POST` → 302 after 8.6 s → `/quote/6899/details` with "The Roadside protection coverage has been saved successfully"; row "Contract #2803" (link `/quote/6899/auto-shield-contract/2803`) | ✅ | AutoShield contract **2803**, App Number **RHTWQ-2803**, status OPEN_SUBMITTED. Its documents are stored in the AutoShield **test** container (`autoshieldcontarinertest`); nothing showed Dev calling AutoShield production |
| 4 `[Verification]` | `/quotes?_locale=en`, row 6899, Contracts cell | Exactly one entry `2803`, plain text, no link (Q-001) | Contracts cell HTML = `<ul><li>2803</li></ul>`; 0 links | ✅ | Q-001 as accepted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_005-step4-RoadsideContractInCell-Nov19_pass.png` — quote 6899's Contracts cell showing 2803

### AP2494_006 — A quote with a creditor-insurance contract lists that contract's number in its Contracts cell — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote on vehicle 915; client `Credito Chubbline-2494003`, `client.stage.2494003@yopmail.com` | `/quote/{id}/details`, no error | `URL = /quote/6900/details`; flash "Client saved" | ✅ | Quote **6900** |
| 2 `[Pre-Condition]` | Add a financing: DOB 1985-06-15, Financing, 25000, 0, Monthly, 60, 6.99, AutoCapital Canada | "Financing saved"; card shows 25,000.00$, 60 months, 6.99 %, AutoCapital Canada | Flash "Financing saved"; card "Financing 60 months · AutoCapital Canada · Financed amount 25,000.00$ · Residual 0.00$ · Interest rate 6.9900% · Payment 494.91$ Monthly" | ✅ | — |
| 3 `[Pre-Condition]` | Creditors insurance **+**: Français, Monthly Premium PM50, Tax exempt No, Life Decreasing 60 Borrower → Get Quote | "Chubb insurance quote saved successfully"; monthly premium and ⋯ | Modal opened with the Financing block folded behind "Edit" (left folded). After 12.5 s: "Chubb insurance quote saved successfully"; row "Creditors insurance CA$25.98 /m". No `alert`-role error banner and no text "HTTP" | ✅ | — |
| 4 `[Pre-Condition]` | Row ⋯ → Generate Contract; keep pre-filled values → Generate Contract | "Chubb insurance contract created successfully"; row shows `AVP000NNN` | `GET /quote/6900/insurance/create-contract` → 200, heading "Creditor Insurance" (Form GC6201MQ, PM50, Français; Life Decreasing Borrower 60, 25.98$ + 2.34$ tax = 28.32$/month). Pre-filled owner values kept (DOB 1985-06-15). After 13.8 s: `/quote/6900/details` with "Chubb insurance contract created successfully"; row shows **AVP000188** | ✅ | No "HTTP" text and no error banner |
| 5 `[Verification]` | `/quotes?_locale=en`, row 6900, Contracts cell | Lists `AVP000188` exactly, plain text, no link (Q-001) | Contracts cell HTML = `<ul><li>AVP000188</li></ul>`; 0 links | ✅ | Q-001 as accepted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_006-step5-CreditorContractInCell-Nov19_pass.png` — quote 6900's Contracts cell showing AVP000188

### AP2494_007 — A quote with a GAP insurance contract lists that contract's number in its Contracts cell — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote on vehicle 915; client `Gapina Ecart-2494004`, `client.stage.2494004@yopmail.com` | `/quote/{id}/details`, no error | `URL = /quote/6901/details`; flash "Client saved" | ✅ | Quote **6901** |
| 2 `[Pre-Condition]` | Add a financing with the case values | "Financing saved"; card shows 25,000.00$, 60 months, AutoCapital Canada | Flash "Financing saved"; card "Financing 60 months · AutoCapital Canada · 25,000.00$ · 6.9900% · 494.91$ Monthly" | ✅ | — |
| 3 `[Pre-Condition]` | Gap Insurance **+**: TGGAP, English, Tax exempt No, Gap Term 60 → Get Quote | "GAP insurance quote saved successfully"; premium and ⋯ | Rate table TGGAP was the only option. After 8.7 s: "GAP insurance quote saved successfully"; row "Gap Insurance CA$3,094.00". No error banner, no "HTTP" text | ✅ | — |
| 4 `[Pre-Condition]` | Row ⋯ → Generate Contract; keep pre-filled values | "Chubb insurance contract created successfully"; row shows `AVPG0000NN` | `GET /quote/6901/insurance/create-contract/gap` → 200, heading "GAP insurance" (Form AVPG, TGGAP, Gap Borrower 60, 3,094.00$ + 463.33$ = 3,557.33$). After 10.3 s: "Chubb insurance contract created successfully"; row shows **AVPG000080** | ✅ | — |
| 5 `[Verification]` | `/quotes?_locale=en`, row 6901, Contracts cell | One entry identifying the GAP contract (record-and-accept Q-001) | Contracts cell HTML = `<ul><li>AVPG000080</li></ul>`; 0 links | ✅ | GAP shown by its number, like every other contract |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_007-step5-GapContractInCell-Nov19_pass.png` — quote 6901's Contracts cell showing AVPG000080

### AP2494_008 — A quote with two generated contracts lists each one as its own line, with no blank line — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open quote 6900 (from AP2494_006) | Creditors insurance row shows `AVP000NNN` | Row "Creditors insurance AVP000188 CA$25.98 /m" | ✅ | Reused the AP2494_006 quote as the case says |
| 2 `[Pre-Condition]` | Roadside **+**; first tier; Policy Sale price 250 → Save | Saved flash; row "CA$250.00" with ⋯ | Modal opened directly on the tier list (no Make/Model/Year step). After Save: VIN warning "Contract #2697, 2698, 2793, 2795, 2797, 2799, 2801, 2803" and "The Roadside protection coverage has been saved successfully"; row "CA$250.00" | ✅ | — |
| 3 `[Pre-Condition]` | Row ⋯ → Generate Contract; Stock `AP2494-RS2-2494003`, In service 2008-06-01 → Generate Contract | Page HTTP 200; row "Contract #{id}"; creditor row keeps its number | `GET /quote/6900/road-side-protection-create-contract` → **200**; option "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$". `POST` → 302 after 8.2 s; rows "Roadside Protection Contract #2804" and "Creditors insurance AVP000188" | ✅ | AutoShield contract **2804**, App Number **RHTWQ-2804**, OPEN_SUBMITTED; documents in the AutoShield test container |
| 4 `[Verification]` | `/quotes?_locale=en`, row 6900, Contracts cell | One entry per contract, each its own list item, one per line; no blank line or separator (Q-002) | Cell HTML = `<ul><li>2804</li><li>AVP000188</li></ul>`; visible text "2804" / "AVP000188" on two lines (item tops 346 px and 367 px); no empty item, no separator, no "null"; 0 links | ✅ | Order recorded: roadside first, creditor second. AP2494_010 had not run yet, so no sale was expected here |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_008-step4-TwoContractsTwoLines-Nov19_pass.png` — quote 6900's cell with 2804 and AVP000188 on two lines

### AP2494_009 — A quote with a Permaplate contract shows that contract's number in its Contracts cell — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote on vehicle 915; client `Esthetica Perma-2494005`, `client.stage.2494005@yopmail.com` | `/quote/{id}/details`, no error | `URL = /quote/6902/details`; flash "Client saved" | ✅ | Quote **6902** |
| 2 `[Pre-Condition]` | Esthetic protection **+**: "10 ans", "Antirouille – Rust+Sound (combo)" → Save | "Esthetic protection quote saved successfully"; ⋯ menu | Checked `permaplate_3` and `option_20`; flash "Esthetic protection quote saved successfully"; row "Antirouille – Rust+Sound (combo) CA$80.00" with menu Edit · Generate Contract · Delete | ✅ | — |
| 3 `[Pre-Condition]` | Row ⋯ → Generate Contract; Financing company AutoCapital Canada → submit | "Esthetic protection contract generated successfully", "Invoice #N ($80) is created" | `GET /quote/6902/permaplate-create-contract` → 200 ("Esthetic protection Contract"); `POST` → 302; flashes "Esthetic protection contract generated successfully" and "Invoice #959 ($80) is created"; the row now shows a link **PNA-0000000030** and a download icon | ✅ | Invoice **#959**. The dealer row now shows the number itself, not only a PDF icon |
| 4 `[Pre-Condition]` | Admin `/admin/permaplate-contracts` → newest `Esthetica Perma-2494005` row → eye icon | Heading "Esthetic protection Contract {number}" | Admin login form accepted the Dev account; newest row "Esthetica Perma-2494005 · Test QA staging · Ford Focus 2008"; `/admin/permaplate-contract/30` heading "Esthetic protection Contract PNA-0000000030" | ✅ | Contract **PNA-0000000030** |
| 5 `[Verification]` | `/quotes?_locale=en`, row 6902, Contracts cell | Shows `PNA-0000000030` as one plain-text item | Cell HTML = `<ul><li>PNA-0000000030</li></ul>`; 0 links | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_009-step5-PermaplateContractInCell-Nov19_pass.png` — quote 6902's cell showing PNA-0000000030

### AP2494_010 — A quote with a sales contract shows the sales contract number in its Contracts cell — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open quote 6900 (from AP2494_006) | "Create sale" enabled | Sale card shows a dark, enabled "Create sale" button (`/quote/6900/sales`) | ✅ | — |
| 2 `[Pre-Condition]` | Create sale: Contract number `AP2494-S-2494003`, Sales rep `QA Agent`, Delivered on and Signed on 2026-11-19, Signed at Montréal → Save; use any separate finalize action | "Contract saved" with "Open PDF in new tab"; quote page "Sale #AP2494-S-2494003 · Sales rep: QA Agent" | Page heading "Sales contract"; flash "Contract saved" with link "Open PDF in new tab" (`/quote/6900/sales/pdf`). The only button was "Save"; neither page offered a separate finalize action. `/quote/6900/details` Sale card: "#AP2494-S-2494003 · Sales rep: QA Agent · Edit sale" | ✅ | Sale **AP2494-S-2494003** |
| 3 | `/quotes?_locale=en`, find row 6900 | Row visible | Row 6900 on page 1 | ✅ | — |
| 4 `[Verification]` | Read the Contracts cell of quote 6900 | Lists `AP2494-S-2494003` as its own item next to the other contracts | Cell HTML = `<ul><li>2804</li><li>AVP000188</li></ul>` — the sale number is **not** listed. `GET /quotes?_locale=en` → 200 | ❌ | **Known bug AP-2517** (link, do not refile). A dealer looking at the list cannot see the sales contract number that AC 4 says the column shows. Same result as 2026-11-02 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_010-step4-SaleNumberMissing-Nov19_fail.png` — quote 6900's cell lists 2804 and AVP000188 but not the sale number
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_010-step4-network-Nov19.txt` — URL and HTTP status of the list page, and the cell HTML

### AP2494_011 — A quote with no generated contract shows a blank Contracts cell — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote on vehicle 915; client `Vide Contrat-2494006`, `client.stage.2494006@yopmail.com` | No error; every product "- None Selected -" (Esthetic protection "-") | `URL = /quote/6903/details`; "Client saved"; every product row, Esthetic protection included, reads "- None Selected -" | ✅ | Quote **6903**. Esthetic protection reads "- None Selected -", not "-" — wording only, no product exists |
| 2 | `/quotes?_locale=en`, find row 6903 | Newest row on page 1 | Row 6903 is position 1 on page 1 | ✅ | — |
| 3 `[Verification]` | Read the Contracts cell of quote 6903 | Blank; Client `Vide Contrat-2494006`; Vehicle 2008 Ford Focus, VIN `1FAHP35NX8W239204` | Cell has no child elements and its text is empty (whitespace only); Client cell "Vide Contrat-2494006 client.stage.2494006@yopmail.com 514-555-0101"; Vehicle cell "Ford Focus 2008 VIN: 1FAHP35NX8W239204" | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_011-step3-BlankContractsCell-Nov19_pass.png` — quote 6903 with an empty Contracts cell (outlined)

### AP2494_012 — A product saved without a contract adds no entry and no blank line to the Contracts cell — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open quote 6898 (from AP2494_004) | Warranty row shows its contract number; Esthetic protection "-" with **+** | "Extended warranty 26df1-852 CA$1,500.00"; "Esthetic protection - None Selected -" with **+** | ✅ | Warranty contract 26df1-852 recorded |
| 2 `[Pre-Condition]` | Esthetic protection **+**: "10 ans", Antirouille → Save only | "Esthetic protection quote saved successfully"; ⋯ and no PDF icon | Flash "Esthetic protection quote saved successfully"; row "Antirouille – Rust+Sound (combo) CA$80.00" with menu Edit · Generate Contract · Delete; no contract number, no PDF icon | ✅ | No contract was generated |
| 3 | `/quotes?_locale=en`, find row 6898 | Row visible | Row 6898 on page 1 | ✅ | — |
| 4 `[Verification]` | Read the Contracts cell of quote 6898 | Only `26df1-852`, one item; nothing for Esthetic protection; no blank line or separator | Cell HTML = `<ul><li>26df1-852</li></ul>`; text "26df1-852" | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_012-step4-NoEntryForUncontractedProduct-Nov19_pass.png` — quote 6898's cell still showing only 26df1-852

### AP2494_013 — Searching part of a quote name in a different letter case lists that quote — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | `/quotes` → Create a quote; Quote name `Zephyrine AP2494 2494007`, VIN → Décoder → Save | "Quote name" above VIN (Q-010); "Vehicle saved" | `/quote/new/edit-vehicle`, heading "Create a quote"; fields top to bottom: Vehicle type (Passenger), **Quote name**, VIN + "Décoder", Brand / Model / Year. Décoder filled Ford / Focus / 2008 without saving. Save → `/quote/6904/details`, flash "Vehicle saved", heading "#6904-Zephyrine AP2494 2494007" | ✅ | Quote **6904**, new vehicle **1399** |
| 2 | Magnifier → search `PHYRINE` | Dialog "Quote name, client name, client email or VIN", one text box, Search button (Q-007); list at `/quotes?quote_search[keyword]=PHYRINE`, no error | Dialog `#searchForm` label "Quote name, client name, client email or VIN", 1 text box, buttons "×" and "Search". URL after Search = `/quotes?quote_search[keyword]=PHYRINE`; no error | ✅ | Q-007 as accepted |
| 3 `[Verification]` | Read the listed rows | Quote 6904 listed as "ZEPHYRINE AP2494 2494007"; every other row holds "phyrine"; record 6482 | 2 rows, no paging: 6904 "ZEPHYRINE AP2494 2494007 · Ford Focus 2008 VIN: 1FAHP35NX8W239204", client "-"; 6482 "ZEPHYRINE AP2494 959 · Ford Focus 2008", client "-" | ✅ | Quote 6482 is listed (record only); its name holds "phyrine". Row count 2 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_013-step3-QuoteNameSearchPHYRINE-Nov19_pass.png` — PHYRINE results with quote 6904 outlined

### AP2494_014 — Searching a client's first name, last name, email or full name lists that client's quote — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote on vehicle 915; client `Ysolde Brakwater-2494008`, `client.stage.2494008@yopmail.com` | No error | `URL = /quote/6905/details`; "Client saved" | ✅ | Quote **6905** |
| 2 | Search `Ysolde` | 6905 listed, no error | 200; rows 6905 and 6483 ("Ysolde Brakwater-960", a 2026-11-02 quote) | ✅ | 2 rows |
| 3 | Search `Brakwater-2494008` | 6905 listed; every row's client "Ysolde Brakwater-2494008" | 200; one row, 6905 "Ysolde Brakwater-2494008" | ✅ | 1 row |
| 4 | Search `client.stage.2494008@yopmail.com` | 6905 listed | 200; one row, 6905 | ✅ | 1 row |
| 5 `[Verification]` | Search `Ysolde Brakwater-2494008` | 6905 listed; every row's client "Ysolde Brakwater-2494008" | URL `/quotes?quote_search[keyword]=Ysolde+Brakwater-2494008`, 200; one row, 6905 "Ysolde Brakwater-2494008" | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_014-step5-FullNameSearch-Nov19_pass.png` — full-name search listing quote 6905 (outlined)

### AP2494_015 — Searching part of a client's name or email in lower case, or the reversed full name, lists that client's quote — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Confirm the AP2494_014 quote | Quote id and NNN known | Quote 6905, client number 2494008 | ✅ | — |
| 2 | Search `ysolde`, then `brakw` | Both list 6905, no error (Q-012) | `ysolde` → 200, rows 6905, 6483; `brakw` → 200, rows 6905, 6483 | ✅ | Q-012 as accepted |
| 3 | Search `stage.2494008@yopmail`, then `Brakwater-2494008 Ysolde` | Both list 6905 (Q-012, Q-013) | Email fragment → 200, row 6905; reversed name → 200, row 6905 | ✅ | Q-012 and Q-013 as accepted |
| 4 `[Verification]` | Review all four results | 6905 listed for all four; no row without the term | 6905 listed for all four terms. Row counts 2 · 2 · 1 · 1. The only other row, 6483, holds "Ysolde" and "Brakwater" in its client name | ✅ | — |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_015-step4-ReversedNameSearch-Nov19_pass.png` — reversed-name search listing quote 6905

### AP2494_016 — Searching part of a vehicle's VIN lists the quotes on that VIN, in any letter case — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Confirm the AP2494_014 quote | Quote id known | Quote 6905 | ✅ | — |
| 2 | Search `8W239204`; follow page links | 6905 listed; page links keep the keyword; newest first (Q-011) | 200; 18 pages, 174 rows; page links `/quotes?quote_search[keyword]=8W239204&page=N`; quote ids strictly descending; 6905 on page 1, position 1 | ✅ | Q-011 as accepted. 43 rows on 2026-11-02 — more quotes on this VIN since |
| 3 | Search `1FAHP35NX8W239204` | 6905 listed; every row a 2008 Ford Focus on that VIN | 200; 18 pages, 174 rows; 6905 page 1 position 1; 0 rows with another vehicle or VIN | ✅ | — |
| 4 `[Verification]` | Search `1fahp35nx8w239204`; review the step 2 rows | Same count as step 3, 6905 listed (Q-012); every step 2 row shows VIN `1FAHP35NX8W239204` | 200; 174 rows, the same ids in the same order as steps 2 and 3; 6905 page 1 position 1; 0 rows of step 2 with another VIN | ✅ | Q-012 as accepted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_016-step4-LowerCaseVinSearch-Nov19_pass.png` — lower-case VIN search, page 1 (full page), quote 6905 outlined
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_016-step4-values-Nov19.txt` — counts, URLs and statuses of all three searches over all 18 pages

### AP2494_017 — Searching a term that matches no quote lists no quote and shows no error — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open `/quotes?_locale=en`; record page 1 ids | 10 rows; ids recorded | 6905, 6904, 6903, 6902, 6901, 6900, 6899, 6898, 6897, 6896 | ✅ | — |
| 2 | Search `qzxwv-AP2494-nomatch` | No row, no error; no table and "No entities found" (Q-009) | 200; no table; message "No entities found" | ✅ | Q-009 as accepted |
| 3 | Search `%_'"<b>` | No error; nothing rendered as HTML | 200; no table; "No entities found"; no bold element on the page; the text box keeps the typed term | ✅ | Recorded: no quote listed |
| 4 `[Verification]` | Empty the box and submit | No error; no clear control; page 1 same ids, same order as step 1 (Q-009) | URL `/quotes?quote_search[keyword]=`, 200; 10 rows: 6905 … 6896, same order; no clear or reset control on the page | ✅ | Q-009 as accepted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_017-step4-EmptySearchRestoresList-Nov19_pass.png` — full list back after an empty search

### AP2494_018 — Searching on the Archived tab finds only archived quotes, and an empty search restores the full list — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Archived tab; find 6040 (else 6041, else archive the AP2494_011 quote) | Archived quote chosen; id and term recorded | Clicked "Archived" → `/quotes/archived` (39 pages). Quote **6040** found on page 3: "Fiat 500 2015 VIN: 33333333", client "firstName lastName", contracts "APOP01-671 · 11111". Term = `lastName` | ✅ | First choice used — nothing was archived by this run, so the AP2494_011 quote stays active |
| 2 | Search `lastName` on the Archived tab | URL `/quotes/archived?quote_search[keyword]=…`, Archived selected, 6040 listed (Q-011) | `/quotes/archived?quote_search[keyword]=lastName`, 200; Archived tab selected; 6040 listed (page 1, position 2) | ✅ | Q-011 as accepted |
| 3 | Search `Brakwater-2494008` on the Archived tab | "No entities found" (Q-011) | 200; "No entities found" | ✅ | The active quote 6905 is not found from the Archived tab |
| 4 `[Verification]` | Empty search, click "Active", open page 2 | No error; Active at `/quotes` with no keyword, newest first; page 2 different from page 1 (Q-009, Q-011) | Empty search on Archived → 200, 10 rows. "Active" → `/quotes` (no keyword), Active selected, ids 6905 … 6896. `/quotes?page=2` → 200, ids 6895 … 6886; no id shared with page 1 | ✅ | Q-009 and Q-011 as accepted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_018-step4-ActiveTabPage2Unfiltered-Nov19_pass.png` — Active tab, page 2, unfiltered

### AP2494_019 — Searching a client who belongs to another dealership lists none of that dealership's quotes — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Admin `/admin/permaplate-contracts`; find PNA-0000000016; check no "Test QA staging" row has its client and VIN; open it | Heading "Esthetic protection Contract {number}"; values recorded | All 3 pages (30 rows) read. Row on page 2: client "Ken Nguyen", dealer "Test Dealer 2", "Kia Forte 2017 VIN: 3KPFL4A76HE021135" → `/admin/permaplate-contract/16`, heading "Esthetic protection Contract PNA-0000000016". No "Test QA staging" row has VIN `3KPFL4A76HE021135` or client Nguyen | ✅ | Contract PNA-0000000016, last name Nguyen, VIN 3KPFL4A76HE021135, dealer Test Dealer 2 |
| 2 `[Pre-Condition]` | Dealer portal `/quotes?_locale=en` | List loads | Loaded | ✅ | — |
| 3 | Search `Nguyen` | "No entities found" (Q-014) | 200; "No entities found"; 0 rows | ✅ | Q-014 as accepted |
| 4 | Search `3KPFL4A76HE021135` | "No entities found" (Q-014) | 200; "No entities found"; 0 rows | ✅ | Q-014 as accepted |
| 5 `[Verification]` | Review rows of steps 3–4 | No row is the other dealer's contract | No rows were listed by either search; "PNA-0000000016" appears nowhere on either page | ✅ | No leak |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/AP2494_019-step5-OtherDealerVinNoResult-Nov19_pass.png` — the other dealer's VIN returns "No entities found"

---

## Blocked / Skipped Test Cases

None.

---

## Data created on Dev (left behind, nothing cleaned up)

| Case | Record | Values |
|---|---|---|
| AP2494_004, _012 | Quote **6898** (vehicle 915) | Client Warrantia Contrat-2494001 (`client.stage.2494001`); warranty contract **26df1-852**, invoice **#958**; Esthetic protection product saved without contract (AP2494_012) |
| AP2494_005 | Quote **6899** (vehicle 915) | Client Roadie Contrat-2494002 (`client.stage.2494002`); AutoShield roadside contract **2803**, App Number **RHTWQ-2803**, Stock `AP2494-RS-2494002` |
| AP2494_006, _008, _010 | Quote **6900** (vehicle 915) | Client Credito Chubbline-2494003 (`client.stage.2494003`); financing; Chubb creditor contract **AVP000188** (durable); AutoShield roadside contract **2804**, App Number **RHTWQ-2804**, Stock `AP2494-RS2-2494003`; sale **AP2494-S-2494003** |
| AP2494_007 | Quote **6901** (vehicle 915) | Client Gapina Ecart-2494004 (`client.stage.2494004`); financing; Chubb GAP contract **AVPG000080** (durable) |
| AP2494_009 | Quote **6902** (vehicle 915) | Client Esthetica Perma-2494005 (`client.stage.2494005`); Permaplate contract **PNA-0000000030** (admin id 30), invoice **#959** |
| AP2494_011 | Quote **6903** (vehicle 915) | Client Vide Contrat-2494006 (`client.stage.2494006`); no product |
| AP2494_013 | Quote **6904**, new vehicle **1399** | Quote name "Zephyrine AP2494 2494007", Ford Focus 2008, VIN `1FAHP35NX8W239204`; no client |
| AP2494_014–_016 | Quote **6905** (vehicle 915) | Client Ysolde Brakwater-2494008 (`client.stage.2494008`); no product |

Inboxes `client.stage.2494001` to `2494008` are now used (2494007 only in a quote name). The next AP-2494 run starts at `2494009`. Nothing of another ticket was changed: quote 6040 was only read, and quotes 6856–6897 were only seen in lists.

---

## Environment Observations

- **Environment:** Dev. Every page answered in under 15 s; Chubb quote and contract calls took 8.7 to 13.8 s, roadside contract creation about 8 s (faster than the 20 s the case allows).
- **AP-2518 re-test (story level):** the roadside contract page `/quote/{id}/road-side-protection-create-contract` opened with HTTP 200 both times (quotes 6899 and 6900) and made contracts 2803 and 2804. **AP-2543 Q-001 check:** both contracts show their documents in the AutoShield storage container named `autoshieldcontarinertest`; nothing on screen showed Dev calling AutoShield production.
- **Stale facts in the case files (the screen wins):**
  1. The roadside add modal on Dev no longer asks for Make, Model and Year; it opens straight on the tier list for vehicle 915 (AP2494_005 and _008 Test Data still name that step).
  2. After a Permaplate contract is generated, the dealer quote page now shows the contract number (`PNA-0000000030`, a link to `/quote/{id}/permaplate-contract`) next to a download icon, not only a PDF icon (AP2494_009 "Why this matters").
  3. On a new quote the Esthetic protection row reads "- None Selected -", not "-" (AP2494_011 step 1).
  4. Quotes 6454, 6460, 6480 and 6481 are still on the Dev active list — they appear in the VIN search of AP2494_016. The 2026-11-16 note said they were not on pages 1–15; they are deeper.
  5. The warranty contract page shows a yellow note "The delivery date has passed the acceptable timeframe…" on a quote created the same day; it did not block the submit.
- **Gate B executor notes (R2 round 2) applied:** AP2494_018 used quote 6040, so the "archive the AP2494_011 quote" fallback was not needed; Chubb failures were checked by an `alert`-role error banner or the text "HTTP" (none appeared); the case headers cite plan v2.0 but the plan on disk is v2.1 — no effect on any step.
- Another ticket's automation created quotes 6888–6897 on dealer 1380 shortly before this run; they were not touched.
- `env-check` and `cleanup` sources are `missing`; nothing was cleaned up.

**Knowledge gaps:** every page used is already mapped in `qa-docs/quote-creation.md` (quote list, search, product modals, contract pages) and `qa-docs/chubb-insurance.md`; the stale facts above were written back to `quote-creation.md` as Dev 2026-11-19 entries.
