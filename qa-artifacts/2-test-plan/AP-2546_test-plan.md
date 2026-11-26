# Test Plan

**Plan ID:** TP-20261119-001
**Project:** Avantage Plus v2 — Dealer portal, the "Financing information" section on the five quote products' Generate Contract pages (Jira AP-2546)
**Version:** 1.0
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2546_requirements-analysis.md (Gate A approved by the independent qa-reviewer, R1 round 2, rule A3 — nothing posted)
**Total requirements:** 4 (REQ-001 to REQ-004)

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify that on the Extended Warranty, Esthetic Protection, GAP and Creditor Insurance Generate Contract pages the "Financing information" section shows a resume (a short summary) of the quote's financing, with the detailed content collapsed when the page opens (REQ-001), and that every value in the resume is the quote's own financing value.
2. Verify that clicking a control labelled "More" reveals the detailed financing content with the quote's financing values (REQ-002). A control with another label, such as the "Financing details" chevron Dev showed on 2026-11-15, fails REQ-002 even when the content opens (Q-004).
3. Verify the Roadside Protection exception (REQ-003): the page keeps a financing form, pre-filled from the quote's financing — "Financing company" included, which must not show "Choose" or be empty (Q-006) — with every field except "Financing company" read-only, and "Financing company" editable.
4. Verify that generating the roadside contract still creates an AutoShield contract, keeps the chosen financing company with the roadside programme record as far as a screen shows it, and leaves the quote's own financing unchanged (REQ-004, "Only save the financing company").
5. Record, without judging, every point the ticket leaves open or that no Story defines: the resume's exact parts and order (Q-003), a quote with no financing (Q-005), what a second click on "More" does (Q-007), which roadside field set is shown (Q-008), where the saved roadside company can be seen (Q-009) and whether the roadside "Financing company" is required (Q-011). Detect defects before the feature reaches production — above all a summary that shows a value different from the quote's financing, because the dealer would generate a legal contract trusting a figure nobody can see in full without opening the details.

---

## 2. Scope

### 2.1 In Scope

Every requirement is judged on the five products' own Generate Contract pages, reached from the
product row's "⋯" menu on the quote page (Q-001, Answered). AP-2559's rule that the financing card
is not visible without GAP or Creditor insurance belongs to `/quote/{id}/checkout`, so on these
pages Extended Warranty and Esthetic quotes **without** GAP or Creditor insurance are judged
(Q-002, Answered).

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | "Financing information" shows a resume of the quote's financing with the detailed content collapsed — Extended Warranty, Esthetic Protection, GAP, Creditor Insurance | Functional · UI · Edge-case · Regression |
| REQ-002 | Clicking "More" reveals the detailed financing content | Functional · UI |
| REQ-003 | Roadside: the current financing form, pre-filled, every field read-only except "Financing company", which is editable | Functional · Negative · UI · Regression |
| REQ-004 | Roadside: generating the contract saves only the financing company in the roadside programme record; the quote's financing is unchanged | Functional · Regression |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| The quote checkout page `/quote/{id}/checkout` | It belongs to AP-2551, AP-2559, AP-2560 and AP-2567 (Q-001). No case opens it; if an executor lands there by mistake, what it shows is recorded only. |
| The vehicle card, owner card and the Product Summary's own fields | They belong to AP-2544, AP-2545 and AP-2550. The "Financing company" select inside Product Summary on the warranty and Esthetic pages (AP-2374, AP-2459) is not the "Financing information" section; it is only used to submit, and its required check on the Esthetic page is a regression check. |
| The wording of values inside the detailed content | Raw codes such as `FREQUENCY_MONTHLY` and `TYPE_FINANCING` are known bug AP-2538 (image A2 itself shows them). They are recorded and linked, not judged or re-filed here. |
| Contract PDFs and invoices beyond "created as usual" | Known bugs AP-2512 (Esthetic PDF HTTP 500) and AP-2539 (Chubb PDF HTTP 500) cover them; no case opens a PDF. |
| Reading `road_side_protection_program` or `quote_financing` in the database | QA has no database access on Dev (Q-009). The saved company is looked for on the roadside contract details page; the quote's financing is read on the quote page. A value no screen shows is recorded as "not observable". |
| Pull-request or meeting decisions kept outside Jira | Not available (Q-010, Info). Testing follows the acceptance criteria as written. |
| Performance, accessibility and French wording | The ticket names none of them. Cases run in English (`?_locale=en`). |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end dealer flow in the browser: add an inventory vehicle, build a quote on it, save a financing with known values, add one product, open that product's Generate Contract page, check the financing section, and (in the regression cases) generate the contract | QA Agent |
| Integration Testing | Not run as a separate level. The calls to Chubb (GAP, creditor) and AutoShield (roadside) are judged only by their visible effect — a contract number on the quote page and the roadside contract details page | QA Agent |
| Regression Testing | Re-checking, after the financing section change, that the Esthetic contract is still generated (and still refuses a blank Product Summary "Financing company", AP-2459), that the roadside contract is still generated, and that the quote's financing keeps its values | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Open each product's Generate Contract page on a quote with a known financing (`25000`, Monthly, `60` months, `6.99` %, payment 494.91 Monthly) and compare the resume, the collapsed state and the revealed details with those values | Playwright MCP (`browser`) |
| Negative | On the roadside page, try to type into every financing field other than "Financing company"; empty the roadside "Financing company" and submit (record only, Q-011); submit the Esthetic page with a blank Product Summary "Financing company" | Playwright MCP |
| Edge-case | A warranty quote with no financing (Q-005); a roadside quote with no financing (record-only edge); a second click on "More" and the section after a refused submit (Q-007) | Playwright MCP |
| UI / Visual | One screenshot of the section as loaded and one after "More", per page | Playwright MCP screenshots |
| Regression | One Esthetic contract and two roadside contracts generated, read back on the quote page | Playwright MCP |
| API | Not used — the project tests through the UI only; the network lines (method, URL, status) of a failing request are saved as evidence | — |

