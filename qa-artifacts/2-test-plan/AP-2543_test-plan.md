# Test Plan

**Plan ID:** TP-20261119-001
**Project:** Avantage Plus v2 — Dealer portal, voiding a quote's Roadside protection (AutoShield) contract (Jira AP-2543)
**Version:** 1.0
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2543_requirements-analysis.md (Gate A approved by the independent qa-reviewer, R1 round 1, rule A2 — Q-001 posted on AP-2543 on 2026-11-19, comment 19595)
**Total requirements:** 6 (REQ-001 to REQ-006)

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify that the acceptance criteria of REQ-001 to REQ-004 are met on Dev: the Roadside protection contract number on the quote page is a link to the contract's own page, that page has the title "Roadside protection contract" and shows the contract's current AutoShield status, "Cancel" is offered while that status starts with `OPEN_`, and "Cancel" opens a confirmation modal that has a "Submit" button.
2. Confirm that a contract is never voided by any path other than "Submit" — closing the modal by its close control, by the Escape key or by a click beside it must leave the contract open, with the same status and with "Cancel" still offered.
3. Keep the void itself (REQ-005), its effect on the quote page (REQ-006) and "Cancel is unavailable after a void" (REQ-003 item 2) designed and ready, but not executed, until Q-001 confirms that Dev calls the AutoShield **test** server. Pressing "Submit" changes the contract inside AutoShield's own system; if Dev called production, a test would cancel real coverage at an outside company.
4. Record, without judging, every point the ticket leaves open: the page layout beyond its title (Q-002), what a non-`OPEN_` status shows (Q-003, Q-004), the modal's content (Q-005), and what a wrong contract address answers.
5. Detect defects before the feature reaches production — above all a "Cancel" offered on a contract that is not open, or a contract that changes state without "Submit", because either would let a dealer void coverage a customer still needs.

---

## 2. Scope

### 2.1 In Scope

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | The Roadside row's "Contract #N" is a link, styled like the extended-warranty contract number in image A1, to `/quote/{quoteId}/auto-shield-contract/{contractId}` | Functional · UI · Regression |
| REQ-002 | The contract page has the title "Roadside protection contract" and shows the status read from AutoShield; a wrong contract address is handled without an error page | Functional · UI · Negative |
| REQ-003 | "Cancel" is offered while the status starts with `OPEN_`; not offered for any other status (Q-004 data) and after a void (BLOCKED by Q-001) | Functional · Negative · Edge-case |
| REQ-004 | "Cancel" opens a confirmation modal with "Submit"; leaving the modal any other way changes nothing | Functional · UI · Negative |
| REQ-005 | "Submit" voids the contract, shows a success message, the cancellation info, a red badge saying the contract is voided, and removes "Cancel" — **BLOCKED by Q-001** | Functional · Negative · Edge-case · Regression |
| REQ-006 | The quote page marks the voided Roadside contract as cancelled, the same way as a cancelled extended warranty — **BLOCKED by Q-001** | Functional · UI · Regression |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| Reading `cancelled_at` and `cancelled_by_id` in the `roadside_protection_program` table | QA has no database access on Dev (Q-008). Once Q-001 is answered, the save is proved through the cancellation info on the contract page after a reload; a field that no screen shows is recorded as "not observable". |
| The server-to-server calls to AutoShield (`GET …/Contract/{id}`, the void call) | A browser test cannot see them. They are judged by their visible effect: the Status Code on the page and whether "Cancel" is offered. Which void call is correct (Q-011) changes no result. |
| Refunding a paid contract | That is AP-2537 (Backlog), from which this ticket was cloned. |
| The content of the Roadside contract PDF | It belongs to AP-2225 and AP-2505. |
| Opening another dealer's contract page | No quote id of another dealership with a Roadside contract is known on Dev. The wrong-address check uses this dealer's own quotes instead. |
| Contracts 2697, 2698, 2782, 2793 and 2794 | They were made by other tickets (AP-2225, AP-2505, AP-2518). No case opens their "Cancel" action, and none is ever voided. |
| Performance, accessibility and French wording | The ticket names none of them; the cases run in English (`?_locale=en`). |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end dealer flow in the browser: build a quote, add a Roadside product, generate its AutoShield contract, open the contract page, open and close the void modal | QA Agent |
| Integration Testing | Not run as a separate level. The AutoShield status read is judged only through the status the page shows; the void call is blocked by Q-001 | QA Agent |
| Regression Testing | Re-checking what already worked next to the change: the "Contract #N" link that Dev already showed on 2026-11-07 (AP-2505), and the dealer contract list `/road-side-protection-contracts` (AP-2431) after a void (record only, Q-012) | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Execute each acceptance criterion step by step on a contract the case generated itself | playwright (browser MCP) |
| Negative | Leave the modal without "Submit"; open the contract page under a quote it does not belong to and with a contract id that does not exist; look for a contract whose status does not start with `OPEN_` | playwright |
| Edge-case | A second tab that still shows "Cancel" after the contract was voided in the first tab (BLOCKED by Q-001) | playwright |
| UI / Visual | Compare the contract-number style with image A1, the page title with AC 2, and (once unblocked) the cancelled marker with image A4; screenshots as evidence | playwright screenshots |
| API | Not used — this project tests through the UI only. Network lines (method, URL, status only) are saved as evidence when a page fails | playwright network log |

