# Execution Log — AP-2504 Generate contract for a quote's GAP/Creditor Insurance product

---

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, batch 2026-11-23 Wave 2 slot 3, `AP-2504 --from execute --until correct-cases`)
**Environment:** Dev
**Date:** 2026-11-23
**Base URL:** the dealer portal URL of the `env` source's "Dev Environment" section (v2dev)
**Login:** the shared dealer account of dealer 1380 from that section, typed only into the login form. Signed in as "Test QA staging". Credentials are not reproduced here.
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800
**Duration:** 2026-11-23T12:34:23Z → 2026-11-23T12:42:05Z
**Test cases:** `qa-artifacts/3-test-cases/AP2504_TestCases_001-005.md`, `AP2504_TestCases_006-010.md`, `AP2504_TestCases_011-011.md` (re-designed 2026-11-19, Gate B rule B3 by reviewer R2 round 3, 2026-11-19T04:51:28Z — proposals 1 – 10 of the review findings not promoted)
**env-check source:** missing in the knowledge registry. The login and every page used here answered normally.
**Earlier logs (kept):** `execution-log_AP-2504_2026-11-03.md`
**Rework (R3 round 1 REWORK 0/2/4, 2026-11-23T12:52:03Z) applied 2026-11-23T12:56Z:** F-1 heading checks parked as BLOCKED by Q-015 (two-way conflict AP-2504 AC 2 vs AP-2544 / AP-2550; C1 rejected); F-2 AP2504_007 step 4 re-checked read-only on Dev at 2026-11-23T12:54:32Z (Work phone 5145550277 confirmed, values file + new screenshot); F-3 AP-2538 wording; F-4 step 3 note. Counts unchanged: 7 / 3 / 1

| Metric | Value |
|---|:---:|
| Total test cases | 11 |
| Passed | 7 |
| Failed | 3 |
| Blocked | 1 |
| Skipped | 0 |
| **Pass rate** | **63.6% (7 of 11)** |

**Headline.** Every functional point works: the GAP and creditor row actions open their own pages in the same tab, pre-fill is correct, the vehicle is read-only except the VIN, the owner and co-owner are editable, a valid submit creates the Chubb contract and lands on the quote details with the client updated, an emptied last name is refused inside the owner card, and a second GAP contract cannot be made. **Three cases fail on the page layout**: since the 2026-11-03 run, both contract pages moved "Financing information" from the left column into the right column, the owner card is headed "Owner identification" (AP-2504 AC 2 and AP-2545 both say "Owner information"), and the financing detail opens with an unlabelled chevron ("Financing details"), not "More" (AP-2546). The headings "Vehicle identification" and "Program Summary" are AP-2504 AC 2's own words, but AP-2544 / AP-2550 name them "Vehicle information" / "Product summary": a two-way conflict, so those two checks are BLOCKED by Q-015 (R3 round 1 F-1), not failed. No existing bug covers the failing points — suspected new bug, nothing filed (draft batch, no Jira writes).

**Known bugs re-checked:**
- **AP-2539 (High, Backlog) — still reproduces.** GAP PDF `/quote/6922/gap/insurance/contract-pdf` and creditor PDF `/quote/6924/chubb/insurance/contract-pdf` both return HTTP 500 (text/html error page "Désolé, l'application éprouve des difficultés techniques."). Record-and-accept in 007 / 011 step 5 — does not fail those steps.
- **AP-2538 (Medium, Backlog) — raw-code half no longer reproduces; French-label half not re-checked.** On the English GAP page of quote 6920 (006 step 5) the revealed financing detail shows "Payment frequency: Monthly" and "Financing type: Financing" (no `FREQUENCY_MONTHLY` / `TYPE_FINANCING`). The bug's second half (five labels staying in English on the French page) was not run.
- **AP-2540 (Low, Backlog) — still reproduces.** Typing the GAP address on quote 6922, which has a GAP contract, redirects to `/quote/6922/details` with the red flash "Creditor insurance already created" (009 step 3, record-and-accept).
- **AP-2541 (Low, Backlog) — still reproduces.** Co-applicant saved with date of birth 1987-03-20; the quote page shows "Thursday, March 19, 1987" (004 step 2, not judged). The GAP page's co-owner date of birth input holds 1987-03-20 (correct).

