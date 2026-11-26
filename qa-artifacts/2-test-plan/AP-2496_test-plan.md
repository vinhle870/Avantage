# Test Plan

**Plan ID:** TP-20261101-AP2496
**Project:** Avantage Plus v2 — Dealer portal, "Download all documents" on the quote page (Jira AP-2496)
**Version:** 1.1
**Date:** 2026-11-01 · **Revised:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2496_requirements-analysis.md (revised 2026-11-15, Gate A approved by the reviewer)

**Revisions:**

| Date | Change | Reason |
|---|---|---|
| 2026-11-01 | First version | — |
| 2026-11-19 | Environment changed to Dev (v2dev). Objectives and strategy now follow the question statuses of the 2026-11-15 re-analysis: Q-006 and Q-010 are Answered and judged; Q-002, Q-003, Q-004, Q-005, Q-008 and Q-009 are Accepted (record-and-accept); only Q-001 and Q-007 stay record-only. The several-contracts quote now uses an extended warranty contract and a roadside contract instead of a Chubb creditor contract, because Chubb contract PDFs return HTTP 500 on Dev (AP-2539). Contract generation follows the redesigned check-out pages (AP-2544/2545/2546/2550/2551/2559/2560/2562/2567, in QC). Old quote ids are no longer used as test data. Risks updated for AP-2518 (fixed, in QC), AP-2519, AP-2512 and AP-2539 (open) | Batch 2026-11-19, orchestrator decision D-1; `execution_env: Dev` in the tool registry |

---

## 1. Test Objectives

- Verify that a quote with at least one generated contract shows exactly one "Download all documents" action on its quote page, in the last row of the "Summary of products" table under Subtotal, labelled "Télécharger tous les documents" in French (REQ-001; position and French label accepted from Q-005).
- Verify that a quote whose only optional product was removed before a contract was generated does not show the action, using the product cancellation of AP-2493 (row menu "Delete" → "Yes, cancel the product") as the removal (REQ-002; Q-010 Answered).
- Verify that triggering the action returns one PDF, served as `application/pdf`, whose file name contains the quote id, and which contains the pages of every individual contract download of that quote (REQ-003). The other document types it adds, their order, the full file name and inline/attachment are recorded and accepted as the build's behaviour (Q-002, Q-003, Q-004 Accepted).
- Verify that a product removed before finalization, and a warranty contract cancelled by the dealer on its warranty details page (AP-917), contribute no page to the merged file while the other documents are still merged (REQ-004; Q-006 Answered).
- Record — without judging — what the build does on the two questions still open: whether a quote counts as "finalized" (Q-001) and whether the action shows when the quote's only contract is a cancelled warranty contract (Q-007).

---

## 2. Scope

### 2.1 In Scope

| Requirement | Test Types |
|---|---|
| REQ-001 — Action shown with a generated contract | Functional, UI, Edge-case (archived quote), Regression |
| REQ-002 — Action hidden with nothing to download | Functional, Negative, UI |
| REQ-003 — One PDF named with the quote id | Functional, Edge-case, Regression, Security (another dealership's quote) |
| REQ-004 — Removed / cancelled items excluded | Functional, Negative, Edge-case |

Regression here means checking that each product's existing individual download link still works after the change, because the merged file is built from the same documents.

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| Admin portal and client portal | The ticket names only the dealer's quote page. The Admin portal is used only to look up data (another dealership's quote, a fallback warranty cancellation). |
| The content of each individual contract PDF (wording, figures) | Owned by the tickets that built each contract; this ticket only merges existing documents. |
| Performance of the merge on very large quotes | No size or time limit is stated; a slow download is recorded, not judged. |
| GAP and Chubb creditor-insurance contracts as reference documents | Their individual PDFs return HTTP 500 on Dev (AP-2539, Backlog), so they cannot serve as the page-count reference. The several-contracts case uses an extended warranty and a roadside contract instead. |
| Esthetic protection (Permaplate) contract as a reference document | Its individual PDF returns HTTP 500 on Dev (AP-2512, Backlog). A Permaplate product is still used as the *removed* product, which needs no contract. |
| The layout of the redesigned check-out pages | Tested by their own Stories (AP-2544/2545/2546/2550/2551/2559/2560/2562/2567, in QC). Here the check-out pages are only the way to generate the contracts. |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Description | Responsible |
|---|---|---|
| System Testing | End-to-end checks of the quote page and the downloaded file in a real browser on Dev | QA Agent (stlc-manual-executor) |
| Regression | Each product's individual download link still returns its PDF | QA Agent |

