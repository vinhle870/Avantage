# Bug Report — AP-2551

**Project:** Avantage Plus v2 — Dealer portal
**Report ID:** BR-20261124-AP2551
**Test Cycle:** AP-2551 "Generate all quote contract" — first execution, batch 2026-11-23 (Wave 2 slot 11)
**Date:** 2026-11-24
**Reported by:** QA Agent — Bug Reporter Skill
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2551_2026-11-23.md · qa-artifacts/3-test-cases/AP2551_TestCases_001-005.md · qa-artifacts/3-test-cases/AP2551_TestCases_006-008.md
**Environment:** Dev
**Gate C:** skipped — 0 FAIL in the execution log, so no C-rule applies and nothing is filed, linked or dismissed. Confirmed by qa-reviewer R3 round 1 APPROVE (2026-11-24T00:42:39Z, 0/0/2). correct-cases skipped (no C1 decision).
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
| — | — | No defect: 7 PASS, 0 FAIL, 1 BLOCKED (AP2551_008 — Q-002, an open question, not a bug) | — | — | — | — |

No ticket is linked to this run. AP2551_008 is BLOCKED by the Blocking question Q-002 (asked in comment 19596, no reply on 2026-11-24), which is not a defect.

---

## Observations — not filed

These were seen during execution but are not failures of any AP-2551 test case. None is filed or linked by this run.

| # | Observation | Where seen | Why it is not filed here | Owner / follow-up |
|---|---|---|---|---|
| 1 | After every product of the quote has a contract, `/quote/{id}/checkout` opened by address still shows the Summary step with an **enabled "Generate Contract"** submit. It was not clicked, so whether it would create second contracts is not known. The quote page header no longer links to the check-out. | AP2551_006 step 5, quote 7009 — `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step5-CheckoutAfterGenerationRecordOnly_Nov23_pass.png` | No acceptance criterion says this control must be hidden or disabled once every product is contracted (AP-2551 AC block 4 is Q-002; AP-2567 says only "dealer sees the summary page and can “Generate Contract”"). No duplicate was created, so the Q-005 duplicate rule has nothing to judge (R3 ruling 1). | Asked to the author as Q-013 (Judgement, Open) in the story comment draft |
| 2 | AutoShield contracts 2839 and 2840 carry **purchaseState "New" and isNew 1** for a used vehicle (vehicleConditionCode "used"). | AP2551_006 step 5 and AP2551_007 step 5 (contract pages) — values in `AP2551_006-step4-5-values_Nov23.txt` and `AP2551_007-step5-values_Nov23.txt` | Not entered or judged on any AP-2551 step; no AP-2551 AC covers roadside field mapping. It is not part of AP-2554. | AP-2505 owns the roadside contract content; already noted, not filed, in `qa-artifacts/5-testing-report/AP-2505_bug-report.md` (contract 2782). No open bug found (R3 searches) |
| 3 | The roadside check-out step and contracts 2839 / 2840 show **purchase type CASH** on a financed quote, with no lender. | AP2551_004–007 roadside step; contracts 2839, 2840 | Matches AP-2554's described behaviour. It is an observation only: no AP-2551 step failed on it and no case was BLOCKED by it, so AP-2554 is **not linked** and is **not a stopping bug** for this run. No comment is made on AP-2554 from this run. | AP-2554 |
| 4 | Warranty contracts made at check-out are numbered **`26df1-NNN`** (26df1-865, 26df1-866), not `APOP01-NNN`. | AP2551_006 step 4, AP2551_007 step 5 | The case gives `APOP01-…` only as an example and no AC states a number format. The prefix follows the program ("Automation Test Program" here; "Garantie de base AP" gave APOP01-863/864 in AP-2550). The numbering sequence is shared. | None — record only |

---

## Bug Details

None — no defect was found in this cycle.
