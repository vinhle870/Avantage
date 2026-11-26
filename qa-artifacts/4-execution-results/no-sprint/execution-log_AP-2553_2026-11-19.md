# Execution Log — AP-2553

> Written by the **stlc-manual-executor** skill (run by `stlc-worker`, QA batch 2026-11-19, plan P12 bug re-test, Wave 2 slot 3).

---

## Execution Summary

**Ticket:** AP-2553 — [BUG-002][AP2505_001, AP2505_002, AP2505_003] The roadside contract page shows "Product Summary" and "Owner identification" and has no "Financing information" section in the left column (bug re-test)
**Environment:** Dev
**Executed by:** QA Agent — Manual Executor Skill
**Date:** 2026-11-19
**Base URL:** https://v2dev.garantieavantageplus.ca/
**Browser:** Chromium (Playwright), viewport 1280 × 800
**Duration:** 2026-11-19T05:10:30Z → 2026-11-19T05:17:40Z
**Account:** Dealer account of the `env` "Dev Environment" section (dealership 1380, shown as "Test QA staging"). The browser started on the login page; the login form was filled from the `env` source (credentials not recorded here).
**Language:** English at the start (the login page offered "Français"), English at the end — nothing to restore.
**Test-case file:** `qa-artifacts/3-test-cases/AP2553_TestCases_001-003.md`
**Gate B:** decided by qa-reviewer (R2 round 2), rule B3 — execute the current cases; review-cases skipped by the bug re-test flow, so nothing promoted.
**Known-bug check before running:** AP-2518's re-test in this batch did not reproduce the HTTP 500 (`qa-artifacts/5-testing-report/AP-2518_run-summary.md`), so an HTTP 500 at step 3 would have been a FAIL of these cases. None occurred.
**Smoke check (`env-check`):** source missing on this project; the orchestrator's environment health check passed before Wave 2.

| Metric | Value |
|---|:---:|
| Total test cases | 3 |
| Passed | 0 |
| Failed | 3 |
| Blocked | 0 |
| Skipped | 0 |
| **Pass rate** | **0% (0 PASS of 3 cases run)** |

**In one line:** the page now shows "Owner information" (not "Owner identification") on every quote and shows a "Financing information" card on the quote with a financing and a GAP quote, but the product section is headed **"Program Summary"** — the name the bug's own Expected line asked for — while these cases expect **"Product Summary"** (AP-2544 / AP-2550). Every case fails only on that heading. See *Note for Gate C* below.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2553_001 | The roadside contract page for a financed roadside-only quote shows "Owner information" and "Product Summary" with its button | High | ❌ | 4 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_001-step4-ProgramSummaryNotProductSummary_Nov19_fail.png` | Quote 6874: "Owner information" shown, no "Owner identification"; product section headed "Program Summary", not "Product Summary" |
| AP2553_002 | On a quote with a financing and a GAP insurance quote, the roadside contract page shows a "Financing information" section | High | ❌ | 4 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_002-step4-FinancingShownProgramSummary_Nov19_fail.png` | Quote 6875: "Financing information" and "Owner information" present; fails only on "Program Summary" |
| AP2553_003 | On a roadside-only quote with no financing, the roadside contract page shows "Owner information" and "Product Summary" | Medium | ❌ | 4 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_003-step4-ProgramSummaryNotProductSummary_Nov19_fail.png` | Quote 6876: page opened (no refusal); "Owner information" present; "Program Summary" again |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Step-by-Step Results

