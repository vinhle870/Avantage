# Test Plan

**Plan ID:** TP-20261119-AP2560
**Project:** Avantage Plus v2 — Dealer portal, quote check-out page `/quote/{id}/checkout`: the Client card's errors, the client edit form and the save-and-re-validate cycle (Jira AP-2560)
**Version:** 1.0
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2560_requirements-analysis.md (Gate A rule A2 by reviewer, R1 round 2 — Q-001 posted on AP-2560 on 2026-11-19, comment 19599)
**Total requirements:** 4

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify that, once the dealer starts contract generation for a quote whose client information is missing or invalid, the client error messages are shown inside the Client card — from whichever "Generate Contract" the build offers (REQ-001).
2. Verify that those client errors appear only in the Client card, on every page where they are shown — never in the Vehicle card, a product card, "Summary of products" or a page-level message (REQ-002).
3. Verify that editing the client from the Client card shows a reduced form — fewer inputs than the full client form `/quote/{id}/client` and none that form lacks (REQ-003 criteria 1 and 3). **Whether that form is a modal or the Client step page is BLOCKED by Q-001** until the author answers; the container seen is recorded only.
4. Verify that saving the client shows a success message, removes the fixed client errors, keeps every value exactly as typed, and still shows the errors that remain (REQ-004).
5. Record, without judging, the points the two QC Stories AP-2560 and AP-2567 read differently: which "Generate Contract" starts the check (Q-003), where the dealer is taken after saving (Q-010) and whether an error count is shown (Q-005). AP-2567's step indicator and redirects are never asserted here; the build never chooses which Story wins.
6. Create no contract in this cycle.

---

## 2. Scope

### 2.1 In Scope

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | A quote with no client, or a client missing a value, shows the client errors inside the Client card once contract generation is started; a valid client shows none; a shown count equals the number of client messages (Q-005) | Functional · Negative · Edge-case · UI |
| REQ-002 | Client errors appear only in the Client card, judged on every page where they appear; the order of pages is recorded | Functional · UI · Regression |
| REQ-003 | Editing the client shows a reduced form (criteria 1 and 3, judged); modal or Client step page (criterion 2) **BLOCKED by Q-001** | Functional · UI |
| REQ-004 | Saving the client flashes success (wording recorded, Q-011), removes the fixed client errors, keeps the values as typed, shows the remaining errors (landing place recorded, Q-010); an invalid save is record-and-accept (Q-013) | Functional · Negative · Regression · UI |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| The Vehicle card's own errors and edit modal | AP-2559's scope. A vehicle error is used here only as a second card to compare against, or fixed as set-up |
| The product cards and the per-product Generate Contract pages (AP-2544, AP-2545, AP-2546, AP-2550, AP-2551) | Not AP-2560's criteria; a product card is used only to prove "only" (REQ-002) |
| The step wizard of AP-2567 (step indicator, redirects, Step 4 summary) | Its own Story in this batch. A wizard page seen here is recorded, never judged under AP-2560 |
| AP-2561 "Show the client form in the card" | In Progress, not delivered |
| Contract creation, contract contents, PDFs | No AP-2560 criterion is about them. A contract created while client errors remain is still logged as an objective fault |
| Performance, accessibility, API-level testing | Not asked by the ticket; the project tests through the UI only (`api-baseline` source is `missing`) |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end in the Dev dealer portal: "Create a quote" → quote details → "Generate Contract" → check-out page (or the page the build shows) → client edit form → save | QA Agent |
| Integration Testing | Observed through the UI only: the client saved from the check-out shows on the quote details page and in `/quote/{id}/client` (Q-012, record-and-accept). No direct API calls | QA Agent |
| Regression Testing | A quote with a complete, valid client shows no client error; values saved from the check-out survive a reload | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Execute each acceptance-criterion statement on a quote the case builds itself | playwright (`browser` provider) |
| Negative | A quote with no client; a client missing one value; a client form saved with a required field blank (Q-013) | playwright |
| Edge-case | A client value in a wrong format (Q-008, record-and-accept) | playwright |
| UI / Visual | Screenshots of the Client card, every other card on the same page, the edit form and the flash message | playwright screenshots |
| API | Not used — no API baseline on this project | — |

**How each kind of expected result is judged.** An *objective fault* is a failure no
reading of the ticket can excuse: an HTTP 5xx, an error page, a value lost, a value stored
or shown different from what was typed, a value nobody typed.

