# Run Summary — AP-2518: [BUG-002][AP2494_005, AP2494_008] — Opening the roadside "Generate Contract" page of a quote returns an HTTP 500 error page
Updated: 2026-11-19T04:40:19Z · Run folder: no-sprint · Stages run: file-bugs → report, update-ticket · Run status: done

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2518: Opening the roadside "Generate Contract" page of a quote returns an HTTP 500 error page
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : — (bug re-test flow — analyze skipped; the steps to reproduce are the requirement)
 Test cases   : 6 designed (4 active · 2 retired) · 0 proposed by review (review-cases skipped)
 Execution    : 4 PASS · 0 FAIL · 0 BLOCKED · 2 SKIPPED — pass rate 100% (4 of 4 run)
 Bugs         : 0 filed · 0 linked to existing · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS (correct-cases skipped — no FAIL)
 Verdict      : PASS
 Tickets      : AP-2518 → Done (re-test comment 19594) · 0 bugs updated
 Finished at  : update-ticket (Wave 2 slot 2) — pipeline complete
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Done:** Gate D approved by the orchestrator's reviewer (R4); the re-test comment is posted on AP-2518 and the ticket is in Done.

**Environment:** Dev (https://v2dev.garantieavantageplus.ca/), dealer 1380 "Test QA staging".

**What passed**
- AP2518_001 — On a new quote (6856) for vehicle 915, the roadside contract page opens both ways that failed in the report: the ⋯ → Generate Contract link and the typed address. Each time it showed the "Road Side protection program" form for this quote with its tier and a Generate Contract button, at HTTP 200, with no "Loading..." dialog.
- AP2518_002 — On that same VIN, which already had contracts 2697 and 2698, one submit created roadside contract **#2793**. The build allows a third contract on the VIN rather than refusing it.
- AP2518_003 — End to end on a brand-new vehicle (1370, VIN `2T1BURHE0NC518003`): the quote (6857) got roadside contract **#2794**, and the dealer contract list shows it with that VIN.
- AP2518_004 — Quote 6479, which failed 4 of 4 tries in the report, now opens the contract page both ways at HTTP 200. Nothing was submitted, and its Roadside row is unchanged.

**Failures**
- None.

**Decisions made**
- Gate A: not applicable — analyze is skipped in the bug re-test flow.
- Gate B (R2 round 3) decided by qa-reviewer: execute AP2518_001–004; AP2518_005 and AP2518_006 stay retired as SKIPPED — rule B3, logged by reviewer.
- Gate C (R3 round 1) decided by qa-reviewer: skipped — no FAIL in the execution log, so there was nothing to search, file, link or dismiss. Logged by reviewer. The bug report is clean and no tracker write was made.
- Gate D (R4 round 1) decided by qa-reviewer: All PASS (routing.md §3.2) — post the bug re-test comment from the draft unchanged, move AP-2518 to Done, leave the assignee (Vinh Le - QC). Logged by reviewer.
- s7 (Environment: Dev): comment **19594** posted once through REST v2 and read back identical to the draft; AP-2518 moved QC → **Done** and read back (status Done, assignee Vinh Le - QC, 3 comments).
- R3 minor F-1 applied: the two older Dev lines in `test-centralized.md` that said the roadside contract page fails on vehicle 915 now carry a "Superseded on Dev 2026-11-19" note. R3 minor F-2 recorded in the test report: the two quote 6479 screenshots are cut off above the Generate Contract button; no re-run.
- The report notes that AP-2494 (AP2494_005, AP2494_008) and AP-2553 re-test on this now-working page later in this batch.

**Left behind**
- Test data on Dev: quote **6856** (vehicle 915, client `client.stage.2518001.042213@yopmail.com`) with roadside contract **2793**; vehicle **1370** (VIN `2T1BURHE0NC518003`), quote **6857** (client `client.stage.2518003.042613@yopmail.com`) with roadside contract **2794**. Quote 6479 was read only; quote 6597 was not touched. Nothing was cleaned up, because no cleanup source exists.
- Observations that are not failures: the contract page layout differs from the 2026-11-07 notes ("Owner information", "Program Summary", "Financing information"). Home phone now pre-fills with dashes. Saving a roadside product on VIN `1FAHP35NX8W239204` shows the existing-contract warning three times in a row. The Delivery date on the quote vehicle step was pre-filled one day early (2026-11-18).
- Knowledge files added or changed: `qa-docs/quote-creation.md` (new Dev section dated 2026-11-19, execute stage), `base-test/test-centralized.md` (Dev note under vehicle 915 dated 2026-11-19, execute stage; "Superseded on Dev 2026-11-19" notes on two older lines, this run).

**Files**
- [AP-2518_test-report.md](AP-2518_test-report.md)
- [AP-2518_bug-report.md](AP-2518_bug-report.md)
- [s7 comment draft](comments/comment_AP-2518_2026-11-19.md)
- [execution log](../4-execution-results/no-sprint/execution-log_AP-2518_2026-11-19.md)
- [run state](../.pipeline/AP-2518.md)

## Automation
- Spec: `playwright-automation/src/tests/dealer/roadsideGenerateContract_AP2518.spec.ts` · tag `@AP-2518` (runs on Dev only)
- 4 of 4 PASSED cases automated — 4 passing, 0 fixme (lint clean; two full runs green on Dev)
- Not automated: AP2518_005 and AP2518_006 were retired (SKIPPED) and never run manually
- PR skipped: the run used --no-pr and --review external. vcs base_branch `dev` does not contain the automation framework, so the PR target is the QA's decision. qa-reviewer R5 comes next ([automation report](../6-automation/AP-2518_automation-report.md))
