# Test Plan

**Plan ID:** TP-20261101-AP2494
**Project:** Avantage Plus v2 — Dealer portal quote list `/quotes` (Jira AP-2494)
**Version:** 2.1
**Date:** 2026-11-19 (first issued 2026-11-01)
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md (re-run 2026-11-15, Gate A approved by the reviewer)
**Total requirements:** 5

**Revisions:**

| Date | Version | Change | Reason |
|---|---|---|---|
| 2026-11-01 | 1.0 | First issue, written for Staging | — |
| 2026-11-19 | 2.0 | Execution moved to **Dev (v2dev)**; objectives, data classification and risks rewritten so that every contract the tests read is created by the test itself; open-question handling updated to the 2026-11-15 analysis (2 Answered, 11 Accepted, 2 Open); contract generation planned through the redesigned quote check-out page | QA batch 2026-11-19: plan rule P5 (re-test after AP-2518 was fixed) and orchestrator decision D-1 (analysis re-run after the cases were designed). Quotes 6454, 6460, 6480 and 6481 used by the 2026-11-02 run are no longer on the Dev active list |
| 2026-11-19 | 2.1 | Contract generation moved to each product row's ⋯ → Generate Contract page (check-out page not used; BLOCKED and AP-2518 attribution rules stated) in §scope, the suspension criterion and the check-out risk; objective 5 states that Q-008 has no case this cycle | Review R2 round 1 (2026-11-19) F-1 and F-2 |

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify all acceptance criteria in REQ-001 to REQ-005 are met: the "Produits" column is gone, a "Contracts" column takes its place on both tabs, it lists each generated contract (extended warranty, roadside, GAP, creditor insurance, Permaplate and sale), and the new search finds quotes by quote name, client first name, last name, email, full name and VIN.
2. Confirm the column stays clean for quotes with no contract, or with a product that has no contract yet — a blank cell, never a blank or broken line (AC 5 and AC 6).
3. Re-test the two bugs this ticket raised: AP-2518 (roadside "Generate Contract" returned HTTP 500 — fixed and in QC since 2026-11-18) through AP2494_005 and AP2494_008, and AP-2517 (a saved sale number missing from the column — still in Backlog) through AP2494_010.
4. Confirm the search handles inputs it was not written for — a value that matches nothing, special characters, a different letter case, a partial value — without an error page.
5. Hold the build to the answers fixed on 2026-11-15: an **Answered** question (Q-003, Q-010) is asserted like an acceptance criterion; an **Accepted** question (Q-001, 002, 004, 005, 007, 009, 011, 012, 013, 014 — no Story defines it, so the behaviour observed on Dev on 2026-11-02 is the expected result) is checked with a *record-and-accept* step; Q-008, also Accepted, has no case this cycle (review 2026-11-19 Pass 2 #2, not promoted — Gate B rule B3); the two **Open** questions are only recorded (Q-006, the French header) or have no effect on a result (Q-015, the wording of AC 9).

---

## 2. Scope

### 2.1 In Scope

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | "Contracts" column replaces "Produits" on both tabs | Functional · UI · Regression |
| REQ-002 | "Contracts" column lists each generated contract | Functional · Edge-case · UI · Regression |
| REQ-003 | Search by partial, case-insensitive quote name | Functional · Negative · Edge-case · UI |
| REQ-004 | Search by client first name, last name, email or full name, limited to the dealer's own quotes | Functional · Negative · Edge-case · Security |
| REQ-005 | Search by partial VIN | Functional · Edge-case |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| Admin portal quote and contract screens | The ticket names only the dealer list `/quotes`. The admin Permaplate list is only read, to get a contract number the dealer list does not show. |
| Generating contracts as a feature | Contracts are created only as test data for this ticket. Their own flows — and the redesigned quote check-out page (AP-2544, 2545, 2546, 2550, 2551, 2559, 2560, 2562, 2567, all in QC) — belong to those tickets. Contracts are made from each product row's **⋯ → Generate Contract** page (or its direct URL), the route confirmed on Dev; the check-out page is not used to make them. A fault seen only on `/quote/{id}/checkout` is recorded against AP-2551/AP-2567 and blocks no case. A case is BLOCKED only when the row's own contract page fails, and names AP-2518 only for a fault on `/quote/{id}/road-side-protection-create-contract`. |
| Performance of the search on large lists | No target is stated. |
| API testing | The project tests through the UI only (`api-baseline` is missing in the knowledge registry). |
| Accessibility | Not requested by the ticket; no accessibility standard is stated for the dealer portal. |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end checks of the list and the search in the dealer portal, in a real browser | QA Agent |
| Integration Testing | N/A — no API contract is exposed or described for this change. The Chubb (creditor, GAP) and AutoShield (roadside) services are used only to create test data | — |
| Regression Testing | Re-checking that what worked before still works: the tabs, the other columns and paging of `/quotes` still behave as recorded on Dev on 2026-11-02 | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Execute each acceptance criterion against a quote the case prepares itself | playwright |
| Negative | Search for a value that matches no quote; search with special characters; search with an empty box | playwright |
| Edge-case | A quote with no contract; a quote with several contracts; a product without a contract next to one with a contract; partial and different-case search values | playwright |
| Security | Search, from dealer 1380, for a client and VIN that belong only to another dealership | playwright |
| UI / Visual | Read the column headers and their order in English and French; screenshot each checked row | playwright screenshots |
| API | N/A — UI only | — |

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **playwright** (see `qa-artifacts/qa-config/tools.md`). The AI agent:
- Drives the browser step by step
- Takes screenshots as evidence
- Records PASS / FAIL / BLOCKED per step and per test case

Bugs go to the bound `tracker` provider, **jira** (CLI access). The `notify` group is
`disabled` and is not needed by this plan.

**How each kind of expected result is judged.** A step on an acceptance criterion or an
Answered question fails when the build differs from it. A *record-and-accept* step (an
Accepted question) states the value Dev showed on 2026-11-02 and fails only when the build
differs from that value in a way that is an objective fault, or where an acceptance
criterion says otherwise — the criterion wins. A *record-only* step (an Open Judgement
question) fails only on an objective fault: an error page, a lost value, or a value nobody
entered.

---

## 4. Entry Criteria

_Entry criteria are the conditions that must hold before testing can usefully start.
Starting before these are in place produces results nobody can trust._

All conditions below must be met before test execution begins:

- [ ] Application is deployed and reachable at the Dev (v2dev) URL from the `env` knowledge source, and the environment health check passes
- [ ] `AP-2494_requirements-analysis.md` exists and has been reviewed (Gate A passed, rule A3, reviewer R1 2026-11-15)
- [ ] `AP2494_TestCases_*.md` files exist (19 test cases, refreshed 2026-11-19) and Gate B has been decided by the reviewer
- [ ] The `browser` capability is `active` in `qa-artifacts/qa-config/tools.md` and its provider responds
- [ ] Dealer 1380 still has the Chubb creditor configuration it had on 2026-11-03 (account `AP0001`, PM30, PM50 and TGGAP selected) and Permaplate product "10 ans" linked — the cases read these, never change them

---

## 5. Exit Criteria

_Exit criteria are the conditions that must hold before testing is considered finished.
If any box is unticked, testing is not done._

Testing is considered complete when:

- [ ] All High-priority test cases have been executed
- [ ] Test pass rate ≥ **90%** — the registry's `story_pass_threshold`, the team's agreed bar for moving a story on
- [ ] Zero **Critical** severity bugs remain open
- [ ] **High** severity bugs ≤ 0 open — a wrong or missing contract misleads the dealer about what was sold
- [ ] `AP-2494_test-report.md` has been generated and reviewed
- [ ] Every FAIL is filed, linked to an existing bug, or dismissed in `AP-2494_bug-report.md`

---

## 6. Suspension & Resumption Criteria

_When we stop testing partway through because carrying on would waste time, and
what has to be fixed before we pick it back up._

### Suspend testing when:
- Application is inaccessible for more than **30 minutes**
- More than **30%** of test cases are blocked by a single defect — six of the 19 cases depend on contract generation, so per-product contract pages that cannot generate any contract suspend the contract half of the run
- A **Critical** severity bug is found that prevents further execution — for example `/quotes` returning an error page

### Resume testing when:
- The blocking issue is resolved and confirmed by the development team
- Environment is stable for at least **15 minutes**
- A patch has been deployed addressing the blocking defect

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Application URL** | **Dev (v2dev)** dealer and admin portals — URLs and logins from the "Dev Environment" section of the `env` knowledge source (credentials in `/.env`, never in this plan). `execution_env: Dev` in the registry |
| **Browser** | Chromium (Playwright default) |
| **OS** | Windows 11 |
| **Viewport** | 1280 x 800 |
| **Application version** | Not known — Dev exposes no build number; the ticket's Bitbucket pull request was merged on 2026-10-22, and the check-out redesign tickets reached QC on 2026-11-18 |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/` |
| **Bug tracker** | jira — bound in `qa-artifacts/qa-config/tools.md` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer and admin logins | Shared account of dealer 1380 ("Test QA staging") on Dev | Static — from the `env` source, Dev section |
| Vehicle 915 | Ford Focus 2008, VIN `1FAHP35NX8W239204`, the entry point for every new quote with a client (`/vehicle/915/details` → **Create quote**) | Static — from the `test-data` source |
| Client inboxes | `client.stage.2494NNN@yopmail.com`, a series kept for AP-2494; the next unused NNN per created client | Dynamic — recorded in the execution log |
| Quote with an extended-warranty contract | Created by AP2494_004 (warranty "Automation Test Program", then **Generate Contract**); reused by AP2494_012 | Dynamic |
| Quote with a roadside contract | Created by AP2494_005 on vehicle 915 — the AP-2518 re-test path | Dynamic |
| Quote with a creditor-insurance contract | Created by AP2494_006 (financing → Chubb quote → contract); reused by AP2494_008 (adds roadside) and AP2494_010 (adds a sale) | Dynamic |
| Quote with a GAP contract | Created by AP2494_007 (financing → GAP quote → contract) | Dynamic |
| Quote with a Permaplate contract | Created by AP2494_009 ("10 ans", option Antirouille, Financing company AutoCapital Canada) | Dynamic |
| Quote with no contract | Created by AP2494_011 | Dynamic |
| Quote with a name | Created by AP2494_013 on the vehicle-first form "Create a quote" (Quote name field — Q-010, AP-2477) | Dynamic |
| Quote with a known client | Created by AP2494_014; reused by AP2494_015, 016, 018 | Dynamic |
| An archived quote | The first row of the Archived tab on Dev (quotes 6040 and 6041 were archived on 2026-11-02) | Static — read only |
| Another dealership's Permaplate contract | A row of `/admin/permaplate-contracts` whose dealer is not dealer 1380 — e.g. PNA-0000000016 (Ken Nguyen, Test Dealer 2, Kia Forte 2017, VIN `3KPFL4A76HE021135`) | Static — read only, from the `test-data` source |

**Not to be used:** quotes 6454, 6460, 6480 and 6481 (no longer on the Dev active list,
2026-11-16), quote 6276 / contract `AVP000160` (AP-2437's), and any quote another ticket's
run recorded in `test-data`.

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. `stlc-testcase-designer` reads this
table instead of re-deriving it, and puts Static values in the Execution Context, Dynamic
values in a `[Pre-Condition]` step, and Configuration values in a change-then-restore pair._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer and admin login (dealer 1380, Dev) | Static | None applied | Named in Execution Context, resolved from `env` |
| Vehicle 915 (VIN `1FAHP35NX8W239204`) | Static | None applied | Named in Execution Context, from `test-data`; only used as the `fromVehicleId` source, never edited |
| A quote carrying a generated contract of a given type | Dynamic | Q2 — the assertion compares the cell with that contract's number, which is known only if the case made it. Also Q1: the quotes used on 2026-11-02 are gone | Created in the case's `[Pre-Condition]` steps with every field value written in; reused by named later cases with a "create it if absent" fallback |
| A quote with no contract, and a product saved without a contract | Dynamic | Q1 — it does not exist yet for this run | Created in a `[Pre-Condition]` step |
| A quote with a known client name, email or quote name (search cases) | Dynamic | Q2 — the search assertions depend on the names set at creation | Created with unique run values in a `[Pre-Condition]` step |
| An archived quote | Static | None applied — only read | First row of the Archived tab, recorded in the step |
| Another dealership's Permaplate contract | Static | None applied — only read | Picked from the admin list in the step; PNA-0000000016 is the known example |
| Dealer 1380's Chubb configuration and Permaplate product link | Static | Q5 does not apply — no case changes them | Named in Execution Context; a case finding them changed records BLOCKED |
| UI language (EN / FR) | Configuration | Q5 — the French check switches the shared account's session language | Switched with `?_locale=fr`, then restored inside the same case |

**Cost of the Dynamic items.** A plain quote takes about a minute and leaves a quote on
dealer 1380. A warranty or Permaplate contract adds two minutes and an invoice. A roadside
contract calls AutoShield's service (up to 20 s per submit). A creditor or GAP contract
calls Chubb's development API at **Get Quote** and at contract creation (several seconds
each) and leaves a durable Chubb contract. The quote-name case creates a new vehicle record
as well (the vehicle-first form always does). Nothing is cleaned up — the `cleanup` source
is missing — so every created quote, vehicle, contract and invoice is listed in the
execution log.

---

## 9. Risks and Mitigations

_Likelihood is how probable the problem is on this run; impact is how much of the
testing it would spoil._

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| The redesigned quote check-out page (AP-2551 "Generate all quote contract", AP-2567 step wizard; in QC) changes how contracts are generated, or a per-product contract page asks for different or extra fields than the cases name. Likelihood Medium because it changed four days before this run | Medium | High | Cases make contracts from the product row's ⋯ menu (or its direct URL), confirmed on Dev on 2026-11-07 and 2026-11-15, and do not depend on the check-out page. Each contract step names the values for every field the page asked for and tells the executor to fill any further required field it shows and record it. A case that adds a second product after a contract exists does so **after** generation, so a "generate all" action cannot finalize it by accident |
| AP-2518 not fixed on vehicle 915's VIN, which already carries roadside contracts 2697 and 2698 (the 2026-11-07 success was on a new Toyota Corolla). Medium, because the fix was confirmed on other VINs only | Medium | Medium | AP2494_005 follows the bug's own path on vehicle 915; a failure there is the bug re-test result and blocks AP2494_008 by name |
| Chubb's development API refuses Get Quote or contract creation | Low | Medium | AP2494_006–008 and 010 record BLOCKED with the full banner text, not FAIL. Creditor and GAP contracts were created on Dev on 2026-11-03 |
| AP-2517 (sale number missing from the column) is still in Backlog | High | Medium | AP2494_010 is expected to fail again; it stays linked to AP-2517 rather than filing a new bug |
| A vehicle with the same VIN as vehicle 915 exists several times on Dev (915, 863, 1067, 1146, 1147 and every quote-name vehicle) | High | Low | The VIN cases judge the VIN shown in each row, not the vehicle id |
| Shared dealer account left in French after the language check | Medium | Low | AP2494_003 restores the language in the same case |
| playwright unreachable | Low | High | Run the preflight before starting; reconnect if needed |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-01 | Analysis | Requirements analysis | stlc-requirements-analyst |
| 2026-11-15 | Analysis | Analysis re-run (knowledge lookup on every open question) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan refresh (this version) | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case refresh and peer review | stlc-testcase-designer, stlc-testcase-reviewer |
| QA batch Wave 2 | Execution | Manual test execution on Dev via playwright | stlc-manual-executor |
| After execution | Reporting | Bug reporting and ticket creation | stlc-bug-reporter |
| After execution | Reporting | Test report generation | stlc-test-reporter |
| After execution | Closure | Tracker ticket update (story comment; AP-2518 re-test outcome) | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Execute the STLC skills, generate all artifacts |
| QA Lead / Human reviewer | Review artifacts (gate_mode reviewer: the independent qa-reviewer decides the gates) |
| Developer | Fix defects (AP-2517); confirm fixes before re-test |
| Product Owner (Nicolas-Eric Tain) | Answer the open questions Q-006 and Q-015; confirm the Accepted answers if they are wrong; approve exit criteria |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [ ] Scope agreed with development team
- [ ] Environment confirmed available and stable
- [ ] Entry criteria verified before execution
- [ ] Exit criteria thresholds agreed (pass rate ≥ 90%)
- [ ] Risk mitigations acknowledged by team
