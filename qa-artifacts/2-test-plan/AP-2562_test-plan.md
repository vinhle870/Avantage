# Test Plan

**Plan ID:** TP-20261119-AP2562
**Project:** Avantage Plus v2 — Dealer portal, quote checkout page `/quote/{id}/checkout`: the checkout process — missing VIN and client reported, vehicle and client saved with a confirmation, all contracts generated in one click (Jira AP-2562)
**Version:** 1.0
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2562_requirements-analysis.md (Gate A rule A2 by reviewer, R1 round 1 — Q-003 posted on AP-2562 on 2026-11-19, comment 19600)
**Total requirements:** 4

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Check that pressing "Generate contract" on a quote that has no VIN and no client **creates no contract**, does not take the dealer to the quote details page and shows no error page (REQ-001, objective checks, Q-010). What the checkout shows after that click is **BLOCKED by Q-003** until the author says whether AP-2562 (one page showing both) or AP-2567 (Vehicle step, then Client step) governs.
2. Verify that saving a VIN from the checkout shows a flash message confirming the update, hides the vehicle form, keeps the VIN exactly as typed and clears the VIN error (REQ-002).
3. Verify that saving the client information from the checkout shows a confirming flash message, hides the client form, keeps every typed value and clears the client errors (REQ-003).
4. Verify that, once every field is valid, one "Generate contract" click creates a contract for every product of the quote and lands the dealer on the quote details page (REQ-004).
5. Keep the real contracts this feature creates to the minimum the cases need, and log every contract id.

---

## 2. Scope

### 2.1 In Scope

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | "Generate contract" on a quote with no VIN and no client: no contract, no redirect to the details page, no error page | Negative · Functional · UI — the main result (what the checkout shows) **BLOCKED by Q-003** |
| REQ-002 | Save the VIN on the checkout → confirming flash, vehicle form hidden, VIN stored as typed, no VIN error left | Functional · Negative · Regression · UI |
| REQ-003 | Save the client on the checkout → confirming flash, client form hidden, values stored as typed, no client error left | Functional · Negative · Regression · UI |
| REQ-004 | Every field valid → one "Generate contract" creates every product's contract and lands on `/quote/{id}/details` | Functional · Regression · UI |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| The per-product Generate Contract pages (warranty, Permaplate, GAP, creditor, roadside) | Q-001 Answered: AP-2562 covers the quote checkout only; those pages are judged by AP-2544 / AP-2545 / AP-2546 / AP-2550 |
| Layout of each card's errors (error box, count badge, per-field message placement) | AP-2559 / AP-2560's criteria — recorded only |
| Whether the dealer lands on the same checkout page or on the summary / next step after a save (Q-004), and whether the form is inline or a modal (Q-005) | Two QC Stories differ and the batch decision D-3 ranks neither. Recorded, never judged |
| Which "Generate contract" button AC block 1 means (Q-002) | Two readings; the objective checks hold under both and the button used is recorded |
| Client field formats (email, postal code, phone) | AP-2560's question; not in AP-2562's text |
| Whether the details page's "Generate Contract" button is still shown after generation (Q-012) | AP-2551's AC (AP-2551 Q-002) — recorded only |
| Contract PDF contents, compliance documents | Not in AP-2562's text |
| Performance, accessibility, API testing | Not asked by the ticket; the project tests through the UI only (`api-baseline` is `missing`) |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end in the Dev dealer portal: create quote → quote details → checkout → save vehicle / client → generate → quote details | QA Agent |
| Integration Testing | Seen through the UI only: the contracts created by a generate click (ids on the product rows). No direct API calls | QA Agent |
| Regression Testing | Re-run of the checkout save and generate paths that AP-2551 / AP-2559 / AP-2560 also touch — a regression is a check that something which used to work still works after a change | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Each AC block step by step on a quote the case builds itself | playwright (`browser` provider) |
| Negative | Press "Generate contract" while the VIN and client are missing; save the vehicle form with the VIN empty; save the client form with one required value empty | playwright |
| UI | Screenshots of the checkout before and after each save and of the details page after generation | playwright screenshots |
| API | Not used — no API baseline | — |

**How each kind of expected result is judged.**

