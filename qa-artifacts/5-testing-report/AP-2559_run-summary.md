# Run Summary — AP-2559: Quote checkout: Update vehicle card UX
Updated: 2026-11-24T02:15:51Z · Run folder: no-sprint · Stages run: execute → update-ticket (correct-cases not needed; update-ticket draft only) · Run status: complete (draft only)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2559: Quote checkout: Update vehicle card UX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 6 REQ · 3 High risks · 1 Blocking question open (Q-015)
 Test cases   : 11 designed · 7 proposed by review, 1 promoted (AP2559_011)
 Execution    : 3 PASS · 0 FAIL · 8 BLOCKED (Q-015) · 0 SKIPPED — 27.3% · Environment: Dev
 Bugs         : 0 filed · 0 linked to existing · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS
 Verdict      : FAIL — Not Ready (no defect; 8 of 11 blocked by Q-015)
 Tickets      : AP-2559 unchanged (QC, assignee Vinh Le - QC) · 0 bugs updated · story comment draft not posted
 Stopped at   : update-ticket (complete — draft only)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Stopped:** complete, draft only. Gate D was decided by the reviewer (R4 round 1 APPROVE, 0/0/1): AP-2559 stays in QC with the assignee unchanged, and there is no automation. The story comment is drafted and not posted, because the session permission check denies Jira posts. It reuses attachment 14513, so nothing needs uploading. Read back read-only at 2026-11-24T02:15:51Z: status QC, assignee Vinh Le - QC, 1 comment. Environment: Dev.

**What passed**
- AP2559_008 — on a financed quote with only an Extended warranty (quote 7050), no check-out page shows a card headed "Financing information".
- AP2559_009 — on a quote with no financing (quote 7051), no check-out page shows a "Financing information" card.
- AP2559_010 — on a financed quote with a GAP quote (quote 7052), the Summary shows a card headed "Financing" whose lender values match the saved financing. This was recorded and accepted, as the case requires.

**Failures**
- None. Eight cases are BLOCKED by Q-015, AP-2559's own question about whether AP-2559's Vehicle card or AP-2567's Vehicle step page governs the vehicle part of the check-out: AP2559_001–_007 and _011. It was asked on 2026-11-19 (comment 19597) and is still unanswered on 2026-11-24.

**Decisions made**
- Gate C was skipped: there was no FAIL, so nothing was filed, linked or dismissed (R3 round 1 APPROVE, 0/0/3). Correct-cases was not needed.
- R3 minors applied:
  - F-1: the draft delivery-date bug is no longer named. The default delivery date is an observation only.
  - F-2: the Result field of the 8 BLOCKED cases is filled.
  - F-3: the `domain` write-back now states only what quotes 7050–7052 showed.
- The verdict follows the default rule. A pass rate below 80% means FAIL — Not Ready, even though no defect was found.
- Gate D (R4 round 1 APPROVE, 0/0/1), applied as a draft only. R4 F-1 applied: the test report now says the financing card was shown on the GAP quote (7052) and not on 7050 / 7051, and that a Creditor-only quote was not observed. The plan: AP-2559 stays in QC with the assignee unchanged. The story comment lists Q-015 as already asked in 19597, reuses its attachment (14513) and mentions the reporter Nicolas-Eric Tain and Minh Lưu. No automation (27.3% < 90%).
- No Jira write was made (draft mode). AP-2559 was read at 02:12Z: status QC, assignee Vinh Le - QC, 1 comment.

**Left behind**
- Test data on Dev:
  - Vehicles 1488 (`2T1BURHE0NC559008`), 1489 (`…559009`) and 1490 (`…559010`).
  - Quotes 7050 (financing + Extended warranty), 7051 (Extended warranty only) and 7052 (financing + Extended warranty + GAP quote CA$3,094.00).
  - Clients `client.stage.2559008`–`2559010@yopmail.com`.
  - No contract and no invoice.
- Tracker: nothing written. The story comment is a draft.
- Observations that are not failures:
  - The financing card on the GAP quote is headed "Financing".
  - Quotes 7050–7052 show today's date as the default delivery date.
  - The Summary's Vehicle pencil links to the wizard's Vehicle step. This is recorded for Q-015 only.
- Knowledge files added or changed:
  - `domain` (qa-docs/quote-creation.md): a dated Dev section on what quotes 7050–7052 showed.
  - `test-data` (base-test/test-centralized.md): a dated Dev note with the AP-2559 records.

**Files**
- [execution-log_AP-2559_2026-11-23.md](../4-execution-results/no-sprint/execution-log_AP-2559_2026-11-23.md)
- [AP-2559_bug-report.md](AP-2559_bug-report.md) · [AP-2559_test-report.md](AP-2559_test-report.md)
- [Story comment draft](comments/AP-2559_story-comment_2026-11-23.md)
- [AP2559_TestCases_001-005.md](../3-test-cases/AP2559_TestCases_001-005.md) · [AP2559_TestCases_006-010.md](../3-test-cases/AP2559_TestCases_006-010.md) · [AP2559_TestCases_011-011.md](../3-test-cases/AP2559_TestCases_011-011.md)
- Screenshots and values files: `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2559/` (`*_Nov23*`)
- [run state](../.pipeline/AP-2559.md) · [reviews](../7-reviews/AP-2559_review.md)

## Automation
Not run yet.