**Judging rules every case follows** (from the analysis' answered and accepted questions and this batch's review rules):

- **Resume (Q-003, Accepted):** judge only the AC's words — "a resume of the financing contract" is shown and "the detailed content is collapsed". Record the resume's text, parts and order. Never require a one-line layout. Each value the resume shows must equal the quote's financing value (objective).
- **"More" (Q-004, Answered):** the control that reveals the details is labelled "More". "Financing details", a bare chevron or any other label fails REQ-002; if the content still opens, the reveal itself is recorded as working and the label is the failure.
- **Roadside (Q-006, Answered; Q-008, Q-011 Open):** the financing fields are pre-filled from the quote's financing — "Financing company" included, so "Choose" or empty fails; every financing field other than "Financing company" cannot be typed into; "Financing company" can be changed. Whether "Financing company" is required is recorded only and fails only on an error page or HTTP 5xx. A pre-fill or lender fault is checked against AP-2554 at Gate C. Ken Nguyen's AP-2554 comment is context only, never an expected result.
- **Record-only and record-and-accept steps (Q-003, Q-005, Q-007, Q-008, Q-009, Q-011):** they record what the build shows and fail **only** on an objective fault — an error page, an HTTP 5xx, a value lost, a value shown that differs from the one entered, a value nobody entered — or where AP-2546's acceptance-criteria text states a different result (checklist 2.5).
- **Setup steps** are met by the saved state (the record exists with its values), never by flash wording; flash text is recorded, never judged.
- **A product row with no "Generate Contract" in its "⋯" menu:** record it with a screenshot and type the product's contract address. The case is BLOCKED only if that address also fails to open the page; an error page or HTTP 5xx there is a FAIL.
- **Known defects:** a setup step stopped by a filed bug is BLOCKED naming it; a fault at the step under test is a FAIL that Gate C links to the existing bug (AP-2538 raw codes, AP-2554 roadside financing, AP-2512 / AP-2539 PDFs, AP-2459 Esthetic Financing company).

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **Playwright MCP** (`mcp__playwright__*`, registry `qa-artifacts/qa-config/tools.md` §1, state `active`). The AI agent:
- Drives the browser step by step on the Dev environment (registry `execution_env`)
- Takes screenshots as evidence
- Records PASS / FAIL / BLOCKED per step and per test case

Bugs are filed and the ticket is updated through the `tracker` provider, **Jira** (CLI wrapper, state `active`). The `notify` group is `disabled`; nothing in this plan needs it. The `vcs` group is used only by the later automation stage.

---

## 4. Entry Criteria

_What has to be ready before testing can usefully start. Starting before these are
in place produces results nobody can trust._

All conditions below must be met before test execution begins:

