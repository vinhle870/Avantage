# Test Execution Report — AP-2562

**Report ID:** TR-20261124-AP2562
**Project:** Avantage Plus v2 — Dealer portal
**Test Cycle:** AP-2562 "Quote checkout : Process update" — first execution, batch 2026-11-23 (Wave 2 slot 14), run folder no-sprint
**Application version:** Dev (v2dev) build of 2026-11-23 — footer "Avantage Plus System v2.0.0"
**Environment:** Dev
**Date:** 2026-11-24
**Prepared by:** QA Agent — Test Reporter Skill

---

## Verdict

> # ❌ FAIL — Not Ready

**Rationale:** 6 of 7 test cases passed (85.7%), below the 90% threshold. No case failed and no bug was found. The one missing case, AP2562_001, is BLOCKED by the unanswered Blocking question Q-003.

---

## Executive Summary

AP-2562 changes the quote check-out in four ways:

- **AC block 1:** a "Generate contract" on a quote with no VIN and no client shows what is missing.
- **AC block 2:** saving a VIN confirms the save and hides the form.
- **AC block 3:** saving the client does the same.
- **AC block 4:** when everything is valid, one click creates every contract and returns to the quote details.

Seven test cases were designed and run on Dev on 2026-11-23 (02:32–02:43Z on 2026-11-24). Six passed and none failed.

**A refused click.** "Generate Contract" on a quote with no VIN and no client created no contract and did not send the dealer to the quote details. The build opened the Vehicle step, and its "Next" was refused with "This value should not be blank."

**Saving the VIN and the client.** A VIN typed on the check-out was saved with "Vehicle saved", the form was hidden and the VIN was kept exactly. A client typed there was saved with "Client saved", the form was hidden and every value was kept. An empty VIN or an empty email was refused with an error, and nothing was stored.

**Generating the contracts.** On quote 7067, with the client saved on the check-out, one "Generate Contract" click created one contract per product: Extended warranty 26df1-880 and Esthetic protection PNA-0000000060. The dealer landed on the quote details with "The contracts have been generated successfully". Both contract PDFs print the client name and email typed on the check-out.

**What is still open.** AP2562_001 checks the main result of AC block 1, which is what the check-out shows the dealer. It waits for Q-003, asked on 2026-11-19 in comment 19600 and still unanswered. AP-2562 shows the VIN and client errors together on one page, while the later Story AP-2567 sends the dealer to the Vehicle step, then the Client step. On Dev the check-out is AP-2567's step wizard. That was recorded and not used to choose a Story. The story stays in QC until Q-003 is answered and AP2562_001 is run.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 4 of 4 executed (REQ-001 main result blocked by Q-003) |
| Total test cases | 7 |
| Passed | 6 (85.7%) |
| Failed | 0 (0%) |
| Blocked | 1 |
| Skipped | 0 |
| **Pass rate** | **85.7% (6 of 7; 0 SKIPPED)** |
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
| Every executable case executed | 100% | 100% (6 of 6; 001 BLOCKED at design by Q-003) | ✅ |
| Pass rate | ≥ 90% | 85.7% | ❌ |
| Critical bugs open | 0 | 0 | ✅ |
| High bugs open | 0 | 0 | ✅ |
| Blocking question Q-003 answered | Yes | No — Q-003 open (comment 19600) | ❌ |
| Test report generated | Yes | Yes | ✅ |

---

## Requirement Coverage

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — "Generate contract" with no VIN and no client (AC block 1) | 2 (001, 002) | 1 | 0 | 1 | 50% (main result blocked by Q-003; objective checks passed) |
| REQ-002 — save the VIN: flash, form hidden (AC block 2) | 2 (003, 004) | 2 | 0 | 0 | 100% |
| REQ-003 — save the client: flash, form hidden (AC block 3) | 2 (005, 006) | 2 | 0 | 0 | 100% |
| REQ-004 — all valid: contracts created, back to the quote details (AC block 4), with the client saved on the check-out | 1 (007) | 1 | 0 | 0 | 100% |
| **Total** | **7** | **6** | **0** | **1** | **85.7%** |

| TC ID | Title | Result |
|---|---|:---:|
| AP2562_001 | "Generate contract" on a quote with no VIN and no client shows what is missing | 🚫 BLOCKED — Q-003 |
| AP2562_002 | Same click creates no contract and stays off the quote details | ✅ PASS |
| AP2562_003 | VIN saved on the check-out: flash, form hidden, VIN kept | ✅ PASS |
| AP2562_004 | Empty VIN refused with a VIN error, nothing stored | ✅ PASS |
| AP2562_005 | Client saved on the check-out: flash, form hidden, every value kept | ✅ PASS |
| AP2562_006 | Empty email refused with an email error, nothing stored | ✅ PASS |
| AP2562_007 | One "Generate Contract" makes one contract per product, with the check-out client | ✅ PASS |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| — | No defect found | — | — | — | — | — |

