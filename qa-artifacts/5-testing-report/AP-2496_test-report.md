# Test Execution Report

**Report ID:** TR-20261119-001
**Project:** Avantage Plus v2 — Dealer portal
**Test Cycle:** AP-2496 — Download all finalized documents from a quote in one click (re-test after fix, QA batch 2026-11-19, run folder `no-sprint`)
**Application version:** Dev (v2dev) build of 2026-11-19 — no build number shown by the application
**Environment:** Dev — https://v2dev.garantieavantageplus.ca/
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Reporter Skill (inside stlc-ticket-pipeline, `--from file-bugs --until report`)
**Replaces:** the 2026-11-02 report (verdict FAIL, 22%, 2 of 9)

---

## Verdict

> # ❌ FAIL — Not Ready for Release

**Rationale:** The pass rate is 40% (4 of 10 cases), well under the 90% threshold. The story's main action, "Download all documents", still answers with a server error on every quote (AP-2519, High, open). A new fault also stops the roadside contract from downloading from the quote page (AP-2569, Medium, open).

---

## Executive Summary

The QA team re-tested the "Download all documents" button on the Dev environment with 10 test cases that cover the 4 requirements of the story. The button shows and hides in the right places. It appears exactly once, under the subtotal, on quotes that hold a contract, including archived quotes. It stays hidden on quotes with nothing to download (4 cases passed).

Clicking the button still does not work. On every quote tried, the page returned a French technical-error message instead of a single PDF, the same fault already filed as AP-2519. Because no combined file is ever produced, it also could not be checked that cancelled or removed products are left out.

The re-test found a second, separate fault. The download icon of a roadside-assistance contract on the quote page also returns the error page, although the same document opens from the contract's own page. It is filed as AP-2569.

One case could not run, because Dev holds no quote from another dealership to test against. The story should not be released until AP-2519 is fixed and the merged download can be re-tested.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 4 of 4 (each has at least one case run; REQ-003 and REQ-004 have none passing) |
| Total test cases | 10 |
| Passed | 4 (40%) |
| Failed | 5 (50%) |
| Blocked | 1 |
| Skipped | 0 |
| **Pass rate** (cases passed ÷ cases counted, skipped cases excluded) | **40% (4 of 10)** |
| Pass rate threshold | 90% |
| Threshold met? | ❌ No |

**Defect Metrics:**

| Severity | Open | Resolved | Total Found |
|---|:---:|:---:|:---:|
| Critical | 0 | 0 | 0 |
| High | 1 (AP-2519, existing) | 0 | 1 |
| Medium | 1 (AP-2569, new) | 0 | 1 |
| Low | 0 | 0 | 0 |
| **Total** | **2** | **0** | **2** |

---

## Exit Criteria Assessment

_The conditions agreed in the test plan (§5) that must hold before testing can be called finished, and whether each one holds. Anything marked ❌ is a reason not to ship yet._

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed | 100% | 86% — 6 of 7 High cases ran to a result; AP2496_009 BLOCKED (no other-dealer quote id on Dev) | ❌ |
| Pass rate | ≥ 90% | 40% (4 of 10) | ❌ |
| Critical bugs open | 0 | 0 | ✅ |
| High bugs open | 0 | 1 (AP-2519) | ❌ |
| Test report generated | Yes | Yes | ✅ |

---

## Requirement Coverage

_How much of each requirement could actually be proven. A low percentage means it cannot yet be said that the requirement works; it does not by itself mean it is broken._

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Action shown when the quote has a generated contract (001, 010) | 2 | 2 | 0 | 0 | 100% |
| REQ-002 — Action hidden when there is nothing to download (002, 003) | 2 | 2 | 0 | 0 | 100% |
| REQ-003 — One PDF named with the quote id (004, 005, 008, 009) | 4 | 0 | 3 | 1 | 0% |
| REQ-004 — Removed or cancelled items never rendered (006, 007) | 2 | 0 | 2 | 0 | 0% |
| **Total** | **10** | **4** | **5** | **1** | **40%** |

**Per test case:**

| TC ID | Result | What happened (Dev, 2026-11-19) |
|---|:---:|---|
| AP2496_001 | ✅ PASS | Quote 6906: one "Download all documents" under Subtotal; French label "Télécharger tous les documents" |
| AP2496_002 | ✅ PASS | Quote 6907: after the only product (Esthetic protection, no contract) was cancelled, no button |
| AP2496_003 | ✅ PASS | Quote 6908: no product, no button, no error |
| AP2496_004 | ❌ FAIL | Quote 6909 (warranty + roadside): the merged download returned HTTP 500 (AP-2519); the roadside icon also returned 500 (AP-2569) |
| AP2496_005 | ❌ FAIL | Quote 6909: the roadside contract's own download returned HTTP 500 (AP-2569); the merged download returned 500 (AP-2519) |
| AP2496_006 | ❌ FAIL | Quote 6910: the merged download returned HTTP 500 (AP-2519), so exclusion of the cancelled product cannot be checked |
| AP2496_007 | ❌ FAIL | Quote 6913: warranty 26df1-858 was cancelled by the dealer and roadside contract #2806 was created. The roadside download and the merged download both returned HTTP 500 (AP-2569, AP-2519), so exclusion of the cancelled contract cannot be checked |
| AP2496_008 | ❌ FAIL | `/quote/6908/documents/download` (quote with no contract) returned HTTP 500 (AP-2519); no other quote's data was returned |
| AP2496_009 | 🚫 BLOCKED | Test data not on Dev: no other dealership's quote id is shown in the Admin portal |
| AP2496_010 | ✅ PASS | Quote 6912, archived: still exactly one button under Subtotal |

