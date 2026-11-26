# Test Execution Report

**Report ID:** TR-20261119-001 (replaces TR-20261102-002)
**Project:** Avantage Plus v2 — Dealer portal, AP-2494: Quotes list — replace "Produits" with "Contracts" and add quote search
**Test Cycle:** AP-2494 re-test, run folder no-sprint (the ticket has no sprint and no fix version), QA batch 2026-11-19 Wave 2. Re-run because AP-2518, which blocked three cases on 2026-11-02, was fixed.
**Application version:** Not known — the Dev build does not show a version number. The AP-2494 change was confirmed present before testing: `/quotes` shows the headers Vehicle · Client · Contracts · Date Created and a search button.
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Reporter Skill

**Environment: Dev** — `https://v2dev.garantieavantageplus.ca` (the registry's `execution_env`). Staging was not opened in this run.

---

## Verdict

> # ✅ PASS — Ready for Release

**Rationale:** 18 of 19 test cases passed, a pass rate of 94.7 %, above the 90 % threshold; no Critical or High bug is open. The one failure (a saved sale contract number missing from the Contracts column, AP2494_010) is the known Medium bug AP-2517 on the last step of its case, so it blocks no other test. The risk taken by releasing: dealers will not see sale contract numbers in the list until AP-2517 is fixed.

---

## Executive Summary

The QA agent re-tested the two changes AP-2494 makes to the dealer's quote list on Dev: the old "Produits" column is replaced by a "Contracts" column listing each contract made for the quote, and a new search finds quotes by quote name, client name, email or vehicle VIN. Nineteen test cases cover all nine acceptance criteria. **The search works:** every kind of search found the right quotes, partial and lower-case terms work, a term that matches nothing shows "No entities found" with no error, and a dealer never sees another dealership's quotes. **The column now shows every contract type except one:** extended warranty, roadside, creditor insurance, GAP insurance and Permaplate numbers each appear, two contracts appear on two lines, a quote with no contract shows an empty cell, and a product saved without a contract adds nothing. The roadside and GAP checks, which could not run on 2026-11-02, now pass because the roadside error (AP-2518) was fixed. The one remaining problem is that a saved sale contract number still does not appear in the column, although the acceptance criteria say it should (AP-2517, Medium, still open). With 94.7 % of the cases passing, the story meets the bar to move to Ready for release.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 5 of 5 |
| Total test cases | 19 |
| Passed | 18 (94.7%) |
| Failed | 1 (5.3%) |
| Blocked | 0 |
| Skipped | 0 |
| **Pass rate** | **94.7%** (18 of 19) |
| Pass rate threshold | 90% |
| Threshold met? | ✅ Yes |

The pass rate is the share of test cases that passed, counted over every case that was not skipped (18 ÷ 19 = 94.7 %; the execution log rounds it to 95 %). Defect density — bugs found per test case — is 1 open bug ÷ 19 = 0.05 in this cycle. Compared with 2026-11-02 (14 passed, 1 failed, 4 blocked, 74 %), AP2494_005, _007, _008 and _012 now pass.

**Defect Metrics:**

| Severity | Open | Resolved | Total Found |
|---|:---:|:---:|:---:|
| Critical | 0 | 0 | 0 |
| High | 0 | 1 (AP-2518, Done) | 1 |
| Medium | 1 (AP-2517) | 0 | 1 |
| Low | 0 | 0 | 0 |
| **Total** | **1** | **1** | **2** |

---

## Exit Criteria Assessment

_The conditions we agreed had to be true before testing could be called finished,
and whether each one actually holds. Anything marked ❌ is a reason not to ship yet._

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed | 100% | 100% (11 of 11: AP2494_001, 004, 005, 006, 008, 009, 011, 012, 014, 016, 019 — all passed) | ✅ |
| Pass rate | ≥ 90% | 94.7% (18 of 19) | ✅ |
| Critical bugs open | 0 | 0 | ✅ |
| High bugs open | ≤ 0 | 0 (AP-2518 Done) | ✅ |
| Test report generated | Yes | Yes | ✅ |
| Every FAIL filed, linked or dismissed | Yes | Yes — AP2494_010 linked to AP-2517 (comment 19602, Gate C rule C2) | ✅ |

---

## Requirement Coverage

_How much of each requirement we actually managed to test. A low percentage means
we cannot yet say whether that requirement works, not that it is broken._

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — "Produits" replaced by "Contracts" on both tabs (AC 1) | 3 (AP2494_001–003) | 3 | 0 | 0 | 100% |
| REQ-002 — Contracts column lists each generated contract (AC 2–6) | 9 (AP2494_004–012) | 8 | 1 | 0 | 100% |
| REQ-003 — Search by partial, case-insensitive quote name (AC 7) | 1 (AP2494_013) | 1 | 0 | 0 | 100% |
| REQ-004 — Search by client first name, last name, email or full name (AC 8) | 3 (AP2494_014, _015, _019) | 3 | 0 | 0 | 100% |
| REQ-005 — Search by partial VIN (AC 9) | 1 (AP2494_016) | 1 | 0 | 0 | 100% |
| Search, shared — no-match and clearing; tab scope and paging (AC 7–9) | 2 (AP2494_017, _018) | 2 | 0 | 0 | 100% |
| **Total** | **19** | **18** | **1** | **0** | **100%** |

Coverage here means the share of cases run to a result (pass or fail). Every case ran.

**Per-case results (2026-11-19, Dev):**

| TC ID | Title | Status | Bug |
|---|---|:---:|---|
| AP2494_001 | Active tab shows "Contracts", no "Produits" | PASS | — |
| AP2494_002 | Archived tab shows "Contracts", no "Produits" | PASS | — |
| AP2494_003 | French list has no "Produits"; French label recorded ("Contrats") | PASS | — |
| AP2494_004 | Warranty contract number in the cell (26df1-852) | PASS | — |
| AP2494_005 | Roadside contract id in the cell (2803) | PASS | — (AP-2518 re-test passed) |
| AP2494_006 | Creditor contract number in the cell (AVP000188) | PASS | — |
| AP2494_007 | GAP contract number in the cell (AVPG000080) | PASS | — |
| AP2494_008 | Two contracts, one per line (2804 / AVP000188) | PASS | — |
| AP2494_009 | Permaplate contract number in the cell (PNA-0000000030) | PASS | — |
| AP2494_010 | Sales contract number in the cell | **FAIL** (step 4 of 4) | AP-2517 (Medium) |
| AP2494_011 | No contract → blank cell | PASS | — |
| AP2494_012 | Product without contract adds no entry | PASS | — |
| AP2494_013 | Partial, upper-case quote-name search | PASS | — |
| AP2494_014 | First, last, email and full-name searches | PASS | — |
| AP2494_015 | Lower-case, partial and reversed-name searches | PASS | — |
| AP2494_016 | Partial VIN search, any letter case | PASS | — |
| AP2494_017 | No-match search shows no list and no error | PASS | — |
| AP2494_018 | Archived-tab search scope; empty search restores | PASS | — |
| AP2494_019 | Other dealership's client is not found | PASS | — |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| BUG-001 | A saved sale contract number does not appear in the Contracts column of the quote list | Medium | P2 | REQ-002 (AC 4) | [AP-2517](https://garantieavantageplus.atlassian.net/browse/AP-2517) | Open (Backlog) — seen again 2026-11-19 |
| BUG-002 | Opening the roadside "Generate Contract" page of a quote returns an HTTP 500 error page | High | P2 | REQ-002 (blocked AC 3, AC 6 checks on 2026-11-02) | [AP-2518](https://garantieavantageplus.atlassian.net/browse/AP-2518) | Fixed (Done) — re-test passed |

AP2494_010 was decided at Gate C by the reviewer (R3, 2026-11-19): rule C2, comment on the existing bug AP-2517, not a new ticket. The comment (id 19602) records quote 6900, sale `AP2494-S-2494003` and the cell "2804 / AVP000188". AP-2461, AP-2508 and AP-2512 were only duplicate-search candidates on 2026-11-02; they are not linked to AP-2494 and are not counted here.

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirement capture | `requirements/AP-2494-quotes-list-replace-produits-with-contracts.md` | 2026-11-01 (appended 2026-11-15) |
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md` | 2026-11-15 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2494_test-plan.md` (v2.1) | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2494_TestCases_001-005.md`, `AP2494_TestCases_006-010.md`, `AP2494_TestCases_011-015.md`, `AP2494_TestCases_016-019.md` | 2026-11-19 |
| Test-case review findings | `qa-artifacts/3-test-cases/AP2494_ReviewFindings_2026-11-19.md` | 2026-11-19 |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md` | 2026-11-19 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2494_bug-report.md` (BR-20261119-001) | 2026-11-19 |
| Comment on AP-2517 | `qa-artifacts/4-execution-results/comment_AP-2517_2026-11-19.md` (posted, id 19602) | 2026-11-19 |
| Story comment draft (s7) | `qa-artifacts/5-testing-report/comments/comment_AP-2494_2026-11-19.md` (not posted at this stage) | 2026-11-19 |
| Review record | `qa-artifacts/7-reviews/AP-2494_review.md` | 2026-11-01 to 2026-11-19 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/` (22 files marked Nov19 for this run) | 2026-11-19 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2494_test-report.md` | 2026-11-19 |

---

## Risks and Observations

- **Tested on Dev, not staging.** The cases ran on Dev only; staging behaviour is not proven by this run.
- **The sale-number rule is still open on AP-2517.** On 2026-11-02 two archived quotes (6040, 6041) with a warranty contract listed their sale number, while quotes with a sale and no warranty (6480 then, 6900 now) do not. Whether a sale shows only with a warranty or once archived is still unanswered.
- **Observation for AP-2543 Q-001 (AutoShield test container).** The roadside contracts made in this run, 2803 (quote 6899, App Number RHTWQ-2803) and 2804 (quote 6900, App Number RHTWQ-2804), keep their documents under `autoshieldstorage.blob.core.windows.net/autoshieldcontarinertest/`, the AutoShield **test** container. Nothing on screen showed Dev calling AutoShield production. Evidence: the R3 review record `qa-artifacts/7-reviews/AP-2494_review.md` (R3 round 1, 2026-11-19T06:35:10Z — reviewer confirmed it read-only at 06:34Z: three blob URLs on contract 2803, the same container on 2804). No screenshot of the document links exists on disk; AP-2543 should cite the review record, or capture `/quote/6899/auto-shield-contract/2803` with the links visible.
- **Roadside add modal — which note is current.** `qa-docs/quote-creation.md` has two notes from 2026-11-19 that disagree. The AP-2518 section (seen 04:21–04:29Z) says Make/Model start on "Choose" and must be picked; the AP-2494 section (seen later, 06:10–06:27Z, same vehicle 915) says the modal opens straight on the tier list with no Make/Model/Year step. Per this run, the AP-2494 note is current; a line saying so was added under it.
- **Recorded behaviour for the open questions on Dev** (recorded or accepted, not judged):
  - Q-001: each contract is shown by its number as plain text ("26df1-852", "2803", "AVP000188", "AVPG000080", "PNA-0000000030").
  - Q-002: several contracts are one list item each, one per line (quote 6900: "2804", "AVP000188"; roadside first).
  - Q-003: a sale has only a Save step; the saved sale does not show (AP-2517).
  - Q-004 / Q-005 / Q-006: tabs "Active" (`/quotes`) and "Archived" (`/quotes/archived`); "Contracts" is the third of four columns; the French header is "Contrats" (Q-006 still Open, record only).
  - Q-009 / Q-011: no match shows "No entities found"; an empty search restores the list; the search covers only the current tab, keeps the term across pages and lists newest first.
  - Q-012 / Q-013: name, email and VIN searches are partial and case-insensitive; the reversed "last first" name also matches.
  - Q-014: another dealership's client and VIN return "No entities found" — no leak.
  - Q-008 had no case this cycle (plan v2.1 §1); Q-015 stays Open (Info).
- **Stale facts in the case files** (the screen wins; recorded in the log, no result changed): the roadside modal has no Make/Model/Year step; the dealer quote page now shows the Permaplate number; a new quote's Esthetic row reads "- None Selected -"; quotes 6454/6460/6480/6481 are still on the Dev active list; the warranty page shows a delivery-date note that does not block the submit.
- **Test data left on Dev** (quotes cannot be deleted): quotes 6898–6905, vehicle 1399, warranty contract 26df1-852 with invoice #958, roadside contracts 2803 and 2804, Chubb creditor contract AVP000188 and GAP contract AVPG000080 (permanent, created through Chubb's development API), Permaplate contract PNA-0000000030 with invoice #959, sale AP2494-S-2494003 on quote 6900. Inboxes `client.stage.2494001`–`2494008` used; the next run starts at 2494009.

---

## Recommendations

1. Move AP-2494 to Ready for release: the pass rate (94.7 %) meets the 90 % bar, no Critical or High bug is open, and no Blocking question is open.
2. Fix AP-2517 in a follow-up, or have the product owner state on AP-2517 that a sale number is meant to show only with a warranty contract or once archived; in that case the QA corrects AP2494_010.
3. Re-run AP2494_010 alone ("AP-2494 --from execute" limited to that case) once AP-2517 is resolved; the other 18 cases need no re-run on Dev.
4. The product owner answers Q-006 (French header wording) and Q-015 (meaning of "partial VIN") in a comment on AP-2494; neither changes a result today.
5. Run the passing cases on staging before release, since this cycle ran on Dev only.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | PASS | _(automated)_ | 2026-11-19 |
| QA Lead | Vinh Le - QC | Pending | | |
| Development Lead | Ken Nguyen | Pending | | |
| Product Owner | Nicolas-Eric Tain | Pending | | |
