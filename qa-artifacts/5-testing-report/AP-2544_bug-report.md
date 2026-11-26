# Bug Report — AP-2544

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-001 → **AP-2582** (Medium) · BUG-002 → **AP-2583** (Low) · BUG-003 → **AP-2584** (Medium). Story comment 19621. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Project:** Avantage Plus v2 — Dealer portal
**Report ID:** BR-20261123-001
**Test Cycle:** AP-2544 "Standardize the vehicule section when generating a contract" — first execution, batch 2026-11-23 (Wave 2 slot 7)
**Date:** 2026-11-23
**Reported by:** QA Agent — Bug Reporter Skill
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md · qa-artifacts/3-test-cases/AP2544_TestCases_001-005.md, _011-014.md
**Environment:** Dev
**Gate C:** decided by qa-reviewer R3 round 2 (2026-11-23T14:37:11Z) — three new bugs, rule C4 each; no C1, so correct-cases is skipped.
**Draft mode:** no ticket is filed. Each bug is a draft under qa-artifacts/5-testing-report/comments/ and shows "pending — draft" until it is filed.

| Metric | Value |
|---|:---:|
| Total defects | 3 |
| Critical | 0 |
| High | 0 |
| Medium | 2 |
| Low | 1 |
| Tracker tickets created | 0 (3 drafts) |

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| BUG-001 | AP2544_001–005 | Generate Contract pages: the vehicle card has no In service date input (missing on Extended warranty, Esthetic, GAP and Creditor; only in Program Summary on Roadside) | Medium | P3 | pending — draft (`comments/AP-2544_newbug-001_2026-11-23.md`) | Draft |
| BUG-002 | AP2544_001 | Extended warranty Generate Contract page: the vehicle card is headed "Vehicle identification" instead of "Vehicle information" | Low | P4 | pending — draft (`comments/AP-2544_newbug-002_2026-11-23.md`) | Draft |
| BUG-003 | AP2544_012 | Roadside Generate Contract saves the Delivery date one day earlier than typed (2026-11-10 saved as 2026-11-09) | Medium | P3 | pending — draft (`comments/AP-2544_newbug-003_2026-11-23.md`) | Draft |

Not filed, by Gate C: the vehicle-card heading checks on the Esthetic, GAP, Creditor and Roadside pages and the Roadside column check are BLOCKED by Q-015 (two-way conflict between sibling Stories — raised on AP-2544 in the story comment draft). The shared VIN on vehicles 1401 and 1414 is recorded test residue (Q-010 Accepted). The AP-2543 delivery-date observation is covered by BUG-003.

---

## Bug Details

---

### BUG-001 — No In service date input in the vehicle card

| Field | Value |
|---|---|
| **Bug ID** | BUG-001 |
| **Test Case** | AP2544_001, AP2544_002, AP2544_003, AP2544_004, AP2544_005 |
| **Requirement** | REQ-004 — AC 4 "THEN an date input is available in the Vehicle information card" (Q-013 Answered: Roadside included) |
| **Severity** | Medium |
| **Priority** | P3 |
| **Environment** | Dev (v2dev) · Chromium (Playwright) · dealer 1380 |
| **Tracker Ticket** | pending — draft |
| **Status** | Draft |
| **First found** | 2026-11-23 |
| **Reproducibility** | Always (5 of 5 pages) |

**Summary:**
The Generate Contract pages have no In service date input in the vehicle card: there is none at all on the Extended warranty, Esthetic, GAP and Creditor pages, and on the Roadside page the input sits only in "Program Summary".

**Steps to Reproduce:**
1. Sign in to the Dev dealer portal (dealer 1380).
2. Open `/quote/6949/details` (Extended warranty, no contract) → Extended warranty row "⋯" → **Generate Contract** (`/quote/6949/warranty/generate-contract`).
3. Click the "Vehicle details" chevron to expand the vehicle card.
4. Look for an "In service date" input on the page.
5. Repeat on `/quote/6950/permaplate-create-contract`, `/quote/6951/insurance/create-contract/gap`, `/quote/6952/insurance/create-contract`, `/quote/6953/road-side-protection-create-contract`.

**Expected Result:**
An "In service date" date input is in the vehicle card on every product's Generate Contract page (AC 4).

**Actual Result:**
Extended warranty, Esthetic, GAP, Creditor: no In service date input anywhere; the warranty form posts only `vehicleVIN`, the owner fields, `dateStart` and `financingCompany`. Roadside: `inServiceDate` exists only in "Program Summary" (hint "The date must be the same year as the vehicle's year."), not in the vehicle card.

**Evidence:**

| Type | Path / Link |
|---|---|
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_001-step5-WarrantyVehicleIdentificationNoServiceDate_Nov23_fail.png` |
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_002-step5-EstheticVehicleIdentificationNoServiceDate_Nov23_fail.png` |
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_003-step5-GapVehicleCardNoServiceDate_Nov23_fail.png` |
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_004-step5-CreditorVehicleCardNoServiceDate_Nov23_fail.png` |
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_005-step5-RoadsideVehicleCardRightColumnServiceDateInSummary_Nov23_fail.png` |
| Network / form fields | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_001-step5-network_Nov23_fail.txt` |
| Console log | None captured |

**Suggested Root Cause:** Unknown — for dev investigation. The AC 4 input looks undeployed on four pages; the Roadside page keeps the older placement from AP-2505/AP-2518.

**Notes:** Because the input is missing, AC 5's "saves … service date in `vehicle`" could not be tested on any page (AP2544_006, _010 could not type it; _007, _014 record it as not observable). The re-test of BUG-001 re-runs AP2544_006, _007, _010 and _014 with the date typed.