**How the open questions shape the cases** (analysis Open Questions table):

- **Blocking, Open (Q-001)** — every step from "Submit" onward is BLOCKED at design time, with its steps written so it can run as soon as Q-001 is answered: all of REQ-005, all of REQ-006, and REQ-003 item 2 ("Cancel unavailable after a void", R1 finding F-2). No case presses "Submit" while Q-001 is open, and the BLOCKED cases do not run their set-up steps either, so no contract is generated that nobody will use.
- **Accepted (Q-003, Q-005, Q-006, Q-007, Q-009, Q-012)** — *record-and-accept*: the step records what the build shows and accepts it. It fails only on an objective fault, or where the AC text says otherwise. For the badge (Q-007) the AC wording decides: the badge must be red and must show that the contract is **voided**; the exact label is recorded, and a label such as "Cancelled" is accepted only as the recorded actual result under Q-007, not as AC wording (R1 finding F-3).
- **Open, Judgement (Q-002, Q-004, Q-008, Q-010)** — *record-only*: the step fails only on an objective fault (an error page or HTTP 5xx, a lost value, a value shown that differs from what was entered) and otherwise records the outcome for the question. Q-004 is test data: when no non-`OPEN_` contract exists on Dev, the case is BLOCKED "test data not on Dev".
- **Open, Info (Q-011, Q-013)** — no effect; the link style is judged against image A1.

**What "voided" may look like.** The API guide names the status `CANCELED_VOID` ("Contract has been cancelled and voided"). Once Q-001 is answered, the void is judged by the Status Code the page shows after a reload, because the void call itself is invisible to the browser.

**Known defects.** None open on this flow. AP-2518 (roadside Generate Contract HTTP 500) passed its re-test on 2026-11-19, so contracts can be generated on Dev again.

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **playwright** (`mcp__playwright__*`, see `qa-artifacts/qa-config/tools.md`). The AI agent:
- Drives the browser step by step
- Takes screenshots as evidence
- Records PASS / FAIL / BLOCKED per step and per test case

Execution runs in Wave 2 of the QA batch, one ticket at a time, because the browser and the dealer account are shared.

---

## 4. Entry Criteria

_What has to be ready before testing can usefully start. Starting before these are
in place produces results nobody can trust._

All conditions below must be met before test execution begins:

- [ ] Dev (v2dev) is deployed and the Dealer portal answers at the URL in the `env` source's "Dev Environment" section — the environment check (agent-coordination c2) passes.
- [ ] `qa-artifacts/1-requirements-analysis/AP-2543_requirements-analysis.md` exists and Gate A was approved (done — R1 round 1, rule A2; Q-001 posted on AP-2543).
- [ ] `AP2543_TestCases_*.md` exist with at least 8 test cases, and Gate B was decided by the independent reviewer (R2).
- [ ] Test data is available: vehicle 915 on Dev offers AutoShield roadside tiers for Ford / Focus / 2008 (it did on 2026-11-19, AP-2518), and a fresh client inbox `client.stage.2543NNN.{HHMMSS}@yopmail.com` is used per case.
- [ ] The `browser` capability is `active` in `qa-artifacts/qa-config/tools.md` and its provider responds.
- [ ] **For the void cases only:** Q-001 is answered on AP-2543 with a statement that Dev calls the AutoShield test server. Until then those cases stay BLOCKED and the others run without them.

---

## 5. Exit Criteria

_What has to be true before we can say testing is finished and the release is safe
to consider. If any box is unticked, testing is not done._

Testing is considered complete when:

