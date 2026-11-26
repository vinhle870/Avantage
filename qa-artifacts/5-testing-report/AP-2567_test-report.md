# Test Execution Report — AP-2567

**Report ID:** TR-20261124-AP2567
**Project:** Avantage Plus v2 — Dealer portal
**Test Cycle:** AP-2567 "Quote checkout : Add a step wizard" — first execution and the R3 re-run, batch 2026-11-23 (Wave 2 slot 15), run folder no-sprint
**Application version:** Dev (v2dev) build of 2026-11-23 — footer "Avantage Plus System v2.0.0"
**Environment:** Dev
**Date:** 2026-11-24
**Prepared by:** QA Agent — Test Reporter Skill

---

## Verdict

> # ❌ FAIL — Not Ready

**Rationale:** 12 of 15 test cases passed (80.0%), below the 90% threshold. No case failed and no bug was found. The three missing cases are BLOCKED by the unanswered Blocking questions Q-001, Q-002 and Q-003. They are AP2567_010, _011 and _002, the cases that judge which page the dealer is sent to and lands on.

---

## Executive Summary

AP-2567 adds a four-step wizard to the quote check-out: 1 Vehicle · 2 Client · 3 Products · 4 Summary.

- **Header button:** "Generate Contract" on the quote details opens the check-out.
- **Invalid sections:** an invalid vehicle, client or product sends the dealer to Step 1, 2 or 3.
- **Saving a step:** saving a step stores what was typed and returns the dealer to the Summary.
- **Generating:** with nothing invalid, one "Generate Contract" on the Summary creates every contract and returns to the quote.

Fifteen test cases were designed. They were run on Dev on 2026-11-24, at 02:48–03:04Z and again at 03:20–03:27Z (UTC).

**The final count is 12 PASS, 0 FAIL, 3 BLOCKED (80.0%).** It comes from the recount section of the execution log ("Re-run — 2026-11-24 → Recount after the re-run").

The first run had counted 7 PASS, 4 FAIL, 4 BLOCKED. Its four FAILs and the BLOCKED AP2567_001 were replaced by re-run results because R3 round 1 found a **test-design gap**, not a product fault:

- **AP2567_005, _007, _009:** these cases built their vehicle with the "Create a quote" form, which records no kilometers or price. The check-out then held the dealer on Step 1 for a value it does not offer, which the cases never meant to test (R3 F-1).
- **AP2567_012:** this case failed on "no error on arrival". That expectation came only from an image whose state the ticket does not give (R3 F-2).
- **AP2567_001:** this case was blocked by its own fallback. A domain-confirmed complete quote existed and had not been used (R3 F-3).

The five cases were corrected in s3 correction mode, with Revisions rows, and re-run with new data. All five passed. R3 round 2 approved the results.

**Entering the check-out.** On a complete quote (financed, with an Extended warranty, quote 7081), the header "Generate Contract" opened the Summary directly, with step 4 current. On incomplete quotes it opened the step with the problem:
- the Vehicle step for a missing VIN;
- the Client step for a missing client;
- the Products step for a Roadside product with no stock number and no in-service date.

No click created a contract (refused-click checks in 003, 004, 006, 008, 009, 012, 013, 014).

**Saving a step.**
- **Vehicle:** a VIN typed on Step 1 is kept exactly, with "Vehicle saved", and the form closes (005).
- **Client:** a client typed on Step 2 keeps every value, with "Client saved" (007).
- **Products:** one "Next" on Step 3 keeps the stock number and in-service date and returns to the Summary (013).
- **Empty required fields:** an empty VIN, Last name or In service date is refused with "This value should not be blank.", and nothing is stored (006, 008, 014). With the client fields empty, one Next flags all nine required fields inside the Client card (009).

**Generating.** On quote 7080, one Summary "Generate Contract" created Esthetic protection `PNA-0000000061` and AutoShield #2850 (App Number RHTWQ-2850). It returned to the quote details with "The contracts have been generated successfully". The AutoShield contract carries the stock number and in-service date typed on the Products step.

