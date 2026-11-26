# Test Plan

**Plan ID:** TP-20261101-001
**Project:** Avantage Plus v2 — AP-2428 Dealer Permaplate Contract
**Version:** 2.0
**Date:** 2026-11-01 · **Revised:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md (updated 2026-11-15, R1 minors applied 2026-11-19)
**Total requirements:** 8

**Revision history**

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-11-01 | First plan, written for staging (v2staging), with Q-001, Q-002 and Q-003 all Blocking |
| 2.0 | 2026-11-19 | Re-planned for the next design pass. The run now executes on **Dev** (registry `execution_env: Dev`). Q-002 is Accepted for the tax rate only (14.975 % on the cost); only Q-001 and Q-003 are still Blocking and Open. Q-004 to Q-009 are Accepted, so their steps change from record-only to record-and-accept. The Permaplate ("Esthetic protection") contract page was redesigned on Dev, and the batch decision of 2026-11-19 (D-3) says the later check-out Stories AP-2544, AP-2545, AP-2546, AP-2550, AP-2559, AP-2560, AP-2562 and AP-2567 replace the older acceptance criteria on the points they redesign. Known open bugs are listed so a case does not file them twice |

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify that a dealer can open the Permaplate contract page from a quote that has a Permaplate selection, and that the page shows the vehicle, owner and program information described in REQ-001 to REQ-004.
2. Confirm that submitting the page with Generate Contract creates the contract, returns the dealer to the quote details page and offers a PDF download (REQ-006, REQ-007).
3. Keep the two checks that still depend on an unanswered Blocking question (the Year value, Q-001; the retail price, subtotal, taxes and grand total lines, Q-003) designed and ready, but BLOCKED, so they run as soon as the author answers.
4. Confirm that an existing contract keeps its own option values after an administrator changes an option price (REQ-008).
5. Re-test the four bugs filed by the 2026-11-02 run (AP-2512 to AP-2515) on the redesigned page, without filing them again.

---

## 2. Scope

### 2.1 In Scope

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | Create contract control on the quote page | Functional · Negative · UI |
| REQ-002 | Vehicle information prefilled | Functional · Edge-case · UI |
| REQ-003 | Owner information prefilled | Functional · Negative · UI |
| REQ-004 | Program summary, display only | Functional · UI |
| REQ-005 | Pricing: cost, retail, subtotal, taxes, grand total | Functional · Edge-case (retail, subtotal, taxes and grand total BLOCKED until Q-003 is answered) |
| REQ-006 | Generate Contract submit and redirect | Functional · Negative · Regression |
| REQ-007 | Contract PDF download | Functional · UI |
| REQ-008 | Contract keeps its own option values | Regression · Edge-case |

**How the later Stories change what is expected (batch decision D-3, 2026-11-19).** A later
Story replaces this ticket's acceptance criterion only on a point it redesigns, and only
when its sentence is quoted in the test case. Where the sources disagree with each other,
the point is recorded, not judged.