- [ ] All High-priority test cases have been executed (PASS, FAIL, or BLOCKED with a named reason).
- [ ] Test pass rate ≥ **90%** — the registry's `story_pass_threshold`. BLOCKED counts as not passed, so while Q-001 is open this ticket cannot reach the threshold. That is deliberate: the void is the purpose of the story and it has not been proven.
- [ ] Zero **Critical** severity bugs remain open.
- [ ] **High** severity bugs: 0 open from this run — a High bug here would mean "Cancel" is offered on the wrong contracts, or a contract changes state without "Submit".
- [ ] `qa-artifacts/5-testing-report/AP-2543_test-report.md` has been generated and reviewed (R3/R4).
- [ ] Every FAIL is filed, linked to an existing bug, or dismissed at Gate C, and listed in `qa-artifacts/5-testing-report/AP-2543_bug-report.md`.
- [ ] No Blocking question is still Open — Gate D does not move the story to "Ready for release" while Q-001 is unanswered.

---

## 6. Suspension & Resumption Criteria

_When we stop testing partway through because carrying on would waste time, and
what has to be fixed before we pick it back up._

### Suspend testing when:
- Dev is inaccessible for more than **30 minutes**.
- More than **30%** of test cases are blocked by a single defect — for example, if "Generate Contract" fails again (as in AP-2518), no case can make its own contract.
- A **Critical** severity bug is found that prevents further execution.
- **Immediately**, if any page or message shows that a contract changed status without "Submit", or that Dev is talking to the AutoShield production server — stop and report before touching another contract.

