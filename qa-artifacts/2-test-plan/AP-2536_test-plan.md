# Test Plan

**Plan ID:** TP-20261119-002
**Project:** Avantage Plus v2 — Dealer portal, cancelling a quote's Chubb protection (GAP insurance and creditor insurance contracts) (Jira AP-2536)
**Version:** 1.0
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2536_requirements-analysis.md (Gate A decided by the independent qa-reviewer, R1 round 2, rule A2 — Q-001, Q-006 and Q-007 posted on AP-2536 in comment 19593 on 2026-11-19)
**Total requirements:** 5 (REQ-001 to REQ-005)

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify that the acceptance criteria of REQ-001 to REQ-005 are met on Dev: the GAP and creditor contract numbers on the quote page link to the contract's own page `/quote/{quoteId}/{type}/insurance`, that page offers "Cancel", "Cancel" asks for a reason from the extended-warranty list, "Save" records the cancellation with a success message, and the quote page then shows the contract as cancelled.
2. Confirm that a Chubb contract is not cancelled by any path other than choosing a reason and clicking "Save" — closing the modal (the pop-up window over the page) or typing the page address for a quote that has no contract.
3. Keep every check that depends on a Blocking question BLOCKED until it is answered: the detail page's expected layout and the cancelled display (Q-001), the email recipient and content (Q-006), and every Save, because saving would email a real outside mailbox from Dev (Q-007).
4. Record, without judging, the points the ticket leaves to the build (the Accepted questions): the `{type}` value in the address (Q-002), Save without a reason (Q-004), the Cancel button after a cancellation (Q-005), the success message text (Q-008), where the reason, user and date are shown (Q-009), unknown addresses (Q-011), and the effect on the other Chubb contract of the same quote (Q-013).
5. Check that nothing already working broke (a regression check): a GAP or creditor row with no contract keeps its "⋯" menu, and each row with a contract keeps its download icon (AP-2504).

---

## 2. Scope

### 2.1 In Scope

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | The GAP and creditor contract numbers on the quote page link to `/quote/{quoteId}/{type}/insurance`, styled like the extended-warranty number in the AC 1 image | Functional · UI · Regression |
| REQ-002 | The Chubb contract detail page (heading, "Cancel", tabs, buttons, embedded PDF) and its behaviour for an address with no contract or an unknown quote id | Functional · UI · Negative |
| REQ-003 | "Cancel" opens the "Cancel contract" modal with the five AP-1875 reasons; closing it leaves the contract active | Functional · Negative · Edge-case · UI |
| REQ-004 | "Save" records the cancellation, emails the cancellation request and shows a success message | Functional · Negative · Edge-case · Regression |
| REQ-005 | The quote page shows a cancelled GAP or creditor contract as cancelled | Functional · UI · Regression |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| Reading `cancelled_at`, `cancel_reason` and `cancelled_by_id` in `quote_financing_insurance_gap` and `quote_financing_insurance_chubb` | QA has no database access on Dev (`api-baseline` is missing in the knowledge registry). The save is proved through the screens instead, and each field no screen shows is recorded as "not observable" (Q-009). |
| The content of the GAP and creditor contract PDFs | They belong to AP-2504 and the Chubb tickets. On Dev both PDFs answer HTTP 500 (AP-2539), so a PDF step here can only be BLOCKED by that bug. |
| Opening another dealer's Chubb contract page | No quote id of another dealership is known on Dev (`test-data`, AP-2496 fact). The wrong-address check uses an unknown quote id and this run's own quote without a contract instead. |
| Any notification to Chubb other than the email (an API call) | Ken Nguyen's comment of 2026-11-12 says there is no Chubb cancel endpoint, and nothing on Chubb's side is visible to QA (Q-010, Info). |
| Reading the cancellation email in the recipient's mailbox | Every candidate recipient is a real, non-test business mailbox QA cannot read and must not write to (Q-006, Q-007). The email checks stay BLOCKED until Q-007 names a safe test inbox. |
| Cancelling from the Admin portal | The ticket is about the dealer. |
| Whether a cancelled contract leaves "Download all documents" or the Subtotal | Q-012 is Info only; "Download all documents" answers HTTP 500 on Dev (AP-2496 run). The test records the Subtotal only where a case already looks at it. |
| Performance, accessibility and French wording | The ticket names none of them; the cases run in English (`?_locale=en`). |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end dealer flow in the browser: build a quote with a financing, add the GAP and/or creditor quote, generate the Chubb contract, open its page, open the cancel modal and (once Q-007 is answered) save the cancellation | QA Agent |
| Integration Testing | Not run as a separate level. The email to the Chubb administrators is the only outside effect, and it stays BLOCKED until Q-007 is answered | QA Agent |
| Regression Testing | Re-checking features next to the change that already worked: the "⋯" menu (Edit · Generate Contract · Delete) on a GAP or creditor row with no contract, and the download icon on a row with a contract (AP-2504) | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Execute each acceptance criterion step by step on a Chubb contract the case made itself | playwright (browser MCP) |
| Negative | Close the modal without saving; open the detail-page address for a quote that has no contract and for an unknown quote id; (once Q-007 is answered) Save without a reason | playwright |
| Edge-case | A quote holding both a GAP and a creditor contract, where only one is cancelled (Q-013); the Cancel button after a cancellation (Q-005) | playwright |
| UI / Visual | Compare the contract-number style with the AC 1 image (red text with an external-link icon), and the modal with the AC 3 image; screenshots as evidence | playwright screenshots |
| API | Not used — this project tests through the UI only. Network lines (method, URL and status only) are saved as evidence when a page fails | playwright network log |

