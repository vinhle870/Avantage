# Test Execution Report — AP-2551

**Report ID:** TR-20261124-AP2551
**Project:** Avantage Plus v2 — Dealer portal
**Test Cycle:** AP-2551 "Generate all quote contract" — first execution, batch 2026-11-23 (Wave 2 slot 11), run folder no-sprint
**Application version:** Dev (v2dev) build of 2026-11-23 — footer "Avantage Plus System v2.0.0"
**Environment:** Dev
**Date:** 2026-11-24
**Prepared by:** QA Agent — Test Reporter Skill

---

## Verdict

> # ⚠️ CONDITIONAL PASS — not ready to move yet

**Rationale:** 7 of 8 test cases passed (87.5%), below the 90% threshold, with no failure and no bug; the one remaining case, AP2551_008, is BLOCKED by the unanswered Blocking question Q-002.

---

## Executive Summary

AP-2551 lets a dealer create every contract of a quote in one go: a "Generate Contract" button in the quote header opens a check-out wizard, and one submit on its Summary step makes all the contracts. Eight test cases covered the five requirements on Dev on 2026-11-23. Everything that could be tested worked: the button appears only while there is something to contract, the check-out refuses a submit with empty required fields and then creates no contract at all, one submit created all five contracts of a five-product quote, and a product contracted earlier was not contracted a second time. No bug was found. The story cannot move to Ready for release yet because one case is blocked by Q-002 — the ticket names a "Checkout" button that should disappear, and nobody has said which button that is — which also keeps the pass rate at 87.5%, under the 90% needed.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 4 of 5 executed (REQ-005 blocked by Q-002) |
| Total test cases | 8 |
| Passed | 7 (87.5%) |
| Failed | 0 (0%) |
| Blocked | 1 |
| Skipped | 0 |
| **Pass rate** | **87.5% (7 of 8; 0 SKIPPED)** |
| Pass rate threshold | 90% |
| Threshold met? | ❌ No |

| Severity | Open | Resolved | Total Found |
|---|:---:|:---:|:---:|
| Critical | 0 | 0 | 0 |
| High | 0 | 0 | 0 |
| Medium | 0 | 0 | 0 |
| Low | 0 | 0 | 0 |
| **Total** | **0** | **0** | **0** |

---

## Exit Criteria Assessment

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed | 100% | 100% (6 of 6 High cases run: 001, 003–007) | ✅ |
| Pass rate | ≥ 90% | 87.5% | ❌ |
| Critical bugs open | 0 | 0 | ✅ |
| High bugs open | 0 | 0 | ✅ |
| Blocking questions open | 0 | 1 (Q-002) | ❌ |
| Test report generated | Yes | Yes | ✅ |

---

## Requirement Coverage

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — header "Generate Contract" while a product has no contract (AC 1) | 2 (001, 002; also checked in 007 step 3) | 2 | 0 | 0 | 100% |
| REQ-002 — the button opens the check-out page (AC 2) | 1 (003) | 1 | 0 | 0 | 100% |
| REQ-003 — errors for empty required fields, no contract created (AC 3, Q-008) | 2 (004, 005) | 2 | 0 | 0 | 100% |
| REQ-004 — one submit generates every contract and returns to the quote page (AC 4) | 2 (006, 007) | 2 | 0 | 0 | 100% |
| REQ-005 — "Checkout" button not visible afterwards (AC 4) | 1 (008) | 0 | 0 | 1 | 0% (Q-002) |
| **Total** | **8** | **7** | **0** | **1** | **87.5%** |

| TC ID | Title | Result |
|---|---|:---:|
| AP2551_001 | Header "Generate Contract" on a quote whose products have no contract | ✅ PASS |
| AP2551_002 | Quote with no product — header button recorded (Q-003) | ✅ PASS |
| AP2551_003 | Header button opens the quote's check-out page | ✅ PASS |
| AP2551_004 | Required fields left empty → errors shown, no contract | ✅ PASS |
| AP2551_005 | Only the roadside fields missing → nothing contracted | ✅ PASS |
| AP2551_006 | One submit on a five-product quote → five contracts, back on the quote page | ✅ PASS |
| AP2551_007 | A product contracted first is not contracted again | ✅ PASS |
| AP2551_008 | "Checkout" button no longer shown after generation | 🚫 BLOCKED — Q-002 |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| — | No defect found | — | — | — | — | — |

