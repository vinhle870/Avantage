# Test Execution Report — AP-2560

**Report ID:** TR-20261124-AP2560
**Project:** Avantage Plus v2 — Dealer portal
**Test Cycle:** AP-2560 "Quote checkout: Update client card UX" — first execution, batch 2026-11-23 (Wave 2 slot 13), run folder no-sprint
**Application version:** Dev (v2dev) build of 2026-11-23 — footer "Avantage Plus System v2.0.0"
**Environment:** Dev
**Date:** 2026-11-24
**Prepared by:** QA Agent — Test Reporter Skill

---

## Verdict

> # ❌ FAIL — Not Ready

**Rationale:** 8 of 11 test cases passed (72.7%), below both the 80% and the 90% thresholds. No case failed and no bug was found. The three missing cases are BLOCKED: two wait for the unanswered Blocking question Q-001, and one has a pre-condition that cannot be created because Work phone is a required field.

---

## Executive Summary

AP-2560 changes the client part of a quote's check-out: client errors should appear inside the Client card (AC 1–2), and only there (AC 3). Editing the client should show a shorter form (AC 4). Saving should confirm the save and check the page again (AC 5). Eleven test cases were designed and run on Dev on 2026-11-23. Eight passed and none failed.

On a quote with no client, the Client card listed one "This value should not be blank." message under each of the nine missing fields, and nowhere else on the page. A complete client showed no message. The check-out's client form has 14 inputs, fewer than the 16 on the full client form. Saving it showed "Client saved", cleared the client messages and kept the vehicle error still on the quote. Every value, including accents and dashes, was kept after a reload and on the quote page. A save without an email was refused and lost nothing. No contract was created.

Three cases are BLOCKED. Two depend on Q-001, asked on 2026-11-19 in comment 19599 and still unanswered: should editing the client open AP-2560's "Edit client" window, or the later Story AP-2567's Client step page? On Dev the form is on AP-2567's step page; that was recorded and not used to choose a Story. The third case needs a stored client missing only the work phone, which no form can create. The story stays in QC until Q-001 is answered and those cases are re-run.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 4 of 4 executed (REQ-003 criterion 2 blocked by Q-001) |
| Total test cases | 11 |
| Passed | 8 (72.7%) |
| Failed | 0 (0%) |
| Blocked | 3 |
| Skipped | 0 |
| **Pass rate** | **72.7% (8 of 11; 0 SKIPPED)** |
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
| Every executable case executed | 100% | 100% (10 of 10 not BLOCKED at design; 007 BLOCKED at design by Q-001) | ✅ |
| Pass rate | ≥ 90% | 72.7% | ❌ |
| Critical bugs open | 0 | 0 | ✅ |
| High bugs open | 0 | 0 | ✅ |
| Blocking question Q-001 answered | Yes | No — Q-001 open (comment 19599) | ❌ |
| Test report generated | Yes | Yes | ✅ |

---

## Requirement Coverage

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — client errors in the Client card when the contract is generated (AC 1–2) | 4 (001, 002, 003, 004) | 3 | 0 | 1 | 75% (002: pre-condition cannot be created) |
| REQ-002 — client errors only in the Client card (AC 3) | 1 (005) | 1 | 0 | 0 | 100% |
| REQ-003 — editing the client shows a limited form (AC 4) | 2 (006, 007) | 0 | 0 | 2 | 0% (Q-001; 006 steps 1–4 passed) |
| REQ-004 — saving confirms and re-validates (AC 5) | 4 (008, 009, 010, 011) | 4 | 0 | 0 | 100% |
| **Total** | **11** | **8** | **0** | **3** | **72.7%** |

| TC ID | Title | Result |
|---|---|:---:|
| AP2560_001 | Quote with no client → client errors inside the Client card | ✅ PASS |
| AP2560_002 | Client missing only Work phone → one error | 🚫 BLOCKED — the pre-condition cannot be created; Work phone is required |
| AP2560_003 | Postal code 12345 — record the Client card | ✅ PASS (record-and-accept) |
| AP2560_004 | Complete client → no client error | ✅ PASS |
| AP2560_005 | Client errors only in the Client card | ✅ PASS |
| AP2560_006 | Reduced client form with fewer fields | 🚫 BLOCKED — step 5, Q-001 (steps 1–4 passed) |
| AP2560_007 | Form opens in the container the author confirms | 🚫 BLOCKED — Q-001 |
| AP2560_008 | Save flashes success and removes the client errors | ✅ PASS |
| AP2560_009 | Remaining errors still shown after the save | ✅ PASS |
| AP2560_010 | Saved values kept after reload and on the quote | ✅ PASS |
| AP2560_011 | Email left blank — refused, nothing lost | ✅ PASS (record-and-accept) |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| — | No defect found | — | — | — | — | — |