**How the open questions shape the cases** (analysis Open Questions table, after Gate A):

- **Blocking and Open (Q-001, Q-006, Q-007)** — every case whose expected result depends on one ships **BLOCKED** at design time, with its steps fully written so it runs as soon as the answer arrives. Q-001 blocks the detail-page layout cases (REQ-002) and the cancelled display (REQ-005). Q-007 blocks **every step that clicks "Save" in the cancel modal**, including Save without a reason, because a save on Dev would send a real email to an outside mailbox. Q-006 blocks the email recipient and content checks.
- **Answered (Q-003)** — the five extended-warranty reasons of AP-1875 and the label "Please provide a reason for cancellation" (AP-917) are asserted like an acceptance criterion.
- **Accepted (Q-002, Q-004, Q-005, Q-008, Q-009, Q-011, Q-013)** — *record-and-accept*: the step records what the build shows and accepts it. It fails only on an objective fault (an error page or HTTP 5xx, a lost value, a contract cancelled without a reason, a contract cancelled twice, another contract changed), or where the AC text says otherwise.
- **Info (Q-010, Q-012)** — no effect on any result.

**Known defect.** AP-2539 (High, Backlog): the GAP and creditor contract PDFs answer HTTP 500 on Dev. A step that opens or embeds one of them is marked BLOCKED naming AP-2539 while it still answers 500. It is never a FAIL of this ticket.

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **playwright** (`mcp__playwright__*`, see `qa-artifacts/qa-config/tools.md`). The AI agent:
- Drives the browser step by step
- Takes screenshots as evidence
- Records PASS / FAIL / BLOCKED per step and per test case

Execution runs in Wave 2 of the QA batch, one ticket at a time, because the browser and the dealer account are shared. **No cancellation is saved on Dev until Q-007 is answered**; until then the executor stops every case at the open modal.

---

## 4. Entry Criteria

_What has to be ready before testing can usefully start. Starting before these are
in place produces results nobody can trust._

All conditions below must be met before test execution begins:

- [ ] Dev (v2dev) is deployed and the Dealer portal answers at the URL in the `env` source's "Dev Environment" section — the environment check (agent-coordination c2) passes.
- [x] `qa-artifacts/1-requirements-analysis/AP-2536_requirements-analysis.md` exists and Gate A was decided (R1 round 2, rule A2; questions posted 2026-11-19).
- [ ] `AP2536_TestCases_*.md` exist with at least 10 test cases, and Gate B was decided by the independent reviewer (R2).
- [ ] Dealer 1380 still has its Chubb configuration on Dev — account `AP0001` with `GC6201MQ:PM30`, `GC6201MQ:PM50` and `AVPG:TGGAP` selected (`test-data`, AP-2502 baseline). Without it no GAP or creditor contract can be made and every case is BLOCKED.
- [ ] Test data is available: vehicle 915 on Dev and a fresh client inbox `client.stage.2536NNN@yopmail.com` per case.
- [ ] For the Save cases only: Q-007 is answered with a safe destination for the cancellation email on Dev.
- [ ] The `browser` capability is `active` in `qa-artifacts/qa-config/tools.md` and its provider responds.

---

## 5. Exit Criteria