### 3.2 Test Types

| Type | Approach | Tool |
|---|---|---|
| Functional | Execute each acceptance criterion step by step on a quote the case builds itself | playwright (browser provider) |
| Negative | Quote whose only product was removed; quote with no product; direct address for a quote with nothing to download | playwright |
| Edge-case | Exactly one contract; only contract cancelled (record-only, Q-007); archived quote (record-and-accept, Q-009) | playwright |
| UI | Count of matching controls; label; position and French label (record-and-accept against the observed values of Q-005) | playwright screenshots |
| API / response | Response status, `Content-Type` and `Content-Disposition` of the download request, read from the browser's network log | playwright network requests |
| Security | Download address with another dealership's quote id (record-and-accept, Q-008; an HTTP 5xx is still a failure, and a file holding another dealership's documents is reported as a security observation) | playwright |

**How each open question shapes an expected result** (designer Step 1c):

| Question | Status | Effect on the test cases |
|---|---|---|
| Q-001 — what "finalized" means | Judgement + Open | Record-only: any quote state shown is recorded, never judged |
| Q-002 — included document types | Accepted | Record-and-accept; exception from AC 4: no page of a removed product or cancelled warranty contract |
| Q-003 — full file name, inline or attachment | Accepted | Record-and-accept; AC 3 still judged: name contains the quote id, `Content-Type` is `application/pdf` |
| Q-004 — merge order | Accepted | Record-and-accept |
| Q-005 — position and French label | Accepted | Asserted against the observed value: last row of "Summary of products" under Subtotal; "Télécharger tous les documents" |
| Q-006 — how a warranty contract is cancelled | Answered (AP-917) | Judged: the dealer cancels a not-yet-approved contract on its warranty details page; the Admin cancel is the fallback |
| Q-007 — action when the only contract is cancelled | Judgement + Open | Record-only |
| Q-008 — another dealership's quote | Accepted | Record-and-accept; an HTTP 5xx, or documents of a quote other than the one in the address, is still a failure |
| Q-009 — archived quote | Accepted | Asserted against the observed value: exactly one action on an archived quote with a contract |
| Q-010 — how a product is removed | Answered (AP-2493) | Judged: row menu "Delete" → "Yes, cancel the product" → "The product has been cancelled" |

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **playwright** (see `qa-artifacts/qa-config/tools.md`). The AI agent drives the Dealer portal on Dev, captures screenshots as evidence, reads the download response headers from the network log, and counts PDF pages against each individual contract download. Bugs go to the `tracker` provider, **jira**.

---

## 4. Entry Criteria

_What has to be ready before testing can usefully start. Starting before these are in place produces results nobody can trust._

- [ ] The AP-2496 change is deployed on Dev (v2dev) — the ticket is in QC
- [ ] `AP-2496_requirements-analysis.md` exists and Gate A is approved (done: R1, 2026-11-15)
- [ ] `AP2496_TestCases_*.md` exist and Gate B is approved
- [ ] The AP-2518 re-test has run first (batch decision D-2), because the roadside contract in AP2496_004, 005, 007, 008 and 009 depends on its fix
- [ ] The environment health check (a smoke test, meaning a quick check that the basics work: dealer login and `/quotes` load) passes on Dev
- [ ] The `browser` capability is `active` in `qa-artifacts/qa-config/tools.md` and its provider responds

---

## 5. Exit Criteria

