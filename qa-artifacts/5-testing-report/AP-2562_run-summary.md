# Run Summary — AP-2562: Quote checkout : Process update
Updated: 2026-11-24T02:55:20Z · Run folder: no-sprint · Environment: Dev · Stages run: update-ticket (draft only) · Run status: complete (draft only)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2562: Quote checkout : Process update
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 4 REQ · 4 High risks
 Test cases   : 7 designed (1 BLOCKED by Q-003) · 8 proposed by review, 1 promoted (folded into AP2562_007)
 Execution    : 6 PASS · 0 FAIL · 1 BLOCKED (85.7%, 6 of 7) — Environment: Dev
 Bugs         : 0 filed · 0 linked to existing · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS (correct-cases skipped: Gate C had no FAIL)
 Verdict      : FAIL — Not Ready (85.7% < 90%; Q-003 Blocking unanswered)
 Tickets      : AP-2562 — no write (draft mode) · stays QC, assignee unchanged · 1 story comment draft to post
 Stopped at   : — (update-ticket done, draft only)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Result:** update-ticket done in draft mode after the reviewer approved the ticket outcome (R4 round 1, APPROVE). Nothing was posted to Jira: the session permission check denies Jira posts. AP-2562 was read back at 2026-11-24T02:55:20Z: status QC, assignee Vinh Le - QC, one comment (19600). One draft waits to be posted: the story comment, which reuses attachment 14515 (no upload).

**What passed**
- Six of seven cases passed on Dev; none failed. A "Generate contract" with no VIN and no client created no contract and stayed off the quote details (002). The VIN and the client typed on the check-out were saved with "Vehicle saved" / "Client saved", the forms were hidden and every value was kept (003, 005); an empty VIN or email was refused and nothing stored (004, 006). One "Generate Contract" on quote 7067 created warranty 26df1-880 and Esthetic protection PNA-0000000060, landed on the quote details, and both contract PDFs print the client typed on the check-out (007).

**Failures**
- None. AP2562_001 is BLOCKED by the Blocking question Q-003 (asked in comment 19600 on 2026-11-19, no reply on 2026-11-24): AP-2562 shows the VIN and client errors on one page, AP-2567 sends the dealer to the Vehicle step and then the Client step.

**Decisions made**
- Gate C (decided by the qa-reviewer, R3 round 1, APPROVE with 2 minor findings): skipped — no failure, so nothing to file, link or dismiss, and correct-cases did not run.
- R3 F-1 applied in the test report: both contracts carry delivery date 2026-11-24 while the quote shows Nov 23, 2026 (warranty start date 2026-11-23).
- R3 F-2 recorded for the next design pass: AP2562_007 must name Fuel type GASOLINE for the warranty window and the vehicle edit page for Price, Cylinders and Engine size.
- Gate D (decided by the qa-reviewer, R4 round 1, APPROVE, no required edits) — draft only (session permission check denies Jira posts): AP-2562 stays in QC with the assignee unchanged — pass rate 85.7% is below 90% and Q-003 is unanswered. No automation: the manual pass rate is below 90%.

**Left behind**
- Test data on Dev: vehicles 1501–1506 and quotes 7063–7068; clients on 7065 and 7067; contracts 26df1-880 and PNA-0000000060 on quote 7067 (plus a Financing card "AutoCapital Canada"). Nothing voided, cancelled or removed.
- On Jira: nothing new (draft mode). Comment 19600 and attachment 14515 remain from 2026-11-19. To post: the story comment draft, with mentions of the reporter and Minh Lưu.
- Observations that are not failures: the check-out Summary is reachable with an enabled "Generate Contract" while the VIN or client is missing (passed to AP-2567); the banner "The quote could not be refreshed. Showing saved amounts."; raw text keys in the Vehicle step alert; both contracts dated 2026-11-24 while the quote shows Nov 23, 2026 — the run was at 21:38 Montréal time, so this may be the UTC date. AP-2512 not reproduced on the check-out path (quote 7067, 02:40Z 11-24); fix not confirmed — still open.
- Knowledge files added or changed: `qa-artifacts/qa-docs/quote-creation.md` — Dev section "check-out wizard on vehicle-first quotes" (added at execute).

**Files**
- [AP-2562_test-report.md](AP-2562_test-report.md)
- [AP-2562_bug-report.md](AP-2562_bug-report.md)
- [story comment draft](comments/AP-2562_story-comment_2026-11-23.md)
- [execution log](../4-execution-results/no-sprint/execution-log_AP-2562_2026-11-23.md)
- [test cases 001–005](../3-test-cases/AP2562_TestCases_001-005.md)
- [test cases 006–007](../3-test-cases/AP2562_TestCases_006-007.md)
- [review record](../7-reviews/AP-2562_review.md)
- [run state](../.pipeline/AP-2562.md)

## Automation
Not run — the manual pass rate (85.7%) is below the 90% automation gate.