Four observations were recorded and not filed. See `AP-2562_bug-report.md` → *Observations — not filed*. AP-2512 is not linked as stopping. AP-2512 not reproduced on the check-out path (quote 7067, 02:40Z 11-24); fix not confirmed — still open.

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirements capture | `requirements/AP-2562-quote-checkout-process-update.md` | 2026-11-19 |
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2562_requirements-analysis.md` | 2026-11-19 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2562_test-plan.md` | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2562_TestCases_001-005.md`, `AP2562_TestCases_006-007.md` | 2026-11-19 (results 2026-11-23) |
| Review findings | `qa-artifacts/3-test-cases/AP2562_ReviewFindings_2026-11-19.md` | 2026-11-19 |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2562_2026-11-23.md` | 2026-11-23 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2562_bug-report.md` | 2026-11-24 |
| Screenshots and values files | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/` (16 Nov23 screenshots, 9 .txt files) | 2026-11-23 |
| Reviews | `qa-artifacts/7-reviews/AP-2562_review.md` (R1, R2, R3) | 2026-11-19 / 2026-11-24 |
| Story comment draft | `qa-artifacts/5-testing-report/comments/AP-2562_story-comment_2026-11-23.md` | 2026-11-24 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2562_test-report.md` | 2026-11-24 |

---

## Risks and Observations

- **The main result of AC block 1 is untested.** Whether the check-out shows the VIN and client errors on one page (AP-2562) or the Vehicle step, then the Client step (AP-2567), waits for Q-003. It was asked in comment 19600 and had no reply on 2026-11-24. On Dev, the click opened the Vehicle step with only the VIN problem. That is recorded and was not used to choose a Story.
- **The Summary can be reached before the data is valid.** On a quote with no product, the check-out opens the Summary step directly, with an enabled "Generate Contract", while the VIN and the client are missing. The step bar ticks Vehicle and Client. It was not clicked. AP-2567 Step 4 governs when the Summary may be shown, so this is passed to AP-2567's review, next to AP-2551 Q-013.
- **"The quote could not be refreshed. Showing saved amounts."** This banner showed on quote 7067's Summary and again after a reload. No request failed, and the contracts carry the amounts shown. It is passed to AP-2567 and AP-2551 as an observation.
- **Raw text keys on the Vehicle step** (`vehicle.vehicle.VINThis value should not be blank.`, `vehicle.vehicle.priceThis value should not be blank.`). The step has no Price field to fix the second one. This was already passed to AP-2567 by AP-2560's run.
- **Contract dates (R3 F-1).**
  - Both contracts carry delivery date 2026-11-24: the warranty PDF prints "DELIVERY DATE 2026-11-24", and the Esthetic PDF prints delivery and start date 2026-11-24.
  - The warranty's start date is 2026-11-23, and the quote shows "Delivery date: Nov 23, 2026".
  - The run was at 21:38 Montréal time on 2026-11-23, and the check-out Products step pre-filled its hidden delivery date with 2026-11-24. The contract date may therefore be the UTC date.
  - No AP-2562 step judges dates. A possible time-zone fault in the Products step is passed to AP-2567's review with these times.
- **Set-up deviations in AP2562_007 (R3: they do not affect the PASS).**
  - The warranty window asked for Kilometers and Fuel type before listing programs. 15000 and GASOLINE were entered.
  - The check-out asked for the vehicle price but its Vehicle step has no price field. Price, Cylinders and Engine size were set on `/vehicle/1505/edit`.
  - R3 F-2 asks the next design pass to name both in the case.
- **AP-2512.** AP-2512 not reproduced on the check-out path (quote 7067, 02:40Z 11-24); fix not confirmed — still open. The same day, AP-2428 and AP-2535 recorded HTTP 500s on contracts made through the per-product Generate Contract page.
- **Financing created by the check-out.** After generation, quote 7067 shows a Financing card "AutoCapital Canada". It came from the Financing company that the warranty and Esthetic steps require. This is an observation only.
- **No consent box.** The check-out's Client step has no FORM-L25 consent box, so the clients of 7065 and 7067 were saved without it. AP-2560 found the same.
- **Test data left on Dev:**
  - Vehicles 1501–1506 and quotes 7063–7068.
  - Quote 7063 has an Esthetic protection with no contract.
  - Clients were saved on 7065 and 7067.
  - Quote 7067 holds contracts 26df1-880 and PNA-0000000060.
  - Nothing was voided, cancelled or removed.

---

## Recommendations

1. Get an answer to Q-003 from the ticket author (comment 19600). An answer on AP-2559 (Q-015) or AP-2560 (Q-001) that names the governing Story also settles it. Then run AP2562_001.
2. When the cases are next touched, apply R3 F-2. Add Fuel type `GASOLINE` to AP2562_007's warranty build values. Add the `/vehicle/{id}/edit` route, with Price 20000, Cylinders 4 and Engine size 1.8, to step 3, with a Revisions row.
3. Keep AP-2562 in QC with the assignee unchanged until then. No automation until the pass rate reaches 90%.
4. Optional, read-only: re-check `/quote/6914/permaplate-contract-download` or `/quote/6927/permaplate-contract-download` to tell whether AP-2512 is fixed or only depends on the path (R3 point 1).

---

## Outcome Plan (for R4)

- **AP-2562:** stays in **QC**; assignee unchanged (Vinh Le - QC). §3.1 checks: pass rate 85.7% < 90% ❌; stopping bug — none ✅; Blocking question Q-003 open ❌.
- **Comment:** the story result comment in `qa-artifacts/5-testing-report/comments/AP-2562_story-comment_2026-11-23.md` (draft, not posted). It refers to Q-003 as already asked in comment 19600 and reuses attachment 14515.
- **Bugs:** none to file or link.
- **Automation:** none. The manual pass rate is below 90%, so the automation gate is not met.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | FAIL — Not Ready | _(automated)_ | 2026-11-24 |
| QA Lead | Vinh Le - QC | Pending | | |
| Development Lead | — | Pending | | |
| Product Owner | Nicolas-Eric Tain (reporter) | Pending | | |