- [x] Requirements analysis approved at Gate A (R1 round 2, rule A3 — no Blocking question)
- [ ] The Dev dealer portal answers, and the shared dealer account (dealer 1380) can sign in — checked by the environment health check before execution
- [ ] `AP2546_TestCases_*.md` exist and passed Gate B (R2 by the orchestrator's qa-reviewer)
- [ ] The `browser` capability is `active` and its provider responds (preflight)
- [ ] The roadside Generate Contract page answers HTTP 200 on Dev (true at the AP-2518 re-test of 2026-11-19); if it answers HTTP 500, the Roadside cases are a FAIL at the step under test, not a suspension
- [ ] No other ticket's execution is using the shared dealer account at the same time (Wave 2 runs one ticket at a time)

---

## 5. Exit Criteria

_What has to be true before we can say testing is finished and the release is safe
to consider. If any box is unticked, testing is not done._

Testing is considered complete when:

- [ ] Every test case has a result other than `Not Run`
- [ ] Test pass rate ≥ **90%** over all cases except `SKIPPED` (registry `story_pass_threshold`) — a lower rate means a tenth or more of the financing section is unproven or broken, which is too much for a section the dealer relies on to check a legal contract
- [ ] Zero **Critical** bugs open, and no **High** bug filed or linked by this run left open — a High bug here means a wrong financing value shown or sent to an insurer (AP-2554 is High and In Progress, so a roadside failure linked to it keeps the story from moving)
- [ ] Every FAIL is filed as a bug or linked to an existing one (AP-2538, AP-2554, AP-2512, AP-2539, AP-2459)
- [ ] `qa-artifacts/5-testing-report/AP-2546_test-report.md` has been written with a verdict line
- [ ] The AP-2546 ticket carries the result comment, including the open questions Q-008, Q-009, Q-010 and Q-011

---

## 6. Suspension & Resumption Criteria

_When we stop testing partway through because carrying on would waste time, and
what has to be fixed before we pick it back up._

### Suspend testing when:
- The Dev dealer portal cannot be reached, or sign-in fails, for more than **30 minutes**
- More than **30%** of test cases are BLOCKED by one defect (for example the inventory add form, the financing form or the quote client form failing for every case)
- A Critical bug stops further execution
- **Dev is found to send roadside contracts to AutoShield's production service** (AP-2543 Q-001 is open). Stop the roadside cases at once, record the contract ids already created and report it; do not generate another roadside contract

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
| **Application version** | Not known — Dev shows no build number; AP-2546 was moved to QC on 2026-11-18 |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/` |
| **Bug tracker** | Jira, project AP — bound in `qa-artifacts/qa-config/tools.md` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer account | The shared Dev dealer account (dealer 1380, "Test QA staging") | Read from the `env` source at run time; never written into an artifact |
| Inventory vehicles | One new Toyota Corolla per case, VIN `2T1BURHE0NC546NNN` (`NNN` = case number): Year 2023 / 12000 km for the warranty, Esthetic, GAP and creditor cases; Year 2022 / 15000 km for the roadside cases (AutoShield offers its tiers for that vehicle on Dev). Inventory price `18000` | Created in each case's first `[Pre-Condition]` step at `/vehicle/new/edit/PASSENGER` |
| Clients and quotes | One client per quote, email `client.stage.2546NNN@yopmail.com` (fresh, unused before 2026-11-19), last name `Fin2546-NNN`; quote price `22000` | Created in a `[Pre-Condition]` step from the vehicle's "Create quote" action |
| Financing | Date of birth `1985-06-15`, Province Québec, Type "Financing", Net amount `25000`, Residual `0`, Monthly, `60` months, `6.99` % (payment 494.91$ Monthly on Dev), Financing company "AutoCapital Canada" (warranty, Esthetic, GAP, creditor) or "Desjardins" when the list offers it (roadside — it is also on AutoShield's lender list), else the first company listed | `[Pre-Condition]` step at `/quote/{id}/financing` |
| Products | Warranty: first program and term, Sale price `1500`. Esthetic: first term, first enabled option. GAP: TGGAP, English, Tax exempt No, term `60`. Creditor: English, Tax exempt No, PM30, Life Decreasing 60 Borrower. Roadside: Toyota / Corolla, first tier, Policy Sale price `250` | `[Pre-Condition]` step on the quote |
| Roadside contract values | Stock number `STK2546NNN`, In service date `2022-06-01` (same year as the vehicle), Home phone `514-555-0546` (dashed) | Typed on the roadside contract page |

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. `stlc-testcase-designer` reads this
table instead of re-deriving it, and puts Static values in the Execution Context, Dynamic
values in a `[Pre-Condition]` step, and Configuration values in a change-then-restore pair._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login (dealer 1380) | Static | None applied | Named in the Execution Context, resolved from `env` at run time |
| Inventory vehicle | Dynamic | Q1 — it does not exist yet; also Q4 — AP-2544's change saves VIN and In service date on the vehicle when a contract is generated, so a shared vehicle (915 or another ticket's) must not be used | Created in the case's first `[Pre-Condition]` step with its values |
| Client and quote | Dynamic | Q1 — they do not exist yet; Q3 — generating a contract consumes the product row | Created in a `[Pre-Condition]` step with the values written in |
| Financing | Dynamic | Q2 — every resume and pre-fill assertion depends on the values set at creation | Created in a `[Pre-Condition]` step with every value written in |
| Product on the quote | Dynamic | Q3 — generating the contract consumes it (the "⋯" menu disappears) | Created in a `[Pre-Condition]` step |
| Client inbox `client.stage.2546NNN@yopmail.com` | Dynamic | Q4 — one per case, so no earlier record is mistaken for this run's | New number per case; no mail is sent by these cases |
| Generated contracts | Dynamic | Q1, Q3 | Created by the regression cases: one Esthetic contract with an invoice, and up to three roadside contracts at AutoShield's test service. Every contract id is logged. Nothing is cancelled afterwards |
| Dealer configuration (Esthetic terms, Chubb forms, roadside tiers, lender lists) | Static | None applied — no case changes it | Read only |

**Cost of the dynamic data.** Each case adds one inventory vehicle, one client and one quote, and
most add a financing. Contract generation is limited to the cases that need it: AP2546_007
(Esthetic, about 2 s, one invoice) and the roadside cases AP2546_010 and possibly AP2546_009 (20–30 s
each at AutoShield). Nothing is removed: the `cleanup` source is missing. Each case builds its own
records so it can run alone; a case that only reads a page does not generate a contract, so its
quote is left with an unused product.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| Dev labelled the reveal control "Financing details" on 2026-11-15 (Q-004) | High | Medium | Judge the label strictly against the AC on all four pages; record whether the content opens, so the bug says exactly what is wrong |
| The roadside "Financing company" is not pre-filled and the financing controls are editable (AP-2554, High, In Progress) | High | High | Judge the AC's "prefill the fields" and "read-only"; a failure is linked to AP-2554 at Gate C, not filed again. Impact is High because the roadside contract goes to AutoShield and AP-2554 already saved one as "Cash" with no lender |
| "Saved in `road_side_protection_program`" cannot be read without database access (Q-009) | High | Medium | Read the lender on `/quote/{id}/auto-shield-contract/{contractId}`; if no screen shows it, record "not observable". The "only" part is judged on the quote's financing card, which must keep its values |
| The GAP and creditor pages show raw codes in the financing details (AP-2538) | High | Low | Record and link; the value wording is out of AP-2546's scope |
| A new Toyota Corolla 2023 may be offered no Esthetic term or no warranty program | Medium | Medium | If a product is not offered, the case is BLOCKED "test data not on Dev", never FAIL |
| The roadside page needs a Stock number, a dashed Home phone and a same-year In service date, and the AutoShield call takes 20–30 s | Medium | Low | These values are test data, not the step under test; wait up to 60 s for the quote page |
| Dev might send roadside contracts to AutoShield production (AP-2543 Q-001 open) | Low | High | Log every roadside contract id; stop the roadside cases if the contract details show a production service (see §6) |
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
| After reporting | Closure | AP-2546 result comment and status (Gate D) | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent (stlc-worker) | Plan, design, execute, file bugs and report for AP-2546 |
| qa-reviewer subagent | Decide every gate independently (R1–R4) |
| Developer | Fix defects; confirm fixes before re-test |
| Product Owner (Nicolas-Eric Tain) | Answer the open questions Q-008, Q-009 and Q-011; confirm the judged scope |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [x] Scope agreed — judged scope is the five products' Generate Contract pages (Q-001, approved at Gate A)
- [ ] Environment confirmed available and stable (health check before Wave 2)
- [ ] Entry criteria verified before execution
- [x] Exit criteria thresholds agreed (pass rate ≥ 90%, registry `story_pass_threshold`)
- [ ] Risk mitigations acknowledged by team