**Q-014 record (header link).** The quote page header "Generate Contract" link points to `/quote/{id}/checkout` (6920 and 6924). Not clicked, not judged. The per-row "Generate Contract" actions are still offered on both rows, so the withdrawn-route rule did not apply anywhere.

**Production-endpoint check.** Only Dev pages and the freshchat chat widget (`*.freshchat.com`, `src.fwusercontent.com`) were requested by the browser. The Chubb call is made server-side and cannot be observed from the browser; nothing suggested a production insurer endpoint (contract numbers continue the Dev series: AVPG000080 → AVPG000087, AVP000171 → AVP000194).

**Test data created on Dev (left behind — the `cleanup` source is missing):**

| Quote | Client (email) | Used by | Products / records |
|---|---|---|---|
| 6920 (quote A) | Contract Owner2504-001-1123 (`client.stage.2504001.1123@yopmail.com`) | 001, 003, 005, 006 | Financing (AutoCapital Canada, 25,000 / 0 / Monthly / 60 / 6.99), GAP quote CA$3,094.00 — no contract |
| 6921 (quote B) | Contract Owner2504-004-1123 (`client.stage.2504004.1123@yopmail.com`) | 004 | Financing, co-applicant Coowner Coapp2504 (DOB 1987-03-20), GAP quote CA$3,094.00 — no contract |
| 6922 (quote C) | Contract Owner2504-007-1123 (`client.stage.2504007.1123@yopmail.com`) | 007, 009 | Financing, GAP quote CA$3,094.00, **GAP contract AVPG000087** (real Chubb contract); client Work phone now 5145550277 |
| 6923 (quote D) | Contract Owner2504-008-1123 (`client.stage.2504008.1123@yopmail.com`) | 008 | Financing, GAP quote CA$3,094.00 — no contract (the emptied last name was refused) |
| 6924 (quote E) | Contract Owner2504-010-1123 (`client.stage.2504010.1123@yopmail.com`) | 010, 011 | Financing, creditor quote CA$18.58/m (PM30, Decreasing 60, Borrower), **creditor contract AVP000194** (real Chubb contract) |

No invoice was created by either contract (the newest invoice on `/invoice` is still 971, made by AP-2428). Vehicle 915 was used only as the source of each quote; its VIN was typed into once on the GAP page (005 step 4, `X` appended and removed, never submitted) and still reads `1FAHP35NX8W239204` after the run. No record of another ticket and none of the 2026-11-03 AP-2504 quotes (6562–6566) was touched. Quote 6920 was reused by 003, 005 and 006 because its Gap Insurance row showed no contract number; quote 6922 by 009 because 007 recorded AVPG000087 on the row and on `/gap-insurance-contracts`; quote 6924 by 011 because its creditor quote was saved today and had no contract.

---

## Results Overview

