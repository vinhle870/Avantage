# Test Plan

**Plan ID:** TP-20261119-AP2551
**Project:** Avantage Plus v2 — Dealer portal, quote-level "Generate Contract" → check-out page `/quote/{id}/checkout` → every remaining contract generated in one submit (Jira AP-2551)
**Version:** 1.0
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2551_requirements-analysis.md (Gate A rule A2 by reviewer, R1 round 2 — Q-002 posted on AP-2551 on 2026-11-19, comment 19596)
**Total requirements:** 5

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify that the quote details page offers the header "Generate Contract" button when the quote has at least one product without a contract, and that the button opens the quote's check-out page (REQ-001, REQ-002).
2. Confirm that submitting the check-out page with required fields empty shows error messages **and creates no contract for any product** of the quote (REQ-003, Q-008). A contract created by a failed submit is wrong saved data, so it is a FAIL logged by its id.
3. Verify that one submit with every required field filled creates a contract for every product that had none and returns the dealer to `/quote/{id}/details` (REQ-004), and that a product that already had a contract does not get a second one (Q-005).
4. Record what the quote details page shows after a one-submit generation, so that REQ-005 can be judged as soon as the author answers Q-002. Until then every REQ-005 case stays BLOCKED.
5. Keep the real contracts this feature creates at outside providers (AutoShield, Chubb) to the minimum the cases need, and log every one of them by id.

---

## 2. Scope

### 2.1 In Scope

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | Header "Generate Contract" button on `/quote/{id}/details` when a product has no contract | Functional · UI · Edge-case · Regression |
| REQ-002 | The button lands on the quote's check-out page (`/quote/{id}/checkout`, or a wizard step of it — Q-011) and the page offers a way to complete and submit the quote's contracts | Functional · UI · Regression |
| REQ-003 | Submit with required fields empty → error messages shown, no contract created for any product | Negative · Functional · UI |
| REQ-004 | Submit with all required fields filled → every missing contract created in one submit, redirect to the quote details page; no second contract for an already-contracted product | Functional · Edge-case · Regression |
| REQ-005 | "The 'Checkout' button will not be visible" after generation | UI · Functional — **BLOCKED by Q-002** (Blocking, Open); the details page after generation is recorded only |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| Layout of each per-product Generate Contract page (warranty, Permaplate, GAP, creditor, roadside) | Judged by AP-2503–2506 and AP-2544/2545/2546. If the check-out page reuses those forms, what they show is recorded here, never judged here |
| Card layout of the check-out page (Vehicle, Client, Financing cards, edit modals, error count badges, error placement, the step wizard) | Owned by AP-2559, AP-2560, AP-2561, AP-2562 and AP-2567 (Q-010, Q-011). AP-2551 checks that the page is reached, that errors are shown, and what the submit creates |
| Contents of each generated contract (PDF, invoice amounts, prices) | Per-product Stories' behaviour, "unchanged" per AP-2504. A value that differs from what the dealer entered is still logged as an objective fault |
| The "Generate Contract" item in each product row's ⋯ menu | Per-product Stories. It is used here only as set-up, to make one product already contracted (Q-005 case) |
| Error and success message wording, the exact required-field list | No Story defines them (Q-007, Q-009 Accepted) — recorded at execution, never failed on wording |
| Performance, accessibility, API-level testing | Not asked by the ticket; the project tests through the UI only (`api-baseline` source is `missing`) |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end flow in the Dev dealer portal: quote details → check-out page → submit → quote details | QA Agent |
| Integration Testing | Observed through the UI only: the contracts AutoShield and Chubb return after a submit (ids on the quote rows and on the dealer contract lists). No direct API calls | QA Agent |
| Regression Testing | The per-product Generate Contract path still makes a contract (used as set-up in the Q-005 case), and the quote details page still loads after a generate-all submit | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Execute each acceptance-criterion block step by step on a quote built by the case itself | playwright (`browser` provider) |
| Negative | Submit the check-out page with required fields left empty; then check every product row on the details page for a contract | playwright |
| Edge-case | A quote where one product already has a contract (Q-005); a quote with no product at all (Q-003, record only) | playwright |
| UI / Visual | Screenshots of the details-page header before and after, the check-out page, the error state | playwright screenshots |
| API | Not used — no API baseline on this project | — |

**How each kind of expected result is judged.**

- **Decided expected results** (REQ-001, REQ-002, REQ-004, and the "no contract after a failed submit" half of REQ-003 through Q-008): PASS or FAIL on the criterion's own words.
- **Record-and-accept results** (Q-003 button on a quote with no product, Q-005 whether an already-contracted product is shown, Q-007 required-field list, Q-009 success message): the step records what the build does and passes unless there is an **objective fault** — an HTTP 5xx, an error page, a contract created by a failed submit, a second contract for an already-contracted product, or a saved value different from what the dealer entered (checklist 2.5). Set-up is checked on saved state (a contract id on the row), never on a flash message's wording.
- **Blocked results** (REQ-005, Q-002): the case is BLOCKED at design and only records what the details page shows after generation.

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **playwright** (`mcp__playwright__*`, see `qa-artifacts/qa-config/tools.md` §1). The AI agent:
- Drives the browser step by step on the **Dev** environment (`execution_env: Dev`)
- Takes screenshots as evidence, named with the case result suffix
- Records PASS / FAIL / BLOCKED per step and per test case, and every record it leaves behind (vehicle, quote, contract ids, App Numbers, invoice ids)

