# Test Plan

**Plan ID:** TP-20261119-AP2559
**Project:** Avantage Plus v2 — Dealer portal, quote check-out page `/quote/{id}/checkout`: the Vehicle card's errors, its edit modal, the save-and-re-validate cycle, and the hidden "Financing information" card on a quote without GAP / Creditor insurance (Jira AP-2559)
**Version:** 1.0
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2559_requirements-analysis.md (Gate A rule A2 by reviewer, R1 round 2 — Q-015 posted on AP-2559 on 2026-11-19, comment 19597)
**Total requirements:** 6

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify that, on the check-out page of a quote whose vehicle has no VIN, the VIN error is shown inside the Vehicle card — no later than after the first "Generate Contract" submit — and nowhere else on the page (REQ-001, REQ-002, REQ-003).
2. Verify that the Vehicle card's "Edit" opens a modal with fewer fields than the full vehicle form, VIN included, and that saving a VIN there flashes a success message, keeps the VIN exactly as typed and re-validates the page so the errors of the other sections are still listed (REQ-004, REQ-005).
3. **Hold every REQ-001 to REQ-005 case BLOCKED by Q-015** until the author says whether AP-2559's Vehicle card or the later Story AP-2567's Vehicle step page governs the vehicle part of the check-out. The steps are written now so the cases run as soon as the answer arrives. The layout the build shows may be recorded as an observation only; the build never chooses which Story wins.
4. Verify now that the check-out page of a quote without GAP or Creditor insurance — with a financing and without one — shows no card headed "Financing information" (REQ-006), and record what a quote **with** GAP insurance shows (Q-013).
5. Create no contract in this cycle. No case needs a successful submit, and the only submit (REQ-002) is made on a quote that must be refused.

---

## 2. Scope

### 2.1 In Scope

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | A missing VIN is reported inside the Vehicle card of the check-out page | Functional · Negative · UI — **BLOCKED by Q-015** |
| REQ-002 | Submitting the check-out page with an invalid vehicle (empty VIN; malformed VIN recorded, Q-004) shows the error in the Vehicle card and creates nothing | Negative · Functional · Edge-case · UI — **BLOCKED by Q-015** |
| REQ-003 | The vehicle error text appears only inside the vehicle card — not in a product card, the Client card or a page-level alert (Q-007 Answered) | Functional · UI · Regression — **BLOCKED by Q-015** |
| REQ-004 | The Vehicle card's "Edit" opens a modal over the check-out page with fewer fields than `/vehicle/{vehicleId}/edit`, VIN included (field list recorded, Q-008) | Functional · UI — **BLOCKED by Q-015** |
| REQ-005 | Saving the VIN from the modal flashes success (wording recorded, Q-011), shows the saved VIN with no VIN error, and still lists the other sections' errors without another submit; the VIN survives a reload | Functional · Regression · Edge-case · UI — **BLOCKED by Q-015** |
| REQ-006 | No card headed "Financing information" on the check-out page of a quote without GAP / Creditor insurance; a card headed "Financing" is record-only (Q-012); the GAP case is record-and-accept (Q-013) | Functional · Edge-case · Regression · UI |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| The per-product Generate Contract pages (AP-2544 / AP-2545 / AP-2546 / AP-2550) | Q-001 Answered: AP-2559 changes the quote check-out page only |
| Client errors and the Client card (incl. client errors listed in a product card) | AP-2560's scope (Q-014, Info); recorded only |
| The step wizard of AP-2567 and the one-submit generation of AP-2551 | Their own Stories in this batch. A wizard page seen here is recorded, never judged under AP-2559 |
| Contract creation, contract contents, PDFs | No AP-2559 criterion is about them. A contract created by a refused submit is still logged as an objective fault |
| Other invalid vehicle values than the VIN (price, delivery date, mileage, designation) | Q-003 / Q-004 Accepted — recorded at execution, never failed on wording |
| The Extended warranty's own "Financing company" error | Known bug AP-2532; not judged here |
| Performance, accessibility, API-level testing | Not asked by the ticket; the project tests through the UI only (`api-baseline` source is `missing`) |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end in the Dev dealer portal: quote details → header "Generate Contract" → check-out page → (edit modal / submit) | QA Agent |
| Integration Testing | Observed through the UI only: the VIN saved from the modal shows on the vehicle's own details page (Q-010, record-and-accept). No direct API calls | QA Agent |
| Regression Testing | A saved VIN survives a reload of the check-out page; the check-out page of a valid, financed quote still opens without a "Financing information" card | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Execute each acceptance-criterion statement on a quote the case builds itself | playwright (`browser` provider) |
| Negative | Submit "Generate Contract" with the VIN empty; then check the quote's product rows for a contract | playwright |
| Edge-case | A malformed VIN (Q-004, record-and-accept); a quote with no financing at all (REQ-006); a quote with GAP insurance (Q-013, record-and-accept) | playwright |
| UI / Visual | Screenshots of the Vehicle card, the edit modal, the flash message and every card heading on the page | playwright screenshots |
| API | Not used — no API baseline on this project | — |

