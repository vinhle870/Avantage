# Execution Log — AP-2535 Cancelling a quote's Esthetic protection

---

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, stage execute of `stlc-ticket-pipeline`; batch 2026-11-23, Wave 2 slot 4)
**Ticket:** AP-2535 · **Spec ID:** AP2535 · **Run folder:** no-sprint
**Environment:** Dev
**Date:** 2026-11-23
**Base URL:** `https://v2dev.garantieavantageplus.ca`
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800
**Duration:** 2026-11-23T12:58Z → 13:09Z; AP2535_009 steps 4–5 re-run read-only 13:19Z (R3 round 1 F-1)
**Revisions:** 2026-11-23 — after qa-reviewer R3 round 1 (REWORK, 0/1/4): F-1 AP2535_009 steps 4–5 re-run read-only on quote 6933 with a values file and a new step 5 screenshot; F-3 AP2535_006 step 5 wording corrected (the Admin contract page embeds a working PDF). Counts unchanged: 9 PASS / 0 FAIL / 1 BLOCKED, 90%
**Account:** the shared QA accounts from the `env` source, "Dev Environment" section (Dealer portal, dealership 1380 "Test QA staging"; the same account on the Admin portal). Credentials are not reproduced here.
**Test-case files:** `AP2535_TestCases_001-005.md`, `AP2535_TestCases_006-010.md` (10 cases, approved by qa-reviewer R2 round 2, 2026-11-19T04:36:58Z, Gate B rule B3)

| Metric | Value |
|---|:---:|
| Total test cases | 10 |
| Passed | 9 |
| Failed | 0 |
| Blocked | 1 |
| Skipped | 0 |
| **Pass rate** | **90% (9 of 10)** |

**Before execution.** The environment check passed: the Dealer login and `/vehicle/915/details` answered normally (the `env-check` source is missing, so this login and first page load served as the smoke check). No case shipped BLOCKED. The `cleanup` source is missing, so nothing was removed; every record made is listed below.

**Reviewer notes applied.** F-5 (AP2535_004 step 5): the modal was left without "Save" and the way it was left is recorded (Escape). F-6 (AP2535_010 step 5): the UTC time of "Save" was to be recorded; on the paid contract "Cancel" was not offered, so no Save happened and there was no date to compare. R1/R2 notes: the PDF steps were BLOCKED by AP-2512, not failed.

**Execution Context check.** Every fact in the two Execution Context sections held on Dev, with these differences (the sources win; recorded so the next design pass can update them):
- `/quote/new/client?fromVehicleId=915` pre-fills the vehicle step with Delivered at = the run date and Price 20000; each case set Price 25000 and saved, as written.
- The dealer `/invoice` page is the **"Pending payment"** tab, not every invoice. A paid invoice is listed under `/invoice/paid` ("Paid"), and `/invoice/all` ("All") lists both. The Status of a paid invoice reads "Paid Monday, November 23, 2026".
- The Admin "Add payment" button (`/admin/invoice/{id}/create-payment`) opens a **modal** on the invoice page: Amount (pre-filled with the Balance), Type (Cash · Cheque · Credit card), Paid at, Description, Dealer (pre-selected), Document, Save. Escape closes it without saving.
- For AP2535_002 to AP2535_010 the contract form was opened at its address `/quote/{id}/permaplate-create-contract`, which is the exact link of the row's ⋯ → "Generate Contract" item (checked on quote 6925 in AP2535_001). The header "Generate Contract" (`/quote/{id}/checkout`) was never used.
- The invoice Amount on `/invoice` is the tax-inclusive Grand Total ($91.98 = $80.00 + GST $4.00 + QST $7.98); the flash "Invoice #N ($80) is created" shows the pre-tax amount.

### Records this run left on Dev

Every client was created with First name `Esthetic`, the address 200 Rue Test, Montréal, Québec, H2X 1Y4, vehicle 915 (Delivered at 2026-11-23, Price 25000), Esthetic protection product 3 "10 ans" with option 20 "Antirouille – Rust+Sound (combo)" (Cost 80$), Financing company "AutoCapital Canada".

