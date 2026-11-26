# Run Summary — AP-2551: Generate all quote contract
Updated: 2026-11-24T00:49:46Z · Run folder: no-sprint · Stages run: execute → update-ticket (draft only) · Run status: complete (draft only)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2551: Generate all quote contract
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 5 REQ · 3 High risks
 Test cases   : 8 designed · 7 proposed by review (not promoted)
 Execution    : 7 PASS · 0 FAIL · 1 BLOCKED
 Bugs         : 0 filed · 0 linked to existing · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS
 Verdict      : CONDITIONAL PASS
 Tickets      : AP-2551 unchanged (QC, assignee Vinh Le - QC; story comment drafted, not posted) · 0 bugs updated
 Stopped at   : update-ticket (complete — draft only; session permission check denies Jira posts)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Result:** AP-2551 CONDITIONAL PASS — 7 of 8 test cases passed on Dev (87.5%), missing the 90% threshold. 0 bugs filed. Ticket comment not posted, because this batch is in draft mode (session permission check denies Jira posts): the story comment is a draft, AP-2551 stays in QC with its assignee unchanged. Re-run AP2551_008 once Q-002 is answered — "AP-2551 --from execute".

**What passed**
- Header button (REQ-001): a quote with products still to contract shows a red, enabled "Generate Contract" in its header. It stays while any product is left (quote 7010) and disappears once every product is contracted. A quote with no product shows no such button (recorded for Q-003).
- Check-out page (REQ-002): the button opens the quote's check-out wizard (Vehicle · Client · Products · Summary) on the first product step that still needs data.
- Errors for empty required fields (REQ-003): with the roadside Stock number and In service date empty, the submit was refused with an error on each field. No contract of any kind was created, not even for the complete warranty and Esthetic protection products (quotes 7007 and 7008).
- One submit for everything (REQ-004): on quote 7009, one click on the Summary's "Generate Contract" created all five contracts and returned to the quote page. Each contract list holds exactly one row for that quote.
- Already-contracted product (Q-005): on quote 7010, the Esthetic protection contracted first was shown read-only at check-out and was not contracted again.

**Failures**
- None. AP2551_008 is BLOCKED, not failed: Q-002 (Blocking) has had no answer since comment 19596 of 2026-11-19.

**Decisions made**
- Gate B (rule B3, by reviewer, R2 round 2): AP2551_001 to _007 were executed and AP2551_008 stayed BLOCKED. The submit guard and the batch ruling (a failed submit that creates a contract is a FAIL) were applied, and no contract was created by a failed submit.
- Gate C (by reviewer, R3 round 1 APPROVE, 0/0/2): skipped because there is no failure. Nothing was filed, linked or dismissed, and correct-cases was skipped.
  - R3 F-1: the test report now explains the Financing card difference. AP-2559's acceptance criteria hide the "Financing information" card when the quote has no GAP or Creditor insurance, which is the case for quote 7010 but not for quote 7009.
  - R3 F-2: the AP2551_003 step 4 rewording is recorded in the run-state Warnings for the next design pass and for automation.
- Bug report (file-bugs): four observations are listed as not filed. AP-2554 is named but not linked and does not stop this story.
- Test report: the verdict is CONDITIONAL PASS. The pass rate is 87.5% (7 of 8), below the 90% threshold, and there are no bugs.
- Gate D (rule §3.1, by reviewer — R4 round 1 APPROVE 0/0/3): decided — draft only (session permission check denies Jira posts). AP-2551 stays QC, assignee unchanged, story comment only, no automation (87.5% < 90%; Q-002 Blocking open). Read-back at 2026-11-24T00:49:20Z: status QC, assignee Vinh Le - QC, 1 comment (19596).
  - R4 F-1: the comment lists failed/blocked case 008 on its own line and the passed cases as one range (*Passed:* 001–007).
  - R4 F-2: the follow-up question is now Q-013 (Judgement, Open, REQ-004/REQ-005, owner Nicolas-Eric Tain), added to the requirements analysis; its image is AP-2551_Q-013_highlighted.png (copied from AP-2551_Q-002b_highlighted.png, which is kept).
  - R4 F-3: Q-002 now carries its caption and image line (AP-2551_Q-002_highlighted.png, already attachment 14512).
  - The comment tags the reporter, Nicolas-Eric Tain, and Minh Lưu, and ends with "Not moved to Ready for release: pass rate 87.5% (needs 90%); Q-002 (Blocking) unanswered — AP2551_008 BLOCKED".
- Draft mode: no Jira write and no browser in this dispatch. Jira was read only, to check the reporter and the comments.

**Left behind**
- Test data on Dev (from the execute stage, 2026-11-23):
  - Vehicles 1442–1448 and quotes 7004–7010.
  - On quote 7009: warranty 26df1-865, Esthetic PNA-0000000050, AutoShield #2839 (App RHTWQ-2839), GAP AVPG000094, creditor AVP000201.
  - On quote 7010: Esthetic PNA-0000000051 with invoice #995, warranty 26df1-866, AutoShield #2840 (App RHTWQ-2840).
  - Nothing was voided or cancelled.
- Observations that are not failures:
  - The check-out page still has an enabled "Generate Contract" after every product is contracted. It was never clicked, and the question goes to the author with Q-002.
  - purchaseState is "New" for a used vehicle on the AutoShield contracts. AP-2505 owns this, and it is already noted in AP-2505_bug-report.md.
  - Purchase type is CASH on a financed quote, which is AP-2554's behaviour.
  - Warranty contracts made at check-out carry the 26df1- prefix.
- Knowledge files added or changed: `qa-artifacts/1-requirements-analysis/AP-2551_requirements-analysis.md` (Q-013 row, update-ticket stage); in the execute stage: `qa-artifacts/qa-docs/quote-creation.md`, `qa-artifacts/base-test/navigation-map.md`, `qa-artifacts/base-test/test-centralized.md`.

**Files**
- [AP-2551_test-report.md](AP-2551_test-report.md)
- [AP-2551_bug-report.md](AP-2551_bug-report.md)
- [story comment draft](comments/AP-2551_story-comment_2026-11-23.md)
- [execution log](../4-execution-results/no-sprint/execution-log_AP-2551_2026-11-23.md)
- [run state](../.pipeline/AP-2551.md)

## Automation
Not run yet — the automation gate is not met (87.5% < 90%).