### AP2553_001 — The roadside contract page for a financed roadside-only quote shows "Owner information" and "Product Summary" with its button — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Sign in; build vehicle `…553001`, client `Owner2553-001`, quote, vehicle step (Delivered at 2026-11-19, Price 20000) | "Vehicle saved"; quote page shows "Roadside Owner2553-001" | Vehicle saved: URL = `/vehicle/1375/details`, flash = "Vehicle saved", H1 = "Vehicle VIN:2T1BURHE0NC553001". Client save → `/quote/6874/details`. Vehicle step: Delivery date pre-filled 2026-11-19, Price 20000 → Save → flash "Vehicle saved", H1 = "#6874 - Roadside Owner2553-001 2T1BURHE0NC553001", no "This value should not be blank." | ✅ | Vehicle 1375, quote 6874, email `client.stage.2553001.051145@yopmail.com` |
| 2 `[Pre-Condition]` | Add the financing, then the roadside product (shared values); no GAP or Creditor | "Financing saved"; Gap and Creditors rows empty; Roadside row "CA$250.00" with ⋯, no "Contract #" | Flash = "Financing saved". Roadside modal: VIN pre-filled, Make/Model started on "Choose" (alert "No road side protection products are available for this vehicle." until Make/Model chosen); Toyota / Corolla / 2022 → Continue → 5 tiers; tier "PNEU + ROUE \| Standard \| 12 months \| 200$", Policy Sale price 250 → flash "The Roadside protection coverage has been saved successfully". Rows: Roadside = "CA$250.00" with ⋯ (Edit / Generate Contract / Delete), no "Contract #"; Gap Insurance = "- None Selected -"; Creditors insurance = "- None Selected -" | ✅ | No product-save problem, so neither AP-2508 nor a save BLOCKED applies |
| 3 `[Pre-Condition]` | Roadside row ⋯ → Generate Contract | Contract page opens, no error page, no 5xx, no "Loading..." dialog; record address, heading and request line | Opened from the ⋯ menu (same tab). URL = `/quote/6874/road-side-protection-create-contract`; `GET …/quote/6874/road-side-protection-create-contract => 200`; H1 = "Road Side protection program"; no dialog, no error page | ✅ | Request line in `AP2553_001-step3-network_Nov19.txt`. Menu link used, no typed address |
| 4 `[Verification]` | Read every section heading on the page | (a) "Owner information" present; (b) no "Owner identification"; (c) "Product Summary" present with a "Generate Contract" button | Headings = H1 "Road Side protection program"; H4 "Owner information"; H4 "Financing information"; H4 "Vehicle identification"; H3 **"Program Summary"**. (a) "Owner information" visible = true; (b) "Owner identification" visible = false; (c) heading "Product Summary" visible = false — the section reads "Program Summary"; "Generate Contract" button visible = true under it | ❌ | Fails on condition (c) only. The heading is the bug's own expected name ("Program Summary"), not the AP-2544 / AP-2550 name the case asserts — see Note for Gate C |
| 5 `[Verification]` | Record the rest of the page, without judging it | Record owner fields, button colour, financing section, vehicle section name, columns, financing values | Owner fields: First name "Roadside", Last name "Owner2553-001", Address "300 Rue Test", City "Montréal", Province "Québec", Postal code "H2X 1Y4", Email `client.stage.2553001.051145@yopmail.com`, Home phone "5145550501" — all this client's values. Generate Contract button colour = red (`rgb(219, 0, 29)`), full width at the bottom of the right column. **"Financing information" card shown** (left column, under the owner card): resume line "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly", collapsed with a "Financing details" toggle. Vehicle section = "Vehicle identification" ("Toyota · Corolla · 2022 · 2T1BURHE0NC553001 · CA$20,000.00"), right column above "Program Summary". Columns: left = Owner information, Financing information; right = Vehicle identification, Program Summary, Generate Contract. Program Summary fields: Road Side Protection Option = "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", Delivery date 2026-11-19, Purchase date 2026-11-19, Policy Sale price 250.00, Purchase type = **CASH**, Financed amount 25000.00, Interest rate 6.9900, Financing company = **"Choose"** (list of 3 lenders, AutoCapital not in it), Stock number empty, In service date empty | ✅ | Record only. Financing shown on a roadside-only quote is recorded for the AP-2546 / AP-2559 conflict. Purchase type CASH and the empty Financing company against the AutoCapital financing are recorded for AP-2554, not judged. Nothing submitted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_001-step4-ProgramSummaryNotProductSummary_Nov19_fail.png` — full page of quote 6874's contract page: "Owner information", "Financing information", "Vehicle identification", "Program Summary" and the red Generate Contract button
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_001-step5-FinancingResumeRecorded_Nov19_pass.png` — final state, the same page, with the financing resume line recorded
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_001-step3-network_Nov19.txt` — page request line, step 3