**What is still open.**
- **Q-001 / Q-002:** whether the vehicle and the client are edited on separate step pages (AP-2567) or in cards and modals on one page (AP-2559, AP-2560).
- **Q-003:** whether a quote missing both the VIN and the client shows Step 1 then Step 2 (AP-2567) or one page with both (AP-2562).
- These three Blocking questions were asked in comment 19601 on 2026-11-19 and are unanswered.
- Two new Judgement questions came out of this run and do not change any result:
  - **Q-018:** should Step 1 offer the vehicle fields it requires and show field names, not text keys?
  - **Q-019:** should a step show its errors on arrival or only after Next?
- The story stays in QC.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 9 of 9 executed (REQ-002, REQ-003, REQ-005, REQ-006 page and landing blocked by Q-001 / Q-002; REQ-001 VIN + client combination blocked by Q-003) |
| Total test cases | 15 |
| Passed | 12 (80.0%) |
| Failed | 0 (0%) |
| Blocked | 3 |
| Skipped | 0 |
| **Pass rate** | **80.0% (12 of 15; 0 SKIPPED)** |
| Pass rate threshold | 90% |
| Threshold met? | ❌ No |
| Cases corrected and re-run after R3 round 1 | 5 (001, 005, 007, 009, 012) — 5 PASS |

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
| Pass rate | ≥ 90% | 80.0% (12 / 15) | ❌ |
| No open Critical / High bug | 0 | 0 | ✅ |
| No open Blocking question | 0 | 3 (Q-001, Q-002, Q-003) | ❌ |
| Every requirement executed | 9 / 9 | 9 / 9 (parts blocked as above) | ✅ |
| Contracts created only by the one generate case | AP2567_015 only | PNA-0000000061, AutoShield #2850 — 015 only | ✅ |

---

## Requirement Coverage

| Requirement | Test cases | Result |
|---|---|---|
| REQ-001 — header "Generate Contract" → Summary (Step 4), no contract | 001, 003 (002 BLOCKED Q-003) | ✅ 001, 003 · 🚫 002 |
| REQ-002 — Step 1 vehicle "Save" | 005, 006 (010 BLOCKED Q-001) | ✅ · 🚫 010 |
| REQ-003 — Step 2 client "Save" | 007, 008 (011 BLOCKED Q-002) | ✅ · 🚫 011 |
| REQ-004 — Step 3 products "Save" | 013, 014, 015 | ✅ |
| REQ-005 — invalid vehicle → Step 1 | 004 (010 BLOCKED Q-001) | ✅ · 🚫 010 |
| REQ-006 — invalid client → Step 2 | 009 (011 BLOCKED Q-002) | ✅ · 🚫 011 |
| REQ-007 — invalid product → Step 3 | 012 | ✅ (errors on arrival recorded — Q-019) |
| REQ-008 — Summary, one "Generate Contract" issues every contract | 015 (and refused clicks in 003, 004, 009) | ✅ |
| REQ-009 — four-step wizard, current step | 001, 012, 013, 015 | ✅ |

---

## Defect Summary

No bug was filed or linked. See `AP-2567_bug-report.md`: Gate C was skipped (0 FAIL, R3 round 2 APPROVE), and five observations are recorded as not filed.

---

## Test Artifacts

| Artifact | Path |
|---|---|
| Execution log (first run + re-run with recount) | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2567_2026-11-23.md` |
| Test cases (results written, 5 corrected) | `qa-artifacts/3-test-cases/AP2567_TestCases_001-005.md`, `_006-010.md`, `_011-015.md` |
| Requirements analysis (Q-018, Q-019 added) | `qa-artifacts/1-requirements-analysis/AP-2567_requirements-analysis.md` |
| Bug report | `qa-artifacts/5-testing-report/AP-2567_bug-report.md` |
| Story comment draft | `qa-artifacts/5-testing-report/comments/AP-2567_story-comment_2026-11-23.md` |
| Screenshots and values files | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/` (`…_Nov23_…` first run, `…_Nov23rerun_…` re-run; `AP-2567_Q-018_highlighted.png`, `AP-2567_Q-019_highlighted.png` new) |
| Reviews | `qa-artifacts/7-reviews/AP-2567_review.md` |

