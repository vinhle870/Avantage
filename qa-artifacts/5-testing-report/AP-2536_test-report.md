# Test Execution Report

**Report ID:** TR-20261123-AP2536
**Project:** Avantage Plus v2 — Dealer portal, AP-2536: Cancelling a quote's Chubb protection (GAP / creditor insurance)
**Test Cycle:** AP-2536 single-ticket STLC run, run folder no-sprint, batch 2026-11-23 (Wave 2 slot 5)
**Application version:** Not known — the Dev site does not show a build number.
**Tested on: Dev** — `https://v2dev.garantieavantageplus.ca` (registry `execution_env: Dev`)
**Date:** 2026-11-23
**Prepared by:** QA Agent — Test Reporter Skill (stlc-worker, stage report)

> **Draft mode.** No Jira write was made in this run. The story comment and the AP-2539 comment
> are drafts in `qa-artifacts/5-testing-report/comments/`, waiting for the QA to post them.

---

## Verdict

> # ❌ FAIL — Not Ready

**Rationale:** only 6 of 16 test cases passed (37.5%), far below the 90% threshold. None failed: everything that could be tested works. But the cancellation itself — saving it, the email, and the cancelled display — could not be tested at all. Three Blocking questions to the author are unanswered (Q-001, Q-006, Q-007), and the contract PDF still fails with a server error (AP-2539, High, open). The risk of shipping now is that cancelling a Chubb contract has never been seen to work.

---

## Executive Summary

QA tested the new way for a dealer to cancel a quote's GAP or creditor (Chubb) insurance contract. The test covered five requirements with sixteen test cases on the Dev environment. Six cases passed and none failed. The contract number on the quote page is now a red link that opens the contract's own page, and the download icon is still beside it. The contract page has a "Cancel" button that asks for one of the five extended-warranty reasons, and closing that pop-up without saving leaves the contract active. Ten cases are blocked. Nine of them need answers the author has not given yet: what the contract page should show (Q-001), who receives the cancellation email (Q-006), and where that email can safely go on Dev (Q-007). Without that last answer QA cannot click "Save", because Dev would email a real outside mailbox. The tenth is blocked because the contract PDF still answers HTTP 500 (AP-2539). The story stays in QC until those answers and that fix arrive.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 5 of 5 (3 with at least one PASS) |
| Total test cases | 16 |
| Passed | 6 (37.5%) |
| Failed | 0 (0%) |
| Blocked | 10 (62.5%) |
| Skipped | 0 |
| **Pass rate** | **37.5% (6 of 16; SKIPPED excluded, none)** |
| Pass rate threshold | 90% |
| Threshold met? | ❌ No |

**Defect Metrics:**

| Severity | Open | Resolved | Total Found |
|---|:---:|:---:|:---:|
| Critical | 0 | 0 | 0 |
| High | 1 (AP-2539, existing, linked — blocks AP2536_003) | 0 | 0 new |
| Medium | 0 | 0 | 0 |
| Low | 0 | 0 | 0 |
| **Total** | **1 linked** | **0** | **0 new** |

---

## Exit Criteria Assessment

_The conditions we agreed had to be true before testing could be called finished,
and whether each one actually holds. Anything marked ❌ is a reason not to ship yet._

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed (PASS, FAIL or BLOCKED with a named reason) | 100% | 100% (11 High cases: 4 PASS, 7 BLOCKED with a named question or data reason) | ✅ |
| Pass rate | ≥ 90% | 37.5% (6 of 16) | ❌ |
| Critical bugs open | 0 | 0 | ✅ |
| High bugs open from this run / no stopping bug | 0 | 0 new; 1 linked stopping bug — AP-2539 (High; blocks AP2536_003) | ❌ |
| No Blocking question open | 0 | 3 — Q-001, Q-006, Q-007 (asked in comment 19593, 2026-11-19, unanswered) | ❌ |
| Test report generated | Yes | Yes | ✅ |

---

## Requirement Coverage

_How much of each requirement we actually managed to test. A low percentage means
we cannot yet say whether that requirement works, not that it is broken._

Each case is counted once, under its main requirement.

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Contract number links to the contract page; download icon kept | 4 (001, 002, 003, 004) | 3 | 0 | 1 | 75% |
| REQ-002 — Contract detail page | 4 (005, 006, 007, 016) | 1 | 0 | 3 | 25% |
| REQ-003 — "Cancel" opens the reason pop-up | 2 (008, 009) | 2 | 0 | 0 | 100% |
| REQ-004 — "Save": email, stored data, success message | 4 (010, 011, 012, 014) | 0 | 0 | 4 | 0% |
| REQ-005 — Cancelled status on the quote page | 2 (013, 015) | 0 | 0 | 2 | 0% |
| **Total** | **16** | **6** | **0** | **10** | **37.5%** |

### Test case results