| Point | This ticket's AC says | Later source says | What the test cases expect |
|---|---|---|---|
| Vehicle fields editable or read-only | "Text field with the vehicle's … prefilled" | AP-2544: "All inputs are read-only except for the VIN input." | The values are checked. Which fields are editable is recorded only; AP-2544 is tested in its own run |
| Owner card fields | The ten fields of the AC | AP-2545: "the “Owner information” card show the same input from /quote/{quoteId}/client" | The client's values are checked field by field; the field labels are recorded only |
| Owner card heading | "Owner information" | AP-2544 and AP-2545 also say "Owner information" | "Owner information" is expected. The build's "Owner identification" is the open bug AP-2555 |
| Summary heading | "Program Summary" | AP-2544 and AP-2550 name it "Product Summary" | "Product Summary" is accepted |
| Vehicle section heading | "Vehicle information" | AP-2544 "Vehicle information"; AP-2506 "Vehicle identification" | Recorded only — the sources disagree |
| Client record after an edited owner field | Not stated (Q-006 Accepted: not written back, 2026-11-02) | AP-2545: "WHEN a dealer generates a contract and is succesfull. THEN it update the quote’s client information" | Recorded only. The difference is noted for the next analysis run; AP-2545 is judged in its own run |
| Cost Price label | "Cost Price" | AP-2506 AC 2 (status QA, not a check-out Story): "… / Total" | AC 1 still stands: "Cost Price" is expected (open bug AP-2515). Whether AP-2506 makes AP-2515 "not a bug" is a Gate C decision |
| Retail price, Subtotal, Taxes, Grand Total | Shown (AC 2) | AP-2456 (PDF only) and AP-2506 AC 2 ("Total") | BLOCKED by Q-003 |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| Database tables (`permaplate_contract_option`, cost/retail/tax storage) | The project tests through the UI only; REQ-008 is checked by its visible effect instead. |
| The PDF library (HTMLtoPDF vs Zend_PDF) | An implementation choice with no user-visible result (Q-012). |
| Invoice raised on contract creation, its amount, and the contract lists' columns | Covered by AP-2446 and AP-2443/AP-2448. Invoice numbers and amounts are recorded when seen, never judged here. |
| The Financing company picker and its required check | Added by the later Stories (AP-2546, AP-2559) and AP-2506, not by this ticket. The cases choose a company so the submit can go through, and record the picker. |
| The quote-level check-out page `/quote/{id}/checkout` (AP-2551, AP-2562, AP-2567) | A different page from this ticket's contract page; tested under those Stories. |
| Performance and accessibility | No requirement in the ticket asks for them. |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end dealer flow in the browser: quote → contract page → Generate Contract → PDF | QA Agent |
| Integration Testing | N/A — no API is described; the contract is checked through the UI and the downloaded PDF | — |
| Regression Testing | REQ-008: an existing contract is not changed by a later admin price change. Also the re-test of AP-2512 to AP-2515 | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Execute each acceptance criterion step by step, comparing prefilled values with the quote's client and vehicle | playwright |
| Negative | Empty the Last name and VIN and submit; the accepted result (Q-006) is "This value should not be blank." and no contract | playwright |
| Edge-case | Quote with no Permaplate selection; quote whose contract was already generated; double click on Generate Contract | playwright |
| UI / Visual | Screenshot of each page section and of the quote details page after submit | playwright screenshots |
| API | N/A — not in scope | — |

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **playwright** (see `qa-artifacts/qa-config/tools.md`). The AI agent:
- Drives the browser step by step
- Takes screenshots as evidence
- Records PASS / FAIL / BLOCKED per step and per test case