---

## Risks and Observations

1. **Open Blocking questions (Q-001, Q-002, Q-003).** Three QC Stories describe the same check-out differently. The build follows AP-2567's step wizard. That was recorded and not used to choose a Story.
2. **Q-018 — Step 1 asks for values it does not offer.** A "Create a quote" vehicle has no kilometers or price, and Step 1 then holds the dealer behind a raw-key alert. The re-run shows the lock goes away once the vehicle is complete. A dealer who builds quotes that way would still be stuck.
3. **Q-019 — errors on arrival.** The Client and Products steps open without telling the dealer which fields are missing; the errors appear after Next.
4. **Step marking.** On the Client step, Vehicle shows ✓ while Step 1 is incomplete (Q-011, Accepted).
5. **"The quote could not be refreshed…" banner** on the 7080 Summary, with no failing request.
6. **Contract date in UTC.** AutoShield's Effective Date is the UTC timestamp of the click: 2026-11-24T03:03:17 for 22:03 on 2026-11-23 in Montréal.
7. **AP-2512:** not reproduced on the check-out path; fix not confirmed.
8. **Other records on the AutoShield contract:** "isNew: 1" and "engineSize: 0" for a used 1.8 L vehicle. The check-out also creates a Financing card from the steps' required Financing company. Both are outside AP-2567 and recorded only.
9. **Test data left on Dev**, no cleanup source:
   - vehicles 1507–1523 and quotes 7069–7085;
   - contracts only on 7080.
   Full lists are in the execution log.
10. **Deviation kept on record (R3 F-4):** AP2567_008 step 2 reached the Client step by its address `/quote/{id}/checkout/client`, not by a dealer control. Its checks ran on the real Client step and stand. The first-run AP2567_007 steps 3–4 (also by address) are not counted as evidence for REQ-003; the re-run replaces them.

---

## Recommendations

1. Get answers to Q-001, Q-002 and Q-003 from the author (Nicolas-Eric Tain), then run AP2567_002, _010 and _011.
2. Ask the author about Q-018 and Q-019. If Step 1 must offer the fields it requires, or the steps must show errors on arrival, re-design the cases and file the bug then.
3. Keep AP-2567 in QC with the assignee unchanged until then. No automation until the pass rate reaches 90%.

---

## Outcome Plan (for R4)

- **AP-2567:** stays in **QC**; assignee unchanged (Vinh Le - QC). §3.1 checks:
  - pass rate 80.0% < 90% ❌;
  - stopping bug — none ✅;
  - Blocking questions Q-001, Q-002, Q-003 open ❌.
- **Comment:** the story result comment `qa-artifacts/5-testing-report/comments/AP-2567_story-comment_2026-11-23.md` (draft, not posted).
  - It refers to Q-001 – Q-003 as already asked in comment 19601 and reuses attachments 14516–14518.
  - It asks Q-018 and Q-019 as new questions with two new images to upload.
  - It mentions only Nicolas-Eric Tain, who is both the person comment 19601 was addressed to and the reporter.
- **Bugs:** none to file or link.
- **Automation:** none. The manual pass rate (80.0%) is below 90%, and Blocking questions are open, so the automation gate is not met.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | FAIL — Not Ready | _(automated)_ | 2026-11-24 |
| QA Lead | Vinh Le - QC | Pending | | |
| Development Lead | — | Pending | | |
| Product Owner | Nicolas-Eric Tain (reporter) | Pending | | |