### Resume testing when:
- The blocking issue is resolved and confirmed by the dev team.
- The environment is stable for at least **15 minutes**.
- A patch has been deployed addressing the blocking defect.
- For the void cases: Q-001 is answered in a comment on AP-2543 (re-run with `AP-2543 --from analyze`).

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Application URL** | Dev (v2dev) Dealer portal — the URL in the `env` source's "Dev Environment" section (`execution_env: Dev` in `tools.md`) |
| **Browser** | Chromium (Playwright default) |
| **OS** | Windows 11 (the QA workstation) |
| **Application version** | Not known — Dev shows no build number. AP-2543 moved to QC on 2026-11-18; Dev already showed "Contract #N" as a link to the contract page on 2026-11-07 |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/` |
| **Bug tracker** | jira — bound in `qa-artifacts/qa-config/tools.md` (CLI access) |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer account (dealer 1380) | The shared dealer login of the `env` source's "Dev Environment" section | Static — read at run time from `env`, never written into a file |
| Vehicle 915 | Ford Focus 2008, VIN `1FAHP35NX8W239204`, on Dev — the starting point of "Create quote". Its VIN already holds contracts 2697, 2698 and 2793; Dev still allows a new contract on it (AP-2518, 2026-11-19) | Static — `test-data`; never edited |
| A quote with an open Roadside contract | One per case: client, vehicle step, Roadside product (Ford / Focus / 2008, first tier, Policy Sale price 250), then "Generate Contract" with Stock number, In service date `2008-06-01` and a dashed Home phone | Dynamic — created in the case's `[Pre-Condition]` steps |
| A quote with a Roadside product but no contract | For the wrong-address check | Dynamic — created in the case |
| A Roadside contract whose status does not start with `OPEN_` | For "Cancel is not offered" (Q-004) | Static, read-only — searched on `/road-side-protection-contracts` by opening each contract's page without pressing anything. If none exists, the case is BLOCKED "test data not on Dev" |

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. `stlc-testcase-designer` reads this
table instead of re-deriving it, and puts Static values in the Execution Context, Dynamic
values in a `[Pre-Condition]` step, and Configuration values in a change-then-restore pair._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login (dealer 1380) | Static | None applied | Named in the Execution Context, resolved from `env` at run time |
| Vehicle 915 | Static | None applied — reused unchanged | Named in the Execution Context |
| Client and quote | Dynamic | Q1 — it does not exist yet | Created in a `[Pre-Condition]` step with its field values |
| Roadside product on the quote | Dynamic | Q1 — it does not exist yet | Created in a `[Pre-Condition]` step (Make, Model, Year, tier, Policy Sale price written in) |
| Roadside (AutoShield) contract | Dynamic | Q3 — a void consumes it; also Q2, because "Cancel" depends on its status at creation (`OPEN_SUBMITTED`) | Generated in each case's own `[Pre-Condition]` step; never reused across cases |
| Client inbox `client.stage.2543NNN.{HHMMSS}@yopmail.com` | Dynamic | Q4 — one per case | NNN = the case number (`2543001` …); reserved for AP-2543; no mail is expected |
| A non-`OPEN_` Roadside contract | Static, read-only | None applied — it is only read; the case never presses "Cancel" on it | Searched in the case; BLOCKED "test data not on Dev" when none exists (Q-004) |
| Contracts of other tickets (2697, 2698, 2782, 2793, 2794) | Static, read-only — **never voided** | — | Listed in the Execution Context as forbidden for any "Cancel" or "Submit" |

**Cost of the dynamic data.** Each case takes about three to four minutes to build its
quote and generate its contract on Dev (the Generate Contract submit alone took 20–30 s).
Generating a contract **calls AutoShield** and creates a contract there too — the same
outside system Q-001 is about. Other tickets have done this on Dev since 2026-11-07
(contracts 2782, 2793, 2794) and the reviewer's design note allows it, but it is why no
case generates a contract it will not use: the BLOCKED void cases do not run their set-up
steps. Each executed case leaves behind one client, one quote and one open AutoShield
contract (no invoice is raised for a Roadside contract — AP-2505, 2026-11-07). The
`cleanup` source is missing, so nothing is removed; every id is recorded in the execution
log. A contract is never reused across cases because a voided contract cannot be voided
again, and a reused contract would hide which case changed it.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| Dev calls the AutoShield production server, so a void would cancel real coverage (Q-001) | Not known | High | Likelihood is not known because nothing on record says which server Dev uses. No "Submit" is pressed on Dev until Q-001 is answered; every void step is BLOCKED at design time. Q-001 was posted on AP-2543 on 2026-11-19 with @Minh Lưu. |
| "Submit" is pressed by mistake while closing the modal | Low | High | The modal cases name the exact control to use (close control, Escape, a click beside the modal) and forbid "Submit" in bold; the executor screenshots the modal before each close. A wrong void cannot be undone from the dealer portal. |
| Another ticket's contract is voided | Low | High | Every case acts only on the contract it generated, identified by its own quote id; 2697, 2698, 2782, 2793 and 2794 are listed as forbidden. The non-`OPEN_` search only reads pages. |
| A non-`OPEN_` contract cannot be found on Dev (Q-004) | High | Medium | Likelihood is High because every contract generated on Dev so far started as `OPEN_SUBMITTED` and AutoShield, not the portal, sets payment status. The case is BLOCKED "test data not on Dev", not FAIL; the residual risk (a paid contract offered "Cancel") is stated in the test report. |
| The page layout differs from image A2, which shows the Esthetic page (Q-002) | High | Low | Only the title and the "Cancel" rule are asserted; the rest of the layout is recorded. |
| The behaviour pre-dates the ticket (the link existed on 2026-11-07; AP-2237 specified a cancel in 2025) | Medium | Low | Cases judge behaviour only; the history is noted in the report. |
| Generate Contract fails again on Dev (AP-2518 symptom) | Low | High | Likelihood is Low because the AP-2518 re-test passed on 2026-11-19. If it returns, every case is BLOCKED naming the new bug, and execution is suspended. |
| Unstable test environment | Medium | High | Run the environment check before execution. |
| playwright (browser MCP) unreachable | Low | High | Run the preflight before starting; reconnect if needed. |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements analysis (done, Gate A approved, Q-001 posted) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan design | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case design and peer review | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 of the batch | Execution | Manual test execution via playwright on Dev (void cases stay BLOCKED until Q-001 is answered) | stlc-manual-executor |
| Wave 2 of the batch | Reporting | Bug reporting + ticket creation | stlc-bug-reporter |
| Wave 2 of the batch | Reporting | Test report generation | stlc-test-reporter |
| Wave 2 of the batch | Closure | Tracker ticket update | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Execute the STLC skills and generate all artifacts |
| QA Lead / Human reviewer | Here the independent qa-reviewer subagent approves each gate (`gate_mode: reviewer`) |
| Developer (Minh Lưu) | Answer Q-001 (which AutoShield server Dev calls); fix defects; confirm fixes before re-test |
| Product Owner (Nicolas-Eric Tain) | Answer the Judgement questions (Q-002, Q-010) and confirm the layout |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [ ] Scope agreed with development team
- [ ] Environment confirmed available and stable
- [ ] Entry criteria verified before execution
- [x] Exit criteria thresholds agreed (pass rate ≥ 90%, the registry's `story_pass_threshold`)
- [ ] Risk mitigations acknowledged by team