How each kind of open question shapes a step (the designer's Step 1c):
- **Blocking and Open** (Q-001, Q-003) — the step is designed BLOCKED and the case ships BLOCKED.
- **Accepted** (Q-002 tax rate, Q-004 to Q-009) — *record-and-accept*: the step records what the build shows and checks it against the accepted result written in the analysis. It fails on an objective fault, or where this ticket's AC states a different result (the AC wins — for example "Table" in Q-009).
- **Judgement and Open** (Q-010) — *record-only*: the step fails only on an objective fault such as an error page or a value nobody entered.
- **Known open bug** — when a step under test meets a bug that is already filed, the step is a FAIL and the bug is named, so Gate C comments on it instead of filing it again. When the bug only stops a set-up step, the case is BLOCKED by that bug.

---

## 4. Entry Criteria

_What has to be ready before testing can usefully start. Starting before these are
in place produces results nobody can trust._

All conditions below must be met before test execution begins:

- [ ] The application is deployed and reachable on **Dev** at `https://v2dev.garantieavantageplus.ca/` (registry `execution_env: Dev`)
- [ ] `AP-2428_requirements-analysis.md` exists and Gate A has been decided (done: rule A2, by reviewer, 2026-11-15)
- [ ] The `AP2428_TestCases_*.md` files have passed Gate B
- [ ] The environment health check passes before execution (run by the orchestrator before Wave 2)
- [ ] Dealer 1380 has at least one Permaplate product linked on Dev (product 3 "10 ans" was the only one on 2026-11-15); AP2428_001 step 1 checks it and links one if none is
- [ ] The `browser` capability is `active` in `qa-artifacts/qa-config/tools.md` and its provider responds

---

## 5. Exit Criteria

_What has to be true before we can say testing is finished and the release is safe
to consider. If any box is unticked, testing is not done._

Testing is considered complete when:

- [ ] All High-priority test cases have been executed
- [ ] Test pass rate ≥ **90%** — the project's `story_pass_threshold`, counted over all cases except SKIPPED
- [ ] Zero **Critical** severity bugs remain open
- [ ] **High** severity bugs ≤ 0 open — a High bug on a contract-creating flow means clients receive a wrong or missing contract. AP-2512 (PDF download, High) is still open
- [ ] `AP-2428_test-report.md` has been generated and reviewed
- [ ] Every FAIL is filed, linked to an existing bug, or dismissed at Gate C

The story cannot move to *Ready for release* while Q-001 or Q-003 is open, whatever the
pass rate, because the Year value (REQ-002) and the retail and tax lines (REQ-005) are then
never judged.

---

## 6. Suspension & Resumption Criteria

_When we stop testing partway through because carrying on would waste time, and
what has to be fixed before we pick it back up._

### Suspend testing when:
- Dev is unreachable for more than **30 minutes**
- More than **30%** of test cases are blocked by a single defect — for example, if Generate Contract fails, AP2428_009, _010, _013 and _014 cannot run
- A **Critical** severity bug is found that prevents further execution
- The Esthetic protection row on a quote with a Permaplate selection offers no Generate Contract action at all

### Resume testing when:
- The blocking issue is resolved and confirmed by the development team
- The environment is stable for at least **15 minutes**
- A patch has been deployed addressing the blocking defect

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Application URL** | Dev — `https://v2dev.garantieavantageplus.ca/` (from the `env` source, "Dev Environment" section) |
| **Browser** | Chromium (Playwright default), viewport 1280 × 800 |
| **OS** | Windows 11 (the QA workstation) |
| **Application version** | Not known — no build number is shown in the UI; fix version on the ticket is 5.0.0 |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/5.0.0/AP-2428/` |
| **Execution log** | `qa-artifacts/4-execution-results/5.0.0/execution-log_AP-2428_{DATE}.md` |
| **Bug tracker** | jira — bound in `qa-artifacts/qa-config/tools.md` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer login | The shared dealer account of the `env` "Dev Environment" section, dealership 1380, province QC | Read from `env` at run time, never copied |
| Admin login | The admin account of the same `env` section, at `/admin/login` | Read from `env` at run time, never copied |
| Vehicle | Vehicle 915 on Dev — Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km. Used read-only, as the `fromVehicleId` source of each new quote | From `test-data` |
| Client | A new client per case, with last name, first name, company, address, city, province, postal code, a home and a work number, and an inbox `client.stage.2428NNN@yopmail.com` (`2428001` upward, reserved for AP-2428) | Created in a `[Pre-Condition]` step |
| Permaplate quote | A quote for that client with a delivery date, a price and a Permaplate term with every enabled option saved at `/quote/{id}/permaplate` | Created in a `[Pre-Condition]` step |
| Financing company | "AutoCapital Canada" — a value of the required Financing company picker on the current Dev page (seen 2026-11-08 and 2026-11-15) | Chosen in the step that submits |
| Permaplate product link | Dealer 1380 must have a linked product | Checked, linked if missing, unlinked after the last AP-2428 case only if this run linked it |
| Permaplate option price | Option 20 "Antirouille – Rust+Sound (combo)" of product 3, Dealer Cost 80.00 on Dev (2026-11-02) | Changed and restored inside AP2428_014 |

### 8.1 Test Data Classification

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login / admin login | Static | None applied | Named in Execution Context, resolved from `env` |
| Vehicle 915 | Static | None applied — its make, model, VIN and km are recorded in `test-data`, and no case changes it | Named in Execution Context; prefill assertions use the values read from `/vehicle/915/details` in the case |
| Financing company "AutoCapital Canada" | Static | None applied — an existing list value, unchanged by the run | Named in the step that submits |
| Client with all owner fields | Dynamic | Q2 — the owner-prefill assertions depend on the values set at creation | Created in a `[Pre-Condition]` step with every field value written in the case; about 1 minute; leaves a client record |
| Permaplate quote | Dynamic | Q3 — generating the contract consumes the quote (the create-contract path closes afterwards) | Created per case that generates a contract; about 2 minutes; leaves a quote |
| Permaplate contract | Dynamic | Q1 — does not exist until the case creates it | Created by Generate Contract; leaves a contract and an automatically raised invoice (AP-2446) on Dev |
| Dealer 1380 Permaplate product link | Configuration | Q5 — shared configuration the feature needs | Recorded, linked if absent; unlinked after the last AP-2428 case only if this run linked it |
| Permaplate option Dealer Cost | Configuration | Q5 — REQ-008 changes shared configuration | Original recorded, changed, restored inside the same case |

**Cost of Dynamic data:** each contract-generating case (AP2428_009, _012, _015) leaves a
client, a quote, a Permaplate contract and an automatically raised invoice on Dev;
AP2428_001 and AP2428_011 leave a client and a quote, and AP2428_002 a client and a quote
with no product. None calls a third party. The prefill cases (AP2428_003 to _008) share
"AP2428 quote A" from AP2428_001 and open its contract page without submitting; AP2428_009
then generates the contract on it, and AP2428_010, _013 and _014 reuse that contract.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| Unstable test environment | Medium | High | The environment health check runs before execution |
| The contract page changes again on Dev between design and execution (it changed on 2026-11-08 and 2026-11-15) | High | Medium | The cases name each field by its label and its value, not its position. A label that differs is recorded; a missing value is judged |
| Generate Contract refuses a blank Financing company (current Dev build) | High | Medium | Every case that submits chooses "AutoCapital Canada" first |
| The PDF download still answers HTTP 500 (AP-2512, High, Backlog) | High | High | AP2428_010 re-tests it; no other case depends on the PDF any more (AP2428_012 reads the address from the contract page and the client record instead) |
| The Year value and the retail and tax lines are unanswered (Q-001, Q-003) | High | Medium | Already asked in comments 19434 and 19538; the affected cases are BLOCKED; the story is not released while they are open |
| The dealer contract list `/permaplate-contracts` is now paged | Medium | Low | AP2428_014 and AP2428_015 page through the list (or use its search, if it has one) to find the client's row |
| Changing an option's Dealer Cost affects other tickets' tests run at the same time | Low | Medium | Wave 2 runs one ticket at a time; the original value is restored inside the same case and both values are recorded |
| The example PDFs exist only as attachments | Medium | Low | PDF content checks are record-only (Q-010) |
| playwright unreachable | Low | High | Run the preflight before starting; reconnect if needed |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-01 | Analysis | Requirements analysis (re-run 2026-11-15) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan revision | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case redesign and peer review | stlc-testcase-designer · stlc-testcase-reviewer |
| Batch Wave 2 | Execution | Manual test execution via playwright on Dev | stlc-manual-executor |
| Batch Wave 2 | Reporting | Bug reporting, test report | stlc-bug-reporter · stlc-test-reporter |
| Batch Wave 2 | Closure | Tracker ticket update | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Execute the STLC skills, generate all artifacts |
| QA Lead / Human reviewer | Review artifacts, approve sign-off checklist (in this project, `stlc-qa-reviewer` decides the gates) |
| Developer (Minh Lưu) | Fix defects; confirm fixes before re-test |
| Product Owner (Ken Nguyen) | Answer Q-001 and Q-003; approve exit criteria |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [ ] Scope agreed with development team
- [ ] Environment confirmed available and stable
- [ ] Entry criteria verified before execution
- [ ] Exit criteria thresholds agreed (pass rate ≥ 90%)
- [ ] Risk mitigations acknowledged by team
