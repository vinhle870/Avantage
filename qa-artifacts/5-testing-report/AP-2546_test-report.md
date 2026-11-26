# Test Execution Report

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-001 → **AP-2589** (Medium), relates AP-2580. Story comment 19623. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Report ID:** TR-20261123-AP2546
**Project:** Avantage Plus v2 — Dealer portal
**Test Cycle:** AP-2546 — Standardize the Financing section when generating a contract (single-ticket STLC run, run folder no-sprint; batch 2026-11-23, draft mode)
**Application version:** Not known — Dev does not show a build number
**Date:** 2026-11-23
**Prepared by:** QA Agent — Test Reporter Skill
**Environment:** Dev — `https://v2dev.garantieavantageplus.ca/`, Dealer portal (dealer 1380, "Test QA staging"). Staging was not checked.

---

## Verdict

> # ❌ FAIL — Not Ready for Release

**Rationale:** 6 of 11 test cases passed (54.5%), below the 90% this story needs. Four cases fail because the financing details open with an unlabelled arrow instead of "More" (new bug BUG-001, Medium, pending — draft). One roadside case fails on the known stopping bug AP-2554 (High, In Progress). The Blocking question Q-012, about whether the roadside "Financing company" may be changed, is open.

---

## Executive Summary

The QA agent tested the "Financing information" section on the five product Generate Contract pages on Dev. Each case built its own vehicle, client, quote, financing and product.

What works:
- On the Extended warranty, Esthetic protection, GAP and creditor pages, the section shows a one-line resume of the quote's financing. Every value is right: company, CA$25,000.00, 60 months, 6.9900%, CA$494.91 Monthly.
- The detail rows are collapsed when the page loads and open with one click, showing the quote's values in plain words.
- The Esthetic page now has the section; it had none on 2026-11-15.
- A quote with no financing shows no financing value anywhere.
- An Esthetic contract (PNA-0000000048) is still generated from the redesigned page.
- Showing the financing never changed the quote's own financing.
- On the roadside page, the lender chosen is saved with the AutoShield contract (lenderId 469, BMO) and is not written onto the quote.

What fails:
- On all four non-roadside pages the control that opens the details is a bare arrow (tooltip "Financing details"), not "More". This is BUG-001, a draft because Jira writes are off this batch.
- On the roadside page, Purchase type is pre-filled CASH on a financed quote. Purchase type, Financed amount and Interest rate can all be changed, and the contracts went to AutoShield as CASH. This is AP-2554, already open (High); a re-check comment is drafted.
- Whether the roadside "Financing company" may be changed is not judged. AP-2546 and AP-2505 say opposite things, so Q-012 asks the author.

The story stays in QC.

---

## Test Metrics

_The pass rate is the share of test cases that passed, out of all cases except skipped ones; a blocked case counts as not passed._

| Metric | Value |
|---|:---:|
| Requirements covered | 4 of 4 |
| Total test cases | 11 |
| Passed | 6 (54.5%) |
| Failed | 5 (45.5%) |
| Blocked | 0 (one check inside AP2546_008 parked on Q-012) |
| Skipped | 0 |
| **Pass rate** | **54.5% (6 of 11)** |
| Pass rate threshold | 90% |
| Threshold met? | ❌ No |

**Defect Metrics:**

| Severity | Open | Resolved | Total known |
|---|:---:|:---:|:---:|
| Critical | 0 | 0 | 0 |
| High | 1 (AP-2554) | 0 | 1 |
| Medium | 1 (BUG-001 draft) | 0 | 1 |
| Low | 0 | 0 | 0 |
| **Total** | **2** | **0** | **2** |

Defect density: 1 new bug over 11 test cases this run (0.09 per case). AP-2554 was filed before this run; it is linked, not counted as new.

---

## Exit Criteria Assessment

_The conditions we agreed had to be true before testing could be called finished,
and whether each one actually holds. Anything marked ❌ is a reason not to ship yet._

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed | 100% | 100% (7 of 7: 001–004, 007, 008, 010) | ✅ |
| Pass rate | ≥ 90% | 54.5% (6 of 11) | ❌ |
| Critical bugs open | 0 | 0 | ✅ |
| Stopping bugs open | 0 | 1 — AP-2554 (High, In Progress, linked by this run) | ❌ |
| Blocking questions open | 0 | 1 (Q-012) | ❌ |
| Test report generated | Yes | Yes | ✅ |

---

## Requirement Coverage