Three observations were recorded and not filed. See `AP-2560_bug-report.md` → *Observations — not filed*.

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirements capture | `requirements/AP-2560-quote-checkout-update-client-card-ux.md` | 2026-11-19 |
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2560_requirements-analysis.md` | 2026-11-19 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2560_test-plan.md` | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2560_TestCases_001-005.md`, `AP2560_TestCases_006-010.md`, `AP2560_TestCases_011-011.md` | 2026-11-19 (results 2026-11-23) |
| Review findings | `qa-artifacts/3-test-cases/AP2560_ReviewFindings_2026-11-19.md` | 2026-11-19 |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md` | 2026-11-23 (R3 minors applied 2026-11-24) |
| Bug Report | `qa-artifacts/5-testing-report/AP-2560_bug-report.md` | 2026-11-24 |
| Screenshots and values files | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/` (25 Nov23 screenshots, 8 .txt files) | 2026-11-23 |
| Reviews | `qa-artifacts/7-reviews/AP-2560_review.md` (R1, R2, R3) | 2026-11-19 / 2026-11-24 |
| Story comment draft | `qa-artifacts/5-testing-report/comments/AP-2560_story-comment_2026-11-23.md` | 2026-11-24 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2560_test-report.md` | 2026-11-24 |

---

## Risks and Observations

- **REQ-003's container is untested.** Whether editing the client opens AP-2560's "Edit client" window or AP-2567's Client step page waits for Q-001 (comment 19599, no reply on 2026-11-24). On Dev the client form is shown on the Client step page `/quote/{id}/checkout/client`, with no Add / Edit control. That is recorded only and was not used to choose a Story. The same question blocks AP2560_006 step 5, "close the form and the check-out still shows the errors", which only has a meaning for a window. Steps 1–4 of that case passed.
- **AP2560_002 cannot run as designed.** Its pre-condition is a stored client missing only the work phone. No form can create one, because Work phone is required by both client forms and by the AC block 4 image ("Work phone*"). This is not a product failure. While trying, the check-out's Client step refused the save with a single Work-phone message inside the Client card. After Q-001 is answered, the case should be rewritten to submit the check-out Client step with only Work phone empty.
- **What the check-out does on Dev (record-only questions):** the client errors appear after the Client step's "Next", not after a "Generate Contract" (Q-003). No count badge is shown; each message has its own "ERROR" tag (Q-005). After saving, the dealer is taken to the next unfinished step (Q-010). The success message reads "Client saved" (Q-011). The check-out saves the quote's own client record (Q-012).
- **Vehicle step messages (not AP-2560's scope).** The check-out's Vehicle step shows its error as a page alert with a raw text key, such as `vehicle.vehicle.priceThis value should not be blank.`, and it has no Price field to fix that error. This belongs to AP-2567 Step 1 and AP-2559, and is passed to AP-2567's run.
- **FORM-L25 consent.** Clients saved from the check-out's client form have the FORM-L25 consent unticked, because that form has no consent box. Both AP-2560's and AP-2567's images show the form without one. Whether a contract may be generated without the consent is left to the product owner.
- **Default delivery date.** The default delivery date is the local date of creation (Nov 23, 2026, created 21:09–21:25 Montréal), as the domain source records. This is an observation only.
- **Test data left on Dev:** vehicles 1491–1500 and quotes 7053–7062, each with an Extended warranty. Clients were saved on quotes 7055, 7056, 7059, 7060 and 7061. Vehicle 1498 has no VIN and no price on purpose. No contract was created.

---

## Recommendations

1. Get an answer to Q-001 from the ticket author (comment 19599). Then re-run analysis for REQ-003 and execute AP2560_006 and AP2560_007. Each case builds its own data.
2. In the same re-design, rewrite AP2560_002 to submit the check-out Client step with only Work phone empty (R3 F-3). Rework AP2560_006 step 5 for the container the author confirms (R3 F-4).
3. Keep AP-2560 in QC with the assignee unchanged until then. No automation until the pass rate reaches 90%.
4. Ask the product owner whether a contract may be generated for a client saved without the FORM-L25 consent. This is a plain note, not a blocking question.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | FAIL — Not Ready | _(automated)_ | 2026-11-24 |
| QA Lead | Vinh Le - QC | Pending | | |
| Development Lead | — | Pending | | |
| Product Owner | Nicolas-Eric Tain (reporter) | Pending | | |
