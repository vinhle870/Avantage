# Test Execution Report

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-005 (AP2428_006) → **AP-2581** (Low). Story comment 19609. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Report ID:** TR-20261123-001
**Project:** Avantage Plus v2 — Dealer portal, AP-2428: Dealer Permaplate Contract
**Test Cycle:** AP-2428 single-ticket STLC run, run folder no-sprint, batch 2026-11-23 (Wave 2)
**Application version:** Not known — the Dev site does not show a build number.
**Tested on: Dev** — `https://v2dev.garantieavantageplus.ca` (registry `execution_env: Dev`)
**Date:** 2026-11-23
**Prepared by:** QA Agent — Test Reporter Skill (stlc-worker, stage report)

> **Draft mode.** No Jira write was made in this run. The new bug, the four bug comments and
> the story comment are drafts in `qa-artifacts/5-testing-report/comments/`, waiting for the QA
> to post them.

---

## Verdict

> # ❌ FAIL — Not Ready for Release

**Rationale:** 9 of 16 test cases passed (56%), below the 90% threshold. One High bug is open and still reproduces: no contract PDF can be downloaded on Dev (AP-2512). Three questions to the author block four cases.

---

## Executive Summary

The QA agent re-ran all 16 test cases for the dealer Permaplate ("Esthetic protection") contract on Dev, against the redesigned contract page. The main flow works. A dealer opens the contract page from the quote's Esthetic protection row. The vehicle and owner details are filled in correctly, and generating the contract creates exactly one contract and one invoice, even after a double click or the browser's Back button. Two bugs from the last run are gone: the client's company is now copied into the form (AP-2513), and Province is now a drop-down (AP-2514). Three cases failed:
- The contract PDF still cannot be downloaded (AP-2512, High).
- The owner card is headed "Owner identification" instead of "Owner information" (AP-2555).
- The selected options are shown as a bullet list instead of a table. This is a new Low bug, drafted and not yet filed.

Four cases are blocked:
- Two wait on the author's questions about the Year field (Q-001) and about retail and tax lines (Q-003).
- One waits on a new question: two stories disagree on whether the money line is labelled "Cost Price" or "Total".
- One cannot be checked while the PDF fails.

The story should stay in QC until AP-2512 is fixed and the author answers.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 8 of 8 have an executed case; REQ-004, REQ-005 and REQ-007 have no passing case |
| Total test cases | 16 |
| Passed | 9 (56%) |
| Failed | 3 (19%) |
| Blocked | 4 (25%) |
| Skipped | 0 |
| **Pass rate** | **56%** (9 of 16 — counted over every case except skipped ones; blocked cases count as not passed) |
| Pass rate threshold | 90% |
| Threshold met? | ❌ No |

**Defect Metrics (bugs reproducing in this run):**

| Severity | Open | Resolved / not reproduced | Total |
|---|:---:|:---:|:---:|
| Critical | 0 | 0 | 0 |
| High | 1 (AP-2512) | 0 | 1 |
| Medium | 1 (AP-2555) | 2 (AP-2513, AP-2514 — no longer reproduce, still Backlog) | 3 |
| Low | 1 (BUG-005, draft) | 0 | 1 |
| **Total** | **3** | **2** | **5** |

AP-2515 (Low) is not counted: AP2428_007 is BLOCKED by the author conflict, not failed.

Defect density: 3 open bugs over 16 test cases = 0.19 per test case.

---

## Exit Criteria Assessment

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed | 100% | 78% (7 of 9 — AP2428_007 blocked by the Cost Price / Total question, AP2428_008 by Q-003) | ❌ |
| Pass rate | ≥ 90% | 56% (9 of 16) | ❌ |
| Critical bugs open | 0 | 0 | ✅ |
| High bugs open | 0 | 1 (AP-2512) | ❌ |
| Blocking questions open | 0 | 3 (Q-001, Q-003, Cost Price vs Total) | ❌ |
| Test report generated | Yes | Yes | ✅ |
| All tracker actions done | Yes | No — draft mode: 1 new bug and 5 comments wait for the QA's post | ❌ |

---

## Requirement Coverage