### AP2553_002 — On a quote with a financing and a GAP insurance quote, the roadside contract page shows a "Financing information" section — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Sign in; build vehicle `…553002`, client `Owner2553-002`, quote, vehicle step | "Vehicle saved"; quote page shows "Roadside Owner2553-002" | Vehicle saved → `/vehicle/1376/details` ("Vehicle saved", VIN 2T1BURHE0NC553002). Client save → `/quote/6875/details`. Vehicle step: Delivery date 2026-11-19, Price 20000 → flash "Vehicle saved", H1 = "#6875 - Roadside Owner2553-002 2T1BURHE0NC553002" | ✅ | Vehicle 1376, quote 6875, email `client.stage.2553002.051416@yopmail.com`. Same browser session as 001 |
| 2 `[Pre-Condition]` | Add financing, GAP insurance quote (TGGAP, English, No, 60), roadside product | "Financing saved"; "GAP insurance quote saved successfully", Gap row premium, no contract; Roadside row "CA$250.00" with ⋯, no "Contract #" | Flash "Financing saved". GAP page `/quote/6875/gap-insurance`: Rate table TGGAP, Language English, Tax exempt No (all pre-selected), Gap Term 60 → Get Quote → back on `/quote/6875/details`, flash "GAP insurance quote saved successfully"; Gap Insurance row = "CA$3,094.00" with a menu, no contract number. Roadside product saved → flash "The Roadside protection coverage has been saved successfully"; Roadside row = "CA$250.00" with ⋯, no "Contract #" | ✅ | No GAP contract generated |
| 3 `[Pre-Condition]` | Roadside row ⋯ → Generate Contract | Contract page opens with no error / 5xx / "Loading..."; record address, heading, request line | Opened from the ⋯ menu. URL = `/quote/6875/road-side-protection-create-contract`; `GET … => 200`; H1 = "Road Side protection program"; no dialog, no error page | ✅ | Request line in `AP2553_002-step3-network_Nov19.txt` |
| 4 `[Verification]` | Read every section heading | (a) "Financing information" present; (b) "Owner information" present, no "Owner identification"; (c) "Product Summary" present with "Generate Contract" | Headings = H1 "Road Side protection program"; H4 "Owner information"; H4 "Financing information"; H4 "Vehicle identification"; H3 **"Program Summary"**. (a) "Financing information" visible = true; (b) "Owner information" visible = true, "Owner identification" visible = false; (c) "Product Summary" visible = false — the section reads "Program Summary"; "Generate Contract" button visible = true | ❌ | Fails on condition (c) only. The bug's two other points (owner card name, missing financing section) are fixed on this quote shape |
| 5 `[Verification]` | Record what "Financing information" holds and where the financing values sit | Record form of the section, editable fields, Program Summary financing fields, values against the quote's financing | Owner fields hold this client's values (Roadside / Owner2553-002 / 300 Rue Test / Montréal / Québec / H2X 1Y4 / `client.stage.2553002.051416@yopmail.com` / 5145550501). Button red `rgb(219, 0, 29)`. "Financing information" = collapsed card with resume line "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly"; expanded ("Financing details") it is **read-only text**, no input: Financing company AutoCapital Canada, Creditor address 200-11, Church Street, Toronto Ontario M5E 1W1, Net amount financed including RDPRM CA$25,000.00, Payment frequency Monthly, Payment per period CA$494.91, Due type No, Financing type Financing, Loan term 60 months, Residual value CA$0.00, Interest rate 6.9900%. Program Summary still also lists Purchase type = CASH, Financed amount 25000.00, Interest rate 6.9900, Financing company = "Choose". Vehicle section "Vehicle identification", right column; columns as in AP2553_001 | ✅ | Record only. The card values match the quote's financing; the Program Summary's Purchase type CASH and empty Financing company differ from it — recorded for AP-2554 (Ken Nguyen 2026-11-17), never failed here. Nothing submitted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_002-step4-FinancingShownProgramSummary_Nov19_fail.png` — full page of quote 6875's contract page with the "Financing information" card collapsed and the "Program Summary" heading
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_002-step5-FinancingCardExpanded_Nov19_pass.png` — final state, the "Financing information" card expanded (read-only detail)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_002-step3-network_Nov19.txt` — page request line, step 3

### AP2553_003 — On a roadside-only quote with no financing, the roadside contract page shows "Owner information" and "Product Summary" — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Sign in; build vehicle `…553003`, client `Owner2553-003`, quote, vehicle step | "Vehicle saved"; quote page shows "Roadside Owner2553-003" | Vehicle saved → `/vehicle/1377/details` (VIN 2T1BURHE0NC553003). Client save → `/quote/6876/details`. Vehicle step: Delivery date 2026-11-19, Price 20000 → Save → `/quote/6876/details`, H1 = "#6876 - Roadside Owner2553-003 2T1BURHE0NC553003" | ✅ | Vehicle 1377, quote 6876, email `client.stage.2553003.051619@yopmail.com` |
| 2 `[Pre-Condition]` | Add only the roadside product | No financing; Roadside row "CA$250.00" with ⋯, no "Contract #" | Financing card = "You have not added financing details yet" with "Add a financing"; flash "The Roadside protection coverage has been saved successfully"; Roadside row = "CA$250.00" with ⋯; Gap Insurance and Creditors insurance = "- None Selected -" | ✅ | — |
| 3 `[Pre-Condition]` | Roadside row ⋯ → Generate Contract; record any refusal | Contract page opens; no error / 5xx / "Loading..."; a refusal → BLOCKED | Opened from the ⋯ menu. URL = `/quote/6876/road-side-protection-create-contract`; `GET … => 200`; H1 = "Road Side protection program"; no alert, no refusal message | ✅ | The page accepts a quote without financing, so the BLOCKED branch does not apply. Request line in `AP2553_003-step3-network_Nov19.txt` |
| 4 `[Verification]` | Read every section heading | (a) "Owner information" present, no "Owner identification"; (b) "Product Summary" present with "Generate Contract" | Headings = H1 "Road Side protection program"; H4 "Owner information"; H4 "Vehicle identification"; H3 **"Program Summary"**. (a) "Owner information" visible = true, "Owner identification" visible = false; (b) "Product Summary" visible = false — the section reads "Program Summary"; "Generate Contract" button visible = true | ❌ | Fails on condition (b) only — same heading as 001 and 002 |
| 5 `[Verification]` | Record the rest of the page, without judging | Record owner fields, button colour, any financing section or form, financing controls, vehicle section, columns | Owner fields hold this client's values (Roadside / Owner2553-003 / 300 Rue Test / Montréal / Québec / H2X 1Y4 / `client.stage.2553003.051619@yopmail.com` / 5145550501). Button red. **No "Financing information" card**; but a bare legend text "Financing information" (an empty `fieldset` legend marked required, no fields under it) sits below the cards at the bottom left of the page. Program Summary: Purchase type = CASH, Financed amount empty, Interest rate empty, Financing company = "Choose". Vehicle section "Vehicle identification" (right column, above Program Summary); left column = Owner information only | ✅ | Record only — the AP-2546 / AP-2559 conflict stays open; the stray empty "Financing information" legend is an observation, not judged. Nothing submitted |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_003-step4-ProgramSummaryNotProductSummary_Nov19_fail.png` — full page of quote 6876's contract page: "Owner information", "Vehicle identification", "Program Summary", and the empty "Financing information" legend at the bottom left
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_003-step5-NoFinancingSection_Nov19_pass.png` — final state, the same page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_003-step3-network_Nov19.txt` — page request line, step 3

