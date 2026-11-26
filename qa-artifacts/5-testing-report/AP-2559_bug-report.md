# Bug Report — AP-2559

**Project:** Avantage Plus v2 — Dealer portal
**Report ID:** BR-20261124-AP2559
**Test Cycle:** AP-2559 "Quote checkout: Update vehicle card UX" — first execution, batch 2026-11-23 (Wave 2 slot 12)
**Date:** 2026-11-24
**Reported by:** QA Agent — Bug Reporter Skill
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2559_2026-11-23.md · qa-artifacts/3-test-cases/AP2559_TestCases_001-005.md · AP2559_TestCases_006-010.md · AP2559_TestCases_011-011.md
**Environment:** Dev
**Gate C:** skipped — 0 FAIL in the execution log, so no C-rule applies and nothing is filed, linked or dismissed. Confirmed by qa-reviewer R3 round 1 APPROVE (0/0/3). correct-cases skipped (no C1 decision).
**Draft mode:** no ticket is filed and no Jira write is made.

| Metric | Value |
|---|:---:|
| Total defects | 0 |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 0 |
| Tracker tickets created | 0 |

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| — | — | No defect: 3 PASS, 0 FAIL, 8 BLOCKED (AP2559_001–_007, _011 — Q-015, an open question, not a bug) | — | — | — | — |

No ticket is filed or linked by this run. The eight BLOCKED cases wait for the Blocking question Q-015 (asked in comment 19597 on 2026-11-19, no reply on 2026-11-24). An unanswered question is not a defect.

---

## Observations — not filed

These were seen during execution but are not failures of any AP-2559 test case. None is filed or linked by this run.

| # | Observation | Where seen | Why it is not filed here | Owner / follow-up |
|---|---|---|---|---|
| 1 | On the GAP quote the check-out Summary shows a card headed **"Financing"**, not "Financing information". Its values match the saved financing. | AP2559_010 step 4–5, quote 7052 — `AP2559_010-step5-CheckoutSummaryFinancingCardGap_Nov23_pass.png` | REQ-006 judges only the absence of the card on a quote without GAP / Creditor insurance. The heading is Q-012 (record-only) and the GAP case is Q-013 (record-and-accept). | Reported in the test report; no question raised |
| 2 | The quote page and check-out Summary show "Delivery date: Nov 23, 2026" on vehicles whose quote delivery date was never entered. The application attaches today's date as the default. | Quotes 7050–7052 | No AP-2559 criterion covers the delivery date. | Observation only |
| 3 | The Summary's Vehicle card has an "Edit" pencil that links to the wizard's Vehicle step (`/quote/{id}/checkout/vehicle`). | Quotes 7050, 7052 | This is the subject of Q-015. It was recorded only and was not used to choose between AP-2559 and AP-2567. | Q-015 (comment 19597) |

---

## Linked known bugs

None matched any step. AP-2541 (date of birth display), AP-2558 (co-applicant email / phone) and AP-2538 (raw codes in the financing card) were not met.