_How much of each requirement we actually managed to test. A low percentage means
we cannot yet say whether that requirement works, not that it is broken._ Each case is counted under its main requirement.

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Resume shown, details collapsed (warranty, Esthetic, GAP, creditor) | 3 (005, 006, 007) | 3 | 0 | 0 | 100% |
| REQ-002 — "More" reveals the details | 4 (001, 002, 003, 004) | 0 | 4 | 0 | 100% |
| REQ-003 — Roadside financing form pre-filled, read-only except the company | 3 (008, 009, 011) | 2 | 1 | 0 | 100% |
| REQ-004 — Only the company saved with the roadside contract; quote financing unchanged | 1 (010) | 1 | 0 | 0 | 100% |
| **Total** | **11** | **6** | **5** | **0** | **100%** |

AP2546_001–004 also prove REQ-001 at step 3 (resume correct, rows collapsed) before failing REQ-002 at step 5. Parked on Q-012, not counted as a failure: the "Financing company can be changed" check in AP2546_008 step 4.

---

## Test Case Results

| TC ID | Result | Note |
|---|:---:|---|
| AP2546_001 | ❌ FAIL | Extended warranty (quote 6977): resume and collapse correct; details open with an unlabelled arrow, not "More" — BUG-001 (draft) |
| AP2546_002 | ❌ FAIL | Esthetic protection (6978): section now present, values correct; unlabelled arrow — BUG-001 (draft) |
| AP2546_003 | ❌ FAIL | GAP (6979): unlabelled arrow — BUG-001 (draft); same arrow as the AP-2504 draft BUG-005 |
| AP2546_004 | ❌ FAIL | Creditor (6980): unlabelled arrow — BUG-001 (draft); same arrow as the AP-2504 draft BUG-005 |
| AP2546_005 | ✅ PASS | Warranty page, no financing (6981): no financing card and no invented value (Q-005 accepted) |
| AP2546_006 | ✅ PASS | Esthetic (6982): the second click hides the details; blank company refused (AP-2459 holds); values kept |
| AP2546_007 | ✅ PASS | Esthetic contract PNA-0000000048, invoice #989 (6983); quote financing unchanged |
| AP2546_008 | ❌ FAIL | Roadside (6984): Purchase type CASH; type, amount and rate editable — AP-2554. Company editability parked on Q-012 |
| AP2546_009 | ✅ PASS | Roadside, company emptied (6985): accepted, AutoShield contract 2833; quote financing unchanged (Q-011 recorded) |
| AP2546_010 | ✅ PASS | Roadside, lender BMO (6986): contract 2834 lenderId 469 = BMO; quote keeps Desjardins |
| AP2546_011 | ✅ PASS | Roadside, no financing (6987): amount and rate empty, CASH, "Choose"; nothing invented |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| BUG-001 | Extended warranty, Esthetic protection, GAP and creditor contract pages open the “Financing information” details with an unlabelled arrow instead of “More” | Medium | P2 | REQ-002 | pending — draft | Draft |
| BUG-002 | Roadside contract page: financing not pre-filled (Purchase type CASH), financing values editable, contract sent as CASH | High | P1 | REQ-003 | [AP-2554](https://garantieavantageplus.atlassian.net/browse/AP-2554) | In Progress — linked, still reproduces |

---

## Open Questions

| ID | Impact | Status | Question | Effect on this run |
|---|---|---|---|---|
| Q-012 | Blocking | Open (new, R3 round 1) | AP-2546 "All fields are required and read-only except the “Financing company”" vs AP-2505 AC 3 "financing is read-only" (no exception): may the dealer change the roadside "Financing company"? | AP2546_008 step 4 company check parked; Dev lets the dealer change it |
| Q-008 | Judgement | Open | Which field set is "the current financing form" on the roadside page? | Recorded: Dev shows both a collapsed resume card (left column) and the Program Summary fields (Purchase type, Financed amount, Interest rate, Financing company) |
| Q-009 | Judgement | Open | Which screen proves the company saved in `road_side_protection_program`? | The contract details page: lenderId 469 = BMO on contract 2834; lender name empty |
| Q-011 | Judgement | Open | Is the roadside "Financing company" required? | Recorded: no required marker; an empty company is accepted (contract 2833) |
| Q-010 | Info | Open | Decisions taken outside Jira? | No effect |

Q-008, Q-009 and Q-011 only record behaviour, so they stay here and are not raised in the story comment (template §4.1).

---

## Outcome Plan (Gate D — for reviewer R4)

| Item | Plan | Reason |
|---|---|---|
| AP-2546 status | **Stays in QC**, assignee unchanged (Vinh Le - QC) | All three Gate D checks fail: pass rate 54.5% < story_pass_threshold 90; stopping bug AP-2554 (High, In Progress) open and linked; Blocking question Q-012 open |
| AP-2546 comment | Draft `comments/AP-2546_story-comment_2026-11-23.md` (template §4.1): all 11 cases (5 failed listed, 6 passed as one line), BUG-001 "pending — draft" and AP-2554, Q-012 with `AP-2546_Q-012_highlighted.png`; tags Nicolas-Eric Tain (reporter, confirmed in Jira 2026-11-23) and Minh Lưu | Addressee rule (reporter) and the batch ruling |
| Q-012 on AP-2505 | Draft `comments/AP-2505_question-Q-012_2026-11-23.md` — same question, same image, tags Nicolas-Eric Tain (AP-2505 reporter, confirmed) and Minh Lưu | The conflict involves AP-2505's own AC |
| BUG-001 | Draft `comments/AP-2546_newbug-001_2026-11-23.md`, filed when Jira posts are allowed — **after** AP-2504's draft BUG-005 is filed unchanged, so the second link can carry its key | Gate C R3 round 1, rule C4 |
| AP-2554 | Draft re-check comment `comments/AP-2554_comment_2026-11-23.md`; no status or assignee change | Gate C R3 round 1, rule C2 |
| Automation (s8) | Not eligible | Pass rate < 90% and AP-2554 (High) is open |

All Jira actions are drafts. No Jira write was made in this batch.

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2546_requirements-analysis.md` | 2026-11-19 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2546_test-plan.md` | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2546_TestCases_001-005.md`, `_006-010.md`, `_011-011.md` | 2026-11-19 (results 2026-11-23) |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2546_2026-11-23.md` | 2026-11-23 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2546_bug-report.md` | 2026-11-23 |
| Jira drafts | `qa-artifacts/5-testing-report/comments/AP-2546_newbug-001_2026-11-23.md`, `AP-2554_comment_2026-11-23.md`, `AP-2505_question-Q-012_2026-11-23.md`, `AP-2546_story-comment_2026-11-23.md` | 2026-11-23 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/` (files carrying "Nov23", four values files, `AP2546_PageAndSubmitResponses_Nov23_network.txt`, `AP-2546_Q-008/009/011/012_highlighted.png`) | 2026-11-23 |
| Review record | `qa-artifacts/7-reviews/AP-2546_review.md` (R1, R2, R3 round 1) | 2026-11-23 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2546_test-report.md` | 2026-11-23 |

---

## Risks and Observations

- **Roadside contracts go to AutoShield as CASH.** Contracts 2833 and 2834 are real AutoShield contracts carrying purchaseType CASH on financed quotes (AP-2554). They sit in AutoShield's test storage, not production.
- **Card position (recorded only; AP-2546 does not say where the card goes).** On the four non-roadside pages the card is first in the right column; on the roadside page it is in the left column. AP-2503 and AP-2504 place it in the left column — the AP-2504 draft BUG-005 covers that for GAP and creditor.
- **The roadside lender name is empty on the contract page** although the lender id is saved (contract 2834). This is noted in the AP-2554 comment.
- **Refused Esthetic submit:** a red count "1" appears on "Financing information" though the error is in "Product Summary" (AP-2550 area, not judged here).
- **AP-2538** (raw codes) was not seen: every detail row reads "Monthly" / "Financing".
- **Records left on Dev** (the cleanup source is missing; nothing voided or cancelled): vehicles 1415–1425, quotes 6977–6987 (clients `client.stage.2546001`–`2546011@yopmail.com`), Esthetic contract PNA-0000000048 (invoice #989), AutoShield contracts 2833 and 2834 (open).

---

## Recommendations

1. File AP-2504's draft BUG-005 unchanged, then BUG-001, when Jira posts are allowed. Label the financing toggle "More" on all four product pages.
2. Fix AP-2554: pre-fill Purchase type from the quote's financing type and lock Purchase type, Financed amount and Interest rate.
3. Get Q-012 answered by the author (AP-2546 / AP-2505) before the roadside "Financing company" can be judged.
4. Re-test with `AP-2546 --from execute` once BUG-001 and AP-2554 are fixed and Q-012 is answered.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | FAIL | _(automated)_ | 2026-11-23 |
| QA Lead | Not known — not named in the registry | Pending | | |
| Development Lead | Not known — not named in the registry | Pending | | |
| Product Owner | Nicolas-Eric Tain (ticket reporter) | Pending | | |