---

## Note for Gate C — the one failing condition

All three FAILs are the same observation: the product section is headed **"Program Summary"**, where the cases expect
**"Product Summary"**. The two sources disagree:

- The bug's own **Expected** line (capture, verbatim): _"AP-2505 AC 2: left column "Owner information" and "Financing information"; right column "Vehicle identification" and "Program Summary" with the Generate Contract button."_ The build now matches this sentence word for word on the financed quotes (001, 002).
- The cases' judgement table, from the capture's scope clarification of 2026-11-19 (batch decision): AP-2544 / AP-2550 name the section "Product Summary" and supersede AP-2505 AC 2.

AP-2518's re-test earlier today recorded the same "Program Summary" heading on this page (qa-docs quote-creation.md, section of 2026-11-19).
Whether this FAIL is a defect of AP-2553's fix, a test-case expectation to correct (rule C1, quoting the Expected line), or a
question for the product owner is Gate C's decision — this log only records it.

---

## Blocked / Skipped Test Cases

None.

---

## Environment Observations

- No HTTP 5xx and no "Loading..." dialog on any of the three contract-page loads (all `GET … => 200`, same tab, from the ⋯ menu).
- The add-roadside modal opens with Make and Model on "Choose" and the alert "No road side protection products are available for this vehicle." until both are chosen; choosing Toyota / Corolla lists the 5 tiers (as recorded by AP-2518).
- The quote page's top-right "Generate Contract" link now points to `/quote/{id}/checkout` (the redesigned check-out page); the Roadside row's ⋯ menu still points to `/quote/{id}/road-side-protection-create-contract`. Not judged here.
- No contract of any kind was created (no page submitted), so AutoShield was not called; nothing suggests Dev calling AutoShield production.

