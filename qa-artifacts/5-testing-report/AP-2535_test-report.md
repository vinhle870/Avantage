# Test Execution Report

**Report ID:** TR-20261123-002
**Project:** Avantage Plus v2 — Dealer portal, AP-2535: Cancelling a quote's Esthetic protection
**Test Cycle:** AP-2535 single-ticket STLC run, run folder no-sprint, batch 2026-11-23 (Wave 2)
**Application version:** Not known — the Dev site does not show a build number.
**Tested on: Dev** — `https://v2dev.garantieavantageplus.ca` (registry `execution_env: Dev`)
**Date:** 2026-11-23
**Prepared by:** QA Agent — Test Reporter Skill (stlc-worker, stage report)

> **Draft mode.** No Jira write was made in this run. The story comment and the AP-2512 comment
> are drafts in `qa-artifacts/5-testing-report/comments/`, waiting for the QA to post them.

---

## Verdict

> # ⚠️ CONDITIONAL PASS — Ship with conditions

**Rationale:** 9 of 10 test cases passed (90%), which meets the 90% threshold, and no case failed. The one blocked case could not check the contract PDF because of an open High bug (AP-2512), so that part of the contract page is unproven and the story is not moved to Ready for release.

---

## Executive Summary

QA tested the new way for a dealer to cancel a quote's Esthetic protection contract. The test covered five requirements with ten test cases on the Dev environment. Nine cases passed and none failed. A dealer can now open the contract from the red contract number on the quote page. The contract page shows a "Cancel" button that asks for one of the five extended-warranty reasons. Closing the pop-up without saving changes nothing, and saving cancels the contract and shows a success message. The quote page then marks the contract "Cancelled", just as it does for an extended warranty. One case was blocked: the contract PDF on the new page still fails with a server error (AP-2512, High, open). That bug has to be fixed before the page can be called complete. One question remains for the author: should a paid contract still be cancellable? Today it is not.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 5 of 5 |
| Total test cases | 10 |
| Passed | 9 (90%) |
| Failed | 0 (0%) |
| Blocked | 1 |
| Skipped | 0 |
| **Pass rate** | **90% (9 of 10; SKIPPED excluded, none)** |
| Pass rate threshold | 90% |
| Threshold met? | ✅ Yes |

**Defect Metrics:**

| Severity | Open | Resolved | Total Found |
|---|:---:|:---:|:---:|
| Critical | 0 | 0 | 0 |
| High | 1 (AP-2512, existing, linked — blocks AP2535_003) | 0 | 0 new |
| Medium | 0 | 0 | 0 |
| Low | 0 | 0 | 0 |
| **Total** | **1 linked** | **0** | **0 new** |

---

## Exit Criteria Assessment

_The conditions we agreed had to be true before testing could be called finished,
and whether each one actually holds. Anything marked ❌ is a reason not to ship yet._

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed | 100% | 100% (6 of 6 High cases ran and passed) | ✅ |
| Pass rate | ≥ 90% | 90% (9 of 10) | ✅ |
| Critical bugs open | 0 | 0 | ✅ |
| No stopping bug linked to this run | 0 | 1 — AP-2512 (High; blocks AP2535_003) | ❌ |
| No Blocking question open | 0 | 0 (Q-001 is a Judgement question) | ✅ |
| Test report generated | Yes | Yes | ✅ |

---

## Requirement Coverage

_How much of each requirement we actually managed to test. A low percentage means
we cannot yet say whether that requirement works, not that it is broken._

Each case is counted once, under its main requirement.

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Contract number links to the contract page | 1 (001) | 1 | 0 | 0 | 100% |
| REQ-002 — Contract page view | 3 (002, 003, 009) | 2 | 0 | 1 | 67% |
| REQ-003 — "Cancel" opens the reason modal | 2 (004, 010) | 2 | 0 | 0 | 100% |
| REQ-004 — "Save" records the cancellation | 3 (005, 006, 008) | 3 | 0 | 0 | 100% |
| REQ-005 — Quote page shows "Cancelled" | 1 (007) | 1 | 0 | 0 | 100% |
| **Total** | **10** | **9** | **0** | **1** | **90%** |

### Test case results