---

### BUG-002 — Warranty vehicle card headed "Vehicle identification"

| Field | Value |
|---|---|
| **Bug ID** | BUG-002 |
| **Test Case** | AP2544_001 |
| **Requirement** | REQ-001 — AC 1 "the “Vehicle information” card is shown above the “Owner information”" |
| **Severity** | Low |
| **Priority** | P4 |
| **Environment** | Dev (v2dev) · Chromium (Playwright) · dealer 1380 |
| **Tracker Ticket** | pending — draft |
| **Status** | Draft |
| **First found** | 2026-11-23 |
| **Reproducibility** | Always |

**Summary:**
The Extended warranty Generate Contract page heads the vehicle card "Vehicle identification" instead of "Vehicle information".

**Steps to Reproduce:**
1. Sign in to the Dev dealer portal (dealer 1380).
2. Open `/quote/6949/details` → Extended warranty row "⋯" → **Generate Contract**.
3. Read the first card's heading in the left column.

**Expected Result:**
"Vehicle information" (or the spelling "Vehicule information", Q-003), above "Owner information" (AC 1).

**Actual Result:**
H4 "Vehicle identification", left column, above "Owner identification" — placement is correct, heading is not.

**Evidence:**

| Type | Path |
|---|---|
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_001-step5-WarrantyVehicleIdentificationNoServiceDate_Nov23_fail.png` |

**Notes:** AP-2503 (the warranty page Story) names no vehicle-card heading, so AP-2544 is the only source and the FAIL stands. The same heading on the Esthetic, GAP, Creditor and Roadside pages is pending Q-015 (AP-2504, AP-2505, AP-2506 AC 2 say "Vehicle identification").

---

### BUG-003 — Roadside Delivery date saved one day early

| Field | Value |
|---|---|
| **Bug ID** | BUG-003 |
| **Test Case** | AP2544_012 |
| **Requirement** | REQ-006 — Roadside exception "When the contract is generated, save the `Purchase date` and `Delivery date` in `quote_vehicle`" |
| **Severity** | Medium |
| **Priority** | P3 |
| **Environment** | Dev (v2dev) · Chromium (Playwright) · dealer 1380 |
| **Tracker Ticket** | pending — draft |
| **Status** | Draft |
| **First found** | 2026-11-23 |
| **Reproducibility** | Always (1 of 1 here; also seen in the AP-2543 run on quotes 6942 and 6945) |

**Summary:**
Generating a Roadside Protection contract saves the Delivery date typed on the page one day earlier on the quote's vehicle.

**Steps to Reproduce:**
1. Sign in to the Dev dealer portal (dealer 1380).
2. On quote 6961 (Roadside product, no contract) open Roadside "⋯" → **Generate Contract**.
3. In "Program Summary" type Delivery date `2026-11-10`, Purchase date `2026-11-05`; Stock number `STK2544012`, In service date `2022-06-01`, Home phone `514-555-0544`.
4. Click **Generate Contract** (POST 302 after about 10 s).
5. Read the quote page's vehicle row and open `/quote/6961/vehicle`.

**Expected Result:**
The quote's vehicle keeps Delivery date 2026-11-10 (REQ-006).

**Actual Result:**
Quote page "Delivery date: Nov 9, 2026"; `/quote/6961/vehicle` `quote_vehicle[deliveredAt]` = 2026-11-09. The Purchase date is shown nowhere afterwards (recorded, Q-011).

**Evidence:**

| Type | Path |
|---|---|
| Screenshot (typed values) | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_012-step3-DatesInProgramSummary_Nov23_pass.png` |
| Screenshot (failure) | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_012-step5-QuoteDeliveryDateNov9NotNov10_Nov23_fail.png` |
| Screenshot (contract page) | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_012-step5-AutoShieldContractPageNoPurchaseDate_Nov23_fail.png` |
| Values | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_012-step5-values.txt` |

**Suggested Root Cause:** Unknown — possibly a time-zone conversion of the date on the roadside save path.

**Notes:** Not a duplicate of AP-2541: that bug is a co-applicant date of birth **displayed** one day early on the quote page while the stored value is correct; here the stored delivery date itself is wrong. Delivery dates saved through the quote's vehicle step display correctly (quotes 6954 and 6960, "Nov 23, 2026"). Linked "relates to AP-2541" for a possible shared cause.

---

## Defect Distribution

| Severity | Count | Affected TCs |
|---|:---:|---|
| Critical | 0 | — |
| High | 0 | — |
| Medium | 2 | AP2544_001–005 (BUG-001), AP2544_012 (BUG-003) |
| Low | 1 | AP2544_001 (BUG-002) |

---

## Defects by Requirement

| Requirement | Bug Count | Bug IDs |
|---|:---:|---|
| REQ-001 — "Vehicle information" card above the owner card | 1 | BUG-002 (warranty only; other pages BLOCKED by Q-015) |
| REQ-004 — In service date input in the vehicle card | 1 | BUG-001 |
| REQ-006 — Roadside Purchase/Delivery dates saved in `quote_vehicle` | 1 | BUG-003 |

---

## Ticket Update Log

> _(Appended by **stlc-ticket-updater** skill. Do not edit manually.)_

**Updated by:** QA Agent — Ticket Updater Skill
**Date:** _(filled by updater)_

| Bug ID | Ticket | Action | New Status | Updated on |
|---|---|---|---|---|
| BUG-001 | pending — draft | _(pending — draft mode)_ | _(pending)_ | — |
| BUG-002 | pending — draft | _(pending — draft mode)_ | _(pending)_ | — |
| BUG-003 | pending — draft | _(pending — draft mode)_ | _(pending)_ | — |