| Record | Quote | Contract | Invoice | State after the run | Made by |
|---|---|---|---|---|---|
| Client Cancel2535-001, `client.stage.2535001@yopmail.com` | **6925** | PNA-0000000035 | 972 ($91.98) | active, Payment pending | AP2535_001 |
| Client Cancel2535-002, `client.stage.2535002@yopmail.com` | **6926** | PNA-0000000036 | 973 ($91.98) | active, Payment pending | AP2535_002 |
| Client Cancel2535-003, `client.stage.2535003@yopmail.com` | **6927** | PNA-0000000037 | 974 ($91.98) | active, Payment pending | AP2535_003 |
| Client Cancel2535-004, `client.stage.2535004@yopmail.com` | **6928** | PNA-0000000038 | 975 ($91.98) | active, Payment pending | AP2535_004 |
| Client Cancel2535-005, `client.stage.2535005@yopmail.com` | **6929** | PNA-0000000039 | 976 ($91.98) | active (never saved), Payment pending | AP2535_005 |
| Client Cancel2535-006, `client.stage.2535006@yopmail.com` | **6930** | PNA-0000000040 (admin id 40) | 977 ($91.98) | **cancelled** "Warranty created in error", Payment pending | AP2535_006 |
| Client Cancel2535-007, `client.stage.2535007@yopmail.com` | **6931** | PNA-0000000041 | 978 ($91.98) | **cancelled** "Warranty refused by the vehicle owner", Payment pending | AP2535_007 |
| Client Cancel2535-008, `client.stage.2535008@yopmail.com` | **6932** | PNA-0000000042 | 979 ($91.98) | **cancelled** "Vehicle not delivered", Payment pending | AP2535_008 |
| Client Cancel2535-009, `client.stage.2535009@yopmail.com` | **6933** | — (product saved, no contract) | — | product only | AP2535_009 |
| Client Cancel2535-010, `client.stage.2535010@yopmail.com` | **6934** | PNA-0000000043 | 980 ($91.98) | active, **Paid** — payment **#256** (Cash, $91.98, paid at 2026-11-23) | AP2535_010 |

