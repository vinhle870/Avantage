# Test Plan

**Plan ID:** TP-20261119-001
**Project:** Avantage Plus v2 — Dealer portal, cancelling a quote's Esthetic protection contract (Jira AP-2535)
**Version:** 1.0
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2535_requirements-analysis.md (Gate A approved by the independent qa-reviewer, R1 round 1, rule A3)
**Total requirements:** 5 (REQ-001 to REQ-005)

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify that the acceptance criteria of REQ-001 to REQ-005 are met on Dev: the Esthetic protection contract number on the quote page links to the contract's own page, that page shows the agreed view, "Cancel" asks for a reason from the extended-warranty list, "Save" cancels the contract with a success message, and the quote page then marks the contract as cancelled.
2. Confirm that a contract is not cancelled by any path other than choosing a reason and clicking "Save" — closing the modal, an address typed by hand, or a second "Cancel" on a page that was already open in another tab.
3. Record, without judging, every point the ticket leaves open: what happens to a *paid* contract (Q-001), what the contract's invoice looks like after a cancel (Q-007), which saved fields are visible anywhere (Q-005), and what the PDF and "Quote" buttons open (Q-008).
4. Detect defects before the feature reaches production — above all a cancellation that is not saved, or one that is saved without being shown, because a dealer would then treat a cancelled contract as active, or the reverse.
5. Check that nothing already working broke: a product row with no contract keeps its "⋯" menu (AP-2493), and the extended-warranty reasons are the five of AP-1875, not the admin-only four of AP-2312.

---

## 2. Scope

### 2.1 In Scope

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | The Esthetic protection row's contract number is a link to `/quote/{quoteId}/permaplate-contract` | Functional · UI · Regression |
| REQ-002 | The contract page shows heading, "Cancel", "Details" tab, "Quote", "Open PDF in new tab" and the embedded PDF | Functional · UI · Negative |
| REQ-003 | "Cancel" opens the "Cancel contract" modal with the extended-warranty reasons | Functional · Negative · Edge-case · UI |
| REQ-004 | "Save" records the cancellation and shows a success message | Functional · Negative · Edge-case · Regression |
| REQ-005 | The quote page shows the Esthetic protection contract as "Cancelled" | Functional · UI · Regression |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| Reading `cancelled_at`, `cancel_reason` and `cancelled_by_id` in the `permaplate_contract` table | QA has no database access on Dev (Q-005). The save is proved through the screens instead, and each field that no screen shows is recorded as "not observable". |
| The content of the Esthetic protection contract PDF | It belongs to AP-2428 and AP-2506. On Dev the PDF answers HTTP 500 (AP-2512), so the PDF steps here can only be BLOCKED by that bug. |
| Opening another dealer's contract page | No quote id of another dealership is known on Dev — the admin Esthetic protection contract pages show no quote id (`domain`, quote-creation.md, AP-2496 s4). The wrong-address check uses this dealer's own quote that has no contract instead. |
| The admin-only cancellation reasons (Duplicate, Maximum claims reached, Vehicle resold, Contract reimbursed) | AP-2312 says they "are only visible on the admin site"; the dealer modal is only checked for their absence. |
| The extended-warranty notification email of AP-1755 | It goes to a business mailbox QA cannot read, and the AC does not list it (Q-007). Its absence or presence is not observable. |
| Cancelling from the Admin portal | The ticket is about the dealer; the admin side is used only to read a contract or to record a payment for the paid case. |
| Performance, accessibility and French wording | The ticket names none of them; the cases run in English (`?_locale=en`). |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end dealer flow in the browser: build a quote, generate the Esthetic protection contract, open it, cancel it, check the quote page | QA Agent |
| Integration Testing | Not run as a separate level. The link between the cancel and the contract's invoice is only *recorded* (Q-007) through the dealer invoice list | QA Agent |
| Regression Testing | Re-checking features next to the change that already worked — here, the "⋯" menu on a product row with no contract (AP-2493) and the AP-1875 reason list | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Execute each acceptance criterion step by step on a contract the case made itself | playwright (browser MCP) |
| Negative | Leave the modal without saving; open the contract page address for a quote with no contract; try a second cancel from a stale tab | playwright |
| Edge-case | A page that was already open when the contract was cancelled elsewhere; the modal's default and required reason (Q-003) | playwright |
| UI / Visual | Compare the contract-number style with image A1, the page with image A4, the modal with image A2 and the "Cancelled" marker with image A3; screenshots as evidence | playwright screenshots |
| API | Not used — this project tests through the UI only. Network lines (method, URL, status) are saved only as evidence when a page fails | playwright network log |

**How the open questions shape the cases** (analysis Open Questions table):

