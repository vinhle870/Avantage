# Test Execution Report

**Report ID:** TR-20261119-001
**Project:** AP (Avantage)
**Test Cycle:** AP-2518 bug re-test — "Opening the roadside "Generate Contract" page of a quote returns an HTTP 500 error page" — run folder no-sprint
**Application version:** Not known — the application shows no build number. The ticket was moved to QC on 2026-11-18 after "Deploy to staging" on 2026-11-17; it names no pull request or build.
**Environment:** Dev (https://v2dev.garantieavantageplus.ca), dealer 1380 "Test QA staging"
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Reporter Skill (stlc-worker, QA batch 2026-11-19, Wave 2 slot 2)

---

## Verdict

> # ✅ PASS — Ready for Release

**Rationale:** All 4 of the 4 test cases that ran passed on Dev (100%, above the 90% threshold; 2 retired cases were skipped and do not count), no bug was found and none is open. The error reported in AP-2518 — the roadside contract page answering HTTP 500, so no roadside contract could be made — did not happen once in this run, and two roadside contracts were generated. What is risked by closing it: the result covers Dev only.

---

## Executive Summary

AP-2518 reported that once a roadside protection product was saved on a quote, the page
where the dealer generates the roadside contract failed with a server error ("Erreur —
Désolé, l'application éprouve des difficultés techniques"), both when opened from the
quote's ⋯ menu and when its address was typed. No roadside contract could be created. The
developers marked it fixed and sent it back to QA on 2026-11-18.

The QA team re-tested it on the Dev environment with 4 test cases: the original steps on
the same vehicle (Ford Focus 2008, which already had two roadside contracts), generating a
contract on that vehicle, generating one end to end on a brand-new vehicle, and re-opening
quote 6479, one of the two quotes where the error was first seen. All 4 passed. The page
opened normally every time — 5 of 5 loads — and two contracts were created (#2793 and
#2794), the second of which appears on the dealer's contract list. The bug can be closed.
Staging was not tested.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 1 of 1 (the bug report's Expected line is the requirement) |
| Total test cases | 6 |
| Passed | 4 (100% of the 4 run) |
| Failed | 0 (0%) |
| Blocked | 0 |
| Skipped | 2 (AP2518_005, AP2518_006 — retired at design review) |
| **Pass rate** | **100% (4 of 4)** |
| Pass rate threshold | 90% |
| Threshold met? | ✅ Yes |

The pass rate is the share of test cases that passed, out of every case except skipped
ones: 4 passed ÷ (6 total − 2 skipped) = 100%. Defect density (bugs per test case) is
0 ÷ 6 = 0.

**Defect Metrics:**

| Severity | Open | Resolved | Total Found |
|---|:---:|:---:|:---:|
| Critical | 0 | 0 | 0 |
| High | 0 | 0 | 0 |
| Medium | 0 | 0 | 0 |
| Low | 0 | 0 | 0 |
| **Total** | **0** | **0** | **0** |

---

## Exit Criteria Assessment

_The conditions we agreed had to be true before testing could be called finished,
and whether each one actually holds. Anything marked ❌ is a reason not to ship yet._

There is no test plan for this ticket (a bug re-test skips planning), so the default exit
criteria apply.

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed | 100% | 100% (AP2518_001, 002, 003 — 3 of 3) | ✅ |
| Pass rate | ≥ 90% | 100% (4 of 4) | ✅ |
| Critical bugs open | 0 | 0 | ✅ |
| High bugs open | ≤ 2 | 0 | ✅ |
| Test report generated | Yes | Yes | ✅ |

---

## Requirement Coverage

_How much of each requirement we actually managed to test. A low percentage means
we cannot yet say whether that requirement works, not that it is broken._

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| AP-2518 Expected — the roadside contract page opens and the dealer can generate the contract; if none can be created for this VIN, a message says so instead of an error page | 4 (+2 skipped) | 4 | 0 | 0 | 100% |
| **Total** | **4** | **4** | **0** | **0** | **100%** |

| TC ID | What was checked | Priority | Result |
|---|---|:---:|:---:|
| AP2518_001 | The reported steps on vehicle 915 (VIN `1FAHP35NX8W239204`): new quote 6856 with the roadside tier "PNEU + ROUE \| Standard \| 12 months \| 200$"; the contract page opened from the ⋯ menu and by its typed address, both HTTP 200, H1 "Road Side protection program" with the tier and a Generate Contract button; no 500 in the console — the re-test of the reported bug | High | ✅ PASS |
| AP2518_002 | On the same VIN, which already held contracts 2697 and 2698, one Generate Contract submit (302 → quote page) created contract **#2793** | High | ✅ PASS |
| AP2518_003 | End to end on a new vehicle 1370 (VIN `2T1BURHE0NC518003`, no roadside history): quote 6857 → contract **#2794**, listed on `/road-side-protection-contracts` with that VIN | High | ✅ PASS |
| AP2518_004 | Quote 6479 (failed 4 of 4 tries in the report) now opens the contract page from the ⋯ menu and by address at HTTP 200; opened read-only, nothing submitted, its Roadside row unchanged (regression) | Medium | ✅ PASS |
| AP2518_005 | AP2494_005 trigger (quote list Contracts cell) | Medium | ⏭️ SKIPPED — retired (R2 F-1); AP-2494 re-runs AP2494_005 later in this batch |
| AP2518_006 | AP2494_008 trigger (roadside + creditor contract in the Contracts cell) | Medium | ⏭️ SKIPPED — retired (R2 F-1); AP-2494 re-runs AP2494_008 later in this batch |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| — | No defects found in this run | — | — | — | — | — |

Gate C (the check before filing bugs) was skipped because no case failed — decided by the
independent qa-reviewer (R3 round 1, APPROVE, 0 blocker · 0 major · 2 minor). No bug was
filed or linked and nothing was recorded against AP-2518 as a failure.

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirement capture | `requirements/AP-2518-roadside-generate-contract-page-http-500.md` | 2026-11-19 |
| Requirements Analysis | Not written — skipped in the bug re-test flow (the bug report is the requirement) | — |
| Test Plan | Not written — skipped in the bug re-test flow | — |
| Test Cases | `qa-artifacts/3-test-cases/AP2518_TestCases_001-005.md`, `qa-artifacts/3-test-cases/AP2518_TestCases_006-006.md` | 2026-11-19 (reworked after R2 rounds 1 and 2) |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2518_2026-11-19.md` | 2026-11-19 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2518_bug-report.md` | 2026-11-19 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/` (9 .png, 5 .txt) | 2026-11-19 |
| Review record | `qa-artifacts/7-reviews/AP-2518_review.md` | 2026-11-19 |
| Ticket comment draft | `qa-artifacts/5-testing-report/comments/comment_AP-2518_2026-11-19.md` | 2026-11-19 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2518_test-report.md` | 2026-11-19 |

**Evidence.** Screenshots: `AP2518_001-step3-RoadsideFormFromMenu_Nov19_pass.png`,
`AP2518_001-step4-RoadsideFormByAddress_Nov19_pass.png`,
`AP2518_001-step5-BothEntryPointsOpen_Nov19_pass.png`,
`AP2518_002-step4-RoadsideContract2793_Nov19_pass.png`,
`AP2518_003-step5-RoadsideContract2794Row_Nov19_pass.png`,
`AP2518_003-step5-ContractListRow2794_Nov19_pass.png`,
`AP2518_004-step2-Quote6479FormFromMenu_Nov19_pass.png`,
`AP2518_004-step3-Quote6479FormByAddress_Nov19_pass.png`,
`AP2518_004-step4-Quote6479RowUnchanged_Nov19_pass.png`. Request records (method, address
and status only — no cookies, tokens or credentials): `AP2518_001-step3-network_Nov19.txt`,
`AP2518_001-step4-network_Nov19.txt`, `AP2518_002-step2-network_Nov19.txt`,
`AP2518_003-step4-network_Nov19.txt`, `AP2518_004-step2-network_Nov19.txt`,
`AP2518_004-step3-network_Nov19.txt` (steps 3–4). The qa-reviewer inspected the files at R3
and found each matches its result.

**Evidence gap (R3 F-2).** The two quote 6479 screenshots
(`AP2518_004-step2-Quote6479FormFromMenu_Nov19_pass.png` and
`AP2518_004-step3-Quote6479FormByAddress_Nov19_pass.png`) are window-sized captures cut off
above the form's Generate Contract button. For quote 6479, "the submit button is present"
rests on the executor's note and the HTTP 200 request lines, not on the image. The
AP2518_001 captures of the same form are full-page and do show the button, so the result is
not in doubt. Later runs should take page-open screenshots full-page. No re-run is needed.

---

## Risks and Observations

- **Dev only.** Staging was not tested. The fix was deployed to Staging on 2026-11-17 by the
  ticket history, but this run did not open Staging.
- **The fix is not documented on the ticket.** AP-2518 names no pull request, build or
  developer comment, so this run judged only the behaviour, not the code change. An earlier
  QA check on 2026-11-07 already could not reproduce the error on Dev (comment on the
  ticket), before the fix moved to "PR opened" on 2026-11-16, so this run cannot say which
  change removed it.
- **Pages that depend on this fix re-test later in this batch.** AP-2494 re-runs AP2494_005
  and AP2494_008 (the quote list's Contracts cell for a roadside contract, and for a quote
  with a roadside and a creditor contract), and AP-2553 re-tests its roadside contract page
  layout bug on this now-working page. Their results do not change this verdict, but an
  HTTP 500 seen there on `/road-side-protection-create-contract` would be a new observation,
  not a reproduction confirmed by this run.
- **Several contracts per VIN are allowed.** VIN `1FAHP35NX8W239204` now has three roadside
  contracts (2697, 2698, 2793). Saving the product shows a warning listing the existing
  contracts — three times in a row — but does not stop the dealer. Whether a second or third
  contract on one VIN should be refused is not stated anywhere; this run only records it.
- **Layout recorded, not judged.** The contract page now shows "Owner information",
  "Vehicle identification", "Program Summary" and a pre-filled Home phone, unlike the
  2026-11-07 notes. The redesigned check-out Stories own the layout; AP-2553 covers it.
- **Test data left behind on Dev** (dealers cannot delete quotes or contracts):
  - quote **6856** on vehicle 915 (client Retest Roadside2518-001) with roadside contract **#2793** — AP2518_001/002;
  - vehicle **1370** (Toyota Corolla 2022, VIN `2T1BURHE0NC518003`), quote **6857** (client Retest Roadside2518-003) with roadside contract **#2794** — AP2518_003;
  - quote 6479 was opened read-only and not changed; quote 6597 was not touched.
- **Knowledge refreshed.** `qa-artifacts/base-test/test-centralized.md`: the two older Dev
  lines that said the roadside contract page fails on vehicle 915 now carry a "Superseded on
  Dev 2026-11-19" note pointing to the new vehicle 915 line (R3 F-1).

---

## Recommendations

1. Close AP-2518: post the bug re-test comment and move it to `Done` (see the outcome plan below).
2. Let AP-2494 (AP2494_005, AP2494_008) and AP-2553 run their re-tests on this page as planned later in this batch.
3. Re-run AP2518_001 on Staging when Staging is in scope again.
4. Ask the product owner whether more than one roadside contract per VIN should be allowed, and whether the duplicate warning should show once; no action on AP-2518 is needed for it.
5. Take page-open screenshots full-page in future runs so the submit button is always in the image (R3 F-2).

### Outcome plan for Gate D (for review by R4 — not applied by this stage)

Source: the *QA outcome rules* in `qa-artifacts/qa-config/tools.md` §2 and
`stlc-ticket-pipeline/routing.md` §3.2 (bug tickets). `apply_mode: automatic`.

| # | Ticket | Rule | Action | Evidence |
|---|---|---|---|---|
| 1 | AP-2518 (bug, re-tested) | §3.2 — re-test result of the bug's test cases that ran is **All PASS** (AP2518_005/006 did not run, so they take no part) | Post the bug re-test comment exactly as drafted in `qa-artifacts/5-testing-report/comments/comment_AP-2518_2026-11-19.md` (template §4.2, "Re-test PASSED — 2026-11-19") | Execution log: 4 PASS · 0 FAIL · 0 BLOCKED · 2 SKIPPED; R3 APPROVE |
| 2 | AP-2518 | §3.2 All PASS | Move to `bug_pass_status` = **Done**, then read the ticket back to confirm | Same |
| 3 | AP-2518 | §3.2 — re-assignment only on FAIL or BLOCKED | **No assignee change** | No FAIL or BLOCKED case |
| — | Other bugs | §3.2 second clause | No action — `AP-2518_bug-report.md` lists no bug tickets | 0 defects |

No story rules (§3.1) apply, because AP-2518 is a bug. AP-2518 is in status QC (the
project's ready-for-QA status). A transition the tracker refuses is reported with the
current status, never retried with another status.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | PASS | _(automated)_ | 2026-11-19 |
| QA Lead | Not known — not named in the ticket | Pending | | |
| Development Lead | Not known — not named in the ticket | Pending | | |
| Product Owner | Not known — not named in the ticket | Pending | | |
