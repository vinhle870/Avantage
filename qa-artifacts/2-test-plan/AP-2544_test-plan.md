# Test Plan

**Plan ID:** TP-20261119-001
**Project:** Avantage Plus v2 — Dealer portal, the "Vehicle information" card on the five quote products' Generate Contract pages (Jira AP-2544)
**Version:** 1.0
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2544_requirements-analysis.md (Gate A approved by the independent qa-reviewer, R1 round 2, rule A3 — nothing posted)
**Total requirements:** 6 (REQ-001 to REQ-006)

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify that the acceptance criteria of REQ-001 to REQ-004 hold on each of the five products' Generate Contract pages — Extended Warranty, Esthetic Protection, GAP, Creditor Insurance and Roadside Protection: a card headed "Vehicle information" (or "Vehicule information") sits above the "Owner information" card, shows every input of the vehicle edit form except the "Manufacturer warranty" section, is pre-filled from the quote's vehicle, lets the dealer change only the VIN and an "In service date", and has that date input inside the card on all five pages, Roadside included.
2. Confirm that generating a contract still works "as usual" for every product, that a blank VIN is refused with the message inside the vehicle card, that a blank In service date is accepted on the four non-Roadside products, and that the VIN and the In service date are saved on the inventory vehicle (REQ-005).
3. Confirm the Roadside exception (REQ-006): the VIN and the In service date are both required, the Purchase date and Delivery date inputs sit in "Product Summary", and the dates entered there are saved on the quote's vehicle.
4. Record, without judging, every point the ticket leaves open or that no Story defines: the spelling of the card name (Q-003), whether the card opens collapsed (Q-004), how read-only values are drawn (Q-005), extra fields (Q-006), the In service date's format and starting value (Q-008), a VIN already owned by another vehicle (Q-010), where a saved Purchase date shows (Q-011) and the wording of the blank-field messages (Q-012).
5. Detect defects before the feature reaches production — above all a wrong value pre-filled on a legal contract, or a VIN or In service date that is lost instead of saved on the vehicle, because the dealer cannot correct the read-only values and every later contract for that vehicle would carry the loss.

---

## 2. Scope

### 2.1 In Scope

Every requirement is judged on the five products' own Generate Contract pages, reached from the
product row's "⋯" menu on the quote page (Q-001, Answered).

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | The "Vehicle information" card is above the "Owner information" card on all five pages | Functional · UI · Regression |
| REQ-002 | The card is a form with the edit form's inputs, without "Manufacturer warranty"; every input is read-only except the VIN (and the In service date, REQ-004) | Functional · UI · Negative |
| REQ-003 | The card is pre-filled with the quote's vehicle information — including the quote's own price, which differs from the inventory price in the test data | Functional · Edge-case · Regression |
| REQ-004 | An "In service date" date input is in the card on page load, on all five pages | Functional · UI · Edge-case |
| REQ-005 | "Generate Contract" with a VIN (required) and an optional In service date creates the contract as usual and saves both on the inventory vehicle; a blank VIN is refused | Functional · Negative · Edge-case · Regression |
| REQ-006 | Roadside: VIN and In service date required; Purchase date and Delivery date inputs in "Product Summary", saved on the quote's vehicle | Functional · Negative · UI · Regression |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| The quote checkout page `/quote/{id}/checkout` and its vehicle edit form | It belongs to AP-2551, AP-2559, AP-2560 and AP-2567 (Q-001, Q-002). No case judges it; if an executor lands there by mistake, what it shows is recorded only. |
| The owner card's content, the financing card and the product summary's own fields | They belong to AP-2545, AP-2546 and AP-2550. Their headings are used only as landmarks; the "Owner information" heading on the Esthetic page is known bug AP-2555 and is not judged here. |
| Contract PDFs, invoices beyond "created as usual", and the warranty contract preview | Known bugs AP-2512 (Esthetic PDF 500), AP-2539 (Chubb PDF 500) and AP-2563 (no warranty preview) cover them; no case opens a PDF. |
| Reading the `vehicle` and `quote_vehicle` tables | QA has no database access on Dev (Q-009). The VIN is proved on the vehicle details page; the In service date through a new quote on the same inventory vehicle; the Delivery date on the quote page's vehicle row. A value that no screen shows is recorded as "not observable". |
| The content of the pull-request review comments | They are kept outside Jira (Q-007, Info). Testing follows the acceptance criteria as written. |
| Vehicle 915 and every vehicle, quote or contract of another ticket (for example vehicle 1370, quotes 6856–6857) | REQ-005 rewrites the VIN of the inventory vehicle. Every case builds its own vehicle so no shared record is changed. |
| Performance, accessibility and French wording | The ticket names none of them. Cases run in English (`?_locale=en`); either spelling of the card name passes (Q-003). |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end dealer flow in the browser: add an inventory vehicle, build a quote on it with a price different from the inventory price, add one product, open that product's Generate Contract page, check the vehicle card and generate the contract | QA Agent |
| Integration Testing | Not run as a separate level. The calls to Chubb (GAP, creditor) and AutoShield (roadside) are judged only by their visible effect — a contract number on the quote page | QA Agent |
| Regression Testing | Re-checking that each product still generates its contract after the card change: warranty (invoice), Esthetic (invoice), GAP and creditor (Chubb contract number), roadside (AutoShield contract number) | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Open each product's Generate Contract page and check the card's position, fields, pre-fill and editable inputs; generate one contract per product | Playwright MCP (`browser`) |
| Negative | Clear the VIN (all products) and the In service date (Roadside) and press "Generate Contract"; try to type into a read-only vehicle value; type a VIN that another inventory vehicle already holds (record only, Q-010) | Playwright MCP |
| Edge-case | Leave the In service date blank on a non-Roadside product; a quote price different from the inventory price; In service date in the vehicle's own year on Roadside | Playwright MCP |
| UI / Visual | One screenshot per page with the card and the owner card in view, plus the expanded card | Playwright MCP screenshots |
| Regression | One generated contract per product, read back on the quote page | Playwright MCP |
| API | Not used — the project tests through the UI only; the network lines of a failing request are saved as evidence | — |