_What has to be true before we can say testing is finished and the release is safe
to consider. If any box is unticked, testing is not done._

Testing is considered complete when:

- [ ] All High-priority test cases have been executed (PASS, FAIL, or BLOCKED with a named reason).
- [ ] Test pass rate ≥ **90%** — the registry's `story_pass_threshold`. BLOCKED counts as not passed, so this run cannot reach 90% while Q-001 and Q-007 are open; that is deliberate, because the cancellation itself has not been proven.
- [ ] Zero **Critical** severity bugs remain open.
- [ ] **High** severity bugs: 0 open from this run — a High bug in the cancel flow would mean contracts are cancelled wrongly or not at all.
- [ ] No Blocking question (Q-001, Q-006, Q-007) is still Open — Gate D does not move the story while one is.
- [ ] `qa-artifacts/5-testing-report/AP-2536_test-report.md` has been generated and reviewed (R3/R4).
- [ ] Every FAIL is filed, linked to an existing bug, or dismissed at Gate C, and listed in `qa-artifacts/5-testing-report/AP-2536_bug-report.md`.

---

## 6. Suspension & Resumption Criteria

_When we stop testing partway through because carrying on would waste time, and
what has to be fixed before we pick it back up._

### Suspend testing when:
- Dev is inaccessible for more than **30 minutes**.
- More than **30%** of test cases are blocked by a single defect — for example, if "Generate Contract" for GAP or creditor fails, no case can reach a contract page.
- A **Critical** severity bug is found that prevents further execution.
- Any step is about to click "Save" in the cancel modal while Q-007 is unanswered — that step is BLOCKED instead, and the case stops there.