- **Answered (Q-002)** — the five AP-1875 reasons are asserted like an acceptance criterion.
- **Accepted (Q-003, Q-004, Q-006, Q-010)** — *record-and-accept*: the step records what the build shows (required reason, flash text, the page after a cancel, the row after a cancel) and accepts it. It fails only on an objective fault or where the AC text says otherwise.
- **Open, Judgement (Q-001, Q-005, Q-007, Q-008, Q-011)** — *record-only*: the step fails only on an objective fault (an error page or HTTP 5xx, a lost value, a value different from what was entered) and otherwise records the outcome for the question.
- **Open, Info (Q-009)** — no effect; the style is judged against image A1.

**Known defect.** AP-2512 (High, Backlog): the Esthetic protection contract PDF answers HTTP 500 on Dev. A step that opens that PDF — the embedded viewer or "Open PDF in new tab" — is marked BLOCKED naming AP-2512 when it still answers 500. It is never a FAIL of this ticket.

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
- [ ] `qa-artifacts/1-requirements-analysis/AP-2535_requirements-analysis.md` exists and Gate A was approved (done — R1 round 1, rule A3).
- [ ] `AP2535_TestCases_*.md` exist with at least 8 test cases, and Gate B was decided by the independent reviewer (R2).
- [ ] Dealer 1380 still has an Esthetic protection product linked (product 3 "10 ans" on 2026-11-15); without it no contract can be made and every case is BLOCKED.
- [ ] Test data is available: vehicle 915 on Dev, a fresh client inbox `client.stage.2535NNN@yopmail.com` per case, and the financing company "AutoCapital Canada" offered on the contract form.
- [ ] The `browser` capability is `active` in `qa-artifacts/qa-config/tools.md` and its provider responds.

---

## 5. Exit Criteria

_What has to be true before we can say testing is finished and the release is safe
to consider. If any box is unticked, testing is not done._

Testing is considered complete when:

- [ ] All High-priority test cases have been executed (PASS, FAIL, or BLOCKED with a named reason).
- [ ] Test pass rate ≥ **90%** — the registry's `story_pass_threshold`. BLOCKED counts as not passed, so the PDF steps blocked by AP-2512 and a paid case blocked for lack of data both lower the rate; that is deliberate, because those behaviours were not proven.
- [ ] Zero **Critical** severity bugs remain open.
- [ ] **High** severity bugs: 0 open from this run — a High bug in the cancel flow would mean contracts are cancelled wrongly or not at all.
- [ ] `qa-artifacts/5-testing-report/AP-2535_test-report.md` has been generated and reviewed (R3/R4).
- [ ] Every FAIL is filed, linked to an existing bug, or dismissed at Gate C, and listed in `qa-artifacts/5-testing-report/AP-2535_bug-report.md`.

---

## 6. Suspension & Resumption Criteria

_When we stop testing partway through because carrying on would waste time, and
what has to be fixed before we pick it back up._

### Suspend testing when:
- Dev is inaccessible for more than **30 minutes**.
- More than **30%** of test cases are blocked by a single defect — for example, if the contract number never becomes a link, every case that reaches the contract page through it is blocked.
- A **Critical** severity bug is found that prevents further execution, such as "Generate Contract" failing so no Esthetic protection contract can be made.

