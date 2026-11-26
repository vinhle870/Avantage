# Test Execution Report — AP-2544

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-001 → **AP-2582** (Medium) · BUG-002 → **AP-2583** (Low) · BUG-003 → **AP-2584** (Medium). Story comment 19621. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Project:** Avantage Plus v2 — Dealer portal
**Ticket:** AP-2544 — Standardize the vehicule section when generating a contract (Story, Medium, status QC)
**Test cycle:** first execution, batch 2026-11-23 (Wave 2 slot 7), run folder no-sprint
**Environment:** Dev (https://v2dev.garantieavantageplus.ca/, dealer 1380)
**Date:** 2026-11-23 · Executed 14:01Z–14:23Z; review rework 14:36Z
**Prepared by:** QA Agent — Test Reporter Skill
**Reviews:** R1 APPROVE (round 2), R2 APPROVE (round 2), R3 APPROVE (round 2, 2026-11-23T14:37:11Z, after a round-1 rework)

---

## Verdict

**FAIL** — 8 of 14 test cases passed (57.1%), below the 90% threshold. Three new bugs (2 Medium, 1 Low, drafts not yet filed) and one Blocking, Open question (Q-015) remain. AP-2544 stays in QC.

---

## Executive Summary

AP-2544 asks for one "Vehicle information" card, above the owner card, on the five products' Generate Contract pages. The card should be filled from the quote, editable only for the VIN, and carry an In service date input. The VIN and the date should be saved on the inventory vehicle. On Roadside, the Purchase and Delivery dates should move to the summary and be saved on the quote's vehicle.

On Dev the card is filled from the quote on all five pages, including the quote price CA$22,000 rather than the inventory CA$18,000. Only the VIN can be edited. A VIN changed on the warranty or roadside page is saved on the inventory vehicle and reaches a new quote. A blank VIN, or a blank roadside In service date, is refused with the message in the card that holds the field. Contracts generate as usual on all five products.

What does not work:
- The **In service date input is missing** on four pages, and on Roadside it sits in "Program Summary" instead of the vehicle card (BUG-001).
- The warranty card is still headed **"Vehicle identification"** (BUG-002).
- The roadside contract saves the typed **Delivery date one day early** (BUG-003).

The same "Vehicle identification" heading on the other four pages, and the right-hand column on Roadside, are not judged. Sibling Stories (AP-2504, AP-2505, AP-2506) name the card that way, so these checks wait for Q-015.

---

## Test Metrics

| Metric | Value |
|---|---|
| Requirements covered | 6 of 6 (REQ-005's date-save part not testable — see below) |
| Total test cases | 14 |
| Passed | 8 (57.1%) |
| Failed | 6 (42.9%) |
| Blocked | 0 (4 checks inside failed cases BLOCKED by Q-015) |
| Skipped | 0 |
| **Pass rate** | **57.1% (8 of 14)** |
| Pass rate threshold | 90% |
| Threshold met? | ❌ No |

| Severity | Open | Resolved | Total Found |
|---|:---:|:---:|:---:|
| Critical | 0 | 0 | 0 |
| High | 0 | 0 | 0 |
| Medium | 2 | 0 | 2 |
| Low | 1 | 0 | 1 |
| **Total** | **3** | **0** | **3** |

---

## Exit Criteria Assessment

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed | 100% | 100% (11 of 11) | ✅ |
| Pass rate | ≥ 90% | 57.1% (8/14) | ❌ |
| Critical bugs open | 0 | 0 | ✅ |
| High bugs open | 0 | 0 | ✅ |
| Blocking questions open | 0 | 1 (Q-015) | ❌ |
| Test report generated | Yes | Yes | ✅ |

---

## Results by Test Case

| TC ID | Title (short) | Priority | Result | Bug / note |
|---|---|:---:|:---:|---|
| AP2544_001 | Extended warranty card | High | ❌ FAIL | BUG-001 (no In service date), BUG-002 (heading) |
| AP2544_002 | Esthetic card | High | ❌ FAIL | BUG-001; heading BLOCKED by Q-015 |
| AP2544_003 | GAP card | High | ❌ FAIL | BUG-001; heading BLOCKED by Q-015 |
| AP2544_004 | Creditor card | High | ❌ FAIL | BUG-001; heading BLOCKED by Q-015 |
| AP2544_005 | Roadside card | High | ❌ FAIL | BUG-001; heading and column BLOCKED by Q-015 |
| AP2544_006 | Warranty contract saves a changed VIN on the vehicle | High | ✅ PASS | In service date not typed (no input) |
| AP2544_007 | New quote shows the saved VIN | High | ✅ PASS | In service date not observable (Q-009) |
| AP2544_008 | Esthetic refuses a blank VIN, then generates | High | ✅ PASS | |
| AP2544_009 | GAP contract with blank In service date | Medium | ✅ PASS | |
| AP2544_010 | Creditor contract generated as usual | Medium | ✅ PASS | In service date not typed (no input) |
| AP2544_011 | Roadside refuses blank date and blank VIN | High | ✅ PASS | No contract created |
| AP2544_012 | Roadside Purchase/Delivery dates | High | ❌ FAIL | BUG-003 |
| AP2544_013 | VIN of another inventory vehicle | Low | ✅ PASS | Recorded: two vehicles now share a VIN (Q-010) |
| AP2544_014 | Roadside contract saves a changed VIN on the vehicle | High | ✅ PASS | In service date not observable (Q-009) |

---

## Requirement Coverage

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|---|:---:|:---:|:---:|---|
| REQ-001 — "Vehicle information" card above the owner card | 001–005 | 0 | 1 (001 heading) | 4 checks (002–005 heading; 005 column) | Warranty heading fails; other pages wait for Q-015 |
| REQ-002 — edit-form fields, read-only except VIN | 001–005 | 5 checks | 0 | 0 | ✅ proven on all five pages |
| REQ-003 — pre-filled from the quote | 001–005, 007 | 6 checks | 0 | 0 | ✅ quote price shown everywhere (AP-2556 not seen) |
| REQ-004 — In service date input in the vehicle card | 001–005 | 0 | 5 | 0 | ❌ BUG-001 |
| REQ-005 — VIN required, date optional, VIN and date saved on `vehicle` | 006–010, 013, 014 | 7 | 0 | 0 | VIN part ✅; **date-save part not tested** |
| REQ-006 — Roadside: VIN and date required; Purchase/Delivery dates in the summary, saved in `quote_vehicle` | 011, 012, 014 | 2 | 1 (012) | 0 | ❌ BUG-003 (Delivery date) |
| **Total (cases)** | **14** | **8** | **6** | **0** | **57.1%** |

**Not tested — AC 5: In service date save.** AC 5 says the contract "saves the vin and service date in `vehicle`". This was not tested on any page. The warranty, Esthetic, GAP and creditor pages have no input (BUG-001), so AP2544_006 and _010 could not type a date. AP2544_007 and _014 record the date as "not observable on a new quote" (Q-009). Only the VIN part of AC 5 is proven. The re-test of BUG-001 re-runs AP2544_006, _007, _010 and _014 with the date typed.

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| BUG-001 | Generate Contract pages: the vehicle card has no In service date input (missing on Extended warranty, Esthetic, GAP and Creditor; only in Program Summary on Roadside) | Medium | P3 | REQ-004 | pending — draft | Draft |
| BUG-002 | Extended warranty Generate Contract page: the vehicle card is headed "Vehicle identification" instead of "Vehicle information" | Low | P4 | REQ-001 | pending — draft | Draft |
| BUG-003 | Roadside Generate Contract saves the Delivery date one day earlier than typed (2026-11-10 saved as 2026-11-09) | Medium | P3 | REQ-006 | pending — draft | Draft |

Known bugs on these pages, not re-filed: AP-2556 (Esthetic inventory price — not reproduced, the quote price was shown), AP-2555 (Esthetic owner heading — not judged here), AP-2541 (co-applicant date of birth **displayed** one day early, stored value correct — related to BUG-003, not a duplicate).

---

## Questions

| ID | Impact | Status | Question |
|---|---|---|---|
| Q-015 | Blocking | Open — in the story comment draft | AP-2544 names the vehicle card “Vehicle information” and shows it above “Owner information”. AP-2504 AC 2 (GAP / creditor) and AP-2506 AC 2 (Esthetic) name it “Vehicle identification” in the left column. AP-2505 AC 2 (Roadside) names it “Vehicle identification” in the right column, next to “Program Summary”. Dev shows “Vehicle identification” on all five pages, in the right column on Roadside. Which heading is intended, and on Roadside, which column? |
| Q-003 | Judgement | Open | Spelling "Vehicle" or "Vehicule" — moot until Q-015 is answered |
| Q-009 | Judgement | Open | How to observe the In service date saved on `vehicle` — no screen showed it (no input on new quotes' pages) |
| Q-010 | Judgement | Accepted | A VIN already held by another vehicle is accepted; both vehicles now share it (recorded) |
| Q-011 | Judgement | Accepted | The roadside Purchase date is shown nowhere after the contract (recorded) |

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirement capture | `requirements/AP-2544-standardize-the-vehicule-section-when-generating.md` | 2026-11-19 |
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2544_requirements-analysis.md` | 2026-11-19 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2544_test-plan.md` | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2544_TestCases_001-005.md`, `_006-010.md`, `_011-014.md` | 2026-11-19 (results 2026-11-23) |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md` | 2026-11-23 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2544_bug-report.md` | 2026-11-23 |
| Drafts | `qa-artifacts/5-testing-report/comments/AP-2544_newbug-001/002/003_2026-11-23.md`, `AP-2544_story-comment_2026-11-23.md` | 2026-11-23 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/` (30 PNG for this run plus the Q-015 highlight, 11 txt) | 2026-11-23 |
| Review record | `qa-artifacts/7-reviews/AP-2544_review.md` | 2026-11-23 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2544_test-report.md` | 2026-11-23 |

---

## Risks and Observations

- **Left behind on Dev** (the `cleanup` source is missing):
  - Vehicles 1401–1406 and 1408–1414; quotes 6949–6955 and 6957–6964.
  - Contracts: warranty APOP01-859 (invoice 981), Esthetic PNA-0000000044 (invoice 982) and PNA-0000000046 (invoice 985), GAP AVPG000091, creditor AVP000198, AutoShield 2827 (RHTWQ-2827) and 2828 (RHTWQ-2828). All are open; nothing was voided.
  - **Vehicles 1401 and 1414 now share VIN 2T1BURHE0NC544001**, because AP2544_013 copied it. Do not reuse them for another ticket. Vehicle 1406 now carries …544906 and 1413 carries …544914.
- **AutoShield (AP-2543 Q-001):** two contracts were created, within the cases' allowance. No page showed the production server.
- **Duplicate VINs:** saving the check-out VIN onto the inventory vehicle lets two vehicles hold the same VIN (Q-010, accepted as recorded).
- The roadside add modal opens on the Make/Model step for new vehicles. The text "No applicant" shows after a Chubb contract. The roadside Home phone typed on the page is written back to the client.

---

## Recommendations

1. Fix BUG-001, then re-run AP2544_001–007, _010 and _014 with the In service date typed. This proves AC 4 and the date part of AC 5.
2. Fix BUG-003 and check the other roadside date (Purchase date) on the same save path.
3. Answer Q-015, then judge the heading on the Esthetic, GAP, Creditor and Roadside pages, and the Roadside column. BUG-002 may need to be widened or closed depending on the answer.
4. Keep AP-2544 in QC until the pass rate reaches 90% with no Blocking question open.

---

## Outcome plan (Gate D — for R4)

- **AP-2544 → not moved.** It stays in **QC** and the assignee is unchanged (Vinh Le - QC). Reasons: the pass rate is 57.1% against 90% (rule: below threshold, stays), and Q-015 is Blocking and Open.
- **New bugs:** none is High or Highest (2 Medium, 1 Low), so the automation gate is not blocked by a High bug. It is still blocked by the pass rate.
- **Story comment:** `comments/AP-2544_story-comment_2026-11-23.md`, a draft that carries Q-015 once and mentions the reporter Nicolas-Eric Tain, then Minh Lưu.
- **Draft mode:** no Jira write in this run.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|---|---|---|
| QA Agent | QA Agent (Automated) | FAIL | _(automated)_ | 2026-11-23 |
| QA Lead | — | Pending | | |
| Development Lead | — | Pending | | |
| Product Owner | Nicolas-Eric Tain (reporter) | Pending (Q-015) | | |