**Test data left on Dev (no cleanup source):**

| Case | Vehicle id | VIN | Quote id | Client email | Products |
|---|---|---|---|---|---|
| AP2553_001 | 1375 | 2T1BURHE0NC553001 | 6874 | `client.stage.2553001.051145@yopmail.com` | financing (AutoCapital 25000 / 60 / 6.99), roadside CA$250.00, no contract |
| AP2553_002 | 1376 | 2T1BURHE0NC553002 | 6875 | `client.stage.2553002.051416@yopmail.com` | financing, GAP quote CA$3,094.00 (no contract), roadside CA$250.00, no contract |
| AP2553_003 | 1377 | 2T1BURHE0NC553003 | 6876 | `client.stage.2553003.051619@yopmail.com` | roadside CA$250.00 only, no contract |

**Knowledge lookup:** none needed — every observation was covered by the cases' record-only rows.
**Knowledge gaps closed:** none open — the roadside contract page, the add-roadside modal and the GAP quote page all have Dev sections in `qa-docs/quote-creation.md`; a dated Dev entry was added for this run.

---

# Re-run (s4c) — Re-run after correction

**Environment:** Dev
**Base URL:** https://v2dev.garantieavantageplus.ca/
**Browser:** Chromium (Playwright), viewport 1280 × 800
**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, s4c)
**Duration:** 2026-11-19T05:25:30Z → 2026-11-19T05:27:10Z
**Account:** the same dealer session as the first run (dealership 1380, "Test QA staging"); still signed in, no credential read or typed in this re-run.
**Language:** English (`?_locale=en` on each quote page); unchanged at the end.
**Why:** Gate C decided by qa-reviewer (R3 round 1, `qa-artifacts/7-reviews/AP-2553_review.md`), rule C1 — Not a bug for AP2553_001 step 4 (c), AP2553_002 step 4 (c), AP2553_003 step 4 (b). C1 quote (requirement capture, the bug's Expected line): _"AP-2505 AC 2: left column "Owner information" and "Financing information"; right column "Vehicle identification" and "Program Summary" with the Generate Contract button."_ The cases now assert "the right-column summary section headed “Program Summary” is present with a “Generate Contract” button (the bug's Expected line, AP-2505 AC 2)".
**Scope:** step 4 of AP2553_001–003 only, read-only, on the cases' own quotes 6874, 6875, 6876 — each quote's Roadside Protection row ⋯ → Generate Contract (opened in the same tab). No Generate Contract button was pressed on any contract page; each page was left by navigating back to its quote page. Steps 1–3 and 5 keep their first-run results above.