### Resume testing when:
- The blocking issue is resolved and confirmed by the dev team.
- The environment is stable for at least **15 minutes**.
- A patch has been deployed addressing the blocking defect.

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Application URL** | Dev (v2dev) Dealer portal and Admin portal — the URLs in the `env` source's "Dev Environment" section (`execution_env: Dev` in `tools.md`) |
| **Browser** | Chromium (Playwright default) |
| **OS** | Windows 11 (the QA workstation) |
| **Application version** | Not known — Dev shows no build number. The AP-2535 pull request is merged (2026-11-04) and Dev showed the contract-number link on 2026-11-08 |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/` |
| **Bug tracker** | jira — bound in `qa-artifacts/qa-config/tools.md` (CLI access) |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer account (dealer 1380) | The shared dealer login of the `env` source's "Dev Environment" section; the same account opens the Admin portal | Static — read at run time from `env`, never written into a file |
| Vehicle 915 | Ford Focus 2008, VIN `1FAHP35NX8W239204`, on Dev — the starting point of "Create quote" | Static — `test-data`; never edited |
| A quote with an Esthetic protection contract | One per case: client, vehicle step, Esthetic protection product, then "Generate Contract" with Financing company "AutoCapital Canada" | Dynamic — created in the case's `[Pre-Condition]` steps |
| The contract's invoice | Raised automatically when the contract is generated ("Invoice #N ($…) is created") | Dynamic — read on `/invoice`; its status is recorded before the cancel to confirm it is unpaid |
| A paid Esthetic protection contract | Only for the paid case (Q-001) | Dynamic — the case pays its own invoice from the Admin invoice page ("Add payment"); if no full payment can be recorded on Dev, the case is BLOCKED "test data not on Dev" (Q-011) |
| A quote with an Esthetic protection product but no contract | For the wrong-address check | Dynamic — created in the case |

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. `stlc-testcase-designer` reads this
table instead of re-deriving it, and puts Static values in the Execution Context, Dynamic
values in a `[Pre-Condition]` step, and Configuration values in a change-then-restore pair._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login (dealer 1380) | Static | None applied | Named in the Execution Context, resolved from `env` at run time |
| Vehicle 915 | Static | None applied — reused unchanged | Named in the Execution Context |
| Dealer 1380's Esthetic protection product link (product 3 "10 ans") | Static | None applied — no case changes it | Named in the Execution Context; if it is missing, the case is BLOCKED (dealer configuration), never changed by these cases |
| Client and quote | Dynamic | Q1 — it does not exist yet | Created in a `[Pre-Condition]` step with its field values |
| Esthetic protection contract | Dynamic | Q3 — a cancel consumes it; also Q2, because the paid rule (Q-001) depends on its invoice state at creation | Created in each case's own `[Pre-Condition]` step; never reused across cases |
| The contract's invoice state (unpaid / paid) | Dynamic | Q2 — the case's expected result depends on it | Read in the `[Pre-Condition]` step; paid only by the paid case |
| Client inbox `client.stage.2535NNN@yopmail.com` | Dynamic | Q4 — one per case | NNN = the case number (`2535001` …); reserved for AP-2535; no mail is expected |
| Contracts of other tickets (PNA-0000000007, -16, -17 to -22, -28) | Static, read-only — **never used** | — | Listed in the Execution Context as forbidden; no case opens their cancel action |

**Cost of the dynamic data.** Each case takes about three to four minutes to build its
quote and contract on Dev, calls no third party, and leaves behind one client, one quote,
one Esthetic protection contract and one invoice (plus a recorded payment for the paid
case). The `cleanup` source is missing, so nothing is removed; every id is recorded in the
execution log. A contract is never reused across cases because a cancelled contract
cannot be cancelled again, and a reused contract would hide which case cancelled it.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| Unstable test environment | Medium | High | Run the environment check before execution. Dev has had HTTP 500 pages on several PDF routes, which is why the likelihood is Medium. |
| The contract PDF answers HTTP 500 on Dev (AP-2512, High, Backlog) | High | Medium | Likelihood is High because it failed on every contract tried up to 2026-11-15. Mark the PDF steps BLOCKED naming AP-2512; the impact is Medium because the cancel flow itself does not need the PDF. |
| "Paid" is undefined and the paid rule is only in a comment (Q-001) | High | Medium | The paid case is record-only. The story comment at s7 asks Q-001 and cites AP-1875's extended-warranty GIVEN "warranty is ❬ payment pending ❭ status" as context (R1 finding F-1). |
| A paid contract cannot be produced on Dev (Q-011) | Medium | Medium | The paid case tries the Admin invoice "Add payment" on its own invoice; if that cannot record a full payment, the case is BLOCKED "test data not on Dev", not FAIL. |
| The saved fields cannot be read without database access (Q-005) | High | Medium | Prove the save through the contract page after reload, the quote page marker and any "cancelled by / reason" text; record each field that is not visible. A save that drops `cancelled_by_id` could go unseen — that residual risk is stated in the test report. |
| Ambiguous side effects of "the same process as an Extended warranty" (Q-007) | Medium | Medium | Record the invoice state before and after a cancel; do not judge it. |
| Another ticket's contract is cancelled by mistake | Low | High | Every case cancels only the contract it made, identified by its own quote id; PNA-0000000007, -16, -17 to -22 and -28 are listed as forbidden. A wrong cancel cannot be undone on Dev. |
| Dealer 1380 loses its Esthetic protection product link (another ticket unlinks it) | Low | High | Check the product radio in each case's pre-condition; if none is offered, the case is BLOCKED as dealer configuration. |
| The Permaplate contract form changed again (redesigned 2026-11-07 and 2026-11-15) | Medium | Low | The pre-condition names the fields that matter (Financing company "AutoCapital Canada", "Generate Contract") and records any other required field it meets. |
| playwright (browser MCP) unreachable | Low | High | Run the preflight before starting; reconnect if needed. |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements analysis (done, Gate A approved) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan design | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case design and peer review | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 of the batch | Execution | Manual test execution via playwright on Dev | stlc-manual-executor |
| Wave 2 of the batch | Reporting | Bug reporting + ticket creation | stlc-bug-reporter |
| Wave 2 of the batch | Reporting | Test report generation | stlc-test-reporter |
| Wave 2 of the batch | Closure | Tracker ticket update | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Execute the STLC skills and generate all artifacts |
| QA Lead / Human reviewer | Here the independent qa-reviewer subagent approves each gate (`gate_mode: reviewer`) |
| Developer (Minh Lưu) | Fix defects; confirm fixes before re-test |
| Product Owner (Nicolas-Eric Tain) | Answer the open questions — above all Q-001 (the paid rule) and Q-007 (side effects) |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [ ] Scope agreed with development team
- [ ] Environment confirmed available and stable
- [ ] Entry criteria verified before execution
- [x] Exit criteria thresholds agreed (pass rate ≥ 90%, the registry's `story_pass_threshold`)
- [ ] Risk mitigations acknowledged by team