AP2496_007 is described from the *Re-run after rework* section of the execution log. Its first pass on quote 6911 was BLOCKED by a test-design fault, and that result is superseded.

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| BUG-001 | "Download all documents" (`/quote/{id}/documents/download`) still returns an HTTP 500 error page on Dev — 9 of 9 requests on quotes 6906, 6908, 6909, 6910, 6913 | High | P1 | REQ-003 (REQ-004 untestable) | [AP-2519](https://garantieavantageplus.atlassian.net/browse/AP-2519) — existing, re-test comment 19604 | Open |
| BUG-002 | The roadside download icon on the quote page (`/quote/{id}/road-side-protection-contract-download`) returns an HTTP 500 error page on Dev | Medium | P2 | REQ-003 (individual links must keep working) | [AP-2569](https://garantieavantageplus.atlassian.net/browse/AP-2569) — new | Open |

Not linked to this run's failures, but still open: AP-2512 (Esthetic protection PDF 500) and AP-2539 (Chubb PDF 500). No case used those contracts. AP-2518 (roadside Generate Contract 500) is Done and did not recur.

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2496_requirements-analysis.md` | 2026-11-15 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2496_test-plan.md` (v1.1) | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2496_TestCases_001-005.md`, `AP2496_TestCases_006-010.md` | 2026-11-19 (007 reworked 08:02Z) |
| Review findings | `qa-artifacts/3-test-cases/AP2496_ReviewFindings_2026-11-19.md` | 2026-11-19 |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2496_2026-11-19.md` | 2026-11-19 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2496_bug-report.md` | 2026-11-19 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/` (18 PNG and 5 TXT files dated Nov19) | 2026-11-19 |
| Reviews | `qa-artifacts/7-reviews/AP-2496_review.md` (R2 rounds 1–2, R3 rounds 1–2) | 2026-11-19 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2496_test-report.md` | 2026-11-19 |

---

## Risks and Observations

- **Removed or cancelled documents are unproven.** AC 4, that cancelled items are never in the merged file, cannot be checked until AP-2519 is fixed. The test now holds a fingerprint of a cancelled warranty taken from the real PDF: before the cancel, the contract number and the "WARRANTY PROGRAM" headings; after it, "Merchant # NNNN CANCELLED".
- **Roadside documents.** Even with AP-2519 fixed, a merge that relies on the same roadside download as AP-2569 may fail for quotes with a roadside contract.
- **AP2496_009 (security) never ran.** Nobody has checked whether one dealer can download another dealer's documents by changing the quote number in the address. It needs another dealership's quote id on Dev, or a second dealer login.
- Open question Q-001 ("finalized" quote) is recorded only. No quote showed a status badge or the word "finalized". Q-007 is also recorded only: while a quote's only contract is cancelled, the button is hidden.
- Page counts were read with a PDF reader. Counting raw `/Type /Page` objects over-counts (5 for a 3-page warranty PDF), so the 5- and 6-page figures in AP-2519's original description are unreliable. The comment on AP-2519 says so.
- Test data left on Dev:
  - Quotes 6906–6913.
  - Warranty contracts 26df1-853 to 26df1-858; 856 and 858 are cancelled, with credit memos #964 and #967.
  - AutoShield roadside contracts 2805 and 2806, stored in the AutoShield test container.
  - Archived quote 6912.

---

## Recommendations

1. Fix AP-2519 (High) so `/quote/{id}/documents/download` returns one PDF, then re-run AP2496_004–008 with "AP-2496 --from execute".
2. Fix AP-2569 (Medium) so the roadside row download returns the PDF. AP2496_005 checks that every individual download still works, and the merged file probably depends on the same document.
3. Supply a quote id from another dealership on Dev, or a second dealer login, so the security case AP2496_009 can run.
4. Keep AP-2496 in QC until both bugs are fixed and the re-test reaches 90%.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | FAIL | _(automated)_ | 2026-11-19 |
| QA Lead | Not known — not assigned in this run | Pending | | |
| Development Lead | Not known — not assigned in this run | Pending | | |
| Product Owner | Not known — not assigned in this run | Pending | | |

---

## Gate D outcome plan (for review R4 — not applied)

| # | Ticket | Action | Rule | Evidence |
|---|---|---|---|---|
| 1 | AP-2496 (Story, QC) | Post the story result comment `qa-artifacts/5-testing-report/comments/AP-2496_comment_2026-11-19.md` (wiki markup, v2), then read it back | routing §3.1 — always comment | — |
| 2 | AP-2496 | **Do not move** to `Ready for release`; status stays QC and assignee unchanged | §3.1 checks | Pass rate 40% (4 of 10) < 90. Stopping bugs open: AP-2519 (High, severe) and AP-2569 (failed a step that was not the last step of AP2496_005 and AP2496_007). 0 Blocking questions Open |
| 3 | Bugs | No §3.2 action | §3.2 | AP-2519 and AP-2569 are Backlog, not in a QA status; this run did not re-test a bug ticket |

The comment asks the developers for another dealership's quote id on Dev, or a second dealer login, for AP2496_009 (reviewer rule E4, missing test data).