Four observations were recorded and not filed — see `AP-2551_bug-report.md` → *Observations — not filed*.

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirements capture | `requirements/AP-2551-generate-all-quote-contract.md` | 2026-11-19 |
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2551_requirements-analysis.md` | 2026-11-19 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2551_test-plan.md` | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2551_TestCases_001-005.md`, `AP2551_TestCases_006-008.md` | 2026-11-19 (results 2026-11-23) |
| Review findings | `qa-artifacts/3-test-cases/AP2551_ReviewFindings_2026-11-19.md` | 2026-11-19 |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2551_2026-11-23.md` | 2026-11-23 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2551_bug-report.md` | 2026-11-24 |
| Screenshots and values files | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/` (26 Nov23 screenshots, 5 .txt files) | 2026-11-23 |
| Reviews | `qa-artifacts/7-reviews/AP-2551_review.md` (R1, R2, R3) | 2026-11-19 / 2026-11-24 |
| Story comment draft | `qa-artifacts/5-testing-report/comments/AP-2551_story-comment_2026-11-23.md` | 2026-11-24 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2551_test-report.md` | 2026-11-24 |

---

## Risks and Observations

- **REQ-005 is untested.** AP2551_008 stays BLOCKED until the author answers Q-002 (comment 19596, no reply on 2026-11-24). What it needs is already recorded: after generation the quote header no longer shows "Generate Contract" (quotes 7009 and 7010), and no control labelled "Checkout" was seen.
- **The check-out page is still offered after generation.** `/quote/7009/checkout` opened by address after all five contracts existed shows the Summary with an enabled "Generate Contract". It was not clicked, so whether it would create second contracts at AutoShield or Chubb is unknown. No acceptance criterion covers it; it is asked to the author as Q-013 (Judgement, Open) in the story comment draft.
- **Financing card on the Summary step — explained, not an issue.** The Summary step of quote 7009 showed a "Financing" card and quote 7010's did not. AP-2559's acceptance criteria (*Additional fixes*) state: "Given the dealer is checking-out a quote without a GAP/Creditor insurance When the checkout page is shown Then the “Financing information” card is not visible." Quote 7009 had GAP and Creditors insurance; quote 7010 had neither. The build matches AP-2559, and AP-2551 does not judge the card layout.
- **AP2551_003 wording.** On Dev the Esthetic protection is reached through a Summary-of-products row with an Edit link to its own step, not shown as a card. The PASS stands (R3 F-2); the step's wording is to be changed when the file is next edited, and automation must assert the row and its Edit link, not a card.
- Roadside contracts show purchase type CASH on a financed quote (AP-2554's behaviour, not linked) and purchaseState "New" for a used vehicle (AP-2505's area, already noted in AP-2505_bug-report.md). Warranty contracts from check-out use the `26df1-` prefix. All record-only.
- Real contracts were created on Dev at AutoShield's **test** system and Chubb (quotes 7009 and 7010); nothing was voided. See *Left behind* in the run summary.

---

## Recommendations

1. Get an answer to Q-002 from the ticket author (comment 19596), then re-run AP2551_008 — it builds its own quote, so nothing else needs re-running. A PASS there brings the pass rate to 100%.
2. With the Q-002 answer, decide whether `/quote/{id}/checkout` should stay reachable with an enabled "Generate Contract" once every product is contracted; if it should not, the follow-up belongs to AP-2551 or AP-2567.
3. Keep AP-2551 in QC until then; no automation until the pass rate reaches 90%.
4. Reword AP2551_003 step 4 ("a card, or a Summary-of-products row with an Edit link, for each product") the next time the file is edited, before automation.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | CONDITIONAL PASS | _(automated)_ | 2026-11-24 |
| QA Lead | Vinh Le - QC | Pending | | |
| Development Lead | — | Pending | | |
| Product Owner | Nicolas-Eric Tain (reporter) | Pending | | |