| TC ID | Title | Priority | Result | Steps run | Failed step | Main evidence | Note |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2504_001 | GAP row "Generate Contract" opens the GAP page in the same tab | High | ✅ PASS | 5 | — | `AP2504_001-step3-GapRowOpensPage-Nov23_pass.png` | Same tab (1 tab before and after), `/quote/6920/insurance/create-contract/gap`, no open modal |
| AP2504_002 | Extended Warranty row "Generate Contract" opens the GAP page | High | 🚫 BLOCKED | 0 | — | — | Q-001 (Blocking, unanswered — comments 19460, 19533). Not run |
| AP2504_003 | GAP page: vehicle, owner, financing left; Product summary + button right | Medium | ❌ FAIL | 4 | 3 (step 4 BLOCKED Q-015) | `AP2504_003-step3-FinancingCardInRightColumn-Nov23_fail.png` | "Financing information" in the right column; owner card "Owner identification". Vehicle and summary headings BLOCKED by Q-015. Suspected new bug |
| AP2504_004 | Co-owner card added, pre-filled and editable | High | ✅ PASS | 5 | — | `AP2504_004-step5-CoOwnerPrefilledEditable-Nov23_pass.png` | Inline inputs; `CoownerEdited2504` accepted; DOB 1987-03-20 |
| AP2504_005 | Vehicle and owner pre-filled; vehicle read-only except VIN; owner editable | High | ✅ PASS | 5 | — | `AP2504_005-step3-VehicleDetailsReadOnlyVinInput-Nov23_pass.png` | Vehicle values are plain text; VIN is the only input |
| AP2504_006 | Financing collapsed summary opening with "More", values correct and locked | High | ❌ FAIL | 5 | 3 | `AP2504_006-step3-FinancingToggleNotLabelledMore-Nov23_fail.png` | No "More" control — an unlabelled chevron (accessible name "Financing details"). Values correct and read-only; AP-2538: "the raw-code half no longer reproduces; the French-label half was not re-checked" |
| AP2504_007 | Submit creates the GAP contract, lands on details, client updated | High | ✅ PASS | 5 | — | `AP2504_007-step4-ClientPhonesFull-Nov23_pass.png` + `AP2504_007-step4-values.txt` | AVPG000087; Work phone 5145550277 saved to the client; PDF HTTP 500 (AP-2539, recorded) |
| AP2504_008 | Emptied owner last name → error in owner card, no contract | Medium | ✅ PASS | 4 | — | `AP2504_008-step3-LastNameErrorInOwnerCard-Nov23_pass.png` | Stayed on the GAP address; "This value should not be blank." + count badge "1" in "Owner identification" only; no redirect to `/checkout` |
| AP2504_009 | Quote with a GAP contract: no error page, no second contract | Medium | ✅ PASS | 4 | — | `AP2504_009-step4-SingleGapContract-Nov23_pass.png` | Row shows AVPG000087 with no "⋯"; address redirects with "Creditor insurance already created" (AP-2540) |
| AP2504_010 | Creditor row "Generate Contract" opens the creditor page with standard cards | High | ❌ FAIL | 4 | 4 | `AP2504_010-step4-CreditorPageFinancingRightColumn-Nov23_fail.png` | Same tab, correct address; financing card in the right column, no "More", "Owner identification" FAIL; vehicle and summary headings BLOCKED by Q-015. Suspected new bug |
| AP2504_011 | Submit creates the creditor contract and lands on details | High | ✅ PASS | 5 | — | `AP2504_011-step3-LandsOnDetailsCreditorContract-Nov23_pass.png` | AVP000194; PDF HTTP 500 (AP-2539, recorded) |

---

## Step Results

### AP2504_001 — Clicking "Generate Contract" on the GAP insurance row opens the GAP contract page in the same tab, not a pop-up

| Step | Action | Expected | Actual | Result | Note |
|---|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Sign in, build quote A, save the financing | Quote page with the financing | Quote **6920**, heading "#6920 - Contract Owner2504-001-1123 1FAHP35NX8W239204"; flash "Financing saved"; financing company **AutoCapital Canada** (first listed) | ✅ | |
| 2 `[Pre-Condition]` | Save the GAP quote as a page | Flash; premium and "⋯", no contract number | Flash "GAP insurance quote saved successfully"; Gap Insurance row CA$3,094.00 with a "⋯" menu (Edit · Generate Contract · Delete) | ✅ | |
| 3 | Record the header link; count tabs; row "⋯" → "Generate Contract" | Same tab to `/quote/6920/insurance/create-contract/gap`, no error | Header link `/quote/6920/checkout` (Q-014, not clicked). Tabs before: 1, after: 1. Landed on `/quote/6920/insurance/create-contract/gap`, H1 "GAP insurance", HTTP 200 | ✅ | |
| 4 | Back to details; type the GAP address | Same page loads directly | `/quote/6920/details` then the typed address loaded the same GAP page (HTTP 200), no redirect | ✅ | |
| 5 `[Verification]` | Inspect the page | Exact address; full page, no modal; "Summary of products" not visible; "Generate Contract" button | Address exact; no visible modal (only the hidden shared `#myModal` shell, not shown); "Summary of products" absent; button "Generate Contract" present. Q-002 record: heading "GAP insurance"; the page has no start/end date or total lines like the Esthetic page | ✅ | |

Evidence: `AP2504_001-step3-GapRowOpensPage-Nov23_pass.png`, `AP2504_001-step4-TypedGapAddress-Nov23_pass.png`

### AP2504_002 — "Generate Contract" chosen from the Extended Warranty row opens the GAP contract page