### Resume testing when:
- The blocking issue is resolved and confirmed by the dev team, or the blocking question is answered on AP-2536.
- The environment is stable for at least **15 minutes**.
- A patch has been deployed addressing the blocking defect.

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Application URL** | Dev (v2dev) Dealer portal — the URL in the `env` source's "Dev Environment" section (`execution_env: Dev` in `tools.md`) |
| **Browser** | Chromium (Playwright default) |
| **OS** | Windows 11 (the QA workstation) |
| **Application version** | Not known — Dev shows no build number |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/` |
| **Bug tracker** | jira — bound in `qa-artifacts/qa-config/tools.md` (CLI access) |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer account (dealer 1380) | The shared dealer login of the `env` source's "Dev Environment" section | Static — read at run time from `env`, never written into a file |
| Vehicle 915 | Ford Focus 2008, VIN `1FAHP35NX8W239204`, on Dev — the starting point of "Create quote" | Static — `test-data`; never edited |
| Dealer 1380's Chubb configuration | Account `AP0001`, forms `GC6201MQ:PM30`, `GC6201MQ:PM50`, `AVPG:TGGAP` | Static — read only; no case changes it |
| A quote with a financing | One per case: client, vehicle step, financing 25,000 / 0 / Monthly / 60 / 6.99 % | Dynamic — created in the case's `[Pre-Condition]` steps |
| A GAP contract | GAP quote (TGGAP, English, Tax exempt No, term 60) → row "⋯" → Generate Contract → "Generate Contract" | Dynamic — created in the case (calls the Chubb contract service on Dev, about 6–8 s) |
| A creditor contract | Creditor quote (English, No, Monthly Premium PM30, Life Decreasing 60 Borrower) → row "⋯" → Generate Contract → "Generate Contract" | Dynamic — created in the case |
| A safe destination for the cancellation email | Needed before any Save | **Not known — Q-007**; every Save step is BLOCKED until it is answered |

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. `stlc-testcase-designer` reads this
table instead of re-deriving it, and puts Static values in the Execution Context, Dynamic
values in a `[Pre-Condition]` step, and Configuration values in a change-then-restore pair._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login (dealer 1380) | Static | None applied | Named in the Execution Context, resolved from `env` at run time |
| Vehicle 915 | Static | None applied — reused unchanged | Named in the Execution Context |
| Dealer 1380's Chubb configuration | Static | None applied — no case changes it | Named in the Execution Context; if GAP or PM30 is not offered, the case is BLOCKED (dealer configuration), never changed by these cases |
| Client, quote and financing | Dynamic | Q1 — it does not exist yet | Created in a `[Pre-Condition]` step with its field values |
| GAP contract / creditor contract | Dynamic | Q3 — a cancellation consumes it; also Q1 | Created in each case's own `[Pre-Condition]` step; never reused across cases |
| Client inbox `client.stage.2536NNN@yopmail.com` | Dynamic | Q4 — one per case | NNN = the case number (`2536001` …); reserved for AP-2536; no mail is expected by these cases |
| Contracts of other tickets (AVP000169, AVP000170, AVP000171, AVPG000064, and any not created by this run) | Static, read-only — **never used** | — | Listed in the Execution Context as forbidden; no case opens their cancel action |

**Cost of the dynamic data.** Each case takes about four to five minutes to build its
quote, financing, Chubb quote and contract on Dev. Generating a contract calls the Chubb
contract service on Dev (a third party) and leaves behind one client, one quote, one
financing, one or two Chubb quotes and one or two contracts; no invoice is raised (AP-2504
fact). The `cleanup` source is missing, so nothing is removed; every id is recorded in the
execution log. A contract is never reused across cases because a cancelled contract cannot
be cancelled again, and a reused contract would hide which case cancelled it.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| Saving a cancellation emails a real outside mailbox from Dev (Q-007) | High | High | Likelihood is High because Dev delivers real email (claims and compliance emails reached Yopmail). No Save is clicked until Q-007 is answered; every Save step is BLOCKED. Impact is High because an email to Chubb's support mailbox could start a real cancellation request. |
| AC 2 and AC 5 describe the Esthetic product, not GAP or creditor (Q-001) | High | High | The detail-page layout cases and the cancelled-display case are BLOCKED until Q-001 is answered; the address and the Cancel button are still checked through AC 1 and AC 3. |
| The email recipient and content read two ways (Q-006) | High | Medium | The email checks are BLOCKED; the story comment at s7 repeats the question. |
| The contract PDFs answer HTTP 500 on Dev (AP-2539, High, Backlog) | High | Medium | Likelihood is High because both PDFs failed on every contract tried since 2026-11-03. PDF steps are BLOCKED naming AP-2539; the cancel flow does not need the PDF. |
| Unstable test environment | Medium | High | Run the environment check before execution. Dev has had HTTP 500 pages on several routes, which is why the likelihood is Medium. |
| The Chubb contract service on Dev refuses to create a contract (for example the "at least 10 days older than the original quote date" error) | Low | High | Each case builds its quote and generates the contract on the same day; a refusal makes the case BLOCKED naming the error, never FAIL. |
| The GAP / creditors add modal bugs (AP-2526, AP-2527, AP-2528) stop the setup | Medium | Medium | The setup opens `/quote/{id}/gap-insurance` and `/quote/{id}/insurance` as pages, which avoids the modal (AP-2504 approach). |
| Another ticket's contract is cancelled by mistake | Low | High | Every case cancels only the contract it made, identified by its own quote id; AVP000169, AVP000170, AVP000171 and AVPG000064 are listed as forbidden. A cancellation cannot be undone on Dev. |
| Dealer 1380 loses its Chubb configuration (another ticket changes it) | Low | High | The GAP and creditor quote forms show the configured rate table and forms; if TGGAP or PM30 is missing, the case is BLOCKED as dealer configuration. |
| playwright (browser MCP) unreachable | Low | High | Run the preflight before starting; reconnect if needed. |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements analysis (done, Gate A decided, questions posted) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan design | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case design and peer review | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 of the batch | Execution | Manual test execution via playwright on Dev (no Save until Q-007 is answered) | stlc-manual-executor |
| Wave 2 of the batch | Reporting | Bug reporting + ticket creation | stlc-bug-reporter |
| Wave 2 of the batch | Reporting | Test report generation | stlc-test-reporter |
| Wave 2 of the batch | Closure | Tracker ticket update | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Execute the STLC skills and generate all artifacts |
| QA Lead / Human reviewer | Here the independent qa-reviewer subagent approves each gate (`gate_mode: reviewer`) |
| Developer (Minh Lưu) | Fix defects; answer Q-007 (where the Dev email goes); confirm fixes before re-test |
| Product Owner (Nicolas-Eric Tain) | Answer Q-001 (detail page and cancelled display for GAP / creditor) and Q-006 (email recipient and content) |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [ ] Scope agreed with development team
- [ ] Environment confirmed available and stable
- [ ] Entry criteria verified before execution
- [x] Exit criteria thresholds agreed (pass rate ≥ 90%, the registry's `story_pass_threshold`)
- [ ] Risk mitigations acknowledged by team