Some cases check more than one requirement, so the rows add up to more than 16.

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Create contract control (001, 002, 013, 016) | 4 | 4 | 0 | 0 | 100% |
| REQ-002 — Vehicle information prefill (003, 004, 011) | 3 | 2 | 0 | 1 | 67% |
| REQ-003 — Owner information prefill (005, 011, 012) | 3 | 1 | 1 | 1 | 33% |
| REQ-004 — Program summary (006) | 1 | 0 | 1 | 0 | 0% |
| REQ-005 — Pricing and taxes (007, 008) | 2 | 0 | 0 | 2 | 0% |
| REQ-006 — Generate Contract submit (009, 011, 012, 015, 016) | 5 | 4 | 0 | 1 | 80% |
| REQ-007 — Contract PDF download (010) | 1 | 0 | 1 | 0 | 0% |
| REQ-008 — Values stored at creation (014) | 1 | 1 | 0 | 0 | 100% |
| **Total (unique test cases)** | **16** | **9** | **3** | **4** | **56%** |

### Test case results

| TC ID | Title | Priority | Status | Bug / blocker |
|---|---|:---:|:---:|---|
| AP2428_001 | A quote with a saved Permaplate selection offers a Generate Contract control on the quote page, which opens the contract page | High | PASS | — |
| AP2428_002 | A quote with no Permaplate selection offers no contract action, and the contract page address sends the dealer back | Medium | PASS | — |
| AP2428_003 | The contract page shows the quote vehicle's make, model, VIN, odometer and delivery date | High | PASS | — |
| AP2428_004 | The contract page's Year field is prefilled with the value the ticket specifies | Medium | BLOCKED | Q-001 |
| AP2428_005 | The contract page's Owner information card is prefilled with the client's name, company, address, province, phones and email | High | FAIL | AP-2555 (AP-2513, AP-2514 not reproduced) |
| AP2428_006 | The program summary shows term, start date equal to delivery date and end date as plain text, and the selected options in a table | Medium | FAIL | BUG-005 — pending — draft |
| AP2428_007 | The contract page shows a Cost Price for the selected Permaplate options | High | BLOCKED | Author question: "Cost Price" (AP-2428 AC 1) vs "Total" (AP-2506 AC 2) |
| AP2428_008 | The contract page shows retail price, subtotal, taxes for the client's province and grand total as the ticket specifies | High | BLOCKED | Q-003 |
| AP2428_009 | Submitting Generate Contract returns the dealer to the quote details page with a PDF download button | High | PASS | — |
| AP2428_010 | The downloaded contract PDF opens and never shows a vehicle or owner different from the contract page | High | FAIL | AP-2512 |
| AP2428_011 | Submitting the contract page with Last name and VIN cleared is refused with a message and creates no contract | Medium | PASS | — |
| AP2428_012 | An address edited on the contract page is the address the generated contract carries | Medium | BLOCKED | AP-2512 (no screen shows the stored address) |
| AP2428_013 | A quote whose contract was already generated offers no second Generate Contract and its contract page address sends the dealer back | Medium | PASS | — |
| AP2428_014 | An existing contract keeps its cost price after an administrator changes the option's Dealer Cost | Medium | PASS | — |
| AP2428_015 | Double-clicking Generate Contract creates exactly one contract for the quote | High | PASS | — |
| AP2428_016 | Clicking Generate Contract again on the cached contract page reached with the browser's Back button creates no second contract | High | PASS | — |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| BUG-001 | Contract PDF download returns HTTP 500 on Dev (AP2428_010; blocks AP2428_012) | High | P1 | REQ-007 | [AP-2512](https://garantieavantageplus.atlassian.net/browse/AP-2512) | Open — still reproduces (comment drafted) |
| — | Owner card headed "Owner identification" (AP2428_005) | Medium | P2 | REQ-003 | [AP-2555](https://garantieavantageplus.atlassian.net/browse/AP-2555) | Open — still reproduces (comment drafted) |
| BUG-005 | "Selected protection products" shown as a bullet list instead of a table (AP2428_006) | Low | P3 | REQ-004 | pending — draft | Draft — awaiting the QA's post |
| BUG-002 | Company not prefilled | Medium | P2 | REQ-003 | [AP-2513](https://garantieavantageplus.atlassian.net/browse/AP-2513) | Backlog — not reproduced (comment drafted) |
| BUG-003 | Province a free-text box | Medium | P2 | REQ-003 | [AP-2514](https://garantieavantageplus.atlassian.net/browse/AP-2514) | Backlog — not reproduced (comment drafted) |
| BUG-004 | No "Cost Price" label | Low | P3 | REQ-005 | [AP-2515](https://garantieavantageplus.atlassian.net/browse/AP-2515) | Backlog — untouched (author conflict) |

---

## Outcome plan (Gate D — approved by qa-reviewer R4 round 1, 2026-11-23, 0/0/6; draft only)

- **AP-2428 stays in QC.** The pass rate is 56%, below 90%, and AP-2512 (High) is open. Three Blocking questions are open as well. Assignee unchanged.
- **Story result comment:** drafted in `comments/AP-2428_comment_2026-11-23.md`, not posted. It lists AP2428_006's new bug as "pending — draft" and says AP-2513 and AP-2514 no longer reproduce. It mentions Ken Nguyen (reporter) and Minh Lưu and asks which label the Program Summary should show — Minh Lưu's answer or confirmation is the one that counts (Ken Nguyen is in `not_developers`) —, "Cost Price" (AP-2428 AC 1) or "Total" (AP-2506 AC 2), and keeps Q-001 and Q-003 open.
- **Bug tickets:** no status change. AP-2512 to AP-2515 and AP-2555 are in Backlog, not the QA status. AP-2513 and AP-2514 get "not reproduced" comments only; closing them is a triage decision.

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirement capture | `requirements/AP-2428-dealer-permaplate-contract.md` | 2026-11-01 |
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md` | 2026-11-15 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2428_test-plan.md` (v2.0) | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2428_TestCases_001-005.md`, `_006-010.md`, `_011-014.md`, `_015-015.md`, `_016-016.md` | 2026-11-19 (results 2026-11-23) |
| Test-case review findings | `qa-artifacts/3-test-cases/AP2428_ReviewFindings_2026-11-19.md` | 2026-11-19 |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` | 2026-11-23 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/` (22 PNG, 3 TXT) | 2026-11-23 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2428_bug-report.md` | 2026-11-23 |
| Tracker drafts | `qa-artifacts/5-testing-report/comments/AP-2428_newbug-006_2026-11-23.md`, `AP-2428_comment_2026-11-23.md`, `AP-2512_comment_2026-11-23.md`, `AP-2555_comment_2026-11-23.md`, `AP-2513_comment_2026-11-23.md`, `AP-2514_comment_2026-11-23.md` | 2026-11-23 |
| Review record (R1–R3) | `qa-artifacts/7-reviews/AP-2428_review.md` | 2026-11-01 – 2026-11-23 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2428_test-report.md` | 2026-11-23 |

---

## Risks and Observations

- **Tested on Dev only.** The release decision should rest on a run of the build that will ship.
- **Three Blocking questions are open.** Q-001 asks what the Year field should hold; the page shows 2008, read-only. Q-003 asks whether Retail price, Subtotal, Taxes and Grand Total belong on the page; only "Total" is shown. The new question asks whether the label is "Cost Price" or "Total", because AP-2428 AC 1 and AP-2506 AC 2 disagree.
- **The stored contract data cannot be seen on Dev.** The contract view `/quote/{id}/permaplate-contract` only embeds the PDF, and the PDF answers HTTP 500. Nothing shows which owner address a contract keeps (AP2428_012), and AP2428_014 could compare only the contract list's cost price.
- **An edited address now updates the client record**, as AP-2545 asks. Q-006's 2026-11-02 observation is stale and should be re-checked at the next analysis.
- **Invoices:** each contract raised one invoice of $258.69 (225 plus 14.975 %). The banner says "$225". Recorded for Q-002 and AP-2446; not judged.
- **Test data left on Dev:**
  - Quotes 6914 to 6919.
  - Contracts PNA-0000000031, -32, -33 and -34.
  - Invoices 968 to 971.
  - Option 20's Dealer Cost was restored to 80.00.

---

## Recommendations

1. Fix AP-2512 (High) first. Then re-run AP2428_010 and AP2428_012, and the option-level part of AP2428_014.
2. Minh Lưu to answer, or to confirm Ken Nguyen's answer, Q-001, Q-003 and the "Cost Price" vs "Total" question on AP-2428. Then re-run AP2428_004, AP2428_007 and AP2428_008.
3. Rename the owner card heading to "Owner information" (AP-2555), and show the selected options as a table (new Low bug). Then re-run AP2428_005 and AP2428_006.
4. Triage AP-2513 and AP-2514 for closing. Neither reproduces on Dev.
5. The QA to post the six drafts in `qa-artifacts/5-testing-report/comments/` once Jira writes are allowed, after R4 approves the outcome plan.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | FAIL | _(automated)_ | 2026-11-23 |
| QA Lead | Vinh Le - QC | Pending | | |
| Development Lead | Minh Lưu | Pending | | |
| Product Owner | Ken Nguyen | Pending | | |