**Judging rules every case follows** (from the analysis' answered and accepted questions):

- **Card name (Q-003, Open):** "Vehicle information" or "Vehicule information" passes; any other heading, including "Vehicle identification", fails. The spelling shown is recorded.
- **Record-only and record-and-accept steps (Q-004, Q-005, Q-006, Q-008, Q-010, Q-011, Q-012):** they record what the build shows and fail **only** on an objective fault — an error page, an HTTP 5xx, a value lost, a value shown that differs from the one entered, a value nobody entered — or where the AP-2544 acceptance-criteria text states a different result. A value merely different from one seen on an earlier day is never a failure.
- **Setup steps** are met by the saved state (the record exists with its values), never by exact flash wording; flash text is recorded, never judged.
- **A product row with no "Generate Contract" in its "⋯" menu:** record it with a screenshot and type the product's contract address. The case is BLOCKED only if that address also fails to open the page; an error page or HTTP 5xx there is a FAIL.
- **Known defects:** a setup step stopped by a filed bug is BLOCKED naming it; a fault at the step under test is a FAIL that Gate C links to the existing bug (AP-2556 for an inventory price on the Esthetic page).

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **Playwright MCP** (`mcp__playwright__*`, registry `qa-artifacts/qa-config/tools.md` §1, state `active`). The AI agent:
- Drives the browser step by step on the Dev environment (registry `execution_env`)
- Takes screenshots as evidence
- Records PASS / FAIL / BLOCKED per step and per test case

Bugs are filed and the ticket is updated through the `tracker` provider, **Jira** (CLI wrapper, state `active`). The `notify` group is `disabled`; nothing in this plan needs it.

---

## 4. Entry Criteria

_What has to be ready before testing can usefully start. Starting before these are
in place produces results nobody can trust._

All conditions below must be met before test execution begins:

- [x] Requirements analysis approved at Gate A (R1 round 2, rule A3 — no Blocking question)
- [ ] The Dev dealer portal answers, and the shared dealer account (dealer 1380) can sign in — checked by the environment health check before execution
- [ ] `AP2544_TestCases_*.md` exist and passed Gate B (R2 by the orchestrator's qa-reviewer)
- [ ] The `browser` capability is `active` and its provider responds (preflight)
- [ ] The roadside Generate Contract page answers HTTP 200 on Dev (true since the AP-2518 re-test of 2026-11-19); if it is back to HTTP 500, the Roadside cases are a FAIL at the step under test, not a suspension
- [ ] No other ticket's execution is using the shared dealer account at the same time (Wave 2 runs one ticket at a time)

---

## 5. Exit Criteria

_What has to be true before we can say testing is finished and the release is safe
to consider. If any box is unticked, testing is not done._

Testing is considered complete when:

- [ ] Every test case has a result other than `Not Run`
- [ ] Test pass rate ≥ **90%** over all cases except `SKIPPED` (registry `story_pass_threshold`) — a lower rate means a tenth or more of the vehicle card's behaviour is unproven or broken, which is too much for a screen that writes onto legal contracts
- [ ] Zero **Critical** bugs open, and no **High** bug filed or linked by this run left open — a High bug here means wrong or lost vehicle data on a contract
- [ ] Every FAIL is filed as a bug or linked to an existing one (AP-2556, AP-2512, AP-2539, AP-2555, AP-2563)
- [ ] `qa-artifacts/5-testing-report/AP-2544_test-report.md` has been written with a verdict line
- [ ] The AP-2544 ticket carries the result comment, including the open questions Q-003, Q-007 and Q-009

---

## 6. Suspension & Resumption Criteria

_When we stop testing partway through because carrying on would waste time, and
what has to be fixed before we pick it back up._

### Suspend testing when:
- The Dev dealer portal cannot be reached, or sign-in fails, for more than **30 minutes**
- More than **30%** of test cases are BLOCKED by one defect (for example the inventory add form or the quote client form failing for every case)
- A Critical bug stops further execution

### Resume testing when:
- The blocking issue is fixed on Dev and its fix has been confirmed
- The environment has answered normally for at least **15 minutes**
- The suspended cases are re-run from their first step, on new records

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Application URL** | Dev (v2dev) dealer portal — the URL in the `env` source's "Dev Environment" section |
| **Browser** | Chromium (Playwright MCP default), viewport 1280 × 800 |
| **OS** | Windows 11 (the QA workstation that drives the browser) |
| **Application version** | Not known — Dev shows no build number; the AP-2544 pull request was merged on 2026-11-06 and the ticket is in QC |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/` |
| **Bug tracker** | Jira, project AP — bound in `qa-artifacts/qa-config/tools.md` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer account | The shared Dev dealer account (dealer 1380, "Test QA staging") | Read from the `env` source at run time; never written into an artifact |
| Inventory vehicles | One new Toyota Corolla per case, VIN `2T1BURHE0NC544NNN` (`NNN` = case number): Year 2023 / 12000 km for the warranty, Esthetic, GAP and creditor cases, Year 2022 / 15000 km for the Roadside cases (AutoShield offers its tiers for that vehicle on Dev). Inventory price `18000`, Cylinders `4`, Engine size `1.8` | Created in each case's first `[Pre-Condition]` step at `/vehicle/new/edit/PASSENGER` |
| Clients and quotes | One client per quote, email `client.stage.2544NNN@yopmail.com` (fresh, unused before 2026-11-19), last name `Card2544-NNN`; the quote vehicle step sets price `22000` | Created in a `[Pre-Condition]` step from the vehicle's "Create quote" action |
| Financing (GAP, creditor) | Date of birth `1985-06-15`, Financing, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, first financing company listed | `[Pre-Condition]` step at `/quote/{id}/financing` |
| Products | Warranty: first program and term offered, Sale price `1500`. Esthetic: first term, first enabled option. GAP: TGGAP, English, Tax exempt No, term `60`. Creditor: English, Tax exempt No, PM30, Life Decreasing 60 Borrower. Roadside: Toyota / Corolla, first tier, Policy Sale price `250` | `[Pre-Condition]` step on the quote |
| Changed VINs | `2T1BURHE0NC5449NN` (`NN` = case number), held by no vehicle before the run | Typed in the case that changes the VIN |
| Roadside contract values | Stock number `STK2544NNN`, In service date `2022-06-01` (same year as the vehicle), Home phone `514-555-0544` (dashed — required by the roadside page on Dev) | Typed on the roadside contract page |

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. `stlc-testcase-designer` reads this
table instead of re-deriving it, and puts Static values in the Execution Context, Dynamic
values in a `[Pre-Condition]` step, and Configuration values in a change-then-restore pair._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login (dealer 1380) | Static | None applied | Named in the Execution Context, resolved from `env` at run time |
| Inventory vehicle | Dynamic | Q3 — REQ-005 rewrites its VIN, so it is consumed; also Q2 — the pre-fill assertions depend on the values set at creation | Created in the case's first `[Pre-Condition]` step with all its field values; never vehicle 915 or another ticket's vehicle |
| Client and quote | Dynamic | Q1 — they do not exist yet; Q2 — the quote price `22000` must differ from the inventory price `18000` for REQ-003 | Created in a `[Pre-Condition]` step with the values written in |
| Product on the quote (warranty, Esthetic, GAP, creditor, roadside) | Dynamic | Q3 — generating the contract consumes it (the "⋯" menu disappears) | Created in a `[Pre-Condition]` step |
| Financing | Dynamic | Q1 — needed by GAP and creditor, and by the financing company pickers | Created in a `[Pre-Condition]` step |
| Client inbox `client.stage.2544NNN@yopmail.com` | Dynamic | Q4 — one per case, so no earlier record is mistaken for this run's | New number per case; no mail is sent by these cases |
| Generated contracts | Dynamic | Q1, Q3 | Created by the case under test; GAP and creditor call Chubb (about 6 s each), roadside calls AutoShield (20–30 s), warranty and Esthetic create an invoice. Nothing is cancelled afterwards |
| Dealer configuration (linked Esthetic terms, Chubb forms, roadside tiers) | Static | None applied — no case changes it | Read only |

**Cost of the dynamic data.** Each case adds one inventory vehicle, one client and one quote; the
generating cases add one contract each (about 7 contracts in all, 3 of them at outside insurers'
test services). Nothing is removed: the `cleanup` source is missing. Vehicles cannot be shared
between cases that submit, because the first submit may rewrite the VIN; a case that only reads
the page could reuse another case's unsubmitted quote, but each case builds its own so that it can
run alone.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| "Saved in `vehicle`" cannot be read without database access, and no inventory screen shows an In service date (Q-009, Open) | High | High | Prove the VIN on `/vehicle/{id}/details` ("Vehicle VIN:{VIN}") and the In service date through a new quote on the same inventory vehicle, opened at its Generate Contract page. A second product on the same quote is not proof. An empty date there is recorded as "not observable", not passed and not failed — the impact is High because a lost date would go onto no later contract |
| Dev has shown "Vehicle identification", the card in the right column on Roadside, and the Roadside In service date in "Product Summary" | High | Medium | Judge strictly against AP-2544: a third heading fails REQ-001; a Roadside date input only in "Product Summary" fails REQ-004 (Q-013) |
| The Esthetic page shows the inventory price, not the quote's (AP-2556, High, open) | High | Medium | Build every quote at `22000` against an inventory price of `18000`; a mismatch is a FAIL linked to AP-2556, not a new bug |
| A new Toyota Corolla 2023 may be offered no Esthetic protection term, or no warranty program | Medium | Medium | The data choice follows what Dev offered before (12 warranty programs for a 2023 Corolla on 2026-11-15); if a product is not offered, the case is BLOCKED "test data not on Dev", never FAIL |
| The roadside page needs a Stock number, a dashed Home phone and a same-year In service date, and the AutoShield call takes 20–30 s | Medium | Low | These values are in the test data, not in the step under test; wait up to 60 s for the quote page |
| A changed VIN rewrites a shared inventory vehicle | Medium | High | Only vehicles created by this ticket are used; vehicle 915 and vehicle 1370 are never opened at a contract page |
| A product row's "⋯" menu no longer offers "Generate Contract" (check-out Stories) | Medium | Medium | Record it and type the product's contract address; BLOCKED only if the address also fails |
| Chubb or AutoShield test services unavailable | Low | Medium | A 5xx from the outside service before the step under test is BLOCKED (environment) after one retry |
| Playwright MCP unreachable | Low | High | Run the preflight before Wave 2 starts; reconnect if needed |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements analysis (done, Gate A approved) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan design | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case design and peer review (Wave 1, no browser) | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 of the 2026-11-19 batch | Execution | Manual test execution via Playwright MCP on Dev | stlc-manual-executor |
| After execution | Reporting | Bug filing or linking, test report | stlc-bug-reporter, stlc-test-reporter |
| After reporting | Closure | AP-2544 result comment and status (Gate D) | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent (stlc-worker) | Plan, design, execute, file bugs and report for AP-2544 |
| qa-reviewer subagent | Decide every gate independently (R1–R4) |
| Developer | Fix defects; confirm fixes before re-test |
| Product Owner (Nicolas-Eric Tain) | Answer the open questions Q-003 and Q-009; confirm the judged scope |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [x] Scope agreed — judged scope is the five products' Generate Contract pages (Q-001, approved at Gate A)
- [ ] Environment confirmed available and stable (health check before Wave 2)
- [ ] Entry criteria verified before execution
- [x] Exit criteria thresholds agreed (pass rate ≥ 90%, registry `story_pass_threshold`)
- [ ] Risk mitigations acknowledged by team