Execution runs in Wave 2, one ticket at a time, because the browser and the dealer account are shared. Bugs go to the `tracker` provider, **jira** (CLI).

---

## 4. Entry Criteria

_What has to be ready before testing can usefully start. Starting before these are
in place produces results nobody can trust._

All conditions below must be met before test execution begins:

- [ ] The Dev dealer portal is deployed and reachable, and the environment health check (smoke check) passes
- [ ] `qa-artifacts/1-requirements-analysis/AP-2551_requirements-analysis.md` exists and Gate A is decided (done: rule A2, 2026-11-19)
- [ ] At least 8 test cases exist in `qa-artifacts/3-test-cases/AP2551_TestCases_*.md` and Gate B is decided
- [ ] Test data can be created on Dev: a new vehicle, client and quote per case, with all five product types addable
- [ ] The `browser` capability is `active` in `qa-artifacts/qa-config/tools.md` and its provider responds
- [ ] No sign that Dev calls AutoShield's **production** server (Q-012 / AP-2543 Q-001). If such evidence exists before s4, roadside steps start BLOCKED

---

## 5. Exit Criteria

_What has to be true before we can say testing is finished and the release is safe
to consider. If any box is unticked, testing is not done._

Testing is considered complete when:

- [ ] All High-priority test cases (REQ-001 to REQ-004) have been executed
- [ ] Test pass rate ≥ **90%** over all cases except SKIPPED (the registry's `story_pass_threshold`; below it the story stays in QC)
- [ ] Zero **Critical** severity bugs remain open
- [ ] **High** severity bugs: 0 open — a contract created by a failed submit, or a missing / duplicate contract after generate-all, would leave wrong records at outside providers
- [ ] Q-002 is answered; until then REQ-005 stays BLOCKED and the story is not moved (Gate D)
- [ ] `qa-artifacts/5-testing-report/AP-2551_test-report.md` has been generated and reviewed
- [ ] Every FAIL is filed or linked in `qa-artifacts/5-testing-report/AP-2551_bug-report.md`

---

## 6. Suspension & Resumption Criteria

_When we stop testing partway through because carrying on would waste time, and
what has to be fixed before we pick it back up._

### Suspend testing when:
- The Dev portal is inaccessible for more than **30 minutes**
- More than **30%** of test cases are blocked by a single defect (for example no submit control on the check-out page)
- A **Critical** severity bug is found that prevents further execution
- **Dev is found to call AutoShield's production server** — stop at once and mark every remaining roadside step BLOCKED (Q-012). The reason: a production AutoShield contract is a real policy for a test vehicle

### Resume testing when:
- The blocking issue is resolved and confirmed by the development team
- The environment is stable for at least **15 minutes**
- A patch has been deployed for the blocking defect, or the AutoShield target is confirmed to be a test server

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Application URL** | Dev dealer portal — the "Dev Environment" section of the `env` knowledge source (`qa-artifacts/base-test/execute.env.md`); never typed into an artifact |
| **Browser** | Chromium (Playwright default), viewport 1280 × 800 |
| **OS** | Windows 11 |
| **Application version** | Not known — the Dev build hash changes with each deploy; the executor records the `/build/app.*.js` hash seen on the day |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/` |
| **Bug tracker** | jira (CLI) — bound in `qa-artifacts/qa-config/tools.md` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer login | Shared dealer account, dealer 1380 | `env` source (Dev section), resolved at execution |
| Vehicle | One **new** vehicle per case, built by the case through "Create a quote" (`/quote/new/edit-vehicle`, Passenger): Brand, Model, Year and a VIN unique to the case. Vehicle 915, vehicles 1370–1377 and every VIN used by another ticket are **never** used | `[Pre-Condition]` step |
| Client | Fresh client per case, inbox `client.stage.2551NNN@yopmail.com` (`NNN` = case number), home phone typed with dashes (`514-555-0NNN` — AutoShield refuses an undashed phone, `domain` 2026-11-07) | `[Pre-Condition]` step |
| Quote | Created by the case with its own vehicle and client; never another ticket's quote | `[Pre-Condition]` step |
| Financing | Added to the quote (lender, amount, term, date of birth) because GAP and creditor insurance need it and the warranty contract may require a Financing company (AP-2532, `domain` 2026-11-15) | `[Pre-Condition]` step |
| Products | Extended Warranty, Esthetic Protection (Permaplate), GAP, Creditor Insurance (Chubb), Roadside Protection (AutoShield), each added from the details page; which products a case needs is stated in the case | `[Pre-Condition]` step |
| One product already contracted | For the Q-005 case only: one product (Esthetic Protection — no outside provider, cheapest) contracted from its row's ⋯ → Generate Contract before the check-out page is opened | `[Pre-Condition]` step |
| Quotes, vehicles and contracts of other tickets (e.g. 6276, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857) | Reserved for their tickets or already consumed | **Not used** |

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. Classified with the decision
procedure in `stlc-testcase-designer` Step 4: the first "yes" among (1) does not exist yet,
(2) assertions depend on creation-time values, (3) consumed by the run, (4) one instance per
run, (5) shared configuration the case changes._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login | Static | None applied | Named in Execution Context, resolved from `env` |
| Vehicle, client, quote | Dynamic | Q1 — does not exist yet; Q4 — one per case, so no case sees another's contracts | Created per case. About 3 minutes, no third party |
| Financing | Dynamic | Q1 — needed before GAP and creditor products can be added | Added per case that needs GAP or creditor insurance |
| Products on the quote | Dynamic | Q1 — must exist without a contract for the button and the check-out page to apply | Added per case. Adding GAP and creditor calls Chubb's quote service (third party, a few seconds); adding roadside calls AutoShield's product list |
| Contracts created by a generate-all submit | Dynamic | Q3 — consumed: a quote whose products are all contracted cannot be generated again | Created only by the submit cases. **Each full generate-all submit creates up to five real contracts** (warranty, Permaplate, Chubb GAP, Chubb creditor, AutoShield roadside), so the design keeps it to **two full generate-all runs**: one case with all five products (REQ-004, which also records the details page after generation for REQ-005), and one case with one product already contracted (Q-005). The failed-submit cases (REQ-003) are expected to create nothing. Every contract id, AutoShield App Number and invoice id is logged and left on Dev |
| Dealer configuration | Configuration | Q5 — not applicable | No case changes it |

**Every case builds its own vehicle, client and quote** — no quote is shared between
cases, so one case's contracts can never be mistaken for another's, and a failed case
never leaves another case without data. REQ-005 cases stay BLOCKED (Q-002) and are not
executed; what the details page shows after generation is recorded inside the REQ-004
generate-all case, so no extra generate-all run is spent on it.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| Unstable Dev environment | Medium | High | Run the environment health check before s4; an HTTP 5xx or timeout before the step under test is BLOCKED, not FAIL |
| Ambiguous AC in REQ-005 — which button is "Checkout" (Q-002) | High | Medium | Posted to the author on 2026-11-19 (comment 19596). REQ-005 cases BLOCKED; the story is not moved while it is open |
| One submit creates real AutoShield and Chubb contracts; Dev's AutoShield target is unknown (Q-012, AP-2543 Q-001) | Medium | High | Two full generate-all runs only; log every contract id and App Number; stop and mark remaining roadside steps BLOCKED if Dev calls AutoShield production |
| A failed submit still creates some contracts (Q-008) | Medium | High | After every failed submit, open the details page and check every product row for a contract id; any contract is a FAIL logged by id |
| A second contract for an already-contracted product (Q-005) | Low | High | Dedicated case; compare the product row and the dealer contract list before and after |
| No submit control or no product cards on the check-out page (Dev note 2026-11-15, quote 6709) | Medium | High | Test on quotes that still have products without a contract; if the control is missing there, REQ-004 fails on its own words |
| Required-field list unknown (Q-007) | High | Low | Empty the fields the page marks as required; record the list the build enforces |
| Known per-product bugs met on the path (AP-2532 financing company, AP-2554 roadside financing, AP-2564 empty warranty start date → 500, AP-2512 Permaplate PDF 500) | Medium | Medium | A set-up step that hits one is BLOCKED naming the bug; a fault at the step under test is a FAIL, linked at Gate C rather than re-filed |
| Newer Stories (AP-2562, AP-2567) reshape the page into a step wizard | Medium | Low | Accept any check-out page of the quote (`/quote/{id}/checkout` or its wizard steps) for REQ-002 (Q-011) |
| playwright unreachable | Low | High | Run the preflight before starting; reconnect if needed |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements analysis (done; Gate A rule A2) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan design | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case design and peer review | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 | Execution | Manual test execution via playwright on Dev | stlc-manual-executor |
| Wave 2 | Reporting | Bug reporting + ticket creation | stlc-bug-reporter |
| Wave 2 | Reporting | Test report generation | stlc-test-reporter |
| Wave 2 | Closure | Tracker ticket update | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Execute the STLC stages, generate all artifacts, log every record created on Dev |
| QA reviewer (subagent) | Decide gates A–D independently of the worker |
| Developer (Minh Lưu) | Fix defects; confirm which AutoShield server Dev calls (Q-012) |
| Product Owner (Nicolas-Eric Tain) | Answer Q-002; approve exit criteria |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [ ] Scope agreed with development team
- [ ] Environment confirmed available and stable
- [ ] Entry criteria verified before execution
- [ ] Exit criteria thresholds agreed (pass rate ≥ 90%)
- [ ] Risk mitigations acknowledged by team