- **Decided results** — PASS or FAIL on the criterion's own words: REQ-001's objective checks (no contract — Q-010 Answered; no redirect to the details page; no error page), REQ-002 / REQ-003 (a) confirming flash, (b) form no longer displayed, (c) stored value equals the typed value, (d) no error left for that section, and REQ-004 (a) a contract for every product, (b) landing on `/quote/{id}/details`.
- **Record-only results** (Judgement + Open — Q-002, Q-004, Q-005): the step records what the build does and passes unless there is an **objective fault** — an error page or HTTP 5xx, a value lost, a value stored or shown different from what was typed, a value nobody typed, or a contract created by a refused click.
- **Record-and-accept results** (Accepted — Q-007 client required list, Q-008 flash wording, Q-011 success message, Q-013 product fields, Q-015 where the VIN is saved): recorded and accepted. Set-up steps are judged on saved state (a stored VIN, a client name, a product row with its amount), never on a flash message's wording — checklist 2.5.
- **Blocked results** (Blocking + Open — Q-003): REQ-001's main result is BLOCKED at design; the case still records what the build shows.
- **Submit guard** (from AP-2551): a refused "Generate contract" on the checkout is clicked only if at least one field the page marks required (a `*` in the label, the `required` attribute or a "required" hint) is left empty; otherwise the case is BLOCKED, because a click could create real contracts.

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **playwright** (`mcp__playwright__*`, `qa-artifacts/qa-config/tools.md` §1). The AI agent:
- Drives the browser step by step on the **Dev** environment (`execution_env: Dev`)
- Takes screenshots as evidence, named with the case result suffix (`_pass`, `_fail`, `_blocked`)
- Records PASS / FAIL / BLOCKED per step and per case, and every record it leaves behind (vehicle, quote, client email, contract ids)

Execution runs in Wave 2, one ticket at a time, because the browser and the dealer account are shared. Bugs go to the `tracker` provider, **jira** (CLI). The `notify` group is not needed by this plan.

---

## 4. Entry Criteria

_Entry criteria are what has to be ready before testing can usefully start. Starting before these are in place produces results nobody can trust._

- [ ] The Dev dealer portal is reachable and the environment health check (a short smoke check that the portal loads and the login works) passes
- [ ] Gate A is decided (done: rule A2 by reviewer, 2026-11-19; Q-003 posted, comment 19600)
- [ ] The test cases exist in `qa-artifacts/3-test-cases/AP2562_TestCases_*.md` and Gate B is decided
- [ ] A quote with no client can be made on Dev through the vehicle-first form `/quote/new/edit-vehicle` (seen 2026-11-01, quote 6505). Whether that form saves an **empty VIN** has not been seen; if Dev refuses it, the no-VIN cases are BLOCKED "test data not on Dev", never FAIL
- [ ] The `browser` capability is `active` in the registry and its provider responds
- [ ] No sign that Dev calls AutoShield's **production** server (Q-014 / AP-2543 Q-001)

---

## 5. Exit Criteria

_Exit criteria are what has to be true before testing counts as finished. If any box is unticked, testing is not done._

