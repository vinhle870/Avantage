# Bug Report — AP-2560

**Project:** Avantage Plus v2 — Dealer portal
**Report ID:** BR-20261124-AP2560
**Test Cycle:** AP-2560 "Quote checkout: Update client card UX" — first execution, batch 2026-11-23 (Wave 2 slot 13)
**Date:** 2026-11-24
**Reported by:** QA Agent — Bug Reporter Skill
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md · qa-artifacts/3-test-cases/AP2560_TestCases_001-005.md · AP2560_TestCases_006-010.md · AP2560_TestCases_011-011.md
**Environment:** Dev
**Gate C:** skipped — 0 FAIL in the execution log, so no C-rule applies and nothing is filed, linked or dismissed. Confirmed by qa-reviewer R3 round 1 APPROVE (0/0/4). correct-cases skipped (no C1 decision).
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
| — | — | No defect: 8 PASS, 0 FAIL, 3 BLOCKED (AP2560_002 — pre-condition cannot be created; AP2560_006 step 5 and AP2560_007 — Q-001, an open question, not a bug) | — | — | — | — |

No ticket is filed or linked by this run. AP2560_002 is BLOCKED because its pre-condition cannot be created: Work phone is required by both client forms and by the AC block 4 image ("Work phone*"), so a stored client missing only the work phone cannot exist. That is not a product failure. AP2560_006 step 5 and AP2560_007 wait for the Blocking question Q-001 (asked in comment 19599 on 2026-11-19, no reply on 2026-11-24). An unanswered question is not a defect.

---

## Observations — not filed

These were seen during execution but are not failures of any AP-2560 test case. None is filed or linked by this run.

| # | Observation | Where seen | Why it is not filed here | Owner / follow-up |
|---|---|---|---|---|
| 1 | The check-out's Vehicle step shows its error as a page alert holding a raw text key — `vehicle.vehicle.priceThis value should not be blank.` or `vehicle.vehicle.VINThis value should not be blank.` — above the cards, not inside the Vehicle card. The step offers only VIN and Delivery date, so a dealer cannot enter the price it asks for without leaving the check-out. | Every AP-2560 quote built through "Create a quote" (7053–7062) — `AP2560_001-step2-CheckoutVehicleStepFirst_Nov23_pass.png`, `AP2560_009-step5-VinErrorStillShownAfterClientSave_Nov23_pass.png` | No AP-2560 sentence or image concerns the vehicle. It belongs to AP-2567 Step 1 - Vehicle (its image shows the error inside the Vehicle card) and touches AP-2559 (its "Edit vehicle" image is the only one with a Price input; AP-2559's vehicle cases are BLOCKED by Q-015). R3's duplicate search found no open bug for it (nearest AP-2538 and AP-2522 are different screens and behaviours). | Passed to AP-2567's execution (batch slot 15): its Step 1 cases judge it and file it there if one fails |
| 2 | A client saved from the check-out's client form has the FORM-L25 consent ("I confirm that I have provided a copy of FORM-L25 …") unticked, because that form has no consent box; the full client form `/quote/{id}/client` asks for it. | AP2560_010 step 5, quote 7061 — `AP2560_010-step5-values_Nov23.txt` (`isAgreePolicy = false`); also quotes 7059 and 7060 | Both AP-2560's AC block 4 image and AP-2567's Step 2 image show the reduced form with no checkbox, so the form matches both Stories. Whether a contract may be generated without the consent is a product and compliance point no capture addresses. | Plain note to the author in the story comment; no question number, blocks nothing |
| 3 | Default delivery date = the local date of creation (Nov 23, 2026, created 21:09–21:25 Montréal), as the domain source records. Nothing was typed. | Quotes 7053–7062, quote page and Summary of products | No AP-2560 criterion covers the delivery date; not BUG-003, which shifts a typed date. | Observation only |

---

## Linked known bugs

None matched any step. AP-2558 (untyped co-applicant email / phone) and AP-2541 (co-applicant date of birth one day early) were not met — no co-applicant on any quote. AP-2545 drafts A–D (owner-card field sets on the per-product pages) are out of AP-2560's scope; the warranty step carries the owner fields as hidden inputs only. AP-2532 (required Financing company on a quote without financing) was seen on the warranty step and not judged.