| TC ID | Title | Result | Note |
|---|---|:---:|---|
| AP2536_001 | GAP contract number is a red link to the GAP contract page | ✅ PASS | `/quote/6935/gap/insurance`, same tab, Cancel present |
| AP2536_002 | Creditor contract number is a red link to its page | ✅ PASS | `/quote/6936/chubb/insurance`, same tab |
| AP2536_003 | Rows with a contract keep their download icon | 🚫 BLOCKED | Icons present; PDFs HTTP 500 — AP-2539 |
| AP2536_004 | Rows without a contract keep "⋯", no link | ✅ PASS | Edit · Generate Contract · Delete; also after reload |
| AP2536_005 | GAP contract page view | 🚫 BLOCKED | Q-001 |
| AP2536_006 | Creditor contract page view | 🚫 BLOCKED | Q-001 |
| AP2536_007 | Typed address without a contract | ✅ PASS | HTTP 404 page, nothing created |
| AP2536_008 | "Cancel" offers the five extended-warranty reasons | ✅ PASS | No admin-only reason; Escape closes |
| AP2536_009 | Closing the creditor pop-up without Save | ✅ PASS | Outside click closes; contract still active |
| AP2536_010 | Save with no reason | 🚫 BLOCKED | Q-007 |
| AP2536_011 | Save cancels a GAP contract and emails | 🚫 BLOCKED | Q-007, Q-006 |
| AP2536_012 | Save cancels a creditor contract and emails | 🚫 BLOCKED | Q-007, Q-006 |
| AP2536_013 | Quote page shows a cancelled GAP contract | 🚫 BLOCKED | Q-001, Q-007 |
| AP2536_014 | No second cancel | 🚫 BLOCKED | Q-007 |
| AP2536_015 | Cancelling GAP leaves the creditor contract active | 🚫 BLOCKED | Q-007 |
| AP2536_016 | Another dealer sees no contract, no Cancel | 🚫 BLOCKED | Test data not on Dev |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| — (existing) | GAP and creditor (Chubb) contract PDF links answer HTTP 500 on Dev — blocks AP2536_003 | High | P1 | REQ-001, REQ-002 | [AP-2539](https://garantieavantageplus.atlassian.net/browse/AP-2539) | Open (Backlog) |

No new bug was found. Gate C was skipped because no case failed (qa-reviewer R3 round 1, APPROVE 0/0/3).

---

## Outcome plan (Gate D, rule §3.1 — for qa-reviewer R4; draft only)

- **AP-2536 stays in QC and is not moved to Ready for release. The assignee is unchanged (Vinh Le - QC).** All three checks fail:
  - Pass rate: 6 ÷ (16 − 0 SKIPPED) = 37.5%, below the 90% threshold.
  - Stopping bug: AP-2539 is open, High, and blocked AP2536_003.
  - Blocking questions: Q-001, Q-006 and Q-007 are Open.
- **Story result comment:** drafted in `comments/AP-2536_comment_2026-11-23.md`, not posted.
  - It lists the 6 PASS, the 10 BLOCKED with their causes, and AP-2539.
  - It mentions the reporter, Nicolas-Eric Tain, and Minh Lưu. It refers to Q-001, Q-006 and Q-007 as already asked in comment 19593 and does not re-ask them or re-attach the Q-001 image.
  - It carries the Q-001, Q-002, Q-004 and Q-011 observations as records only.
  - Its last line is "Not moved to Ready for release: 37.5% < 90%, AP-2539 blocks AP2536_003, Q-001/Q-006/Q-007 open".
- **AP-2539:** a draft "still reproduces" comment in `comments/AP-2539_comment-2536_2026-11-23.md`, with quote ids 6935–6937, 6940, 6941 and the network file. No status change and no re-assignment: the bug is in Backlog, not the QA status.
- **Automation gate:** not met (37.5% < 90%, and AP-2539 High is open and linked).

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirement capture | `requirements/AP-2536-cancelling-a-quotes-chubb-protection-gap.md` | 2026-11-19 |
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2536_requirements-analysis.md` | 2026-11-19 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2536_test-plan.md` | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2536_TestCases_001-005.md`, `_006-010.md`, `_011-015.md`, `_016-016.md` | 2026-11-19 (results 2026-11-23) |
| Review findings | `qa-artifacts/3-test-cases/AP2536_ReviewFindings_2026-11-19.md` | 2026-11-19 |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2536_2026-11-23.md` | 2026-11-23 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2536_bug-report.md` | 2026-11-23 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/` (16 PNG for this run + 7 TXT; plus `AP-2536_Q-001_highlighted.png` from 2026-11-19) | 2026-11-23 |
| Comment drafts | `qa-artifacts/5-testing-report/comments/AP-2536_comment_2026-11-23.md`, `AP-2539_comment-2536_2026-11-23.md` | 2026-11-23 |
| Review record | `qa-artifacts/7-reviews/AP-2536_review.md` | 2026-11-19 / 2026-11-23 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2536_test-report.md` | 2026-11-23 |

---

## Risks and Observations

- **The cancellation itself is unproven.** No "Save" was clicked, so it is not known whether a cancellation is stored, which reason is saved, whether the success message appears, whether the email goes out and to whom, or how the quote page marks a cancelled contract. These are the core of the story. They need Q-007 (a safe email destination on Dev) before any test can run, plus Q-006 and Q-001 to judge the result.
- **The contract PDF fails on every contract page.** The new page embeds the PDF, and on Dev it shows the French error page (AP-2539, HTTP 500). A dealer opening the page to cancel sees an error where the contract should be.
- **Other-dealer access is untested.** AP2536_016 (High) needs a second dealer login that no other ticket reserves; the `test-data` source has none.
- **Records for the author (not judged):** Cancel is a header button on the contract page, not on the quote row, and the page does not show the contract number as text (Q-001). The address word is `gap` / `chubb` (Q-002). The pop-up has no × icon; Escape or a click outside closes it; the reason list has no empty choice (Q-004). A typed address without a contract gives a 404 page (Q-011).
- **Test data left on Dev:** quotes 6935–6941; GAP contracts AVPG000088–090; creditor contracts AVP000195–197. Nothing was cancelled, no invoice was created.
