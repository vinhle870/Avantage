# Test Plan

**Plan ID:** TP-20261119-AP2567
**Project:** Avantage Plus v2 — Dealer portal, quote checkout `/quote/{id}/checkout` as a four-step wizard (1 Vehicle · 2 Client · 3 Products · 4 Summary): opens at the Summary, sends the dealer to the step that holds invalid information, returns to the Summary after each save, and generates the contracts from the Summary (Jira AP-2567)
**Version:** 1.0
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2567_requirements-analysis.md (Gate A rule A2 by reviewer, R1 round 2 — Q-001, Q-002 and Q-003 posted on AP-2567 on 2026-11-19, comment 19601)
**Total requirements:** 9

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify that "Generate Contract" on the quote details page of a fully valid quote opens the checkout at the Summary (Step 4), creates no contract by itself, and shows no error page (REQ-001).
2. Verify that the Products step (Step 3) receives the dealer when a product lacks a field the contract needs, that one "Save" stores the product values unchanged, and that the dealer then lands on the Summary (REQ-004, REQ-007).
3. Verify that the Summary of a quote with nothing invalid shows the Vehicle, Client and product summary and a working "Generate Contract" that creates every product's contract and lands on the quote details page (REQ-008), with every contract id logged.
4. Verify that every checkout page shows the four-step wizard — 1 Vehicle, 2 Client, 3 Products, 4 Summary, in that order — with the page's own step as the current one (REQ-009).
5. For the vehicle and client (REQ-002, REQ-003, REQ-005, REQ-006), judge only what holds under every QC Story — the value is saved as typed, the error is shown, no form is left open, a confirmation is shown, and no contract is created — and record the page the dealer is sent to and lands on. Those page results are **BLOCKED by Q-001, Q-002 and Q-003** until the author names the governing Story.

---

## 2. Scope

