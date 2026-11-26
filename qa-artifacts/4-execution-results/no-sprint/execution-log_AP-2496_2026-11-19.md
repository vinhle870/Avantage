# Execution Log — AP-2496: Download all finalized documents from a quote in one click

> Written by the **stlc-manual-executor** skill (run by `stlc-worker`, QA batch 2026-11-19, Wave 2 slot 5, plan P5 retest-after-fix + D-1). The 2026-11-02 run is kept unchanged in `execution-log_AP-2496_2026-11-02.md`.

---

## Execution Summary

**Ticket:** AP-2496 — Download all finalized documents from a quote in one click (Story)
**Environment:** Dev
**Executed by:** QA Agent — Manual Executor Skill (inside stlc-ticket-pipeline, `--from execute --until correct-cases`)
**Date:** 2026-11-19
**Base URL:** https://v2dev.garantieavantageplus.ca/ (the "Dev Environment" section of the `env` source)
**Browser:** Chromium (Playwright), viewport 1280 × 800
**Duration:** 2026-11-19T07:35:14Z → 2026-11-19T07:49:30Z; AP2496_007 re-run after R3 round 1: 2026-11-19T08:03:08Z → 2026-11-19T08:07:10Z
**Login:** the shared dealer account (dealer 1380, "Test QA staging") and the same account on the Admin portal. The browser was signed out when the run started; both logins were typed into the login forms from the `env` source. No credential is written here.
**Test cases:** `qa-artifacts/3-test-cases/AP2496_TestCases_001-005.md`, `qa-artifacts/3-test-cases/AP2496_TestCases_006-010.md` (redesigned 2026-11-19, approved at R2 round 2)
**Gate B:** decided by qa-reviewer (R2 round 2), rule B3 — execute AP2496_001–010; Pass 2 proposals #1–#7 not promoted.
**Smoke check (`env-check`):** source missing on this project; the orchestrator's environment health check passed before Wave 2.
**Page counts:** read with `pypdf` from the saved file (the PDF viewer's page count). The other method the cases allow — counting `/Type /Page` in the raw bytes — gives 5 for the same 3-page warranty PDF, so it was not used. Every file used the same method.

| Metric | Value |
|---|:---:|
| Total test cases | 10 |
| Passed | 4 |
| Failed | 5 |
| Blocked | 1 |
| Skipped | 0 |
| **Pass rate** | **40% (4 PASS of 10 cases; 0 SKIPPED)** |

> **Updated 2026-11-19T08:10Z after R3 round 1 (REWORK F-1):** AP2496_007 was redesigned (fingerprint taken from the real warranty PDF) and re-run on new quote 6913 — it now **FAILS** at step 4 on the same two HTTP 500s (roadside row download and AP-2519). Final counts: 4 PASS · 5 FAIL · 1 BLOCKED, 40% (4 of 10). The first-pass 007 result (BLOCKED, quote 6911) is kept below for the record, superseded by the *Re-run after rework* section.

**What this run shows.** The "Download all documents" button behaves as specified: it shows exactly once, under Subtotal, on a quote with a warranty contract (AP2496_001), including an archived quote (AP2496_010), and it stays hidden on quotes with nothing to download (AP2496_002, AP2496_003). **The download itself still fails.** `/quote/{id}/documents/download` returned HTTP 500 with the French "Erreur — Désolé, l'application éprouve des difficultés techniques" page on every quote tried: 6906, 6908, 6909 and 6910 (7 requests). So AP2496_004, 005, 006 and 008 FAIL on the merge, which matches open bug **AP-2519**. AP-2518 is fixed: the roadside contract was created first time on quote 6909. But a second fault was found. The roadside download icon on the quote row (`/quote/{id}/road-side-protection-contract-download`) returns HTTP 500 for every roadside contract tried (quotes 6909, 6899, 6856, 6597). The same contract's PDF opens from its details page, and that copy comes from the AutoShield **test** container. No filed bug names this address, so it is a **suspected new bug** and is not filed (bugs are filed only after R3). AP2496_007 is BLOCKED by its own step-1 rule: the warranty PDF does not contain the fingerprint markers the case relies on. AP2496_009 is BLOCKED again because no other dealership's quote id can be found in the Admin portal.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2496_001 | A quote with one generated warranty contract shows exactly one "Download all documents" action under Subtotal | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_001-step4-OneDownloadAllUnderSubtotal-Q6906_Nov19_pass.png` | Quote 6906: one action under Subtotal; FR label matches Q-005 |
| AP2496_002 | A quote whose only optional product was cancelled before any contract shows no download action | High | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_002-step4-NoDownloadAllAfterCancel-Q6907_Nov19_pass.png` | Quote 6907: Permaplate saved (no contract), cancelled; no action |
| AP2496_003 | A new quote with no product at all — the page loads without error and the download action state is recorded | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_003-step4-NoProductActionHidden-Q6908_Nov19_pass.png` | Quote 6908: no fault; Q-001 record: action hidden |
| AP2496_004 | "Download all documents" on a quote with two contracts returns one PDF named with the quote id | High | ❌ | 2 | 2 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_004-step4-DownloadAll500-Q6909_Nov19_fail.png` | Merge HTTP 500 (AP-2519); roadside row download HTTP 500 (suspected new bug) |
| AP2496_005 | The merged PDF holds every page of each individual contract, and each individual download still works | High | ❌ | 2 | 2 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_005-step3-RoadsideIndividualDownload500-Q6909_Nov19_fail.png` | Roadside individual download 500 (suspected new bug); merge 500 (AP-2519) |
| AP2496_006 | A product cancelled before finalization adds no page to the merged PDF, and the warranty contract is still merged | High | ❌ | 2 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_006-step3-DownloadAllClick500-Q6910_Nov19_fail.png` | Quote 6910: merge HTTP 500 (AP-2519); step 4 not judgeable |
| AP2496_007 | A warranty contract cancelled by the dealer adds no page to the merged PDF, and the roadside contract is still merged | High | ❌ | 3 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step4-DownloadAllClick500-Q6913_Nov19R2_fail.png` | Re-run (quote 6913): merge HTTP 500 (AP-2519); roadside row download 500 (new bug) |
| AP2496_008 | Opening the download-all address directly for a quote with no contract causes no server error and returns no other quote's documents | Medium | ❌ | 3 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_008-step4-DownloadAllQuoteB6908-500_Nov19_fail.png` | `/quote/6908/documents/download` HTTP 500 (2 of 2), AP-2519 |
| AP2496_009 | Requesting the download-all address with another dealership's quote id — the response is recorded and causes no server error | High | 🚫 | 1 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_009-step2-AdminWarranty835NoQuoteId_Nov19_blocked.png` | Test data not on Dev: no other dealership quote id |
| AP2496_010 | An archived quote that holds a warranty contract still shows exactly one "Download all documents" action | Medium | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_010-step4-ArchivedQuoteOneAction-Q6912_Nov19_pass.png` | Quote 6912 archived: one action under Subtotal |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Step-by-Step Results

### AP2496_001 — A quote with one generated warranty contract shows exactly one "Download all documents" action under Subtotal — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | `/vehicle/915/details` → Create quote; client Docs / Download2496-001 / `client.stage.2496001@yopmail.com` → Save; `/quote/{id}/vehicle` Delivered at 2026-11-19, Price 20000 → Save | Heading starts `#{id} - Docs Download2496-001`; quote id recorded | URL = `/quote/6906/details`; flash "Client saved"; after the vehicle step flash "Vehicle saved"; H1 = "#6906 - Docs Download2496-001 1FAHP35NX8W239204" | ✅ | Quote **6906** |
| 2 `[Pre-Condition]` | Extended warranty +: Automation Test Program, 20m/20000km, Sale price 1500 → Save; then Generate Contract with Financing company "Avantage Plus Testing" | "Invoice #N ($…) is created"; contract number and PDF icon on the row | Modal saved; `/quote/6906/warranty/generate-contract` heading "Extended Warranty Contract"; after submit (4.5 s) back on `/quote/6906/details`, flash "Invoice #960 ($1000.00) is created"; row link "26df1-853" → `/warranty/853` and PDF icon → `/warranty/853/pdf` | ✅ | Contract **26df1-853** (id 853), invoice **#960**. The contract page was opened at its address, which is the ⋯ menu's Generate Contract link (seen on quote 6909: Edit · Generate Contract · Delete) |
| 3 | Reload `/quote/6906/details`; open `?_locale=fr`, read the label; back to `?_locale=en` | No error, no 5xx; action in the last row of "Summary of products" under Subtotal; FR label "Télécharger tous les documents" | EN load HTTP 200: action is row 10 of 10 of the "Summary of products" table, previous row "Subtotal CA$21,500.00". FR load HTTP 200: heading "Sommaire des produits", previous row "Sous-total 21 500,00 $CA", label = "Télécharger tous les documents". EN reload HTTP 200, same position. No status badge and no word "finalized" anywhere on the page | ✅ | Q-005 accepted values hold. Q-001 record: the quote shows no state badge |
| 4 `[Verification]` | Count controls labelled "Download all documents"; record the `href` | Exactly one control; `href` recorded | Count = 1 (one `<a>`); `href` = `/quote/6906/documents/download`, `target` = `_blank` | ✅ | Not one per product |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_001-step4-OneDownloadAllUnderSubtotal-Q6906_Nov19_pass.png` — the single red "Download all documents" button (outlined) directly under "Subtotal CA$21,500.00"

### AP2496_002 — A quote whose only optional product was cancelled before any contract shows no download action — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote for Docs / Download2496-002 / `client.stage.2496002@yopmail.com`; vehicle values → Save | Heading starts `#{id} - Docs Download2496-002` | URL = `/quote/6907/details`; flashes "Client saved", "Vehicle saved"; H1 = "#6907 - Docs Download2496-002 1FAHP35NX8W239204" | ✅ | Quote **6907** |
| 2 `[Pre-Condition]` | Esthetic protection +: term "10 ans", first enabled option → Save | Row shows the product and ⋯; no `PNA-` number; no `permaplate-contract-download` link | Flash "Esthetic protection quote saved successfully"; row = "Esthetic protection Antirouille – Rust+Sound (combo) Cost: CA$80.00$ CA$80.00" with menu Edit · Generate Contract · Delete; `PNA-` text on page = false; no contract download link | ✅ | No contract generated (branch (a)) |
| 3 | ⋯ → Delete → "Yes, cancel the product" | Flash "The product has been cancelled"; row back to "-" with red + | Modal "Cancel a product - Esthetic protection — Are you sure you want to cancel this product: Esthetic protection?"; after "Yes, cancel the product": flash "The product has been cancelled"; row = "Esthetic protection - None Selected -" with its + link (`/quote/6907/permaplate`) | ✅ | Row reads "- None Selected -", not "-": wording only (same as AP-2494 today), no product left |
| 4 `[Verification]` | Reload; check for contract/download links; count "Download all documents"; record quote state | No error; no contract link; no action; state recorded | HTTP 200; every product row (Extended warranty, Esthetic protection, Roadside Protection, Gap Insurance, Creditors insurance) = "- None Selected -"; contract/PDF links in the table = none; "Download all documents" count = 0; status badge = none; "finalized" text = none | ✅ | Q-001 record: no quote state shown |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_002-step4-NoDownloadAllAfterCancel-Q6907_Nov19_pass.png` — "Summary of products" with every row "- None Selected -" and no download button under Subtotal

### AP2496_003 — A new quote with no product at all — the page loads without error and the download action state is recorded — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote for Docs / Download2496-003 / `client.stage.2496003@yopmail.com`; vehicle values → Save | Heading starts `#{id} - Docs Download2496-003` | URL = `/quote/6908/details`; flashes "Client saved", "Vehicle saved"; H1 = "#6908 - Docs Download2496-003 1FAHP35NX8W239204" | ✅ | Quote **6908** |
| 2 | Look at every card for a "Download all documents" control | Every product row "- None Selected -" or "-"; no contract number | Cards: Vehicle, Client, Financing, Sale, Summary of products, Compliance documents sent. All five product rows = "- None Selected -"; no contract number; "Download all documents" present = false | ✅ | — |
| 3 | If the control is present, click it | No error, no 5xx | Not applicable — the control is not shown | ✅ | Nothing to click |
| 4 `[Verification]` | Check page and any download for objective faults | No error page or 5xx; no other quote's documents. Record Q-001 | Page HTTP 200, no error; no file returned. Q-001 record: on a quote with no product the action is **hidden**; no state badge | ✅ | Same outcome as 2026-11-02 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_003-step4-NoProductActionHidden-Q6908_Nov19_pass.png` — product-less quote 6908, no download button

### AP2496_004 — "Download all documents" on a quote with two contracts returns one PDF named with the quote id — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote Docs / Download2496-004 / `client.stage.2496004@yopmail.com`; vehicle; extended warranty; generate its contract | Heading, "Invoice #N ($…) is created", contract number + PDF icon | Quote **6909**; flashes "Client saved", "Vehicle saved", "Warranty saved"; ⋯ menu = Edit → `/quote/6909/warranty/edit` · Generate Contract → `/quote/6909/warranty/generate-contract` · Delete; contract page heading "Extended Warranty Contract"; after submit "Invoice #961 ($1000.00) is created"; row "26df1-854" → `/warranty/854`, PDF icon → `/warranty/854/pdf`; H1 "#6909 - Docs Download2496-004 1FAHP35NX8W239204" | ✅ | Contract **26df1-854** (id 854), invoice **#961** |
| 2 `[Pre-Condition]` | Roadside +: VIN pre-filled, Make Ford, Model Focus, Year 2008 → Continue; first tier, Policy Sale price 250 → Save; then Generate Contract with Stock `STK2496004`, In service date `2008-06-01`, Home phone `514-555-0101` | Row shows "Contract #N" and a download icon | Modal opened with the vehicle form folded behind "Edit" (AP-2524); Edit → Ford / Focus / 2008 → Continue → 5 tiers; first tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", price 250 → Save: flash "The Roadside protection coverage has been saved successfully" plus "Warning: There's already a contract created for the same VIN. Contract #2697, 2698, 2793, 2795, 2797, 2799, 2801, 2803, 2804" (shown 3 times). `GET /quote/6909/road-side-protection-create-contract` = **200**, heading "Road Side protection program"; Home phone pre-filled `5145550101`, typed `514-555-0101`; submit → 302 after 8.4 s → `/quote/6909/details`, flash "The Roadside protection coverage has been saved successfully"; row "Roadside Protection Contract #2805 CA$250.00", link → `/quote/6909/auto-shield-contract/2805`, download icon → `/quote/6909/road-side-protection-contract-download` | ✅ | AutoShield contract **2805** (App Number RHTWQ-2805, OPEN_SUBMITTED). **AP-2518 did not recur.** |
| 3 | Open the warranty PDF, then the roadside download icon; record status, type, page count. Click "Download all documents" and capture the response | Each individual link returns a PDF; action response recorded | Warranty `GET /warranty/854/pdf` = **200** `application/pdf`, `inline; filename=contrat.pdf`, starts `%PDF-`, **3 pages**. Roadside `GET /quote/6909/road-side-protection-contract-download` = **500** `text/html` (French "Erreur" page), twice (07:42Z, 07:43Z). Click on the action: `GET /quote/6909/documents/download` = **500** `text/html`, opened in a new tab, no `Content-Disposition` | ❌ | Roadside row download fails — **suspected new bug** (no filed bug names this address). The same contract's PDF opens from `/quote/6909/auto-shield-contract/2805` → "en" (200 `application/pdf`, `autoShield.pdf`, AutoShield test container) |
| 4 `[Verification]` | Check the response and file | HTTP 200; `application/pdf`; name contains the quote id; one PDF longer than each part | `GET /quote/6909/documents/download` = **500** `text/html; charset=UTF-8`, French "Erreur — Désolé, l'application éprouve des difficultés techniques" page; no file, no file name | ❌ | HTTP 500 matches **AP-2519** (Backlog, High) — link, not refiled. A dealer gets an error page instead of the contract package |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_004-step3-RoadsideDownload500-Q6909_Nov19_fail.png` — the roadside download icon's address shows the French "Erreur" page (HTTP 500)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_004-step4-DownloadAll500-Q6909_Nov19_fail.png` — `/quote/6909/documents/download` shows the French "Erreur" page (HTTP 500)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_004-step3-4-NetworkRequests-6909_Nov19_fail.txt` — method, URL and status of every request above, plus the same roadside download on quotes 6899, 6856 and 6597 (all 500)

### AP2496_005 — The merged PDF holds every page of each individual contract, and each individual download still works — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Reuse AP2496_004's quote if it shows both contracts | Warranty contract number + PDF icon; reuse recorded | Quote **6909 reused**: `GET /quote/6909/details` = 200; rows "Extended warranty 26df1-854" (PDF icon) and "Roadside Protection Contract #2805" | ✅ | Reuse allowed by the case |
| 2 `[Pre-Condition]` | Roadside contract if missing | "Contract #N" + download icon | Already present: Contract #2805 with its download icon | ✅ | Nothing created |
| 3 | Open the warranty PDF and the roadside download; record status, type, page count, page-1 title | Each link HTTP 200 `application/pdf`, ≥ 1 page | Warranty `/warranty/854/pdf` = **200** `application/pdf`, 3 pages, page-1 title "WARRANTY PROGRAM". Roadside `/quote/6909/road-side-protection-contract-download` = **500** `text/html` (07:44:00Z; third try on this quote) | ❌ | The product's own download link — the reference the description names — does not work for roadside. Suspected new bug (not AP-2539, which names the Chubb PDFs) |
| 4 | Click "Download all documents"; record pages and titles | One PDF (5xx = FAIL matching AP-2519) | `GET /quote/6909/documents/download` = **500** `text/html` (07:44:00Z) | ❌ | AP-2519 |
| 5 `[Verification]` | Compare the merged file with the two individual files | Both contracts' pages present; no other client | Not judgeable: no merged file and no roadside file | 🚫 | Blocked by steps 3–4 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_005-step3-RoadsideIndividualDownload500-Q6909_Nov19_fail.png` — roadside individual download, French "Erreur" page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_005-step4-DownloadAll500-Q6909Reused_Nov19_fail.png` — merged download on reused quote 6909, French "Erreur" page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_004-step3-4-NetworkRequests-6909_Nov19_fail.txt` — request lines (07:44:00Z block is this case)

### AP2496_006 — A product cancelled before finalization adds no page to the merged PDF, and the warranty contract is still merged — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote Docs / Download2496-006 / `client.stage.2496006@yopmail.com`; vehicle; warranty; contract | Heading, invoice, contract number + PDF icon | Quote **6910**; "Invoice #962 ($1000.00) is created"; row "26df1-855" → `/warranty/855`, PDF `/warranty/855/pdf`; H1 "#6910 - Docs Download2496-006 1FAHP35NX8W239204" | ✅ | Contract **26df1-855**, invoice **#962** |
| 2 `[Pre-Condition]` | Esthetic protection: 10 ans + first enabled option → Save; ⋯ → Delete → Yes, cancel the product | After Save no `PNA-` and no download link; after cancel flash and row back to "-" | After Save: "Esthetic protection quote saved successfully", row "Antirouille – Rust+Sound (combo) CA$80.00" with Edit · Generate Contract · Delete, `PNA-` = false. Modal "Cancel a product - Esthetic protection"; flash "The product has been cancelled"; row "Esthetic protection - None Selected -" | ✅ | Wording "- None Selected -" as in 002 |
| 3 | Open the warranty PDF; record pages, page-1 title, forbidden words. Click "Download all documents" | Both requests HTTP 200 `application/pdf` | Warranty `/warranty/855/pdf` = **200** `application/pdf`, 3 pages, page-1 title "WARRANTY PROGRAM"; `Permaplate` / `Esthetic protection` / `Protection esthétique` found on no page. "Download all documents" count = 1; click → `GET /quote/6910/documents/download` = **500** `text/html`, new tab with the French "Erreur" page | ❌ | HTTP 500 matches AP-2519 |
| 4 `[Verification]` | Locate the warranty pages in the merged file; search the rest for the words | Warranty pages present; no forbidden word outside them | Not judgeable: no merged file was returned | 🚫 | Blocked by step 3 (AP-2519) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_006-step3-DownloadAllClick500-Q6910_Nov19_fail.png` — the tab opened by the click shows the French "Erreur" page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_006-step3-NetworkRequests-6910_Nov19_fail.txt` — request lines

### AP2496_007 — A warranty contract cancelled by the dealer adds no page to the merged PDF, and the roadside contract is still merged — Step Results (first pass, superseded)

> Superseded by **Re-run after rework — AP2496_007** at the end of this log. Kept unchanged as the record of the first pass.

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote Docs / Download2496-007 / `client.stage.2496007@yopmail.com`; vehicle; warranty; contract. Before any cancel, open the warranty PDF and record page count, page-1 title and the warranty-only markers | PDF 200; page count, page-1 title and at least one marker (`Automation Test Program` or `20m/20000km`) recorded; else BLOCKED "cancelled-warranty fingerprint not available" | Quote **6911**; "Invoice #963 ($1000.00) is created"; row "26df1-856" → `/warranty/856`. `GET /warranty/856/pdf` = **200** `application/pdf`, 3 pages, page-1 title "WARRANTY PROGRAM" (pages 2–3 "GENERAL CONDITIONS OF WARRANTY PROGRAM - CONTRACT"). `Automation Test Program` = **not found**; `20m/20000km` = **not found** (page 1 prints the term as "20 20000 km default 1"); contract number `26df1-856` on page 1 | 🚫 | BLOCKED "cancelled-warranty fingerprint not available: the warranty PDF carries neither marker". Reviewer note (step 5 (a)): the warranty-specific heading is "WARRANTY PROGRAM" / "GENERAL CONDITIONS OF WARRANTY PROGRAM"; the roadside PDF was not obtained, so whether it also carries that heading is not known |
| 2 `[Pre-Condition]` | Cancel the warranty contract (route 1 dealer, route 2 Admin); reopen the quote page and note the action (Q-007) | Route recorded; contract listed on `/admin/warranty/cancelled`; Q-007 recorded | Run for the record. **Route 1 (dealer) exists on Dev:** `/warranty/856` shows "File a claim", **Cancel** (`/warranty/856/cancel`), "Request e-signature". Cancel opens modal "Cancel contract — Please provide a reason for cancellation" with one select (Vehicle not delivered · Warranty refused by the vehicle owner · Warranty refused by the creditor or financial institution · Warranty created in error · Warranty is a test and not valid for sale); chose "Warranty is a test and not valid for sale" → Save → flash "The warranty is cancelled successfully" (07:46:53Z), Cancel button gone. Admin `/admin/warranty/cancelled` lists "Docs Download2496-007 … Ford Focus 2008". Quote page: row "Extended warranty 26df1-856 … Cancelled", **"Download all documents" count = 0** | — | Not judged (case already BLOCKED at step 1). Q-006: dealer cancel works, no free-text field. Q-007 record: while the only contract is cancelled, the action is hidden. After the cancel the PDF prints "CANCELLED" instead of the number (AP-708) |
| 3 `[Pre-Condition]` | Roadside product and contract | — | Not run | 🚫 | Not run: the case is BLOCKED at step 1, so no extra AutoShield contract was created |
| 4 | Roadside download and merged download | — | Not run | 🚫 | Same reason. On every other quote today the merged download returned 500 (AP-2519) and the roadside row download returned 500 |
| 5 `[Verification]` | Fingerprint search in the merged file | — | Not run | 🚫 | Not judgeable without the step-1 fingerprint and a merged file |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step2-OnlyContractCancelledNoAction-Q6911_Nov19_blocked.png` — quote 6911 after the cancel: warranty row "Cancelled", no download button (Q-007 record)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step1-WarrantyFingerprint-856_Nov19_blocked.txt` — warranty PDF fingerprint before and after the cancel (pages, titles, markers not found, "CANCELLED" after)

### AP2496_008 — Opening the download-all address directly for a quote with no contract causes no server error and returns no other quote's documents — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Quote A: reuse AP2496_001's quote | Warranty contract number and the action; id, client, contract recorded | Quote A = **6906 reused**: H1 "#6906 - Docs Download2496-001 …", contract 26df1-853, action `href` `/quote/6906/documents/download` | ✅ | — |
| 2 `[Pre-Condition]` | Quote B: reuse AP2496_003's quote | No product, no contract | Quote B = **6908 reused**: every product row "- None Selected -", action count 0 | ✅ | — |
| 3 | Replace quote A's id with B's in the `href` and open it | Status, page/file, type recorded | `GET /quote/6908/documents/download` = **500** `text/html; charset=UTF-8` (request without following redirects, then the browser address bar: both 500); page H1 "Erreur — Désolé, l'application éprouve des difficultés techniques. Veuillez recommencer une autre fois." | ✅ | Recorded |
| 4 `[Verification]` | Check for objective faults | Not an HTTP 5xx; no page naming quote A's client or contract | HTTP **500**; no file returned; page shows neither "Download2496-001" nor "26df1-853" | ❌ | HTTP 5xx matches **AP-2519** (link, not refiled). Same result as 2026-11-02 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_008-step4-DownloadAllQuoteB6908-500_Nov19_fail.png` — the typed address for quote 6908 shows the French "Erreur" page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_008-step3-4-NetworkRequests-6908_Nov19_fail.txt` — request lines

### AP2496_009 — Requesting the download-all address with another dealership's quote id — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Reuse AP2496_001's quote; record the action's `href` | Contract number + action; `href` recorded | Quote **6906 reused**: `href` = `/quote/6906/documents/download` | ✅ | — |
| 2 `[Pre-Condition]` | Admin `/admin/warranty/all`: open rows of other dealers; record any quote id | Another dealership's quote id, dealer, client; else BLOCKED | Opened 4 other-dealer contracts (read only): `/admin/warranty/842` (Test Dealer 2, Kia Forte 2017), `/admin/warranty/838` (Permaplate test Drive IP, TESLA Model 3 2020), `/admin/warranty/833` (STEVE - TEST PORTAL AVANTAGE, Cadillac Escalade 2017), `/admin/warranty/835` (Test Dealer 2, Honda Civic 2023). None shows a quote link or quote number — only "Dealer: …", the details, and the embedded PDF | 🚫 | BLOCKED "test data not on Dev: no quote id of another dealership". Nothing was changed |
| 3 | Open the `href` with the other quote id | — | Not run | 🚫 | Blocked by step 2 |
| 4 `[Verification]` | Check the response | — | Not run | 🚫 | Blocked by step 2. Every download-all request today returned 500 (AP-2519) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_009-step2-AdminWarranty835NoQuoteId_Nov19_blocked.png` — Admin warranty 835 (Test Dealer 2): no quote id on the page

### AP2496_010 — An archived quote that holds a warranty contract still shows exactly one "Download all documents" action — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote Docs / Download2496-010 / `client.stage.2496010@yopmail.com`; vehicle; warranty; contract | Heading; contract number + PDF icon | Quote **6912**; "Invoice #965 ($1000.00) is created"; row "26df1-857" → `/warranty/857`, PDF `/warranty/857/pdf`; H1 "#6912 - Docs Download2496-010 1FAHP35NX8W239204" | ✅ | Contract **26df1-857**, invoice **#965** |
| 2 `[Pre-Condition]` | Header **Archive** (`/quote/6912/cancel`) and confirm | Listed on `/quotes/archived`; header no longer shows Archive | Modal "Archive quote for Docs Download2496-010 — Are you sure you want to archive the quote for Docs Download2496-010?" → "Yes, archive the quote" → flash "The quote has been archived". `/quotes/archived` row "Ford Focus 2008 … Docs Download2496-010 … 26df1-857 Nov 19, 2026". Header links now: Back, Send compliance documents, Edit, DYR Rates — no Archive | ✅ | — |
| 3 | Open `/quote/6912/details` | No error; contract number still shown | HTTP 200; row "26df1-857" with PDF icon | ✅ | — |
| 4 `[Verification]` | Count "Download all documents"; note position | Exactly one, last row of "Summary of products" under Subtotal | Count = 1; `href` `/quote/6912/documents/download`; row 10 of 10, previous row "Subtotal CA$21,500.00", table heading "Summary of products" | ✅ | Q-009 and Q-005 accepted values hold |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_010-step4-ArchivedQuoteOneAction-Q6912_Nov19_pass.png` — archived quote 6912 with one outlined download button under Subtotal

---

## Blocked / Skipped Test Cases

| TC ID | Status | Reason |
|---|:---:|---|
| AP2496_009 | 🚫 | Test data not on Dev: none of four other-dealer warranty contracts in the Admin portal (842, 838, 833, 835) shows a quote id, and the Admin Esthetic protection pages showed none on 2026-11-02. Someone must supply a quote id of another dealership on Dev |

---

## Linked bugs — effect seen in this run

| Bug | Jira status (read 2026-11-19) | Effect seen per step |
|---|---|---|
| AP-2518 (roadside Generate Contract page HTTP 500) | Done | Did **not** recur: `/quote/6909/road-side-protection-create-contract` = 200 and the submit made contract 2805 (AP2496_004 step 2). No case was blocked by it |
| AP-2519 (download-all HTTP 500) | Backlog, High | Reproduced on every request: quotes 6906 (07:37Z), 6909 (07:42Z, 07:43Z, 07:44Z), 6910 (07:45Z), 6908 (07:47Z, twice), 6913 (08:06Z, twice, re-run). FAIL in AP2496_004 step 4, 005 step 4, 006 step 3, 007 step 4 (re-run), 008 step 4 |
| AP-2512 (Permaplate contract PDF HTTP 500) | Backlog, High | No effect: no case generates a Permaplate contract (saving the product makes none) |
| AP-2539 (GAP / creditor Chubb contract PDF HTTP 500) | Backlog, High | No effect: no case uses a Chubb contract |
| **Suspected new** — roadside download icon on the quote row | not filed | `/quote/{id}/road-side-protection-contract-download` = 500 on quotes 6909, 6899, 6856, 6597, 6913 (AutoShield contracts 2805, 2803, 2793, 2782, 2806). The contract details page's "en" link returns the PDF (200). Hits AP2496_004 step 3, AP2496_005 step 3 and AP2496_007 step 4 (re-run). Searched Jira bugs (summary "roadside" / "road side", text "road-side-protection-contract-download", "contract-download", "download"): no match |

---

## Records created on Dev (left behind — the `cleanup` source is missing)

| Case | Record | Details |
|---|---|---|
| AP2496_001 (reused by 008, 009) | Quote **6906** | Client Docs Download2496-001, `client.stage.2496001@yopmail.com`; warranty contract **26df1-853** (id 853), invoice **#960** |
| AP2496_002 | Quote **6907** | Client Docs Download2496-002, `client.stage.2496002@yopmail.com`; Esthetic protection product saved then cancelled; no contract |
| AP2496_003 (reused by 008) | Quote **6908** | Client Docs Download2496-003, `client.stage.2496003@yopmail.com`; no product |
| AP2496_004 (reused by 005) | Quote **6909** | Client Docs Download2496-004, `client.stage.2496004@yopmail.com` (Home phone saved as `514-555-0101` by the roadside page); warranty contract **26df1-854** (id 854), invoice **#961**; AutoShield roadside contract **2805** (App Number RHTWQ-2805, Stock `STK2496004`, OPEN_SUBMITTED; documents in the AutoShield test container `autoshieldcontarinertest`) |
| AP2496_006 | Quote **6910** | Client Docs Download2496-006, `client.stage.2496006@yopmail.com`; warranty contract **26df1-855** (id 855), invoice **#962**; Esthetic protection product saved then cancelled |
| AP2496_007 (first pass) | Quote **6911** | Client Docs Download2496-007, `client.stage.2496007@yopmail.com`; warranty contract **26df1-856** (id 856), invoice **#963**, **cancelled** by the dealer (reason "Warranty is a test and not valid for sale"), credit memo **#964**, listed on `/admin/warranty/cancelled` |
| AP2496_007 (re-run) | Quote **6913** | Client Docs Download2496-007, `client.stage.2496007.1119@yopmail.com`; warranty contract **26df1-858** (id 858), invoice **#966**, **cancelled** by the dealer (same reason), credit memo **#967**; AutoShield roadside contract **2806** (Stock `STK2496007`; documents in the AutoShield test container `autoshieldcontarinertest`) |
| AP2496_010 | Quote **6912** (archived) | Client Docs Download2496-010, `client.stage.2496010@yopmail.com`; warranty contract **26df1-857** (id 857), invoice **#965**; quote archived |

No mail was sent. Nothing was changed on other dealerships' records (009 only read Admin warranties 842, 838, 833, 835). Nothing showed Dev calling AutoShield production: the roadside contract's document link points at the AutoShield **test** container.

---

## Environment Observations

- Environment: Dev. The browser was signed out at the start; both portals were signed in through their login forms.
- The roadside product modal opened with its vehicle form folded behind "Edit" and Make / Model at "Choose" (AP-2524 behaviour); after Edit → Ford / Focus → Continue the same 5 tiers were listed.
- Saving the roadside product shows the "already a contract created for the same VIN" warning three times in a row (also seen by AP-2518 today).
- Invoice numbers jumped from #963 to #965 between 07:46Z and 07:48Z because the dealer cancel of warranty 26df1-856 created **credit memo #964** (seen on the Admin Cancelled tab in the re-run; the cancel of 26df1-858 likewise created credit memo #967). Corrected 2026-11-19T08:10Z — the first wording blamed another session.
- Knowledge lookup: dealer warranty cancel → AP-917 (Q-006 Answered) — the dealer **Cancel** button is on `/warranty/{id}` and asks only for a reason (select), no free text.

---

## Re-run after rework — AP2496_007 (R3 round 1 F-1, F-5)

**Environment:** Dev · **Time:** 2026-11-19T08:03:08Z → 2026-11-19T08:07:10Z · **Case version:** `AP2496_TestCases_006-010.md` revision 2026-11-19T08:02Z (fingerprint from the real warranty PDF). The browser was signed out; both portals were signed in through their login forms. Quote 6911 was not reused: its warranty was already cancelled, so step 1 (fingerprint before the cancel) could not be taken on it. A new quote was built.

### AP2496_007 — A warranty contract cancelled by the dealer adds no page to the merged PDF, and the roadside contract is still merged — Step Results (re-run)

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Create quote Docs / Download2496-007 / `client.stage.2496007.1119@yopmail.com`; vehicle; warranty via ⋯ → Generate Contract; before any cancel open the warranty PDF and record pages, page-1 title, and pages carrying the contract number and both headings | Heading; contract number + PDF icon; PDF 200; number and headings located | Quote **6913**; flashes "Client saved", "Vehicle saved", "Warranty saved"; ⋯ menu Edit · Generate Contract (`/quote/6913/warranty/generate-contract`, "Extended Warranty Contract") · Delete; "Invoice #966 ($1000.00) is created"; row "26df1-858" → `/warranty/858`, PDF `/warranty/858/pdf`; H1 "#6913 - Docs Download2496-007 1FAHP35NX8W239204". PDF = 200 `application/pdf`, **3 pages**; page 1 title "WARRANTY PROGRAM"; pages 2–3 "GENERAL CONDITIONS OF WARRANTY PROGRAM - CONTRACT"; `26df1-858` on pages 1, 2, 3; `CANCELLED` on none | ✅ | Before-fingerprint available |
| 2 `[Pre-Condition]` | Route 1: `/warranty/858` → Cancel → reason → Save; screenshot the Admin Cancelled row; reopen the PDF for the after-fingerprint; reopen the quote page (Q-007) | Listed on `/admin/warranty/cancelled` (screenshot); `Merchant # NNNN CANCELLED` / `Application # NNNN CANCELLED` recorded; Q-007 recorded | Route 1 used. Modal "Cancel contract — Please provide a reason for cancellation", reason "Warranty is a test and not valid for sale" → Save → flash "The warranty is cancelled successfully" (08:04:18Z); links left: "Request e-signature" only. `/admin/warranty/cancelled` top row: "Docs Download2496-007 · client.stage.2496007.1119@yopmail.com · 26df1-858 20m/20000km · Invoice #966 Paid · Credit Memo #967 Applied to invoice · Cancelled". PDF after cancel: 3 pages, `26df1-858` on no page, page 1 "Merchant # **1014** CANCELLED", pages 2–3 "Application # **1014** CANCELLED". Quote page: Extended warranty row (expanded) "26df1-858 · 20m/20000km · CA$1,000.00 · default 1 · ⊖ Cancelled"; "Download all documents" count = **0** | ✅ | Q-006: dealer cancel works. Q-007 record (not judged): the action is hidden while the only contract is cancelled — same as on quote 6911 |
| 3 `[Pre-Condition]` | Roadside product (Ford / Focus / 2008, first tier, 250) and contract (Stock `STK2496007`, In service 2008-06-01, phone `514-555-0101`) | "Contract #N" + download icon | Save: "The Roadside protection coverage has been saved successfully" (plus the duplicate-VIN warning, now listing up to #2805). `GET /quote/6913/road-side-protection-create-contract` = 200 ("Road Side protection program"); submit → `/quote/6913/details` after 7.0 s; row "Roadside Protection Contract #2806 CA$250.00", link `/quote/6913/auto-shield-contract/2806`, download icon `/quote/6913/road-side-protection-contract-download`; "Download all documents" shown again (`/quote/6913/documents/download`) | ✅ | AutoShield contract **2806**; AP-2518 did not recur |
| 4 | Open the roadside download icon and record pages/title/fingerprint hits; click "Download all documents" | Both requests HTTP 200 `application/pdf` | Roadside `GET /quote/6913/road-side-protection-contract-download` = **500** `text/html` (2 of 2, 08:06:40Z). Click → `GET /quote/6913/documents/download` = **500** `text/html`, new tab with the French "Erreur — Désolé, l'application éprouve des difficultés techniques" page; retry 500 (08:06:45Z) | ❌ | Merge 500 matches **AP-2519**; roadside row download 500 is the same fault as AP2496_004/005 step 3 (Gate C C4, new bug, not filed yet) |
| 5 `[Verification]` | Search the merged file for both fingerprints | (a)–(d) hold; roadside pages present | Not judgeable: no merged file and no roadside file from the row icon | 🚫 | Blocked by step 4. For the reviewer's step 5 (a) note: the roadside contract's PDF taken from its details page ("en" link, 200, 7 pages, page 1 "Road Hazard Protection UNLIMITED Service Contract …") carries **none** of `26df1-858`, `WARRANTY PROGRAM`, `GENERAL CONDITIONS OF WARRANTY PROGRAM - CONTRACT`, `Merchant # 1014 CANCELLED`, `Application # 1014 CANCELLED` or `CANCELLED` — so no heading exception would apply |

**Result: ❌ FAIL** — step 4: the roadside download icon and "Download all documents" both answer HTTP 500, so a dealer cannot obtain the merged package and the case cannot show that the cancelled warranty is left out.

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step2a-DealerCancelModal-W858_Nov19R2_pass.png` — the dealer "Cancel contract" modal on warranty 858 with the reason selected
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step2b-DealerCancelledFlash-W858_Nov19R2_pass.png` — "The warranty is cancelled successfully" on `/warranty/858`
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step2c-QuoteRowCancelledNoAction-Q6913_Nov19R2_pass.png` — quote 6913, Extended warranty row expanded showing "Cancelled"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step2d-AdminCancelledTabRow-W858_Nov19R2_pass.png` — Admin Warranties → Cancelled tab, row 26df1-858 (Docs Download2496-007) outlined (F-5)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step4-RoadsideDownload500-Q6913_Nov19R2_fail.png` — roadside row download address, French "Erreur" page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step4-DownloadAllClick500-Q6913_Nov19R2_fail.png` — tab opened by "Download all documents", French "Erreur" page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-rerun-Fingerprint-NetworkRequests-6913_Nov19R2_fail.txt` — fingerprints before/after the cancel and the request lines (method, URL, status)

**Final counts after the re-run:** 4 PASS (001, 002, 003, 010) · 5 FAIL (004, 005, 006, 007, 008) · 1 BLOCKED (009) · 0 SKIPPED — pass rate 40% (4 of 10).