No credit memo was created (none appeared on `/invoice/all` after the three cancels). Quote 6911 (AP-2496's record) was opened read-only as the extended-warranty reference; nothing on it was changed. No forbidden contract (PNA-0000000007, -16 to -22, -28) was opened.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2535_001 | The contract number on the quote page is a red link that opens the contract's own page | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_001-step5-ContractPageOpened_Nov23_pass.png` | Red PNA-0000000035 link with external-link icon opens `/quote/6925/permaplate-contract` in the same tab |
| AP2535_002 | The contract page shows its heading, "Cancel", "Details" and the "Quote" and PDF buttons | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_002-step4-ContractPageMatchesA4_Nov23_pass.png` | Every element of image A4 present; "Quote" opens this quote (Q-008 recorded) |
| AP2535_003 | The contract page shows the contract PDF embedded and in a new tab | Medium | 🚫 | 2 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_003-step3-EmbeddedPdfHttp500_Nov23_blocked.png` | Blocked by AP-2512: the PDF answers HTTP 500 in the viewer and in the new tab |
| AP2535_004 | Clicking "Cancel" asks for a reason from the five extended-warranty reasons | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_004-step5-FiveReasonsListed_Nov23_pass.png` | Exactly the five AP-1875 reasons, no admin-only reason; modal left with Escape |
| AP2535_005 | Closing the cancel pop-up without saving leaves the contract active | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_005-step4-RowStillActiveNoCancelled_Nov23_pass.png` | Escape closes the modal; contract still active; a reason is always pre-selected (Q-003) |
| AP2535_006 | Saving a reason cancels the contract and shows a success message | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_006-step4-ReloadCancelledReasonDate_Nov23_pass.png` | Flash shown; reason and date persist after reload; "Cancel" gone |
| AP2535_007 | After a cancel, the quote page marks the contract "Cancelled" like an extended warranty | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_007-step4-QuoteRowCancelledMarker_Nov23_pass.png` | Circled-minus "Cancelled" marker, same markup as the warranty; invoice unchanged (Q-007) |
| AP2535_008 | A second cancel from a stale tab does not reactivate the contract or crash | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_008-step5-StillCancelledOneMarker_Nov23_pass.png` | Stale "Cancel" redirects (302) to the cancelled page; no second save possible |
| AP2535_009 | The contract address on a quote with no contract shows no error and changes nothing | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_009-step5-NoContractAddress404_Nov23_pass.png` | "Page not found" (HTTP 404), no 5xx; quote unchanged with its ⋯ menu |
| AP2535_010 | What the contract page offers for a paid contract is recorded (record-only) | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_010-step5-PaidContractNoCancel_Nov23_pass.png` | Invoice paid in full; the contract page then offers no "Cancel" and no message (Q-001) |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Step-by-Step Results

### AP2535_001 — The Esthetic protection contract number on the quote page is a red link that opens the contract's own page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2535-001) | Quote page shows the new quote; id recorded | URL = /quote/6925/details; heading = "#6925 - Esthetic Cancel2535-001 1FAHP35NX8W239204"; flashes "Client saved", then "Vehicle saved" | ✅ | Quote 6925, vehicle 915 kept, Price 25000 |
| 2 `[Pre-Condition]` | Generate contract via row ⋯ → "Generate Contract", AutoCapital Canada; read the invoice on `/invoice` | Success and invoice messages; invoice not paid | Flash "Esthetic protection quote saved successfully"; ⋯ menu = Edit · Generate Contract · Delete; flash "Esthetic protection contract generated successfully" and "Invoice #972 ($80) is created"; `/invoice` row 972 #PNA-0000000035, $91.98, Status = "Payment pending" | ✅ | Product 3 "10 ans", option 20, Cost 80$; no required field empty |
| 3 `[Verification]` | Inspect the Esthetic protection row | Contract number shown as a link to this quote's contract page, red with an external-link icon | Link text = "PNA-0000000035"; href = /quote/6925/permaplate-contract; colour = rgb(219, 0, 29) (red); icon = fal fa-external-link; no target attribute. Other control on the row: download icon → /quote/6925/permaplate-contract-download (target _blank) | ✅ | Matches image A1 style (red text + external-link icon) |
| 4 | Click the contract number | Browser goes to `/quote/6925/permaplate-contract` | URL = /quote/6925/permaplate-contract; opened in the **same tab** (tab list = 1 tab) | ✅ | Same tab recorded |
| 5 `[Verification]` | Inspect the opened page | Loads without an error page; heading names the Esthetic protection contract | H1 = "Esthetic protection contract"; "Cancel", "Details", "Quote", "Open PDF in new tab" shown. The embedded PDF area shows the French "Erreur" page because `/quote/6925/permaplate-contract-download` answered HTTP 500 (AP-2512) — the page itself loaded | ✅ | Viewer content judged in AP2535_003 (AP-2512); contract left uncancelled |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_001-step3-ContractNumberRedLink_Nov23_pass.png` — quote 6925's "Summary of products": the Esthetic protection row shows the red PNA-0000000035 link with its external-link icon
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_001-step5-ContractPageOpened_Nov23_pass.png` — the contract page opened by the click, heading "Esthetic protection contract"

### AP2535_002 — The Esthetic protection contract page shows its heading, a "Cancel" button, a "Details" tab and the "Quote" and PDF buttons — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2535-002) | Quote id recorded | URL = /quote/6926/details; "Vehicle saved" | ✅ | Quote 6926 |
| 2 `[Pre-Condition]` | Generate contract; read invoice | Contract and invoice made; not paid | "Esthetic protection contract generated successfully"; "Invoice #973 ($80) is created"; contract PNA-0000000036; `/invoice` 973 Status = "Payment pending" | ✅ | — |
| 3 | Open `/quote/6926/permaplate-contract?_locale=en` | Loads without an error page or 5xx | Page loaded; H1 = "Esthetic protection contract" | ✅ | Embedded PDF request 500 (AP-2512) is the viewer, not the page |
| 4 `[Verification]` | Compare the page with image A4 | Heading, red "Cancel" top right, "Details" tab, red "Quote" and "Open PDF in new tab", embedded viewer | H1 = "Esthetic protection contract"; "Cancel" background rgb(219,0,29) at x=1168, y=83 (top right); tab "Details"; "Quote" red → /quote/6926/details; "Open PDF in new tab" red with external-link icon, target _blank → /quote/6926/permaplate-contract-download; `<embed src=/quote/6926/permaplate-contract-download>` below. Elements not in A4: none. Contract number shown on the page = no | ✅ | Viewer shows the AP-2512 error page; content judged in 003 |
| 5 `[Verification]` | Click "Quote", inspect, go back | Record where it leads (Q-008); fail only on an error or another quote | URL = /quote/6926/details; H1 = "#6926 - Esthetic Cancel2535-002 1FAHP35NX8W239204" | ✅ | Q-008: "Quote" opens this quote's details page |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_002-step4-ContractPageMatchesA4_Nov23_pass.png` — contract page of quote 6926: heading, red Cancel at top right, Details tab, Quote and Open PDF in new tab buttons, viewer area
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_002-step5-QuoteButtonOpensThisQuote_Nov23_pass.png` — the page "Quote" opened, headed "#6926 - Esthetic Cancel2535-002"

### AP2535_003 — The Esthetic protection contract page shows the contract PDF embedded and in a new tab — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2535-003) | Quote id recorded | URL = /quote/6927/details | ✅ | Quote 6927 |
| 2 `[Pre-Condition]` | Generate contract; read invoice | Invoice not paid | Contract PNA-0000000037; "Invoice #974 ($80) is created"; Status = "Payment pending" | ✅ | — |
| 3 | Open the contract page; wait for the viewer; record the viewer's request | Viewer shows a PDF; HTTP 500 → BLOCKED by AP-2512 | GET /quote/6927/permaplate-contract-download => 500; the viewer shows the French "Erreur — Désolé, l'application éprouve des difficultés techniques" page | 🚫 | Blocked by AP-2512 (Esthetic protection PDF HTTP 500 on Dev) — must be fixed first |
| 4 | Click "Open PDF in new tab"; record the new tab | New tab shows a PDF; HTTP 500 → BLOCKED by AP-2512 | New tab opened at /quote/6927/permaplate-contract-download; GET => 500; error page shown; tab closed | 🚫 | Blocked by AP-2512 |
| 5 `[Verification]` | Inspect the PDF of steps 3 and 4 (Q-008, record-only) | Record title, contract number, client, page count of each | No PDF was served in either place, so nothing could be recorded for Q-008 | 🚫 | Blocked by AP-2512; Q-008 stays unanswered by the build |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_003-step3-EmbeddedPdfHttp500_Nov23_blocked.png` — the embedded viewer on quote 6927's contract page shows the error page instead of a PDF
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_003-step4-NewTabPdfHttp500_Nov23_blocked.png` — the new tab opened by "Open PDF in new tab" shows the same error page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_003-step3-4-PdfNetwork_Nov23_blocked.txt` — request lines: both PDF requests answered 500 (also 6925's)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_003-step5-NoPdfToInspect_Nov23_blocked.png` — the contract page with no PDF to inspect
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP-2535_Q-008_highlighted.png` — Q-008: the embedded viewer and the "Quote" / "Open PDF in new tab" buttons boxed in red

### AP2535_004 — Clicking "Cancel" on an active Esthetic protection contract asks for a reason from the five extended-warranty reasons — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2535-004) | Quote id recorded | URL = /quote/6928/details | ✅ | Quote 6928 |
| 2 `[Pre-Condition]` | Generate contract; read invoice | Invoice not paid | Contract PNA-0000000038; invoice 975; Status = "Payment pending" | ✅ | — |
| 3 | Click the contract number, then "Cancel" | A modal opens over the contract page | Contract link → /quote/6928/permaplate-contract; "Cancel" (/quote/6928/permaplate-contract/cancel) opened a modal ("modal fade show") over the page; URL unchanged | ✅ | Modal loaded in place |
| 4 `[Verification]` | Compare the modal with image A2 | Title "Cancel contract", label "Please provide a reason for cancellation*", a select, red "Save"; record default, empty choice, closing controls | Title = "Cancel contract"; label = "Please provide a reason for cancellation*" (required class); select default = "Vehicle not delivered"; empty choice = none (5 options only); red button "Save"; close icon = none; second button = none | ✅ | Q-003 recorded: reason always pre-selected; no visible close control |
| 5 `[Verification]` | Open the select and read every option; leave without Save | Exactly the five reasons, none of the four admin-only ones | Options in order: "Vehicle not delivered" · "Warranty refused by the vehicle owner" · "Warranty refused by the creditor or financial institution" · "Warranty created in error" · "Warranty is a test and not valid for sale". Duplicate / Maximum claims reached / Vehicle resold / Contract reimbursed = absent. One Escape press (with the list open) closed the list and the modal; no message; "Cancel" still offered | ✅ | F-5: left with Escape, never Save; contract stays active |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_004-step4-CancelContractModal_Nov23_pass.png` — the "Cancel contract" modal with its label, the select on "Vehicle not delivered" and the red Save
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_004-step5-FiveReasonsListed_Nov23_pass.png` — the open select listing the five reasons

### AP2535_005 — Closing the cancel pop-up without saving leaves the Esthetic protection contract active — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2535-005) | Quote id recorded | URL = /quote/6929/details | ✅ | Quote 6929 |
| 2 `[Pre-Condition]` | Generate contract; read invoice | Invoice not paid | Contract PNA-0000000039; invoice 976; Status = "Payment pending" | ✅ | — |
| 3 | Open the modal, choose "Warranty created in error", try to leave without Save | Record which control closes it (Q-003); judged: no success message and not cancelled | Selected = "Warranty created in error"; close icon = none; second button = none; **Escape** (list closed) closed the modal; alerts = none; URL unchanged | ✅ | Q-003: Escape closes the modal; click outside and reload not needed |
| 4 `[Verification]` | Reload the contract page, then open the quote page | Contract page still offers "Cancel"; quote row has no "Cancelled" marker | Contract page: "Cancel" link present = true. Quote row = "Esthetic protection PNA-0000000039 Antirouille – Rust+Sound (combo) Cost: CA$80.00$ CA$80.00"; "Cancelled" = absent | ✅ | Values file written |
| 5 `[Verification]` | Click "Cancel" again; choose an empty reason if offered | Record the outcome (Q-003); fail only on an error | The select has no empty choice (5 options, "Vehicle not delivered" pre-selected, `required` attribute = false); modal closed with Escape; nothing saved | ✅ | Q-003: a reason is always pre-selected, so "Save without a reason" cannot be tried |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_005-step4-RowStillActiveNoCancelled_Nov23_pass.png` — quote 6929's Esthetic protection row (red box) with the contract number and no "Cancelled" marker
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_005-step4-values.txt` — contract page and quote row values after reload
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_005-step5-ReasonAlwaysPreselected_Nov23_pass.png` — the modal reopened with "Vehicle not delivered" pre-selected and no empty choice

### AP2535_006 — Saving a cancellation reason cancels the Esthetic protection contract and shows a success message — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2535-006) | Quote id recorded | URL = /quote/6930/details | ✅ | Quote 6930 |
| 2 `[Pre-Condition]` | Generate contract; read invoice | Invoice not paid | Contract PNA-0000000040; invoice 977; Status = "Payment pending" | ✅ | — |
| 3 | Cancel with "Warranty created in error" → Save; record UTC time | A success flash; no error | Save at 2026-11-23T13:05:31Z; POST then page 200 at /quote/6930/permaplate-contract; flash = "The Esthetic protection contract is cancelled successfully"; warning banner = "Cancelled - Warranty created in error (Nov 23, 2026)" | ✅ | Q-004: flash shown on the contract page itself |
| 4 `[Verification]` | Reload the contract page | Loads; any value shown matches this cancel | "Cancel" link = absent (only Details, Quote, Open PDF in new tab); banner = "Cancelled - Warranty created in error (Nov 23, 2026)"; reason = matches; date Nov 23, 2026 = matches UTC (13:05Z) and Montréal (08:05 EST) — both the same day; user = not shown | ✅ | Q-006: Cancel removed, banner added. Values file written |
| 5 `[Verification]` | Open the quote page, then Admin `/admin/invoice/977` → footer link `/admin/permaplate-contract/40` | At least one screen shows the cancel; record Q-005 fields | Quote row = "… Cost: CA$80.00$ Cancelled CA$80.00" with circled-minus icon. Admin invoice 977: Status "Payment pending", Balance $91.98. Admin contract 40: heading "Esthetic protection Contract PNA-0000000040", an embedded viewer that renders the Esthetic protection PDF `permaplate-40.pdf` (5 pages; contract PNA-0000000040, owner Esthetic Cancel2535-006) and an Invoices table (977, Payment pending) — no cancel status, reason or date. Q-005: reason shown (dealer contract page); date shown (date only); time of day = not observable; cancelling user = not observable | ✅ | Admin contract page does not show the cancel. Its PDF renders, while the dealer PDF address answers 500 (AP-2512) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_006-step3-CancelSuccessFlash_Nov23_pass.png` — the success flash and the "Cancelled - Warranty created in error (Nov 23, 2026)" banner right after Save
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_006-step4-ReloadCancelledReasonDate_Nov23_pass.png` — after reload: banner with reason and date, no "Cancel" button
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_006-step4-values.txt` — values read after the reload and the Save time
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_006-step5-QuoteRowCancelled_Nov23_pass.png` — quote 6930's Esthetic protection row (red box) with "Cancelled"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_006-step5-AdminContractNoCancelInfo_Nov23_pass.png` — Admin contract PNA-0000000040 page: the embedded PDF permaplate-40.pdf renders (page 1 of 5); no cancel information on the page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_006-step5-values.txt` — what each of the three screens shows

### AP2535_007 — After a cancellation, the quote page marks the Esthetic protection contract "Cancelled" like a cancelled extended warranty — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2535-007) | Quote id recorded | URL = /quote/6931/details | ✅ | Quote 6931 |
| 2 `[Pre-Condition]` | Generate contract; record invoice "before" | Invoice not paid; values recorded | Contract PNA-0000000041; invoice 978; before = $91.98, "Payment pending" | ✅ | — |
| 3 | Click the contract number → Cancel → "Warranty refused by the vehicle owner" → Save | Success message; no error page | Save at 2026-11-23T13:06:38Z; page 200; flash = "The Esthetic protection contract is cancelled successfully"; banner = "Cancelled - Warranty refused by the vehicle owner (Nov 23, 2026)" | ✅ | — |
| 4 `[Verification]` | Inspect the quote row; compare with image A3 | Circled-minus icon with "Cancelled" under the product | Row = "Esthetic protection PNA-0000000041 Antirouille – Rust+Sound (combo) Cost: CA$80.00$ Cancelled CA$80.00"; marker = `fal fa-minus-circle text-danger` icon + "Cancelled" in grey text (icon colour rgb(248,108,107), a light red). Extended-warranty reference on the same build (quote 6911): identical markup and colour. Q-010: contract link kept = yes; PDF icon kept = yes; "Download all documents" = shown before, **hidden after** the cancel | ✅ | Same as the extended warranty on this build. Image A3's icon looks grey; Dev draws both in light red |
| 5 `[Verification]` | Find the invoice row on `/invoice` | Record Status and Amount vs "before", any new row (Q-007) | 978 #PNA-0000000041: $91.98, "Payment pending" — unchanged; no credit memo or other new row on `/invoice/all` | ✅ | Q-007: the cancel does not touch the invoice |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_007-step4-QuoteRowCancelledMarker_Nov23_pass.png` — quote 6931's row (red box) with the circled-minus "Cancelled" marker under the product; no "Download all documents"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_007-step4-values.txt` — row values and the extended-warranty reference markup
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_007-step5-InvoiceAfterCancelQ007_Nov23_pass.png` — the invoice list after the cancel with row 978 still "Payment pending"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_007-step5-values.txt` — invoice before and after
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP-2535_Q-007_highlighted.png` — Q-007: invoice 978's Amount and Status boxed in red after the cancel

### AP2535_008 — A second cancel from a contract page opened before the first cancel does not reactivate the contract or crash — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2535-008) | Quote id recorded | URL = /quote/6932/details | ✅ | Quote 6932 |
| 2 `[Pre-Condition]` | Generate contract; open the contract page in tab A and tab B | Both tabs show "Cancel" | Contract PNA-0000000042; invoice 979 "Payment pending"; tabs A and B at /quote/6932/permaplate-contract?_locale=en, both with "Cancel" | ✅ | — |
| 3 | Tab A: Cancel → "Vehicle not delivered" → Save | Success message; no error | Save at 2026-11-23T13:07:10Z; flash = "The Esthetic protection contract is cancelled successfully"; banner = "Cancelled - Vehicle not delivered (Nov 23, 2026)" | ✅ | — |
| 4 | Tab B (not reloaded): click "Cancel" | Record what happens (Q-006); no error page or 5xx | GET /quote/6932/permaplate-contract/cancel => 302 → /quote/6932/permaplate-contract => 200, drawn **inside the modal**: heading, banner "Cancelled - Vehicle not delivered (Nov 23, 2026)", Quote / Open PDF buttons; no reason select and no Save, so no second cancel could be saved | ✅ | Q-006: refused by redirect, no message. Only 5xx = the embedded PDF (AP-2512) |
| 5 `[Verification]` | Reload the contract page; open the quote page | Still cancelled; one marker; record which reason shows | Contract page: no "Cancel"; banner = "Cancelled - Vehicle not delivered (Nov 23, 2026)" (first cancel). Quote row = "… Cost: CA$80.00$ Cancelled CA$80.00", "Cancelled" count = 1. Tab B closed | ✅ | Values file written |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_008-step4-SecondCancelStaleTab_Nov23_pass.png` — tab B after "Cancel": the modal holds the already-cancelled contract page with its banner, no Save
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_008-step4-StaleTabNetwork_Nov23_pass.txt` — request lines: cancel 302, contract page 200, PDF 500
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_008-step5-StillCancelledOneMarker_Nov23_pass.png` — quote 6932's row (red box) with one "Cancelled" marker
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_008-step5-values.txt` — values after reload

### AP2535_009 — Opening the contract page address for a quote with Esthetic protection but no contract shows no error and changes nothing — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2535-009) | Quote id recorded | URL = /quote/6933/details | ✅ | Quote 6933 |
| 2 `[Pre-Condition]` | Save the product; no contract | "Esthetic protection quote saved successfully" | Flash shown; product 3 "10 ans", option 20, Cost 80$ (CA$80.00) | ✅ | No contract generated |
| 3 `[Verification]` | Inspect the row | Product and cost, no PNA, ⋯ menu Edit · Generate Contract · Delete | Row = "Esthetic protection Antirouille – Rust+Sound (combo) Cost: CA$80.00$ CA$80.00"; PNA = none; contract link = none; ⋯ menu = Edit (/quote/6933/permaplate) · Generate Contract (/quote/6933/permaplate-create-contract) · Delete (/quote/6933/cancel-product/permaplate) | ✅ | Unchanged since AP-2493/AP-2506 |
| 4 | Type `/quote/6933/permaplate-contract?_locale=en` | Record what the page answers | HTTP 404; page "Page non trouvée — Désolé, la page recherchée est introuvable" with "Aller à l'accueil"; no redirect; no "Cancel" | ✅ | The 404 page is in French despite `_locale=en`. Re-run at 13:19:17Z (R3 F-1): same 404 and heading |
| 5 `[Verification]` | Check step 4's answer; reopen the quote page | Not an error page or 5xx; quote unchanged | Re-run read-only at 13:19Z (R3 F-1): step 4 answer = HTTP 404, heading "Page non trouvée" (not 5xx). Quote page reopened at 13:19:27Z, heading "#6933 - Esthetic Cancel2535-009 1FAHP35NX8W239204"; row text = "Esthetic protection Antirouille – Rust+Sound (combo) Cost: CA$80.00$ CA$80.00"; cost = CA$80.00 (same as step 2); ⋯ menu = Edit · Generate Contract · Delete; PNA = none; contract link = none; "Cancelled" = none | ✅ | Values file written; first run at 13:07–13:08Z gave the same reading |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_009-step3-RowMenuNoContract_Nov23_pass.png` — quote 6933's row (red box) with its open ⋯ menu Edit · Generate Contract · Delete
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_009-step4-NoContractNetwork_Nov23_pass.txt` — request line: 404
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_009-step5-NoContractAddress404_Nov23_pass.png` — the "Page non trouvée" page for the typed address
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_009-step5-QuoteUnchanged_Nov23_pass.png` — the quote row afterwards, unchanged, with its ⋯ menu (first run, 13:08Z)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_009-step5-RowReopenedAfter404_Nov23_pass.png` — re-run 13:19Z: the "Summary of products" card alone after the 404, Esthetic protection CA$80.00 with its open ⋯ menu Edit · Generate Contract · Delete, no PNA, no "Cancelled"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_009-step5-values.txt` — step 4 status and heading, and the quote row read after reopening (capture times 13:19:17Z / 13:19:27Z)

### AP2535_010 — What the contract page offers for a paid Esthetic protection contract is recorded (paid rule, record-only) — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2535-010) | Quote id recorded | URL = /quote/6934/details | ✅ | Quote 6934 |
| 2 `[Pre-Condition]` | Generate contract; record invoice values | Invoice not paid | Contract PNA-0000000043; invoice 980; Grand Total $91.98; Balance $91.98; Status "Payment pending" | ✅ | — |
| 3 `[Pre-Condition]` | Admin `/admin/invoice/980` → "Add payment" (full Balance, run date, first method) → Save; read the dealer Status | Balance 0, Status paid | Form: Amount 91.98 (pre-filled) · Type Cash · Paid at 2026-11-23 · Description empty · Dealer "Test QA staging - ID 1380" · no document. Saved 13:08:34Z; flash "The payment is created"; Admin Status = "Paid Monday, November 23, 2026"; payment #256 $-91.98; Balance $0.00. Dealer `/invoice/paid`: 980 Status = "Paid Monday, November 23, 2026" | ✅ | Q-011 answered: a paid contract can be made on Dev. Values file written |
| 4 | Click the contract number; record "Cancel" | Record for Q-001 (not judged); no error | URL = /quote/6934/permaplate-contract; "Cancel" = **not shown** (header list empty); no message; page = "Esthetic protection contract · Details · Quote · Open PDF in new tab". Nothing to click, so no Save and no Save time | ✅ | Q-001: on Dev a paid contract offers no Cancel (Ken Nguyen's reading) |
| 5 `[Verification]` | Reload the contract page; open the quote page | Record active/cancelled; fail only on an error or a wrong reason/date | Contract page: no "Cancel", no banner. Quote row = "Esthetic protection PNA-0000000043 … CA$80.00", no "Cancelled" → **active**; "Download all documents" shown | ✅ | F-6: no Save happened, so no date to compare |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_010-step3-AddPaymentForm_Nov23_pass.png` — the Admin "Add payment" modal filled with 91.98, Cash, 2026-11-23, dealer 1380
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_010-step3-DealerInvoicePaid_Nov23_pass.png` — the dealer "Paid" invoice tab with row 980 boxed: "Paid Monday, November 23, 2026"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_010-step3-values.txt` — payment form values and the invoice after Save
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_010-step5-PaidContractNoCancel_Nov23_pass.png` — the paid contract's page after reload with no "Cancel" button
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_010-step5-QuoteRowActivePaid_Nov23_pass.png` — quote 6934's row (red box), active, no "Cancelled"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_010-step5-values.txt` — values after reload
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP-2535_Q-001_highlighted.png` — Q-001: the place at the top right where "Cancel" sits on an unpaid contract, boxed in red, empty on the paid one

---

## Blocked / Skipped Test Cases

| TC ID | Status | Reason |
|---|:---:|---|
| AP2535_003 | 🚫 | Blocked by AP-2512 (High, open): `/quote/6927/permaplate-contract-download` answers HTTP 500, both in the embedded viewer and in the new tab, so no PDF could be inspected. AP-2512 must be fixed before the PDF part of AC 2 and Q-008 can be checked |

---

## Observations for the open questions

| Question | What the build did on Dev |
|---|---|
| Q-001 (paid rule, Judgement, Open) | A contract whose invoice is paid in full offers **no "Cancel"** and no message (AP2535_010). An unpaid one offers it. This matches Ken Nguyen's 2026-11-03 comment, not the AC field |
| Q-003 (leaving the modal, required reason, Accepted) | No close icon, no second button; **Escape** closes the modal without saving. The select always has a reason pre-selected ("Vehicle not delivered"), so a cancel without a reason is impossible |
| Q-004 (flash, Accepted) | "The Esthetic protection contract is cancelled successfully", shown on the contract page |
| Q-005 (saved fields, Judgement, Open) | Reason and date are shown on the dealer contract page ("Cancelled - <reason> (<date>)"); time of day and the cancelling user are not shown anywhere; the Admin contract page shows no cancel data |
| Q-006 (contract page after a cancel, Accepted) | "Cancel" is removed and a yellow banner "Cancelled - <reason> (<date>)" appears. A stale "Cancel" redirects (302) to that page, drawn inside the modal, with no Save |
| Q-007 (invoice side effects, Judgement, Open) | The invoice keeps its Amount and "Payment pending"; no credit memo is made |
| Q-008 (which PDF, Judgement, Open) | Not observable — AP-2512 HTTP 500. "Quote" opens this quote's details page |
| Q-010 (link, PDF icon, Download all, Accepted) | Contract-number link and PDF icon stay on a cancelled row; "Download all documents" disappears when the only product contract is cancelled |
| Q-011 (paid test data, Judgement, Open) | Obtainable on Dev: Admin "Add payment" for the full Balance turns the invoice to "Paid" |

Knowledge lookup: "extended warranty cancelled marker" → none — accepted; compared with the extended-warranty marker on the same build (quote 6911), which uses the identical markup.

---

## Environment Observations

- The Esthetic protection PDF still answers HTTP 500 on Dev for every new contract tried (6925, 6926, 6927, 6932) — AP-2512 — at the dealer address `/quote/{id}/permaplate-contract-download`. The Admin contract page `/admin/permaplate-contract/40` does render the same contract's PDF (`permaplate-40.pdf`, 5 pages). The contract page embeds it, so every contract page shows the French "Erreur" page in its viewer area; the page around it works.
- The session language is shared between the Dealer and Admin portals: `?_locale=fr` on the Admin portal switched the Dealer portal to French too. The session was set back to English (the language found at the start) before the browser was closed.
- The 404 page for a missing contract is French even with `?_locale=en`.
- No slowness; each contract generation took about 2 seconds.
