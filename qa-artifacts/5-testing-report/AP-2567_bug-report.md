# Bug Report — AP-2567

**Project:** Avantage Plus v2 — Dealer portal
**Report ID:** BR-20261124-AP2567
**Test Cycle:** AP-2567 "Quote checkout : Add a step wizard" — first execution and the R3 re-run, batch 2026-11-23 (Wave 2 slot 15), run folder no-sprint
**Date:** 2026-11-24
**Reported by:** QA Agent — Bug Reporter Skill
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2567_2026-11-23.md (first run, then the section "Re-run — 2026-11-24" and its recount) · qa-artifacts/3-test-cases/AP2567_TestCases_001-005.md · AP2567_TestCases_006-010.md · AP2567_TestCases_011-015.md
**Environment:** Dev
**Gate C:** skipped. After the re-run the execution log has 0 FAIL, so no C-rule applies and nothing is filed, linked or dismissed. Confirmed by qa-reviewer R3 round 2 APPROVE (0/0/1). The first run's four FAILs were never Gate C inputs. R3 round 1 found them to be a test-design gap and returned a REWORK. The cases were corrected and re-run, and all four passed. correct-cases (s4c) was skipped, because there was no C1 decision.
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
| — | — | No defect: 12 PASS, 0 FAIL, 3 BLOCKED (AP2567_002 Q-003, _010 Q-001, _011 Q-002 — open questions, not bugs) | — | — | — | — |

No ticket is filed or linked by this run. AP2567_002, _010 and _011 wait for the Blocking questions Q-003, Q-001 and Q-002. They were asked in comment 19601 on 2026-11-19 and had no reply when AP-2567 was re-read on 2026-11-24 (02:47Z and 03:32Z). An unanswered question is not a defect.

---

## Observations — record-only, not filed

These were seen during execution, but none is a failure of an AP-2567 test case after the re-run, so none is filed or linked. R3 round 1 searched for duplicates with 12 phrasings (open Bugs). It found no open bug on the check-out wizard, its Step 1 alert, the raw keys or the Products-step errors.

| # | Observation | Where seen | Why it is not filed | Follow-up |
|---|---|---|---|---|
| 1 | **Vehicle step raw text keys (under Q-018).** The Step 1 alert shows `vehicle.vehicle.VINThis value should not be blank.` and, on a "Create a quote" vehicle with no kilometers, `vehicle.vehicle.kilometersThis value should not be blank.` (AP-2560 saw `…price…`). Step 1 offers only VIN and Delivery date, so the dealer cannot fix kilometers or price there. Its "Next" saves and returns to Step 1. Once the vehicle had kilometers and price, Step 1 let the dealer move on (re-run of 005, 007, 009). | First run: quotes 7069–7075 — `AP2567_005-step4-VehicleFormStillShownKilometersKey_Nov23_fail.png`, `AP2567_004-step4-VinErrorOnVehicleStep_Nov23_pass.png`. Re-run: 7083–7085 | Which vehicle values are required is Q-006 (Accepted). Whether Step 1 must offer every field it requires, and show field names instead of keys, is a product-design question with two readings, not an objective fault (R3 round 1, answer 1). | **Q-018** (Judgement, Open), new on the s7 comment with `AP-2567_Q-018_highlighted.png`. A bug is filed only if the author answers that Step 1 must offer these fields |
| 2 | **The Client step ticks Vehicle as done** while Step 1 is still incomplete. | `/quote/7073/checkout/client` (first run, 007 steps 3–4, opened by address) | Step marking is Q-011 (Accepted). No step reached the Summary while invalid. AP-2562 saw a related Summary with an enabled "Generate Contract" while the VIN and client were missing, on quotes without a product, which are outside AP-2567's "Given the dealer has a product selected in a quote". This is a related condition to AP-2551 Q-013, not the same one. | Test report and s7 note only |
| 3 | **Refresh banner** on the Summary: "The quote could not be refreshed. Showing saved amounts. Reload the page to retry." No request failed, and the contracts carry the amounts shown. | Quote 7080 — `AP2567_015-step3-SummaryReadyGenerateEnabled_Nov23_pass.png` (AP-2562 saw it on 7067) | No AP-2567 sentence covers it, and no check failed | Test report and s7 note only |
| 4 | **AutoShield Effective Date in UTC.** Contract #2850 shows Effective Date 2026-11-24T03:03:17.049 for a click at 2026-11-23 22:03:17 Montréal time (03:03:17Z). The quote shows "Delivery date: Nov 23, 2026". | Quote 7080 — `AP2567_015-step5-AutoShieldContractStockAndDate_Nov23_pass.png`, `AP2567_015-step5-values_Nov23.txt` | No AP-2567 sentence mentions contract dates, and no step judges them. The batch rule says a default delivery date of today is not a bug. | s7 note so the author can open a separate item if the local date is intended |
| 5 | **Errors on arrival (Q-019).** The Client step (009 re-run) and the Products step (012) show no field error when they open. The errors appear after one "Next" (9 client fields; "In service date: This value should not be blank." in 014). Step 1 shows its VIN problem as a page alert on arrival. | `AP-2567_Q-019_highlighted.png` (from `AP2567_012-step4-ProductsStepCurrentNoArrivalErrors_Nov23rerun_pass.png`), `AP2567_009-step5-ClientStepNoErrorsOnArrival_Nov23rerun_pass.png`, `AP2567_014-step3-InServiceDateBlankError_Nov23_pass.png` | AP-2567's text says only that the dealer is redirected to the step. Its images show errors without saying in which state (R3 F-2), so no FAIL may rest on them. | **Q-019** (Judgement, Open), new on the s7 comment with `AP-2567_Q-019_highlighted.png` |

---

## Linked known bugs

None is linked as stopping.

- **AP-2512 (Esthetic protection contract PDF HTTP 500):** not reproduced on the check-out path; fix not confirmed. The Esthetic contract page of quote 7080 embeds the PDF, and its `/quote/7080/permaplate-contract-download` request answered 200. QA did not open or read the PDF.
- **AP-2532 (warranty asks for a Financing company):** not hit. AP2567_001's re-run added the Extended warranty to a financed quote.
- **AP-2556, AP-2552** (known defects on the path in the cases' Execution Context): not met.