| Metric | Value |
|---|:---:|
| Cases re-run | 3 |
| Passed | 3 |
| Failed | 0 |
| Blocked | 0 |
| **Pass rate after correction** | **100% (3 PASS of 3)** |

| TC ID | Step | Expected (corrected) | Actual | Status | Screenshot / request line |
|---|---|---|---|:---:|---|
| AP2553_001 | 4 `[Verification]` | (a) "Owner information" present; (b) no "Owner identification"; (c) right-column section headed "Program Summary" with a "Generate Contract" button | `GET /quote/6874/road-side-protection-create-contract => 200`. Headings: H1 "Road Side protection program"; H4 "Owner information" (x=108); H4 "Financing information" (x=108); H4 "Vehicle identification" (x=799); H3 **"Program Summary"** (x=791, right column, under Vehicle identification). "Owner identification" in page text = false; "Product Summary" = false. BUTTON "Generate Contract" at x=771, width 464, below Program Summary. No error page, no "Loading..." | ✅ | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_001-step4-ProgramSummaryRerun_Nov19_pass.png`; `…/AP2553_001-step4-network-Rerun_Nov19.txt` |
| AP2553_002 | 4 `[Verification]` | (a) "Financing information" present; (b) "Owner information" present, no "Owner identification"; (c) right-column section headed "Program Summary" with a "Generate Contract" button | `GET /quote/6875/road-side-protection-create-contract => 200`. Headings: H1 "Road Side protection program"; H4 "Owner information"; H4 "Financing information" (collapsed card, resume "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly"); H4 "Vehicle identification"; H3 **"Program Summary"** (right column). "Owner identification" = false; "Product Summary" = false. BUTTON "Generate Contract" below Program Summary. No error page | ✅ | `…/AP2553_002-step4-ProgramSummaryRerun_Nov19_pass.png`; `…/AP2553_002-step4-network-Rerun_Nov19.txt` |
| AP2553_003 | 4 `[Verification]` | (a) "Owner information" present, no "Owner identification"; (b) right-column section headed "Program Summary" with a "Generate Contract" button | `GET /quote/6876/road-side-protection-create-contract => 200`. Headings: H1 "Road Side protection program"; H4 "Owner information"; H4 "Vehicle identification"; H3 **"Program Summary"** (right column); a bare LEGEND "Financing information" at the bottom left (x=80, below the cards — as in the first run, recorded only). "Owner identification" = false; "Product Summary" = false. BUTTON "Generate Contract" below Program Summary. No error page. One console error from the third-party chat widget's image (`net::ERR_NETWORK_CHANGED` on an S3 picture) — not the application, not judged | ✅ | `…/AP2553_003-step4-ProgramSummaryRerun_Nov19_pass.png`; `…/AP2553_003-step4-network-Rerun_Nov19.txt` |

**Corrected results (counts for the report):** AP2553_001 PASS · AP2553_002 PASS · AP2553_003 PASS — 3 PASS / 0 FAIL / 0 BLOCKED / 0 SKIPPED / 0 NOT RUN. The first-run FAILs above were on the superseded "Product Summary" condition and are kept as history.

**Records:** nothing created, changed or submitted in this re-run. Records on Dev are unchanged: vehicles 1375–1377, quotes 6874–6876, no contract, no invoice.