**How each kind of expected result is judged.** A *regression test* re-checks behaviour
that already worked; an *objective fault* is a failure no reading of the ticket can excuse.

- **Decided expected results** (REQ-001 to REQ-005 once Q-015 is answered; REQ-006 "no card headed 'Financing information'"; Q-007 "only" in REQ-003; Q-009 "a modal"): PASS or FAIL on the criterion's own words.
- **Record-only results** (Judgement + Open — Q-002 whether the VIN error is already shown on arrival, Q-006 the vehicle card's heading, Q-008 the modal's field list against the AC image, Q-012 a card headed "Financing"): the step records what the build shows and passes unless there is an objective fault — an HTTP 5xx, an error page, a value lost, a value stored or shown different from what was typed, a value nobody typed.
- **Record-and-accept results** (Accepted — Q-003 other missing vehicle values, Q-004 a malformed VIN, Q-005 the error wording and badge, Q-010 where the VIN is saved, Q-011 the flash wording, Q-013 the GAP case): the step records what the build does and accepts it. It fails only on an objective fault or where AP-2559's AC text states a different result (reviewer checklist 2.5).
- **Blocked results** (REQ-001 to REQ-005, Q-015 Blocking + Open): every case is BLOCKED at design. If s4 opens one of these pages anyway, what it sees is an observation, never a PASS or FAIL.
- **Set-up is judged on saved state** — the product row with its amount, the financing shown on the details page, the vehicle's VIN on its details page — never on the wording of a flash message.

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **playwright** (`mcp__playwright__*`, see `qa-artifacts/qa-config/tools.md` §1). The AI agent:
- Drives the browser step by step on the **Dev** environment (`execution_env: Dev`)
- Takes screenshots as evidence, named with the case result suffix (`_pass`, `_fail`, `_blocked`)
- Records PASS / FAIL / BLOCKED per step and per test case, and every record it leaves behind (vehicle ids, VINs, quote ids, client emails)

Execution runs in Wave 2, one ticket at a time, because the browser and the dealer account are shared. Bugs go to the `tracker` provider, **jira** (CLI).

---

## 4. Entry Criteria

_What has to be ready before testing can usefully start. Starting before these are
in place produces results nobody can trust._

All conditions below must be met before test execution begins:

- [ ] The Dev dealer portal is deployed and reachable, and the environment health check (a short smoke check that the portal loads and the login works) passes
- [x] `qa-artifacts/1-requirements-analysis/AP-2559_requirements-analysis.md` exists and Gate A is decided (rule A2, 2026-11-19)
- [ ] The test cases in `qa-artifacts/3-test-cases/AP2559_TestCases_*.md` exist and Gate B is decided
- [ ] Test data can be created on Dev: a vehicle without a VIN through "Create a quote", a vehicle with a VIN through "Add a vehicle", a client, a financing and the Extended warranty / GAP products
- [ ] The `browser` capability is `active` in `qa-artifacts/qa-config/tools.md` and its provider responds
- [ ] For REQ-001 to REQ-005 only: Q-015 is answered on AP-2559. Until then those cases stay BLOCKED and are not executed

---

## 5. Exit Criteria