### 2.1 In Scope

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | Details "Generate Contract" → checkout at Summary (Step 4) on a valid quote; no contract; no error page. The VIN + client combination is **BLOCKED by Q-003** | Functional · Regression · UI |
| REQ-002 | Vehicle "Save" — checks (a)–(d): VIN stored as typed, no vehicle error left, no vehicle form left open, confirmation shown. Page the vehicle is edited on and landing after "Save" **BLOCKED by Q-001** (recorded) | Functional · Negative · Regression · UI |
| REQ-003 | Client "Save" — checks (a)–(d) for the client. Page and landing **BLOCKED by Q-002** (recorded) | Functional · Negative · Regression · UI |
| REQ-004 | Products step: one form, one "Save", values stored unchanged, landing on the Summary with no product error | Functional · Negative · Regression · UI |
| REQ-005 | Invalid vehicle (blank VIN): vehicle error shown in a vehicle card or section, no contract, no error page. The page sent to **BLOCKED by Q-001** (and Q-003 when the client is also missing) | Functional · Negative · UI |
| REQ-006 | Incomplete client: each missing required field reported in a client card or section, no contract, no error page. The page sent to **BLOCKED by Q-002** (and Q-003) | Functional · Negative · UI |
| REQ-007 | Invalid product (Roadside stock number and in-service date empty) → Products step current, product errors shown, no contract, no product value changed | Functional · Negative · UI |
| REQ-008 | No error: Summary shown with "Generate Contract" enabled; one click creates every product's contract and lands on `/quote/{id}/details` | Functional · Regression · UI |
| REQ-009 | The four-step wizard on every checkout page; current step matches the page | UI · Regression |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| Which page the vehicle and client are edited on, and where the dealer lands after their "Save" (Step 1 / Step 2 page against AP-2559 / AP-2560's card + modal) | Two QC Stories contradict each other and batch decision D-3 ranks neither. BLOCKED by Q-001 / Q-002 and recorded; the build is never used to choose |
| Landing for a quote missing both the VIN and the client | BLOCKED by Q-003 (AP-2562 one page against AP-2567 Step 1 then Step 2) |
| Vehicle values other than a blank VIN, client field formats, the required-field lists | Q-006 / Q-007 / Q-008 Accepted — recorded at execution, never judged as FAIL |
| Order of steps when several sections are invalid (Q-009) | Accepted; each case keeps one invalid section |
| How completed steps are marked and whether a step can be clicked (Q-011) | Accepted; recorded |
| "Generate Contract" on a quote with no product (Q-012) | Accepted; AP-2551's criteria |
| Saving a single product on its own | AP-2568, not delivered |
| Per-product Generate Contract pages (⋯ menu), the Financing card rule, the success message wording on the details page | Other Stories (AP-2544–AP-2546, AP-2550, AP-2559, AP-2551) — recorded only |
| Performance, accessibility, API testing | Not asked by the ticket; the project tests through the UI only (`api-baseline` is `missing`) |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end in the Dev dealer portal: create the vehicle, client and quote → quote details → "Generate Contract" → checkout steps → Summary → generate → quote details | QA Agent |
| Integration Testing | Seen through the UI only: the contracts one generate click creates (contract numbers on the product rows, invoices). No direct API calls | QA Agent |
| Regression Testing | The checkout save and generate paths AP-2551, AP-2559, AP-2560 and AP-2562 also touch — a regression check confirms that something which worked before still works after this change | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Each AC block step by step on a quote the case builds itself | playwright (`browser` provider) |
| Negative | Press "Generate Contract" with a blank VIN, an incomplete client, or a product missing its stock number and in-service date; save a step form with a required field left empty (under the Submit guard) | playwright |
| UI | Screenshot of every checkout page reached, showing the wizard and its current step | playwright screenshots |
| API | Not used — no API baseline | — |

**How each kind of expected result is judged.**

- **Decided results** — PASS or FAIL on the criterion's own words: REQ-001 on a valid quote, REQ-002 / REQ-003 checks (a)–(d), REQ-004, REQ-005 / REQ-006 checks (a)–(c), REQ-007, REQ-008, REQ-009 criterion 1.
- **Blocked results** (Blocking + Open — Q-001, Q-002, Q-003): the page the dealer is sent to for a vehicle or client error, the page the vehicle or client is edited on, and the landing after their "Save" are **BLOCKED at design**. The step still records what the build shows (URL, heading, current wizard step, form container).
- **Record-only results** (Judgement + Open): none remain open after s1; Q-004 is Answered for REQ-001 and REQ-004 only.
- **Record-and-accept results** (Accepted — Q-005 products / wording, Q-006 other vehicle values, Q-007, Q-008, Q-009, Q-011, Q-012, Q-013 products shown, Q-014): recorded and accepted; they fail only on an objective fault — an error page or HTTP 5xx, a value lost, a stored value different from what was typed, a value nobody typed, or a contract created by a refused click.
- **Set-up steps** are judged on saved state (a stored VIN, a client name, a product row with its amount), never on a flash message's wording (checklist 2.5).
- **Submit guard** (from AP-2551): a submit that is expected to be refused is clicked only if at least one field the page marks required (a `*` in the label, the `required` attribute or a "required" hint) is left empty; otherwise the step is BLOCKED, because the click could create real contracts. A refused submit that creates any contract is a FAIL logged by id.

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **playwright** (`mcp__playwright__*`, `qa-artifacts/qa-config/tools.md` §1). The AI agent:
- Drives the browser step by step on the **Dev** environment (`execution_env: Dev`)
- Takes screenshots as evidence, named with the case result suffix (`_pass`, `_fail`, `_blocked`)
- Records PASS / FAIL / BLOCKED per step and per case, and every record it leaves behind (vehicle, quote, client email, product, contract and invoice ids, AutoShield App Number)

Execution runs in Wave 2, one ticket at a time, because the browser and the dealer account are shared. Bugs go to the `tracker` provider, **jira** (CLI; attachments through its REST recipe). The `notify` group is disabled and not needed by this plan; `vcs` is used only by the later automation stage.

---

## 4. Entry Criteria

_Entry criteria are what has to be ready before testing can usefully start. Starting before these are in place produces results nobody can trust._

- [ ] The Dev dealer portal is reachable and the environment health check (a short smoke check that the portal loads and the login works) passes
- [x] Gate A is decided (rule A2 by reviewer, 2026-11-19; Q-001, Q-002, Q-003 posted on AP-2567, comment 19601)
- [ ] The test cases exist in `qa-artifacts/3-test-cases/AP2567_TestCases_*.md` and Gate B is decided
- [ ] A quote with an empty VIN and a quote with no client can be made on Dev. The vehicle-first form `/quote/new/edit-vehicle` made quote 6505 with no client; whether it saves an **empty VIN** has not been seen. If Dev refuses the data, the case is BLOCKED "test data not on Dev", never FAIL
- [ ] The `browser` capability is `active` in the registry and its provider responds
- [ ] No sign that Dev calls AutoShield's **production** server (Q-016 / AP-2543 Q-001)

---

## 5. Exit Criteria

_Exit criteria are what has to be true before testing counts as finished. If any box is unticked, testing is not done._

- [ ] Every case not BLOCKED at design has been executed
- [ ] Test pass rate ≥ **90%** over all cases except SKIPPED (the registry's `story_pass_threshold`; BLOCKED counts as not passed, so while Q-001 – Q-003 are open the story will not reach it — that is intended, because the page results were never judged)
- [ ] Zero open **Critical** or **High** bugs linked to this run — a contract created by a refused click, or a VIN, client or product value stored differently from what was typed, reaches the contracts and the outside providers
- [ ] Q-001, Q-002 and Q-003 are answered; until then their parts stay BLOCKED and Gate D does not move the story
- [ ] `qa-artifacts/5-testing-report/AP-2567_test-report.md` is generated and every FAIL is filed or linked in `AP-2567_bug-report.md`

---

## 6. Suspension & Resumption Criteria

### Suspend testing when:
- The Dev portal is unreachable for more than **30 minutes** — longer than that, results drift between builds
- More than **30%** of the cases are blocked by one defect (for example, the checkout does not open, or no step can be saved)
- A **Critical** bug stops further execution
- **Dev is found to call AutoShield's production server** — stop at once (Q-016); a production contract is a real policy for a test vehicle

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
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/` |
| **Bug tracker** | jira (CLI) — bound in `qa-artifacts/qa-config/tools.md` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer login | Shared dealer account, dealer 1380 | `env` source (Dev section), resolved at execution |
| Valid quote (VIN + client) | Inventory vehicle `/vehicle/new/edit/PASSENGER` (Toyota Corolla 2022, VIN `2T1BURHE0NC567{NNN}`, Price 25000, Kilometers 15000, Cylinders 4, Engine size 1.8) → "Create quote" → client form with the client values below | `[Pre-Condition]` step |
| Quote with a VIN and no client | Vehicle-first form `/quote/new/edit-vehicle` (Passenger): Quote name `AP2567-{NNN}`, VIN `2T1BURHE0NC567{NNN}`, Toyota / Corolla / 2022 | `[Pre-Condition]` step |
| Quote with an empty VIN and no client | Same form with the VIN left empty. Fallback: if Dev refuses it, BLOCKED "test data not on Dev: a quote with an empty VIN cannot be saved" | `[Pre-Condition]` step |
| Quote with an empty VIN and a client | The empty-VIN quote above, then a client added from the quote details page if Dev offers it. Fallback: BLOCKED "test data not on Dev: a quote with a client and an empty VIN cannot be made" | `[Pre-Condition]` step |
| Client values | First name `Wizard`, Last name `Client2567-{NNN}`, Email `client.stage.2567{NNN}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone `514-555-0{NNN}` (dashed), Work phone `514-555-1{NNN}` | Typed in the step |
| Products | **Esthetic protection** (in-house Permaplate, no outside provider) on every quote that needs a product; **Roadside Protection** (AutoShield program, first tier, Policy Sale price 250) only on the REQ-004 / REQ-007 / REQ-008 quotes, saved with Stock number and In service date empty so the Products step has something to ask | `[Pre-Condition]` step |
| Product values typed on Step 3 | Stock number `STK2567{NNN}`, In service date `2022-06-01` (`yyyy-mm-dd`, same year as the vehicle) | Typed in the step |
| Records of other tickets | Vehicle 915, vehicles 1370–1392, every VIN, client inbox and quote of another ticket (e.g. `…NC551…`, `…NC559…`, `…NC560…`, `…NC562…`, quotes 6505, 6709, 6856–6876) | **Not used.** Never pick a record by "newest" |

### 8.1 Test Data Classification

_Decided once here and inherited by every test case, with the procedure in `stlc-testcase-designer` Step 4: the first "yes" among (1) does not exist yet, (2) assertions depend on creation-time values, (3) consumed by the run, (4) one instance per case, (5) shared configuration the case changes._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login | Static | None applied | Named in Execution Context, resolved from `env` |
| Vehicle | Dynamic | Q1 — does not exist yet; Q3 — saving the VIN on the checkout may write the shared vehicle record (Q-014) | Created per case; vehicle id recorded. About 1 minute, no third party |
| Client | Dynamic | Q2 — the case compares stored values with typed ones; Q4 — a fresh Yopmail inbox per case | Created or typed per case; email `client.stage.2567{NNN}@yopmail.com` |
| Quote | Dynamic | Q1 — must have exactly the invalid section the case tests; Q3 — a save or generate changes it | Created per case; quote id recorded |
| Esthetic protection product | Dynamic | Q1 — must exist without a contract | Added per case; no outside provider |
| Roadside product | Dynamic | Q1 — must exist with Stock number / In service date empty; Q3 — consumed by a generate | Added only where the case needs the Products step; the AutoShield program lookup is a read, no contract until generate |
| Contracts created by a generate click | Dynamic | Q3 — consumed: a contracted product cannot be generated again | **One full generate run only** (the REQ-008 case: Esthetic protection + Roadside → one Permaplate and one AutoShield contract; no Chubb product, so no Chubb call). Every other case stops before the Summary's "Generate Contract" or relies on a refused click; a contract created by a refused click is a FAIL logged by id. Every contract id, App Number and invoice id is logged and left on Dev |
| Dealer configuration | Configuration | Q5 — not applicable | No case changes it |

**Every case builds its own vehicle, client and quote**, so a save or a generate in one case never changes another case's data, and a case that fails leaves no other case without data.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| AP-2567 and AP-2559 / AP-2560 contradict each other on where the vehicle and client are edited and where the dealer lands (Q-001, Q-002) | High | High — Likelihood High because all three Stories are in QC and describe the same page | Posted on AP-2567 (comment 19601). The page parts are BLOCKED; checks (a)–(d) are judged. Gate D does not move the story while they are open |
| AP-2567 and AP-2562 contradict each other for a quote with no VIN and no client (Q-003) | High | Medium | Only that combination is BLOCKED; no contract and no error page are judged |
| Dev refuses a quote with an empty VIN, or a client cannot be added to it | Medium | Medium — only the never-seen empty-VIN save is in doubt | The case is BLOCKED "test data not on Dev", never FAIL |
| Saving the VIN changes a vehicle other quotes share (Q-014) | Low | High | Each case creates its own vehicle; never use vehicle 915, 1370–1392 or other tickets' VINs |
| A refused "Generate Contract" creates a contract | Medium | High | Submit guard; after every refused click open the details page and check every product row; any contract is a FAIL logged by id |
| The generate run creates real AutoShield contracts; Dev's AutoShield target unknown (Q-016) | Low | High — Low because only one case generates | One generate run; stop if any page shows Dev calling AutoShield production |
| Known bugs on the path: AP-2532 (a no-financing Extended warranty asks for a financing company, High), AP-2556 (inventory price shown instead of the quote price, High) | Medium | Medium | No case uses an Extended warranty. A set-up step that hits one is BLOCKED naming it; the same fault at the step under test is a FAIL linked at Gate C, never re-filed |
| Unstable Dev environment | Medium | High | Health check before s4; a timeout or 5xx before the step under test is BLOCKED, retried once |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements analysis (done; Gate A rule A2, comment 19601) | stlc-requirements-analyst |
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
| Developer (Ken Nguyen) | Fix defects; confirm which AutoShield server Dev calls (Q-016) |
| Product Owner (Nicolas-Eric Tain) | Answer Q-001, Q-002, Q-003 (and the Judgement questions in the s7 comment) |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by the Product Owner
- [ ] Scope agreed with the development team
- [ ] Environment confirmed available and stable
- [ ] Entry criteria verified before execution
- [ ] Exit criteria thresholds agreed (pass rate ≥ 90%)
- [ ] Risk mitigations acknowledged by the team