BLOCKED at design time on **Q-001** (Blocking, Open — which row's action AC 1 means; asked in comments 19460 and 19533, unanswered). Not run. No quote was built for it.

### AP2504_003 — The GAP contract page shows vehicle, owner and financing cards on the left and Product summary with the button on the right

| Step | Action | Expected | Actual | Result | Note |
|---|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Use quote A if it has no GAP contract | Quote with financing and GAP quote, no contract, no co-applicant | Quote 6920 reused (Gap Insurance row: no contract number) | ✅ | |
| 2 | Row "⋯" → "Generate Contract" | GAP page loads | `/quote/6920/insurance/create-contract/gap`, HTTP 200 (row action offered) | ✅ | |
| 3 `[Verification]` | Inspect the left column at 1280 × 800 | Top to bottom: "Vehicle information", "Owner information" directly below, "Financing information" (summary, detail hidden) | Left column (x = 108): H4 **"Vehicle identification"** (y 158, collapsed summary "Ford · Focus · 2008 · 1FAHP35NX8W239204 · CA$20,000.00"), H4 **"Owner identification"** (y 323, inline inputs). **No "Financing information" in the left column** — it is the first card of the **right column** (x = 808, y 158), above "Program Summary". No "Co-owner information" card (Q-004 record) and no other card | ❌ | Point by point (R3 round 1): financing card in the right column → FAIL (AP-2504 AC 2 "“Financing information” in a left column"; no Story gives another column; on 2026-11-03 it was in the left column, y 1121). "Owner identification" → FAIL (AP-2504 AC 2 and AP-2545 both say "Owner information"). "Vehicle identification" → **BLOCKED by Q-015**: it is AP-2504 AC 2's own word, while AP-2544 names the card "Vehicle information" — a two-way conflict, recorded word for word, not judged |
| 4 `[Verification]` | Inspect the right column | Card "Product summary" (any letter case) and the "Generate Contract" button beside the left column | Right column (x = 800): "Financing information" (y 158), H3 **"Program Summary"** (y 344), button "Generate Contract" (y ≈ 645), beside the left column. Q-003 record: Form: AVPG · Rate table: TGGAP · Language: English · Tax exempt: No · table Gap / BORROWER / 60 / 3,094.00$ / Tax 463.33$ / 3,557.33$. Left without submitting | 🚫 | **BLOCKED by Q-015** (R3 round 1 F-1; C1 rejected): "Program Summary" is AP-2504 AC 2's wording; AP-2550 / AP-2544 say "Product summary" / "Product Summary" — two-way conflict, heading recorded word for word. The button and the side-by-side placement PASS |

Evidence: `AP2504_003-step3-FinancingCardInRightColumn-Nov23_fail.png` (full page, quote 6920), `AP2504_PageAndPdfResponses-Nov23_network.txt` (address and status)
**Suspected new bug (not filed — draft batch; Gate C applied at s5 after R3 round 2):** "GAP and creditor contract pages show “Financing information” in the right column, open its detail with an unlabelled arrow instead of “More”, and head the owner card “Owner identification”" — Medium suggested. Also seen in 006 step 3 and 010 step 4. The vehicle and summary headings are left out (Q-015).

### AP2504_004 — With a co-applicant on the quote, the GAP contract page adds an editable, pre-filled "Co-owner information" card on the left

| Step | Action | Expected | Actual | Result | Note |
|---|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote B with the financing | "Co-applicant: No applicant" | Quote **6921**; flash "Financing saved"; Co-applicant "No applicant" | ✅ | |
| 2 `[Pre-Condition]` | "Add co-applicant" → values → Save | Flash; block shows the co-applicant | Modal on the details page; flash "Co-applicant saved"; block "Coowner Coapp2504 Date Of Birth : Thursday, March 19, 1987 — 200 Rue Test Montréal Québec H2X 1Y4" | ✅ | One day early = known AP-2541, not judged here |
| 3 `[Pre-Condition]` | Save the GAP quote | Flash; "⋯" | Flash "GAP insurance quote saved successfully"; CA$3,094.00 with "⋯" | ✅ | |
| 4 | Row → "Generate Contract"; change the co-owner First name | Page loads; First name accepts `Edited2504` | `/quote/6921/insurance/create-contract/gap` (HTTP 200). The co-owner fields are **inline inputs** (no card control); First name now `CoownerEdited2504` | ✅ | Not saved |
| 5 `[Verification]` | Inspect the left column | "Co-owner information" in the left column, pre-filled | H4 "Co-owner information" at x = 108, y 1249 (left column, below "Owner identification"). Fields: First name `CoownerEdited2504` (edited), Last name `Coapp2504`, Date of birth `1987-03-20`, Address `200 Rue Test`, Address 2 empty (none entered), City `Montréal`, Province Québec, Postal code `H2X 1Y4`, Phone `5145550203` — all enabled inputs. Left without saving | ✅ | |

Evidence: `AP2504_004-step5-CoOwnerPrefilledEditable-Nov23_pass.png`

### AP2504_005 — The GAP contract page pre-fills the quote's vehicle and owner, locks every vehicle value except the VIN, and lets the owner be edited

| Step | Action | Expected | Actual | Result | Note |
|---|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Use quote A | Quote with GAP quote, no contract | Quote 6920 reused (no contract number), client `Owner2504-001-1123` | ✅ | |
| 2 | Row → "Generate Contract"; open the vehicle card's detail control | Page loads; every vehicle value visible | Page loaded (HTTP 200). The vehicle card is collapsed; its control is a chevron with accessible name **"Vehicle details"** — clicking it revealed the values | ✅ | |
| 3 `[Verification]` | Read the vehicle card | VIN and values match vehicle 915 | VIN `1FAHP35NX8W239204`, Make Ford, Model Focus, Year 2008, Kilometers 5000. Also: Delivery date 2026-11-23, Cylinders 4, Engine size 2, Engine size unit (empty), Fuel type GASOLINE, Designation Commercial, Purchase price 20000, Transmission Manual, Condition new, Turbo engine No, 4x4 No, All Wheel Drive No | ✅ | Card heading is "Vehicle identification" — judged in 003 |
| 4 | Try to change each non-VIN value; append `X` to the VIN and remove it | Only the VIN accepts a change | Every non-VIN value is plain text (`<dd>`): clicking Kilometers and typing `9` left "5000". The VIN is the only input: it showed `1FAHP35NX8W239204X`, and after Backspace exactly `1FAHP35NX8W239204`. No "In service date" input shown | ✅ | Never submitted |
| 5 `[Verification]` | Read the owner card | Pre-filled; every field an enabled input | First name `Contract`, Last name `Owner2504-001-1123`, Company empty, Distributor name empty, Address `200 Rue Test`, Address 2 empty, City `Montréal`, Province Québec, Postal code `H2X 1Y4`, Email `client.stage.2504001.1123@yopmail.com`, Home phone `5145550201`, Work phone `5145550202`, Indian status certificate empty, Drivers license empty, Date of birth `1985-06-15`. All are enabled inputs / select (not readonly, not disabled). Left without submitting | ✅ | |

Evidence: `AP2504_005-step3-VehicleDetailsReadOnlyVinInput-Nov23_pass.png`

### AP2504_006 — The GAP contract page shows the quote's financing as a collapsed summary that opens with "More", with every value correct and locked

| Step | Action | Expected | Actual | Result | Note |
|---|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Use quote A | Quote with financing and GAP quote, no contract | Quote 6920 reused; company AutoCapital Canada | ✅ | |
| 2 | Row → "Generate Contract" | Page loads | HTTP 200 | ✅ | |
| 3 `[Verification]` | Read the financing card before clicking | Summary with detail hidden; a control labelled **"More"**; summary values match | Summary, word for word: "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly" — values match. Detail hidden. **No control labelled "More"**: the only control is a chevron icon with no visible text (accessible name "Financing details") | ❌ | AP-2546: "**WHEN** the dealer click on “More” **THEN** the content is revealed". The card is also in the right column (see 003) |
| 4 | Click the control; try to change each field | Detail revealed; no field accepts a change | Clicking the chevron revealed the detail. Every value is plain text (no input in the card); clicking Net amount and typing `9` left "CA$25,000.00" | ✅ | |
| 5 `[Verification]` | Read every revealed field | Values match; no internal code | Financing company AutoCapital Canada · Creditor address "200-11, Church Street Toronto Ontario M5E 1W1" · Net amount financed including RDPRM CA$25,000.00 · **Payment frequency Monthly** · Payment per period CA$494.91 · Due type No · **Financing type Financing** · Loan term 60 months · Residual value CA$0.00 · Interest rate 6.9900%. Q-005 fields recorded. Left without submitting | ✅ | AP-2538 raw-code half no longer reproduces (French-label half not re-checked) |

Evidence: `AP2504_006-step3-FinancingToggleNotLabelledMore-Nov23_fail.png` (collapsed card, right column), `AP2504_006-step5-FinancingDetailsValuesNoRawCodes-Nov23_pass.png` (revealed detail)

### AP2504_007 — Clicking "Generate Contract" on the GAP page creates the GAP contract, lands on the quote details and updates the quote's client

| Step | Action | Expected | Actual | Result | Note |
|---|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote C with financing and GAP quote (today) | "⋯", no contract | Quote **6922**; GAP premium CA$3,094.00; "⋯" offered | ✅ | |
| 2 | Row → "Generate Contract"; Work phone → `5145550277`; fill empty required fields | Page loads; Work phone shows the new value | Page loaded (HTTP 200); Work phone `5145550277`; no required field was empty, nothing else filled | ✅ | |
| 3 | Click "Generate Contract", wait | Lands on `/quote/6922/details`, no error | Landed on `/quote/6922/details` (~7 s). Flash (Q-008): "Chubb insurance contract created successfully". No error banner | ✅ | |
| 4 `[Verification]` | Row, `/gap-insurance-contracts`, `/quote/6922/client` | Contract exists; client Work phone `5145550277` | Gap Insurance row shows **AVPG000087** (no "⋯"); `/gap-insurance-contracts` lists AVPG000087 for "Contract Owner2504-007-1123". `/quote/6922/client`: Work phone `5145550277` (Home phone unchanged `5145550201`) | ✅ | Re-checked read-only 2026-11-23T12:54:32Z (R3 F-2): Tel work `5145550277`, Tel home `5145550201`, both visible in the new full-page screenshot; values in `AP2504_007-step4-values.txt`. No submit, no new quote or contract |
| 5 `[Verification]` | Invoice and PDF | Record-and-accept | No invoice (newest on `/invoice` still 971, AP-2428). PDF `/quote/6922/gap/insurance/contract-pdf` → **HTTP 500**, text/html error page | ✅ | AP-2539 still open — recorded for Gate C |

Evidence: `AP2504_007-step3-LandsOnDetailsContractCreated-Nov23_pass.png`, `AP2504_007-step4-ClientPhonesFull-Nov23_pass.png` (replaces `AP2504_007-step4-ClientWorkPhoneUpdated-Nov23_pass.png`, which stops above the phone fields), `AP2504_007-step4-values.txt`, `AP2504_007-step5-GapPdfHttp500Recorded-Nov23_pass.png`

### AP2504_008 — Submitting the GAP page with the owner's last name emptied shows the error in the owner card and creates no contract

| Step | Action | Expected | Actual | Result | Note |
|---|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote D | "⋯" offered | Quote **6923**; GAP premium CA$3,094.00 with "⋯" | ✅ | |
| 2 | Row → "Generate Contract"; clear Last name | Page loads; field empty | Page loaded (HTTP 200); Last name editable and now empty | ✅ | |
| 3 | Click "Generate Contract", wait | Stays on the GAP address; error inside the owner card with an error count; no other card errors | Stayed on `/quote/6923/insurance/create-contract/gap`. In "Owner identification" only: count badge **"1"** and, at Last name, "ERROR This value should not be blank." No error in any other card. No redirect to `/quote/6923/details` or `/quote/6923/checkout` | ✅ | Q-007 record: message unchanged from 2026-11-03 |
| 4 `[Verification]` | `/quote/6923/details` | No GAP contract; client name | Gap Insurance row still CA$3,094.00 with "⋯" and "Generate Contract", no contract number; heading "Contract Owner2504-008-1123" (unchanged) | ✅ | |

Evidence: `AP2504_008-step3-LastNameErrorInOwnerCard-Nov23_pass.png`, `AP2504_008-step4-NoContractClientUnchanged-Nov23_pass.png`

### AP2504_009 — On a quote whose GAP contract already exists, the GAP row and the GAP page address do not end on an error page or a second contract

| Step | Action | Expected | Actual | Result | Note |
|---|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Use quote C (007 recorded a contract) | Contract exists | Quote 6922, AVPG000087 | ✅ | |
| 2 `[Verification]` | Inspect the Gap Insurance row | Record-and-accept (Q-010) | "Gap Insurance AVPG000087 CA$3,094.00" — contract number links to `/quote/6922/gap/insurance`, PDF link `/quote/6922/gap/insurance/contract-pdf`; no "⋯" dropdown, no "Generate Contract" | ✅ | |
| 3 | Type `/quote/6922/insurance/create-contract/gap` | No error page; record landing and flash | Redirected to `/quote/6922/details` with a red (alert-danger) flash "Creditor insurance already created". No form shown | ✅ | Wording = known AP-2540 |
| 4 `[Verification]` | Details again, then `/gap-insurance-contracts` | Same single contract | Row still AVPG000087; the list has one row for "Contract Owner2504-007-1123" (AVPG000087) | ✅ | |

Evidence: `AP2504_009-step2-GapRowNoGenerateAction-Nov23_pass.png`, `AP2504_009-step3-RedirectFlashCreditorAlreadyCreated-Nov23_pass.png`, `AP2504_009-step4-SingleGapContract-Nov23_pass.png`

### AP2504_010 — Clicking "Generate Contract" on the creditors insurance row opens the creditor contract page in the same tab with the standard cards

| Step | Action | Expected | Actual | Result | Note |
|---|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote E with the financing | Financing shown | Quote **6924**; flash "Financing saved" | ✅ | |
| 2 `[Pre-Condition]` | Save the creditor quote as a page | Flash; premium and "⋯" | Flash "Chubb insurance quote saved successfully"; "Creditors insurance CA$18.58 /m" with "⋯" | ✅ | |
| 3 | Record header link; count tabs; row → "Generate Contract" | Same tab to `/quote/6924/insurance/create-contract` | Header link `/quote/6924/checkout` (Q-014). Tabs 1 → 1. Landed on `/quote/6924/insurance/create-contract` (HTTP 200), H1 "Creditor Insurance" | ✅ | |
| 4 `[Verification]` | Inspect the page | Exact address; full page; left "Vehicle information" over "Owner information", then "Financing information" with "More"; right "Product summary" + button | Address exact (no `/gap`); no visible modal; "Summary of products" absent. Left (x = 108): **"Vehicle identification"**, **"Owner identification"** only. Right (x = 799): **"Financing information"** (summary "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly", unlabelled chevron "Financing details", no "More"), **"Program Summary"**, button "Generate Contract". Q-003 record: Form GC6201MQ · Rate table PM30 · English · Tax exempt No · Life Decreasing BORROWER 60 · 18.58$ + 1.67$ = 20.25$ · Equivalent Single Premium 891.31$ · Commission (30%) 267.39$. Left without submitting | ❌ | FAIL on: financing card in the right column, no "More", "Owner identification". "Vehicle identification" and "Program Summary" → BLOCKED by Q-015 (not judged). Address, same tab and no modal PASS |

Evidence: `AP2504_010-step4-CreditorPageFinancingRightColumn-Nov23_fail.png`, `AP2504_PageAndPdfResponses-Nov23_network.txt`

### AP2504_011 — Clicking "Generate Contract" on the creditor contract page creates the creditor contract and lands on the quote details

| Step | Action | Expected | Actual | Result | Note |
|---|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Use quote E (no contract, creditor quote today) | Creditor quote, no contract | Quote 6924 reused; premium CA$18.58/m | ✅ | |
| 2 | Row → "Generate Contract"; fill empty required fields | Page loads in the same tab | Reached through the row action in 010 (same tab, HTTP 200); no required field empty | ✅ | |
| 3 | Click "Generate Contract", wait | Lands on `/quote/6924/details`, no error | Landed on `/quote/6924/details`; flash "Chubb insurance contract created successfully" | ✅ | |
| 4 `[Verification]` | Row; `/creditor-insurance-contracts` | Contract exists | Row "Creditors insurance **AVP000194** CA$18.58 /m"; list row AVP000194 for "Contract Owner2504-010-1123" | ✅ | |
| 5 `[Verification]` | Invoice and PDF | Record-and-accept | No invoice (newest still 971). PDF `/quote/6924/chubb/insurance/contract-pdf` → **HTTP 500**, text/html error page | ✅ | AP-2539 — recorded for Gate C |

Evidence: `AP2504_011-step3-LandsOnDetailsCreditorContract-Nov23_pass.png`, `AP2504_011-step4-CreditorContractListed-Nov23_pass.png`, `AP2504_011-step5-CreditorPdfHttp500Recorded-Nov23_pass.png`

---

## Failures for Gate C

| TC | Step | Actual | Existing bug | Suggested decision |
|---|---|---|---|---|
| AP2504_003 | 3 | "Financing information" in the right column; owner card "Owner identification" (vehicle heading in step 3 and all of step 4 BLOCKED by Q-015) | None (AP-2555 has the same owner heading on the Esthetic page) | R3 round 1: file ONE new bug at s5 — C4 (column, control) and C3 → E2 (owner heading); relates to AP-2504, AP-2546, AP-2555 |
| AP2504_006 | 3 | Financing detail opens with an unlabelled chevron, no "More" | None (AP-2538: "the raw-code half no longer reproduces; the French-label half was not re-checked") | Same new bug (Gate C R3 round 2: one new bug, BUG-005 draft) |
| AP2504_010 | 4 | Same on the creditor page: right-column financing card, no "More", "Owner identification" (headings Q-015) | None | Same new bug |

Record-only for Gate C: AP-2539 (PDF HTTP 500, both products) still reproduces; AP-2540 and AP-2541 still reproduce; AP-2538: the raw-code half no longer reproduces on Dev; the French-label half was not re-checked (no status change — a triage decision; no Jira write made).

**Blocked by question — Q-015 (draft, Blocking + Open on REQ-002, not posted):** "AP-2504 AC 2 names the GAP / creditor contract page cards “Vehicle identification” and “Program Summary”; AP-2544 names the vehicle card “Vehicle information” and AP-2550 / AP-2544 name the summary “Product summary” / “Product Summary”. Dev shows “Vehicle identification” and “Program Summary”. Which headings are intended?" It parks the vehicle-heading point of AP2504_003 step 3, all of AP2504_003 step 4, and both heading points of AP2504_010 step 4.

---

## Screenshots

All under `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2504/`:
`AP2504_001-step3-GapRowOpensPage-Nov23_pass.png`, `AP2504_001-step4-TypedGapAddress-Nov23_pass.png`, `AP2504_003-step3-FinancingCardInRightColumn-Nov23_fail.png`, `AP2504_004-step5-CoOwnerPrefilledEditable-Nov23_pass.png`, `AP2504_005-step3-VehicleDetailsReadOnlyVinInput-Nov23_pass.png`, `AP2504_006-step3-FinancingToggleNotLabelledMore-Nov23_fail.png`, `AP2504_006-step5-FinancingDetailsValuesNoRawCodes-Nov23_pass.png`, `AP2504_007-step3-LandsOnDetailsContractCreated-Nov23_pass.png`, `AP2504_007-step4-ClientPhonesFull-Nov23_pass.png`, `AP2504_007-step4-values.txt`, `AP2504_007-step4-ClientWorkPhoneUpdated-Nov23_pass.png` (superseded — field not in view), `AP2504_007-step5-GapPdfHttp500Recorded-Nov23_pass.png`, `AP2504_008-step3-LastNameErrorInOwnerCard-Nov23_pass.png`, `AP2504_008-step4-NoContractClientUnchanged-Nov23_pass.png`, `AP2504_009-step2-GapRowNoGenerateAction-Nov23_pass.png`, `AP2504_009-step3-RedirectFlashCreditorAlreadyCreated-Nov23_pass.png`, `AP2504_009-step4-SingleGapContract-Nov23_pass.png`, `AP2504_010-step4-CreditorPageFinancingRightColumn-Nov23_fail.png`, `AP2504_011-step3-LandsOnDetailsCreditorContract-Nov23_pass.png`, `AP2504_011-step4-CreditorContractListed-Nov23_pass.png`, `AP2504_011-step5-CreditorPdfHttp500Recorded-Nov23_pass.png`, and `AP2504_PageAndPdfResponses-Nov23_network.txt` (method, URL, status only).

Note: the 003 and 006 step 3 FAIL images are copies of the same full-page capture of quote 6920's GAP page taken at 001 step 3 (the state those steps judge — nothing had been clicked).
