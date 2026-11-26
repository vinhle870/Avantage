# Bug Report

**Project:** AP (Avantage)
**Report ID:** BR-20261119-001
**Test Cycle:** AP-2518 bug re-test — "Opening the roadside "Generate Contract" page of a quote returns an HTTP 500 error page" — run folder no-sprint
**Date:** 2026-11-19
**Reported by:** QA Agent — Bug Reporter Skill (stlc-worker, QA batch 2026-11-19, Wave 2 slot 2)
**Source:** qa-artifacts/3-test-cases/AP2518_TestCases_001-005.md, AP2518_TestCases_006-006.md — Execution Log qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2518_2026-11-19.md
**Environment:** Dev (https://v2dev.garantieavantageplus.ca)

| Metric | Value |
|---|:---:|
| Total defects | 0 |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 0 |
| Tracker tickets created | 0 |

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| — | — | No defects. All 4 test cases that ran passed on Dev and none failed or was blocked, so there is nothing to file. | — | — | — | — |

**Gate C decision (applied by reviewer):** skipped — the execution log has no FAIL
(routing.md §3 Gate C skip clause), decided by the independent qa-reviewer (R3 round 1,
APPROVE, 0 blocker · 0 major · 2 minor, 2026-11-19T04:33:38Z). There is no "Not a bug" (C1)
decision, so correct-cases was skipped. No tracker search, no new ticket and no comment were
made by this stage.

**Bug re-test flow (routing.md §4).** AP-2518 is itself the bug under re-test. A FAIL here
would have been recorded against AP-2518, never filed as a new bug. None occurred: the
HTTP 500 on `/quote/{id}/road-side-protection-create-contract` did not reproduce in 5 page
loads (quotes 6856, 6857, 6479; ⋯ menu and typed address), and both contract submits created
a contract (#2793, #2794).

**Two cases were not run.** AP2518_005 and AP2518_006 were retired at design review (R2 F-1)
and are SKIPPED: they judge AP-2494's quote-list Contracts cell, not this bug. AP-2494 re-runs
the same checks (AP2494_005, AP2494_008) later in this batch. A skipped case is not a defect.

---

## Bug Details

None. No test case failed.

**Observations that are not defects of this run** (recorded, not judged — the check-out
Stories own the page layout, and none is an objective fault):

- Saving a roadside product on VIN `1FAHP35NX8W239204` (vehicle 915) shows the warning
  "There’s already a contract created for the same VIN. Contract #2697, 2698" three times in
  a row above the success message. Generating a contract on that VIN is still allowed.
- The contract page layout differs from the 2026-11-07 notes ("Owner information",
  "Vehicle identification", "Program Summary", Home phone pre-filled).
- The Delivery date on the quote's vehicle step was pre-filled with the previous day (UTC).

---

## Defect Distribution

_How the bugs break down by how serious they are, so the team can see at a glance
whether this is a few big problems or many small ones._

| Severity | Count | Affected TCs |
|---|:---:|---|
| Critical | 0 | — |
| High | 0 | — |
| Medium | 0 | — |
| Low | 0 | — |

---

## Defects by Requirement

| Requirement | Bug Count | Bug IDs |
|---|:---:|---|
| AP-2518 Expected — the roadside contract page opens and the dealer can generate the contract; if none can be created for this VIN, a message says so instead of an error page | 0 | — |

---

## Ticket Update Log

> _(Appended by **stlc-ticket-updater** skill. Do not edit manually.)_

**Updated by:** QA Agent — Ticket Updater Skill
**Date:** _(filled by updater)_

| Bug ID | Ticket | Action | New Status | Updated on |
|---|---|---|---|---|
| — | — | No bug tickets in this report — nothing to update | — | — |
| — (re-tested bug) | AP-2518 | _(pending — Gate D, R4)_ | _(pending)_ | — |