- [ ] Every case not BLOCKED at design has been executed
- [ ] Test pass rate ≥ **90%** over all cases except SKIPPED (the registry's `story_pass_threshold`; BLOCKED counts as not passed, so while Q-003 is open the story cannot reach it on every count — that is intended)
- [ ] Zero open **Critical** or **High** bugs linked to this run — a contract created by a refused click, or a VIN or client value stored differently from what was typed, reaches the contracts and the outside providers
- [ ] Q-003 is answered; until then the REQ-001 main-result case stays BLOCKED and Gate D does not move the story
- [ ] `qa-artifacts/5-testing-report/AP-2562_test-report.md` is generated and every FAIL is filed or linked in `AP-2562_bug-report.md`

---

## 6. Suspension & Resumption Criteria

### Suspend testing when:
- The Dev portal is unreachable for more than **30 minutes** — longer than that, results drift between builds
- More than **30%** of the cases are blocked by one defect (for example, no checkout page or no way to save the vehicle)
- A **Critical** bug stops further execution
- **Dev is found to call AutoShield's production server** — stop at once (Q-014); a production contract is a real policy for a test vehicle

### Resume testing when:
- The blocking issue is fixed and confirmed by the development team
- The environment has been stable for at least **15 minutes**
- The AutoShield target is confirmed to be a test server, where that was the reason

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Application URL** | Dev dealer portal — the "Dev Environment" section of the `env` knowledge source; never typed into an artifact |
| **Browser** | Chromium (Playwright default), viewport 1280 × 800 |
| **OS** | Windows 11 |
| **Application version** | Not known — the Dev build hash changes with each deploy; the executor records the `/build/app.*.js` hash seen on the day |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/` |
| **Bug tracker** | jira (CLI) — bound in `qa-artifacts/qa-config/tools.md` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer login | Shared dealer account, dealer 1380 | `env` source (Dev section), resolved at execution |
| Quote with no VIN and no client | Made by the case through "Create a quote" `/quote/new/edit-vehicle` (Passenger): Quote name `AP2562-{NNN}`, VIN **empty**, Toyota / Corolla / 2022. Fallback: if Dev refuses the empty VIN, the case is BLOCKED "test data not on Dev: a quote with an empty VIN cannot be saved" (R1 F-2) | `[Pre-Condition]` step |
| Quote with a VIN and no client | Same form with VIN `2T1BURHE0NC562{NNN}` | `[Pre-Condition]` step |
| Quote with a VIN and a client | Inventory vehicle `/vehicle/new/edit/PASSENGER` → "Create quote" → client form (the path AP-2551 used on Dev) | `[Pre-Condition]` step |
| Client values typed on the checkout | First name `Checkout`, Last name `Client2562-{NNN}`, Email `client.stage.2562{NNN}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone `514-555-0{NNN}` (dashed), Work phone `514-555-1{NNN}` | Typed in the step |
| Products | Esthetic protection (no outside provider) on the REQ-001 quotes, so a wrongly accepted click would show a contract; Extended warranty + Esthetic protection on the REQ-004 quote ("the contracts" — two products, no AutoShield or Chubb call) | `[Pre-Condition]` step |
| Records of other tickets | Vehicle 915, vehicles 1370–1377, every VIN, client inbox and quote of another ticket (e.g. `…NC551…`, `…NC559…`, `…NC560…`, quotes 6276, 6505, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857) | **Not used.** Never pick a record by "newest" |

### 8.1 Test Data Classification

_Decided once here and inherited by every test case, with the procedure in `stlc-testcase-designer` Step 4: the first "yes" among (1) does not exist yet, (2) assertions depend on creation-time values, (3) consumed by the run, (4) one instance per case, (5) shared configuration the case changes._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login | Static | None applied | Named in Execution Context, resolved from `env` |
| Quote with no VIN / no client | Dynamic | Q1 — does not exist yet; Q2 — the case asserts on the missing VIN and client it was made with; Q3 — the save cases fill them in, so it cannot be reused | Created per case through the vehicle-first form. About 1 minute, no third party |
| Vehicle | Dynamic | Q3 — saving the VIN on the checkout may write the vehicle record (Q-015), so each case needs its own | Created with the quote; vehicle id recorded |
| Client typed on the checkout | Dynamic | Q2 — the case compares stored values with typed ones; Q4 — a fresh inbox per case | Typed in the step; email `client.stage.2562{NNN}@yopmail.com` |
| Products on the quote | Dynamic | Q1 — must exist without a contract | Added per case; Esthetic protection and Extended warranty only — neither calls AutoShield or Chubb |
| Contracts created by a generate click | Dynamic | Q3 — consumed: a contracted product cannot be generated again | **One full generate run only** (the REQ-004 case: warranty + Esthetic protection). The REQ-001 refused click is expected to create nothing; a contract it creates is a FAIL logged by id. Every contract id and invoice id is logged and left on Dev |
| Dealer configuration | Configuration | Q5 — not applicable | No case changes it |

**Every case builds its own quote**, so a save or a generate in one case can never change another case's data, and a case that fails leaves no other case without data.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| AP-2562 and AP-2567 contradict each other on what the checkout shows (Q-003) | High | High — Likelihood High because both Stories are in QC and describe the same page | Posted on AP-2562 (comment 19600). The REQ-001 main-result case is BLOCKED; its objective checks are judged in a separate case. Gate D does not move the story while Q-003 is open |
| Landing page after a save, and form container, differ between Stories (Q-004, Q-005) | High | Medium | Judge only what holds under both; record the landing page, step indicator and container |
| Dev refuses a quote with an empty VIN | Medium | Medium — Medium because only the never-seen empty-VIN save is in doubt | The case is BLOCKED "test data not on Dev", never FAIL (R1 F-2) |
| Saving the VIN changes a vehicle other quotes share (Q-015) | Low | High | Each case creates its own vehicle; never use vehicle 915, 1370–1377 or other tickets' VINs |
| A refused click creates a contract (Q-010) | Medium | High | After every refused click, open the details page and check every product row; any contract is a FAIL logged by id. The submit guard prevents an unguarded click |
| A generate run creates real contracts; Dev's AutoShield target unknown (Q-014) | Low | High — Low because the cases use no AutoShield or Chubb product | One generate run, two in-house products; stop if any page shows Dev calling AutoShield production |
| Known bugs on the path: AP-2532 (warranty needs a financing company without financing, High), AP-2556 (inventory price shown, High) | Medium | Medium | A set-up step that hits one is BLOCKED naming it; the same fault at the step under test is a FAIL linked at Gate C, never re-filed |
| Unstable Dev environment | Medium | High | Health check before s4; a timeout or 5xx before the step under test is BLOCKED, retried once |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements analysis (done; Gate A rule A2) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan design | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case design and peer review | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 | Execution | Manual execution on Dev via playwright | stlc-manual-executor |
| Wave 2 | Reporting | Bug reporting, test report | stlc-bug-reporter, stlc-test-reporter |
| Wave 2 | Closure | Tracker ticket update | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Execute the STLC stages, write every artifact, log every record created on Dev |
| QA reviewer (subagent) | Decide gates A–D independently of the worker |
| Developer (Ken Nguyen) | Fix defects; confirm which AutoShield server Dev calls (Q-014) |
| Product Owner (Nicolas-Eric Tain) | Answer Q-003 (and the Judgement questions in the s7 comment) |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by the Product Owner
- [ ] Scope agreed with the development team
- [ ] Environment confirmed available and stable
- [ ] Entry criteria verified before execution
- [ ] Exit criteria thresholds agreed (pass rate ≥ 90%)
- [ ] Risk mitigations acknowledged by the team