| TC ID | Title | Result | Note |
|---|---|:---:|---|
| AP2535_001 | Contract number is a red link to the contract page | ✅ PASS | Opens `/quote/{id}/permaplate-contract` in the same tab |
| AP2535_002 | Contract page heading, Cancel, Details, Quote and PDF buttons | ✅ PASS | Matches image A4; "Quote" opens this quote |
| AP2535_003 | Contract PDF embedded and in a new tab | 🚫 BLOCKED | AP-2512: HTTP 500 in both places |
| AP2535_004 | "Cancel" offers the five extended-warranty reasons | ✅ PASS | No admin-only reason |
| AP2535_005 | Leaving the pop-up without Save keeps the contract | ✅ PASS | Escape closes it; a reason is always pre-selected |
| AP2535_006 | Save cancels the contract with a success message | ✅ PASS | Reason and date persist after a reload |
| AP2535_007 | Quote page marks the contract "Cancelled" | ✅ PASS | Same marker as a cancelled extended warranty |
| AP2535_008 | A second cancel from a stale tab | ✅ PASS | Redirected to the cancelled page; no second save |
| AP2535_009 | Contract address on a quote with no contract | ✅ PASS | "Page not found" (404), quote unchanged |
| AP2535_010 | Paid contract (record-only, Q-001) | ✅ PASS | No "Cancel" once the invoice is paid in full |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| — (existing) | Downloading a Permaplate contract PDF returns an HTTP 500 error page on Dev — blocks AP2535_003 | High | P1 | REQ-002 | [AP-2512](https://garantieavantageplus.atlassian.net/browse/AP-2512) | Open (Backlog) |

No new bug was found. Gate C was skipped because no case failed (qa-reviewer R3).

---

## Outcome plan (Gate D, rule §3.1 — for qa-reviewer R4; draft only)

- **AP-2535 stays in QC and is not moved to Ready for release. The assignee is unchanged.**
  - The pass rate check holds: 9 ÷ (10 − 0 SKIPPED) = 90%, which meets the 90% threshold.
  - The blocking-question check holds: no Blocking question is open.
  - The stopping-bug check fails. AP-2512 is open, it is High, and it blocked AP2535_003.
- **Story result comment:** drafted in `comments/AP-2535_comment_2026-11-23.md`, not posted.
  - It mentions the reporter, Nicolas-Eric Tain, and Minh Lưu. It asks Q-001: should a paid contract still offer "Cancel"? It cites the AP-1875 "payment pending" condition, per R1 F-1.
  - It carries the two observations: the light-red cancelled icon, and the French 404 page.
  - Its last line is "Not moved to Ready for release: AP-2512 blocks AP2535_003".
- **AP-2512:** a draft "still reproduces" comment in `comments/AP-2512_comment-2535_2026-11-23.md`. It notes that the Admin page renders `permaplate-40.pdf`. There is no status change and no re-assignment: the bug is in Backlog, not the QA status. The AP-2428 run's own draft for AP-2512 is kept.
- **Automation gate:** not met while AP-2512 (High) stays open and linked to this run.

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirement capture | `requirements/AP-2535-cancelling-a-quotes-esthetic-protection.md` | 2026-11-19 |
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2535_requirements-analysis.md` | 2026-11-19 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2535_test-plan.md` | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2535_TestCases_001-005.md`, `AP2535_TestCases_006-010.md` | 2026-11-19 (results 2026-11-23) |
| Review findings | `qa-artifacts/3-test-cases/AP2535_ReviewFindings_2026-11-19.md` | 2026-11-19 |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2535_2026-11-23.md` | 2026-11-23 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2535_bug-report.md` | 2026-11-23 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/` (30 PNG + 12 TXT; 29 + 11 at the first execution, then 1 + 1 from the R3 rework) | 2026-11-23 |
| Comment drafts | `qa-artifacts/5-testing-report/comments/AP-2535_comment_2026-11-23.md`, `AP-2512_comment-2535_2026-11-23.md` | 2026-11-23 |
| Review record | `qa-artifacts/7-reviews/AP-2535_review.md` | 2026-11-19 / 2026-11-23 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2535_test-report.md` | 2026-11-23 |

---

## Risks and Observations

- **The contract PDF is unproven.** The contract page exists partly to show the contract PDF, and on Dev that PDF still fails with HTTP 500 (AP-2512). A dealer opening the page sees an error page where the contract should be. The Admin contract page renders the same contract's PDF (`permaplate-40.pdf`), so the failure is in the dealer download address. Which document the page should show (Q-008) could not be observed.
- **Paid contracts cannot be cancelled on Dev (Q-001, open).** Once the contract's invoice is paid in full, the contract page offers no "Cancel" and gives no message. That follows Ken Nguyen's 2026-11-03 comment, not the AC field, which has no paid rule. The author's answer decides whether this is right.
- **What a cancel saves is only partly visible (Q-005).** QA has no database access. The reason and date appear on the dealer contract page ("Cancelled - <reason> (<date>)"). The time of day and the cancelling user are not shown anywhere, so `cancelled_by_id` could not be confirmed. The Admin contract page shows no cancel data.
- **Side effects of a cancel (Q-007, Q-010).** The invoice stays "Payment pending" with the same amount, and no credit memo is made. "Download all documents" disappears when the quote's only contract is cancelled. The Subtotal still counts the cancelled CA$80.00 (review proposal 1, not promoted).
- **Not observable:** the extended-warranty notification email (AP-1755) cannot be seen with QA's accounts, so whether a cancel sends one is not tested (Q-007, R2 F-4).
- **Cosmetic, not filed:** the cancelled icon is light red, the same as a cancelled extended warranty on this build, while mock-up A3 shows it grey. The "page not found" for a quote with no contract is in French even with `?_locale=en`.
- **Test data left on Dev:** quotes 6925–6934, contracts PNA-0000000035–43, invoices 972–980 and payment #256 on invoice 980. Contracts -40, -41 and -42 are cancelled, and -43 is paid. Other tickets must not reuse them.

---

## Recommendations

1. Fix AP-2512 (the dealer contract PDF HTTP 500), then re-run AP2535_003. The Admin page already renders the PDF, which may point to the cause.
2. Ask the author to answer Q-001: may a paid Esthetic protection contract be cancelled? Re-judge AP2535_010 against the answer.
3. At the next design pass, apply R3 F-2 and F-4. In AP2535_007, expect "the same marker and colour as a cancelled extended warranty" instead of "grey". Refresh the Execution Context's Invoices row from billing-invoices.md.
4. Consider review proposals 1 (Subtotal after a cancel) and 2 (double-click on Save) in the next cycle.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | CONDITIONAL PASS | _(automated)_ | 2026-11-23 |
| QA Lead | Vinh Le - QC | Pending | | |
| Development Lead | — | Pending | | |
| Product Owner | Nicolas-Eric Tain | Pending | | |
