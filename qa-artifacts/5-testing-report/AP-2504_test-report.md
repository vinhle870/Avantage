# Test Execution Report

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-005 → **AP-2580** (Medium). Story comment 19610. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Report ID:** TR-20261123-001 (replaces TR-20261103-001)
**Project:** Avantage Plus v2 — Dealer portal
**Test Cycle:** AP-2504 — Generate contract for a quote's GAP/Creditor Insurance product (single-ticket STLC run, run folder no-sprint; batch 2026-11-23, draft mode)
**Application version:** Not known — Dev does not show a build number
**Date:** 2026-11-23
**Prepared by:** QA Agent — Test Reporter Skill
**Environment:** Dev — `https://v2dev.garantieavantageplus.ca/`, Dealer portal (dealer 1380, "Test QA staging"). Staging was not checked.

---

## Verdict

> # ❌ FAIL — Not Ready for Release

**Rationale:** 7 of 11 test cases passed (63.6%), below the 90% this story needs. Three cases fail on the contract-page layout (new bug BUG-005, Medium, pending — draft). The stopping bug AP-2539 (High, contract PDFs HTTP 500) is still open. Two Blocking questions are open: Q-001 (which row's action AC 1 means) and Q-015 (which card headings are intended).

---

## Executive Summary

The QA agent re-tested the full-page "Generate Contract" screens for GAP and creditor insurance on Dev, with the 11 cases re-designed on 2026-11-19 after the check-out Stories were delivered. All the behaviour works:
- Both product rows open their own page in the same tab.
- The vehicle, owner and co-owner are pre-filled correctly. Only the VIN can be changed in the vehicle card.
- A valid submit creates a real Chubb contract and brings the dealer back to the quote with the client updated: GAP AVPG000087 and creditor AVP000194.
- An emptied last name is refused inside the owner card.
- A second GAP contract cannot be made.

Three cases fail on how the pages look, a change since 2026-11-03:
- The financing card is now in the right column.
- Its detail opens with an unlabelled arrow instead of "More".
- The owner card is headed "Owner identification".

This is one new bug (BUG-005), written as a draft because Jira posts are blocked in this batch. Two headings, "Vehicle identification" and "Program Summary", are AP-2504's own wording but differ from AP-2544 and AP-2550. They are not failed; a new question, Q-015, asks which is intended.

One case cannot run until Q-001 is answered. The Chubb contract PDFs still return an error page (AP-2539, High, older than this story). The raw financing codes of AP-2538 are gone. The story stays in QC.

---

## Test Metrics

_The pass rate is the share of test cases that passed, out of all cases except skipped ones; a blocked case counts as not passed._

| Metric | Value |
|---|:---:|
| Requirements covered | 5 of 5 |
| Total test cases | 11 |
| Passed | 7 (63.6%) |
| Failed | 3 (27.3%) |
| Blocked | 1 (9.1%) |
| Skipped | 0 |
| **Pass rate** | **63.6%** |
| Pass rate threshold | 90% |
| Threshold met? | ❌ No |

**Defect Metrics:**

| Severity | Open | Resolved | Total known |
|---|:---:|:---:|:---:|
| Critical | 0 | 0 | 0 |
| High | 1 (AP-2539) | 0 | 1 |
| Medium | 2 (BUG-005 draft, AP-2538) | 0 | 2 |
| Low | 2 (AP-2540, AP-2541) | 0 | 2 |
| **Total** | **5** | **0** | **5** |

Defect density: 1 new bug over 11 test cases this run (0.09 per case). BUG-005 counts against AP-2504. AP-2539 is older than this change, AP-2541 is outside the story, and AP-2540 is a wrong message on a behaviour the story does not describe. AP-2538's raw-code half no longer reproduces; its French-label half was not re-checked.

---

## Exit Criteria Assessment

_The conditions we agreed had to be true before testing could be called finished,
and whether each one actually holds. Anything marked ❌ is a reason not to ship yet._

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed | 100% | 87.5% (7 of 8 — AP2504_002 blocked by Q-001) | ❌ |
| Pass rate | ≥ 90% | 63.6% (7 of 11) | ❌ |
| Critical bugs open | 0 | 0 | ✅ |
| Stopping bugs open | 0 | 1 — AP-2539 (High, open; stopping by severity, routing §3.1) | ❌ |
| Blocking questions open | 0 | 2 (Q-001, Q-015) | ❌ |
| Test report generated | Yes | Yes | ✅ |

---

## Requirement Coverage

_How much of each requirement we actually managed to test. A low percentage means
we cannot yet say whether that requirement works, not that it is broken._ Each case is counted under its main requirement.

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — GAP "Generate Contract" opens a dedicated page in the same tab | 3 (001, 002, 009) | 2 | 0 | 1 | 67% |
| REQ-002 — Two-column layout, card names, co-owner card | 2 (003, 004) | 1 | 1 | 0 | 100% |
| REQ-003 — Pre-filled values, vehicle read-only except VIN, read-only financing | 2 (005, 006) | 1 | 1 | 0 | 100% |
| REQ-004 — Submit creates the contract, lands on details, client updated; validation | 2 (007, 008) | 2 | 0 | 0 | 100% |
| REQ-005 — Creditor insurance page and contract | 2 (010, 011) | 1 | 1 | 0 | 100% |
| **Total** | **11** | **7** | **3** | **1** | **91%** |

Steps parked on Q-015 (not counted as failures): the vehicle-card heading in AP2504_003 step 3 and AP2504_010 step 4, all of AP2504_003 step 4 ("Program Summary"), and the summary heading in AP2504_010 step 4.

---

## Test Case Results

| TC ID | Result | Note |
|---|:---:|---|
| AP2504_001 | ✅ PASS | GAP row opens `/quote/6920/insurance/create-contract/gap` in the same tab, no modal |
| AP2504_002 | 🚫 BLOCKED | Q-001 — which row's action AC 1 means |
| AP2504_003 | ❌ FAIL | Financing card in the right column; owner card "Owner identification" — BUG-005 (draft). Step 4 BLOCKED by Q-015 |
| AP2504_004 | ✅ PASS | Co-owner card pre-filled, inline inputs editable |
| AP2504_005 | ✅ PASS | Vehicle read-only except the VIN; owner fields editable |
| AP2504_006 | ❌ FAIL | Unlabelled arrow, no "More" — BUG-005 (draft). Values correct; AP-2538 raw codes gone |
| AP2504_007 | ✅ PASS | AVPG000087; lands on details; client Work phone saved as 5145550277 (re-checked); PDF HTTP 500 recorded (AP-2539) |
| AP2504_008 | ✅ PASS | "This value should not be blank." with count "1" in the owner card; no contract |
| AP2504_009 | ✅ PASS | No second contract; redirect flash "Creditor insurance already created" (AP-2540) |
| AP2504_010 | ❌ FAIL | Creditor page: same layout faults — BUG-005 (draft); headings Q-015 |
| AP2504_011 | ✅ PASS | AVP000194; lands on details; PDF HTTP 500 recorded (AP-2539) |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| BUG-005 | GAP and creditor contract pages: "Financing information" in the right column, unlabelled arrow instead of "More", owner card "Owner identification" | Medium | P2 | REQ-002, REQ-003, REQ-005 | pending — draft | Draft |
| BUG-001 | Financing information shows raw codes; French labels | Medium | P2 | REQ-003 | [AP-2538](https://garantieavantageplus.atlassian.net/browse/AP-2538) | Backlog — raw-code half no longer reproduces; French-label half not re-checked |
| BUG-002 | Chubb contract PDFs answer HTTP 500 | High | P2 | Outside AP-2504 | [AP-2539](https://garantieavantageplus.atlassian.net/browse/AP-2539) | Backlog — still reproduces |
| BUG-003 | "Creditor insurance already created" on the GAP page | Low | P4 | REQ-001 | [AP-2540](https://garantieavantageplus.atlassian.net/browse/AP-2540) | Backlog — still reproduces |
| BUG-004 | Co-applicant date of birth one day early on the quote page | Low | P4 | Outside AP-2504 | [AP-2541](https://garantieavantageplus.atlassian.net/browse/AP-2541) | Backlog — still reproduces |

---

## Outcome Plan (Gate D — for reviewer R4)

| Item | Plan | Reason |
|---|---|---|
| AP-2504 status | **Stays in QC**, assignee unchanged | Pass rate 63.6% < story_pass_threshold 90; stopping bug AP-2539 (High) open; Blocking questions Q-001 and Q-015 open; story_fail_status = — |
| AP-2504 comment | Draft `comments/AP-2504_comment_2026-11-23.md` (template §4.1). It lists AP-2539, AP-2540 and AP-2541 as still open and BUG-005 as "pending — draft". It tags Nicolas-Eric Tain (reporter) together with Minh Lưu, whose answer or confirmation counts, and asks Minh to answer or confirm Q-001 and Q-015 | Addressee rule (reporter) and today's ruling — R4 round 1 E-4 |
| Q-015 | `comments/AP-2504_question-Q-015_2026-11-23.md` is **not to be posted on AP-2504** — Q-015 is carried by the s7 story comment; the file is kept as the text the orchestrator raises on AP-2544 and AP-2550 | R3 round 1 F-1; R4 round 1 E-5 |
| AP-2538 | Draft observation comment `comments/AP-2538_comment_2026-11-23.md`: raw codes not reproduced, French-label half not re-checked; **no status change** | Not handed to QA for re-test; closing it is a triage decision |
| BUG-005 | Draft `comments/AP-2504_newbug-005_2026-11-23.md`; filed when Jira posts are allowed | Gate C R3 round 2 |
| AP-2539, AP-2540, AP-2541 | No action (record-only, still open) | Not FAILs this run |
| Automation (s8) | Not eligible | Pass rate < 90% and AP-2539 (High) is open |
| Gate D rule check (routing §3.1) | All three checks fail: pass rate 63.6% < 90; stopping bug AP-2539 (High) open; Q-001 and Q-015 Blocking + Open | R4 round 1 |

All Jira actions are drafts. No Jira write was made in this batch.

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2504_requirements-analysis.md` | 2026-11-19 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2504_test-plan.md` (v2.0) | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2504_TestCases_001-005.md`, `_006-010.md`, `_011-011.md` | 2026-11-19 (results 2026-11-23) |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2504_2026-11-23.md` | 2026-11-23 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2504_bug-report.md` | 2026-11-23 |
| Jira drafts | `qa-artifacts/5-testing-report/comments/AP-2504_newbug-005_2026-11-23.md`, `AP-2504_question-Q-015_2026-11-23.md`, `AP-2504_comment_2026-11-23.md`, `AP-2538_comment_2026-11-23.md` | 2026-11-23 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2504/` (files carrying "Nov23", `AP-2504_Q-015_highlighted.png`, `AP2504_PageAndPdfResponses-Nov23_network.txt`, `AP2504_007-step4-values.txt`) | 2026-11-23 |
| Review record | `qa-artifacts/7-reviews/AP-2504_review.md` (R3 rounds 1 – 2) | 2026-11-23 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2504_test-report.md` | 2026-11-23 |

---

## Risks and Observations

- **Two acceptance-criterion points cannot be judged.**
  - AC 1's row (Q-001): unanswered since comments 19460 and 19533.
  - AC 2's card headings (Q-015): AP-2504 and AP-2544 / AP-2550 disagree.
  - The story cannot reach Ready for release while either is open.
- **The page layout changed between 2026-11-03 and 2026-11-23** without a ticket naming it. The check-out work may still be reshaping these pages, so a re-test should follow the fix of BUG-005 and the answer to Q-015.
- **Chubb contract PDFs still fail on Dev** (AP-2539, High). Dealers can create the contracts but cannot print them. This also keeps the ticket out of automation.
- **No invoice** is created for either Chubb contract (newest invoice still 971). This is recorded only; Q-008 and Q-009 cover it.
- **AP-2545 observation, passed to its own run:** the owner card shows "Indian status certificate" and "Drivers license", which AP-2545 says are not shown. No AP-2504 case judges it.
- **Real contracts were left on Dev.** The cleanup source is missing and Chubb contracts cannot be deleted from the portal:
  - Quotes 6920 – 6924, with clients `client.stage.2504001/004/007/008/010.1123@yopmail.com`.
  - The co-applicant on quote 6921.
  - GAP contract AVPG000087 (quote 6922) and creditor contract AVP000194 (quote 6924).

---

## Recommendations

1. File BUG-005 when Jira posts are allowed. Fix it by moving "Financing information" back to the left column, labelling its toggle "More" and heading the owner card "Owner information". Then re-test with `AP-2504 --from execute`.
2. Get answers to Q-001 and Q-015 from the author or product owner. AP2504_002 and the parked heading checks need them.
3. Triage AP-2538: re-check its French-label half before closing it.
4. Triage AP-2539 (High) together with AP-2512 and AP-2519. All three are document PDFs answering HTTP 500 on Dev.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | FAIL | _(automated)_ | 2026-11-23 |
| QA Lead | Not known — not named in the registry | Pending | | |
| Development Lead | Not known — not named in the registry | Pending | | |
| Product Owner | Nicolas-Eric Tain (ticket reporter) | Pending | | |
