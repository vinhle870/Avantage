# Bug Report — AP-2550

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-001 → **AP-2590** (Medium). Story comment 19624; AP-2550 moved to Ready for release, assigned Ken Nguyen. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Project:** Avantage Plus v2 — Dealer portal
**Report ID:** BR-20261123-AP2550
**Test Cycle:** AP-2550 "Update the checkout ux" — first execution, batch 2026-11-23 (Wave 2 slot 10)
**Date:** 2026-11-23
**Reported by:** QA Agent — Bug Reporter Skill
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2550_2026-11-23.md · qa-artifacts/3-test-cases/AP2550_TestCases_011-014.md
**Environment:** Dev
**Gate C:** decided by qa-reviewer R3 round 2 (2026-11-23T16:08:34Z) — one new bug, rule C4; no C1, so correct-cases is skipped.
**Draft mode:** no ticket is filed. The bug is a draft under qa-artifacts/5-testing-report/comments/ and shows "pending — draft" until it is filed.

| Metric | Value |
|---|:---:|
| Total defects | 1 |
| Critical | 0 |
| High | 0 |
| Medium | 1 |
| Low | 0 |
| Tracker tickets created | 0 (1 draft) |

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| BUG-001 | AP2550_011 | Extended warranty Generate Contract page: an empty Financing company is counted on both “Product Summary” and the collapsed “Financing information” card, which shows “1” with no error in it | Medium | P3 | pending — draft (`comments/AP-2550_newbug-001_2026-11-23.md`) | Draft |

This report holds only BUG-001. No other ticket is linked: no AP-2550 step failed on any known bug. The design-time watch list (AP-2555, AP-2556, AP-2563, AP-2538, AP-2554, AP-2532, AP-2512, AP-2539) is not a set of links, and the out-of-scope observations (AP-2541, AP-2558, AP-2489) are recorded in the test report only.

---

## Bug Details

---

### BUG-001 — Financing company error counted on the collapsed Financing information card

| Field | Value |
|---|---|
| **Bug ID** | BUG-001 |
| **Test Case** | AP2550_011 (step 4) |
| **Requirement** | REQ-003 — bullet 2 "Add an error count on each card when form is invalid."; Q-006 (Accepted) "The number must equal the errors inside the card (judged)" |
| **Severity** | Medium |
| **Priority** | P3 |
| **Environment** | Dev (v2dev) · Chromium (Playwright) · dealer 1380 |
| **Tracker Ticket** | pending — draft |
| **Status** | Draft |
| **First found** | 2026-11-23 |
| **Reproducibility** | Always (quote 6999; also seen on Esthetic in the AP-2546 run, quote 6982) |

**Summary:**
An empty Financing company on the Extended warranty Generate Contract page is counted on both “Product Summary” and the collapsed “Financing information” card, which shows “1” with no error in it.

**Steps to Reproduce:**
1. Sign in to the Dev dealer portal (dealer 1380).
2. Open `/quote/6999/details` (financed quote) → Extended warranty "⋯" → **Generate Contract**.
3. Set **Financing company** to "Choose" and click **Generate Contract**.
4. Look at the card counts.

**Expected Result:**
Only the card holding the error shows a count; the Financing information card shows no count.

**Actual Result:**
Product Summary shows “1” with the error under Financing company; the collapsed Financing information card also shows a red “1” and contains no error. In AP2550_011 (VIN, owner Last name, City and Financing company emptied together) the page counted 5 for 4 messages: vehicle 1, owner 2, Product Summary 1, Financing information 1.

**Evidence:**

| Type | Path / Link |
|---|---|
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_011-step4-FinancingCardCount1NoError_Nov23_fail.png` |
| Network | Form POST 200 to `/quote/6999/warranty/generate-contract` (execution log, AP2550_011 step 3) |
| Console log | None captured |

**Suggested Root Cause:** Unknown — for dev investigation. The Financing company field's form name sits under `financingInformation`, which may be why the Financing information card counts its error too (AP-2546 s4 note in the `domain` source).

**Notes:** Not a stopping bug — no other case depends on it. Gate C rule C4: no open bug names an error count on a Generate Contract card (31 searches, R3 round 1).

---

## Defect Distribution

| Severity | Count | Affected TCs |
|---|:---:|---|
| Critical | 0 | — |
| High | 0 | — |
| Medium | 1 | AP2550_011 (BUG-001) |
| Low | 0 | — |

---

## Defects by Requirement

| Requirement | Bug Count | Bug IDs |
|---|:---:|---|
| REQ-003 — an error count on each card when the form is invalid | 1 | BUG-001 |

---

## Ticket Update Log

> _(Appended by **stlc-ticket-updater** skill. Do not edit manually.)_

**Updated by:** QA Agent — Ticket Updater Skill
**Date:** _(filled by updater)_

| Bug ID | Ticket | Action | New Status | Updated on |
|---|---|---|---|---|
| BUG-001 | pending — draft | _(pending — draft mode)_ | _(pending)_ | — |