_What has to be true before we can say testing is finished. If any box is unticked, testing is not done._

- [ ] All High-priority test cases executed
- [ ] Pass rate ≥ **90%** over all cases except SKIPPED — the registry's `story_pass_threshold`, chosen so one failure in ten blocks release
- [ ] Zero Critical and zero High severity bugs open — a wrong document set handed to a client is a compliance problem, so AP-2519 (High, merge returns HTTP 500) must be closed before release
- [ ] `AP-2496_test-report.md` generated and reviewed
- [ ] Every FAIL filed, linked or dismissed in `AP-2496_bug-report.md`

---

## 6. Suspension & Resumption Criteria

_When we stop testing partway through because carrying on would waste time, and what has to be fixed before we pick it back up._

### Suspend testing when:
- Dev is unreachable for more than 30 minutes
- More than 30% of the test cases are blocked by a single defect (for example the roadside contract page fails again, as AP-2518 did, or no contract can be generated at all)
- The quote page returns HTTP 500 for every prepared quote

### Resume testing when:
- The blocking issue is fixed and confirmed by the developer
- The environment has been stable for at least 15 minutes
- A patch addressing the blocking defect is deployed

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Environment** | **Dev (v2dev)** — the registry's `execution_env`; URLs from the "Dev Environment" section of the `env` knowledge source |
| **Login** | The shared dealer account of dealer 1380 ("Test QA staging") named in the `env` source; the same account opens the Admin portal. Credentials are read from that source at run time and never copied into artifacts |
| **Browser** | Chromium (Playwright default), viewport 1280 × 800 |
| **OS** | Windows 11 (QA workstation) |
| **Application version** | Not known — the ticket has no fix version; the run folder is `no-sprint` |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/` |
| **Bug tracker** | jira — bound in `qa-artifacts/qa-config/tools.md` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer login | Shared dealer account (dealer 1380, "Test QA staging") | `env` source (Dev section) |
| Vehicle 915 | `1FAHP35NX8W239204`, Ford Focus 2008, entry point for new quotes via `/vehicle/915/details` → Create quote (a bare `/quote/new/client` creates a quote that returns HTTP 500). Offers one extended-warranty program on Dev ("Automation Test Program", 20m/20000km) | `test-data` source — read only, never edited |
| Quote with one warranty contract | A new quote with an extended warranty and its generated contract | Created in a `[Pre-Condition]` step |
| Quote with two contracts | A new quote with an extended-warranty contract and a roadside contract | Created in `[Pre-Condition]` steps |
| Quote with no contract | A new quote with a client and vehicle 915, no product | Created in a `[Pre-Condition]` step |
| Quote with a removed product | A new quote with an Esthetic protection product cancelled before any contract | Created in a `[Pre-Condition]` step |
| Quote with a cancelled warranty contract | A new quote whose warranty contract is cancelled on its warranty details page (AP-917), plus a roadside contract | Created in `[Pre-Condition]` steps |
| Archived quote with a contract | A quote with a warranty contract, archived by the case | Created in `[Pre-Condition]` steps |
| Another dealership's quote id | A quote that belongs to a dealer other than 1380 | Read in the Admin portal at run time; no source holds one on Dev. Missing → BLOCKED "test data not on Dev" |

**Old quote ids are not test data.** The automation run of 2026-11-16 found the quotes left by the 2026-11-02 run unusable (6485 lost its only product, 6486 never had one), so every case builds its own quote. Quote 6040 is not used either.

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. Static data is named in the Execution Context; dynamic data is created inside a `[Pre-Condition]` step with its values written in; configuration data is changed and restored inside the same case._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login | Static | None applied | Named in Execution Context, resolved from `env` |
| Vehicle 915 | Static | None applied — read only, never changed | Named in Execution Context, from `test-data` |
| Each quote with its contracts | Dynamic | Q1 — it does not exist yet; Q2 — the assertions depend on which contracts were generated or cancelled | Created in `[Pre-Condition]` steps with every value written in. Cost: about 5 minutes per quote; the warranty contract creates an invoice; the roadside contract calls the AutoShield service (about 20 s); nothing calls Chubb |
| Client email | Dynamic | Q4 — one fresh inbox per case and run | `client.stage.2496NNN@yopmail.com` (NNN = case number), with a `.MMDD` suffix when the address was already used |
| Individual contract PDFs (reference) | Dynamic | Q2 — generated per quote | Downloaded in the case from each product's own link, used as the page-count reference |
| Archived state of the quote | Dynamic | Q3 — archiving changes the quote the case built | Done on the case's own quote only, never on a shared one |
| Another dealership's quote | Static, read only | None applied — the case only reads it | Looked up in the Admin portal at run time; never changed |

Each quote left on Dev is listed in the execution log; there is no cleanup source (`cleanup` is missing), so quotes, contracts and invoices stay behind.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| The merged download still returns HTTP 500 (AP-2519, High, Backlog) — every case that triggers it would fail on the same fault | High — the bug is still open | High — REQ-003 and REQ-004 cannot be proven | A 5xx at the step under test is a FAIL linked to AP-2519, never refiled; the cases still record each individual PDF so the developer sees the merge, not a part, is at fault |
| The roadside contract cannot be generated (AP-2518 fixed but only in QC; the page also needs a Stock number, an In service date in the vehicle's year and a dashed home phone) | Medium — the fix has not been re-tested yet | High — four cases use a roadside contract | The AP-2518 re-test runs first (D-2); the values the page needs are written into the steps; a refusal in set-up is BLOCKED naming the bug or the refused value |
| The check-out redesign moved contract generation (AP-2551/2567: header "Generate Contract" → check-out page) | Medium | Medium | The cases name the product row's ⋯ → Generate Contract as the first route and the check-out page as the fallback, and record which was used |
| The dealer cancel button of AP-917 is absent on Dev | Low — AP-917 is Done | High — half of REQ-004 rests on it | The case falls back to the Admin portal cancel (also AP-917); if neither exists it is BLOCKED naming Q-006 |
| No quote id of another dealership can be found on Dev | High — the 2026-11-02 run found none | Medium — the security check cannot run | The case looks in the Admin warranty contract list and records BLOCKED "test data not on Dev" if no quote id is shown |
| "Finalized quote" undefined (Q-001) and only-contract-cancelled behaviour unknown (Q-007) | Medium | Medium | Record-only steps; the outcome goes to the author in the story comment |
| playwright unreachable | Low | High | Run the preflight before s4 |
| Shared dealer account used by other tickets at the same time | Medium | Low | Each case builds a fresh quote; ids are recorded |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-01 | Analysis | Requirements analysis | stlc-requirements-analyst |
| 2026-11-15 | Analysis | Re-analysis with knowledge lookup (Gate A approved) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan refresh | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case refresh and peer review | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 of batch 2026-11-19 | Execution | Manual test execution on Dev via playwright, after the AP-2518 re-test | stlc-manual-executor |
| Wave 2 of batch 2026-11-19 | Reporting | Bug reporting + test report | stlc-bug-reporter, stlc-test-reporter |
| Wave 2 of batch 2026-11-19 | Closure | Story comment and status per Gate D | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Run the STLC skills and write every artifact |
| QA Reviewer (stlc-qa-reviewer) | Approve gates A–D in place of the QA lead (`gate_mode: reviewer`) |
| Developer | Fix defects (AP-2519, AP-2512, AP-2539); confirm the AP-2518 fix |
| Product Owner (Nicolas-Eric Tain) | Answer Q-001 and Q-007; confirm or correct the accepted behaviour of Q-002–Q-005, Q-008 and Q-009 |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [ ] Scope agreed with development team
- [ ] Environment confirmed available and stable
- [ ] Entry criteria verified before execution
- [ ] Exit criteria thresholds agreed (pass rate ≥ 90%)
- [ ] Risk mitigations acknowledged by team
