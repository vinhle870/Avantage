# Bug Report — AP-2562

**Project:** Avantage Plus v2 — Dealer portal
**Report ID:** BR-20261124-AP2562
**Test Cycle:** AP-2562 "Quote checkout : Process update" — first execution, batch 2026-11-23 (Wave 2 slot 14)
**Date:** 2026-11-24
**Reported by:** QA Agent — Bug Reporter Skill
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2562_2026-11-23.md · qa-artifacts/3-test-cases/AP2562_TestCases_001-005.md · AP2562_TestCases_006-007.md
**Environment:** Dev
**Gate C:** skipped. The execution log has 0 FAIL, so no C-rule applies and nothing is filed, linked or dismissed. Confirmed by qa-reviewer R3 round 1 APPROVE (0/0/2). correct-cases was skipped (no C1 decision).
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
| — | — | No defect: 6 PASS, 0 FAIL, 1 BLOCKED (AP2562_001 — Q-003, an open question, not a bug) | — | — | — | — |

No ticket is filed or linked by this run. AP2562_001 waits for the Blocking question Q-003, asked in comment 19600 on 2026-11-19. It had no reply when the ticket was re-read on 2026-11-24 (02:31Z and 02:52Z). An unanswered question is not a defect.

---

## Observations — not filed

These were seen during execution, but none is a failure of an AP-2562 test case. None is filed or linked by this run.

| # | Observation | Where seen | Why it is not filed here | Owner / follow-up |
|---|---|---|---|---|
| 1 | The check-out **Summary step is reachable, with an enabled "Generate Contract"**, while the VIN or the client is missing. On a quote with no product, `/quote/{id}/checkout` opens the Summary directly. The step bar ticks Vehicle and Client although neither is complete. The button was not clicked. | Quotes 7064, 7065, 7066, 7068 — `AP2562_003-step2-VehicleStepVinForm_Nov23_pass.png` (reached from that Summary), execution log *Environment Observations* item 4 | AC block 1's layout is blocked by Q-003. Q-010 is not at risk, because a quote with no product cannot create a contract. AP-2567 Step 4 governs when the Summary may be shown ("**When** no error is found **Then** dealer sees the summary page"). This is a related condition to AP-2551 Q-013, not the same one: Q-013 is the Summary after every product is contracted. | Passed to AP-2567's R3 as input, cited next to AP-2551 Q-013. No AP-2562 question |
| 2 | Banner on the Summary: "The quote could not be refreshed. Showing saved amounts. Reload the page to retry." It was still there after one reload. No request failed. Generation worked, and the contracts carry the amounts shown (CA$1,500.00 and CA$80.00). | Quote 7067 — `AP2562_007-step3-SummaryClientSaved_Nov23_pass.png`, `AP2562_007-step4-network_Nov23.txt` | No AP-2562 criterion covers the banner, and no check failed. R3's duplicate search ("quote could not be refreshed", "saved amounts") found no open bug. | Observation passed to AP-2567 and AP-2551 |
| 3 | The check-out's Vehicle step alert shows **raw text keys**: `vehicle.vehicle.VINThis value should not be blank.` and `vehicle.vehicle.priceThis value should not be blank.`. The step has no Price field to fix the second one. | Quotes 7063 and 7067 — `AP2562_002-step3-HeaderOpensVehicleStep_Nov23_pass.png` | AP-2562 judges only what the checkout shows after a refused click, and that check is blocked by Q-003. The alert's text belongs to AP-2567 Step 1 and AP-2559. AP-2560's run already passed it to AP-2567 on 2026-11-23. | Already with AP-2567; no action for AP-2562 |
| 4 | **F-1 — contract dates.** Both contracts carry delivery date **2026-11-24**: the warranty 26df1-880 PDF prints "DELIVERY DATE 2026-11-24", and the Esthetic protection PNA-0000000060 PDF prints delivery and start date 2026-11-24. The warranty's own start date is 2026-11-23, and the quote shows "Delivery date: Nov 23, 2026". The run was at 21:38 Montréal time on 2026-11-23 (02:38Z on 2026-11-24), and the Products step's hidden delivery date was pre-filled with 2026-11-24. So the contract date may be the UTC date. | Quote 7067 — `AP2562_007-step5-values_Nov23.txt`, `AP2562_007-step5-WarrantyContractClient_Nov23_pass.png`, `AP2562_007-step5-EstheticContractClient_Nov23_pass.png` | No AP-2562 step judges dates; step 5 only records them. The batch rule says a default delivery date of "today" is not a bug. It may still be a time-zone fault in the check-out Products step, which belongs to AP-2567. | Passed to AP-2567's R3 with the times |

---

## Linked known bugs

None is linked as stopping.

- **AP-2512 (Esthetic protection / Permaplate contract PDF HTTP 500):** AP-2512 not reproduced on the check-out path (quote 7067, 02:40Z 11-24); fix not confirmed — still open. The PDF `/quote/7067/permaplate-contract-download` answered 200, so the client check on that contract in AP2562_007 step 5 was judged and passed. The 500s recorded today by AP-2428 and AP-2535 came from contracts made through the per-product Generate Contract page, and their links stay as they are.
- **AP-2539 (Chubb PDF 500)** and **AP-2554 (roadside CASH):** not on this run's path. No Chubb or roadside product was used.
- **AP-2532, AP-2556, AP-2552** (known defects on the path in the cases' Execution Context): not met.