- **Decided expected results** (judged PASS / FAIL on AP-2560's own words, true under both AP-2560 and AP-2567): client errors appear inside the Client card once generation is started (REQ-001); no client message in any other card or block on any page where they appear (REQ-002); the client edit form is reduced and holds nothing the full form lacks (REQ-003 criteria 1 and 3); a success message is shown after saving, the fixed client errors are gone, the remaining errors are shown, the values are kept as typed (REQ-004). A "Generate Contract" missing on **both** the quote details page and the check-out is a FAIL (no route reaches the errors).
- **Record-only results** (Judgement + Open — Q-002 field list against the image, Q-003 which "Generate Contract" starts the check, Q-004 error layout, Q-005 whether a count is shown, Q-010 where the dealer is taken after saving): recorded; the step passes unless there is an objective fault. One objective check stays: a count, when shown, equals the number of client error messages listed.
- **Record-and-accept results** (Accepted — Q-006 "Add"/"Edit" label, Q-007 which fields are required, Q-008 wrong formats, Q-011 flash wording, Q-012 where the client is saved, Q-013 invalid save): the step records what the build does and accepts it. It fails only on an objective fault or where AP-2560's AC text states a different result (reviewer checklist 2.5).
- **Blocked results** (REQ-003 criterion 2, Q-001 Blocking + Open): the container case is BLOCKED at design. If s4 sees the form, the container is recorded as an observation, never a PASS or FAIL.
- **Set-up is judged on saved state** — the vehicle on the quote details page, the product row with its amount, the client name on the details page — never on the wording of a flash message.
- **Test data the UI cannot build** — a client missing just one value when the client form refuses blanks — makes the case BLOCKED "test data not on Dev: …", never FAIL.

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
- [x] `qa-artifacts/1-requirements-analysis/AP-2560_requirements-analysis.md` exists and Gate A is decided (rule A2, 2026-11-19)
- [ ] The test cases in `qa-artifacts/3-test-cases/AP2560_TestCases_*.md` exist and Gate B is decided
- [ ] Test data can be created on Dev: a quote with no client through "Create a quote" (vehicle-first form), a client through `/quote/{id}/client`, and the Extended warranty product
- [ ] The `browser` capability is `active` in `qa-artifacts/qa-config/tools.md` and its provider responds
- [ ] For the REQ-003 container case only: Q-001 is answered on AP-2560. Until then that case stays BLOCKED and is not executed

---

## 5. Exit Criteria

_What has to be true before we can say testing is finished and the release is safe
to consider. If any box is unticked, testing is not done._

Testing is considered complete when:

- [ ] Every case except the Q-001 container case has been executed
- [ ] Test pass rate ≥ **90%** over all cases except SKIPPED (the registry's `story_pass_threshold`). BLOCKED cases count as not passed
- [ ] Zero **Critical** severity bugs remain open
- [ ] **High** severity bugs: 0 open — a client value saved different from what was typed would go onto every contract of the quote
- [ ] Q-001 is answered and the container case is executed against the answer (Gate D does not move the story while a Blocking question is open)
- [ ] `qa-artifacts/5-testing-report/AP-2560_test-report.md` has been generated and reviewed
- [ ] Every FAIL is filed or linked in `qa-artifacts/5-testing-report/AP-2560_bug-report.md`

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
- For the REQ-003 container case: the author has answered Q-001 and the analysis is re-run (`AP-2560 --from analyze`)

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Application URL** | Dev dealer portal — the "Dev Environment" section of the `env` knowledge source; never typed into an artifact |
| **Browser** | Chromium (Playwright default), viewport 1280 × 800 |
| **OS** | Windows 11 |
| **Application version** | Not known — the Dev build hash changes with each deploy; the executor records the `/build/app.*.js` hash seen on the day |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/` |
| **Bug tracker** | jira (CLI) — bound in `qa-artifacts/qa-config/tools.md` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer login | Shared dealer account, dealer 1380 | `env` source (Dev section), resolved at execution |
| Quote with **no client** | One per case, made through "Create a quote" `/quote/new/edit-vehicle?_locale=en` (Passenger) — the vehicle-first form saves a quote without a client (`domain`, quote-creation.md, Dev quote 6505). Quote name `AP2560-{NNN}`, VIN `2T1BURHE0NC560{NNN}` (17 characters, unused on Dev on 2026-11-19; empty in the cases that need a vehicle error), Brand `Toyota`, Model `Corolla`, Year `2022` | `[Pre-Condition]` step |
| Client | Typed by the case: on the check-out's client form (cases that start with no client) or on `/quote/{id}/client` (cases that need a client first). First name `Client`, Last name `Card2560-{NNN}`, Email `client.stage.2560{NNN}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone `514-555-0{NNN}`, Work phone `514-555-1{NNN}` | `[Pre-Condition]` step or the step under test |
| Extended warranty | On every case, so the quote has a product and a second card: Kilometers `15000`, Fuel type "GASOLINE", program "Automation Test Program" term "20m/20000km" (else the first listed, recorded), Sale price `1500` | `[Pre-Condition]` step |
| Vehicle 915, vehicles 1370–1377, the inboxes, VINs and quotes of other tickets (e.g. `client.stage.2559NNN`, `…NC559…`, `…NC544…`, `…NC550…`; quotes 6276, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857) | Shared or reserved for other tickets | **Never used** |

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. Classified with the decision
procedure in `stlc-testcase-designer` Step 4: the first "yes" among (1) does not exist yet,
(2) assertions depend on creation-time values, (3) consumed by the run, (4) one instance per
run, (5) shared configuration the case changes._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login | Static | None applied | Named in Execution Context, resolved from `env` |
| Vehicle and quote with no client | Dynamic | Q1 — does not exist yet; Q2 — the assertions depend on the quote having no client (or a client missing a value) when it was made; Q3 — saving the client consumes the "no client" state | Created per case through "Create a quote". About 2 minutes, no third party |
| Client | Dynamic | Q2 — REQ-004 asserts the saved values equal the typed ones; Q4 — fresh inbox per case (Q-012: saving writes the quote's client) | Typed in the step, values written there |
| Extended warranty product | Dynamic | Q1 — the check-out page needs a product without a contract | Added per case. No third party |
| Dealer configuration | Configuration | Q5 — not applicable | No case changes it |

**Every case builds its own vehicle, quote and client** — a client saved from the check-out
changes the quote's client record (Q-012), so a shared quote would change other tickets'
data. **No case creates a contract.** A contract created while client errors remain is an
objective fault logged by its id. The `cleanup` source is missing, so every record is left
on Dev and listed in the execution log.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| AP-2560 ("the modal") and AP-2567 ("the checkout client page") disagree on where the client form opens (Q-001) | High | Medium | Posted to the author on 2026-11-19 (comment 19599). Only the container case is BLOCKED; the field list and every other criterion are judged on what holds under both readings |
| AP-2560 and AP-2567 disagree on which "Generate Contract" starts the check and where saving leads (Q-003, Q-010) | High | Medium | Record-only. Cases start generation from whichever "Generate Contract" the build offers and record the page order; only a button missing on both pages is a FAIL |
| A vehicle error is reported before the client errors can be reached (a vehicle-first-form vehicle has no price or delivery date; AP-2567 sends a vehicle error to the Vehicle step first) | Medium | Medium | Set-up rule in every case: fix the vehicle through the build's own vehicle edit with the values given, record the page order; a vehicle error on the same page as the client errors is left as it is (REQ-002 compares against it) |
| A client missing just one value cannot be built: the client form requires all nine fields | High | Low | That case is BLOCKED "test data not on Dev", never FAIL; the no-client quote covers REQ-001 |
| A save with all errors fixed leaves no "remaining error" to show | Medium | Medium | The REQ-004 remaining-errors case keeps a vehicle error (empty VIN) on the quote; if the build will not let the client be saved while it remains, the step is BLOCKED naming that state and the page order is recorded |
| Unstable Dev environment | Medium | High | Run the environment health check before s4; an HTTP 5xx or timeout before the step under test is BLOCKED, not FAIL |
| Known bugs on the path — AP-2532 (warranty asks for a Financing company without financing), AP-2556 (inventory price instead of the quote price), AP-2552 (engine size unit) | Medium | Medium | A set-up step that hits one is BLOCKED naming the bug; a fault at the step under test is a FAIL, linked at Gate C rather than re-filed |
| playwright unreachable | Low | High | Run the preflight before starting; reconnect if needed |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements analysis (done; Gate A rule A2, Q-001 posted) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan design | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case design and peer review | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 | Execution | Manual execution via playwright on Dev (all cases except the Q-001 container case) | stlc-manual-executor |
| Wave 2 | Reporting | Bug reporting, test report | stlc-bug-reporter, stlc-test-reporter |
| Wave 2 | Closure | Tracker ticket update | stlc-ticket-updater |
| After Q-001 is answered | Re-run | `AP-2560 --from analyze`, then the container case | stlc-ticket-pipeline |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Execute the STLC stages, generate all artifacts, log every record created on Dev |
| QA reviewer (subagent) | Decide gates A–D independently of the worker |
| Developer (Ken Nguyen) | Fix defects |
| Product Owner (Nicolas-Eric Tain) | Answer Q-001; approve exit criteria |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [ ] Scope agreed with development team
- [ ] Environment confirmed available and stable
- [ ] Entry criteria verified before execution
- [ ] Exit criteria thresholds agreed (pass rate ≥ 90%)
- [ ] Risk mitigations acknowledged by team