_What has to be true before we can say testing is finished and the release is safe
to consider. If any box is unticked, testing is not done._

Testing is considered complete when:

- [ ] Every REQ-006 case has been executed
- [ ] Test pass rate ≥ **90%** over all cases except SKIPPED (the registry's `story_pass_threshold`). BLOCKED cases count as not passed, so while Q-015 is open the rate stays below 90% and the story is not moved
- [ ] Zero **Critical** severity bugs remain open
- [ ] **High** severity bugs: 0 open — a VIN saved different from what was typed would go onto every contract of the quote
- [ ] Q-015 is answered and the REQ-001 to REQ-005 cases are executed against the answer (Gate D does not move the story while a Blocking question is open)
- [ ] `qa-artifacts/5-testing-report/AP-2559_test-report.md` has been generated and reviewed
- [ ] Every FAIL is filed or linked in `qa-artifacts/5-testing-report/AP-2559_bug-report.md`

---

## 6. Suspension & Resumption Criteria

_When we stop testing partway through because carrying on would waste time, and
what has to be fixed before we pick it back up._

### Suspend testing when:
- The Dev portal is inaccessible for more than **30 minutes**
- More than **30%** of the executable cases are blocked by a single defect (for example the check-out page returns an HTTP 500)
- A **Critical** severity bug is found that prevents further execution

### Resume testing when:
- The blocking issue is resolved and confirmed by the development team
- The environment is stable for at least **15 minutes**
- For REQ-001 to REQ-005: the author has answered Q-015 and the analysis is re-run (`AP-2559 --from analyze`)

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Application URL** | Dev dealer portal — the "Dev Environment" section of the `env` knowledge source; never typed into an artifact |
| **Browser** | Chromium (Playwright default), viewport 1280 × 800 |
| **OS** | Windows 11 |
| **Application version** | Not known — the Dev build hash changes with each deploy; the executor records the `/build/app.*.js` hash seen on the day |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2559/` |
| **Bug tracker** | jira (CLI) — bound in `qa-artifacts/qa-config/tools.md` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer login | Shared dealer account, dealer 1380 | `env` source (Dev section), resolved at execution |
| Vehicle **without** a VIN (REQ-001–REQ-005) | One per case, made through "Create a quote" `/quote/new/edit-vehicle?_locale=en` (Passenger) with the VIN left empty — the inventory form `/vehicle/new/edit/PASSENGER` refuses an empty VIN (`domain`, Dev 2026-11-02). Brand `Toyota`, Model `Corolla`, Year `2022`, Quote name `AP2559-{NNN}` | `[Pre-Condition]` step |
| Vehicle **with** a VIN (REQ-006) | One per case, made through "Add a vehicle" `/vehicle/new/edit/PASSENGER?_locale=en` with VIN `2T1BURHE0NC559{NNN}` (17 characters, unused on Dev on 2026-11-19), then "Create quote" from its details page | `[Pre-Condition]` step |
| Client | Fresh client per case, inbox `client.stage.2559{NNN}@yopmail.com` (`NNN` = case number); home phone typed with dashes | `[Pre-Condition]` step |
| Financing | Added to the quote for the REQ-006 cases that need one (lender "AutoCapital Canada", 25000, 60 months, 6.99%) | `[Pre-Condition]` step |
| Products | Extended warranty on every case; GAP insurance on the Q-013 case only. No Creditor insurance, Esthetic protection or Roadside product is needed | `[Pre-Condition]` step |
| Vehicle 915, vehicles 1370–1377, the VINs and quotes of other tickets (e.g. `…NC518…`, `…NC551…`, quotes 6276, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857) | Shared or reserved for other tickets | **Never used** |

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. Classified with the decision
procedure in `stlc-testcase-designer` Step 4: the first "yes" among (1) does not exist yet,
(2) assertions depend on creation-time values, (3) consumed by the run, (4) one instance per
run, (5) shared configuration the case changes._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login | Static | None applied | Named in Execution Context, resolved from `env` |
| Vehicle without a VIN, client, quote | Dynamic | Q1 — does not exist yet; Q2 — the assertions depend on the VIN being empty when it was made; Q3 — a case that saves a VIN consumes the "no VIN" state | Created per case through "Create a quote". About 2 minutes, no third party |
| Vehicle with a VIN, client, quote | Dynamic | Q1 — does not exist yet; Q4 — one per case so no case sees another's cards | Created per case. About 3 minutes, no third party |
| Financing | Dynamic | Q2 — REQ-006 asserts the card is hidden *although* the quote has a financing | Added in the cases that state it, with its values in the step |
| Extended warranty product | Dynamic | Q1 — the check-out page needs a product without a contract | Added per case. No third party |
| GAP product | Dynamic | Q2 — the Q-013 case records the page *because* GAP is on the quote | One case only. Adding GAP calls Chubb's quote service (third party, a few seconds); no contract is made |
| The VIN typed in the modal (REQ-005) | Dynamic | Q2 — the case asserts the saved VIN equals the typed one | Typed in the step: `2T1BURHE0NC559{NNN}` |
| Dealer configuration | Configuration | Q5 — not applicable | No case changes it |

**Every case builds its own vehicle, client and quote** — a VIN saved from the modal is
written to the vehicle record (Q-010), so a shared vehicle would change other tickets' data.
**No case creates a contract.** The only submit (REQ-002) is made on a quote whose VIN is
empty and must be refused; a contract created by it is an objective fault logged by its id.
The `cleanup` source is missing, so every record is left on Dev and listed in the execution log.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| AP-2559 and the later Story AP-2567 describe the vehicle part of the page differently (Q-015) | High | High | Posted to the author on 2026-11-19 (comment 19597). REQ-001 to REQ-005 cases BLOCKED; the story is not moved while it is open. Rated High because five of six criteria cannot be judged until it is answered |
| Unstable Dev environment | Medium | High | Run the environment health check before s4; an HTTP 5xx or timeout before the step under test is BLOCKED, not FAIL |
| The check-out page cannot be reached from a quote (header button missing, wizard redirect) | Medium | Medium | REQ-006 cases open `/quote/{id}/checkout` directly after trying the header button, and judge the page shown; a wizard step page is recorded |
| A "Financing" card is shown on a quote without GAP / Creditor (Q-012) | Medium | Low | Record-only — heading and contents recorded and reported in the s7 comment, never a FAIL on its own |
| A refused submit creates a contract | Low | High | After the REQ-002 submit, check every product row on the details page for a contract number; one is an objective fault logged by id |
| A shared vehicle is changed by a saved VIN (Q-010) | Low | High | Every case makes its own vehicle; vehicle 915 and vehicles 1370–1377 are never used |
| Known bugs on the path — AP-2532 (warranty asks for a Financing company without financing), AP-2556 (inventory price instead of the quote price), AP-2538 (raw codes in the GAP / Creditor financing card) | Medium | Medium | A set-up step that hits one is BLOCKED naming the bug; a fault at the step under test is a FAIL, linked at Gate C rather than re-filed |
| playwright unreachable | Low | High | Run the preflight before starting; reconnect if needed |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements analysis (done; Gate A rule A2, Q-015 posted) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan design | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case design and peer review | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 | Execution | Manual execution of the REQ-006 cases via playwright on Dev | stlc-manual-executor |
| Wave 2 | Reporting | Bug reporting, test report | stlc-bug-reporter, stlc-test-reporter |
| Wave 2 | Closure | Tracker ticket update | stlc-ticket-updater |
| After Q-015 is answered | Re-run | `AP-2559 --from analyze`, then the REQ-001 to REQ-005 cases | stlc-ticket-pipeline |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Execute the STLC stages, generate all artifacts, log every record created on Dev |
| QA reviewer (subagent) | Decide gates A–D independently of the worker |
| Developer (Ken Nguyen, assignee during development) | Fix defects |
| Product Owner (Nicolas-Eric Tain) | Answer Q-015; approve exit criteria |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [ ] Scope agreed with development team
- [ ] Environment confirmed available and stable
- [ ] Entry criteria verified before execution
- [ ] Exit criteria thresholds agreed (pass rate ≥ 90%)
- [ ] Risk mitigations acknowledged by team
