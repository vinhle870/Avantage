# Run Summary — AP-2428: Dealer Permaplate Contract
Updated: 2026-11-23T12:40Z · Run folder: no-sprint · Stages run: execute → update-ticket (draft only) · Run status: complete

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2428: Dealer Permaplate Contract
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 8 REQ · 3 Blocking questions open (Q-001, Q-003, Cost Price vs Total)
 Test cases   : 16 executed on Dev
 Execution    : 9 PASS · 3 FAIL · 4 BLOCKED · 0 SKIPPED — pass rate 56% (9 of 16)
 Bugs         : 1 new (draft, not filed) · 2 existing re-confirmed (AP-2512, AP-2555; comments drafted) · 2 no longer reproduce (AP-2513, AP-2514; comments drafted) · AP-2515 untouched
 Corrected    : 0 test cases rewritten — correct-cases skipped (no rule C1 decision); AP2428_007 moved FAIL → BLOCKED by R3 PARK
 Verdict      : FAIL
 Tickets      : AP-2428 stays QC (draft comment, not posted) · 0 bugs updated · 6 Jira drafts awaiting the QA's post
 Stopped at   : — (complete; update-ticket ran in draft mode)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Draft mode:** the run is complete, but nothing reached Jira, because the session permission check denies Jira posts. Update-ticket finalised six drafts in `qa-artifacts/5-testing-report/comments/` with the reviewer's edits (R4 round 1, APPROVE, 0/0/6). Each draft starts with the Jira action it stands for. The QA posts them by hand.

**What passed**
- The dealer can open the contract page from the quote's Esthetic protection row (AP2428_001). The vehicle values are correct (AP2428_003). Generate Contract works and returns to the quote with a PDF link (AP2428_009).
- The contract action is refused where it should be: on a quote with no product (AP2428_002), with a blank Last name or VIN (AP2428_011), and once a contract exists (AP2428_013).
- A contract keeps its cost price when the admin changes the option price (AP2428_014).
- A double click (AP2428_015) and the browser's Back button (AP2428_016) each leave exactly one contract.

**Failures**
- AP2428_005 (High): the owner card is headed "Owner identification" instead of "Owner information". This is the existing bug AP-2555; a comment is drafted. Every value is now correct, and AP-2513 and AP-2514 no longer reproduce.
- AP2428_006 (Medium): the selected options are shown as a bullet list, not a table. A new Low bug is drafted, relates to AP-2515, assignee Minh Lưu. Its key is pending until the QA files it.
- AP2428_010 (High): the contract PDF download returns HTTP 500. This is the existing bug AP-2512; a comment is drafted. The same fault also blocks AP2428_012.

**Decisions made**
- Gate C, by reviewer (R3 round 1, PARK limited to AP2428_007, 0 blockers / 1 major / 5 minors):
  - Comment on AP-2555 for AP2428_005 (rule C2).
  - File a new bug for AP2428_006 (rule C3, then reviewer rule E2).
  - Comment on AP-2512 for AP2428_010 (rule C2).
  - No action for AP2428_007. It is BLOCKED because AP-2428 AC 1 says "Cost Price" and AP-2506 AC 2 says "Total"; the author must choose. AP-2515 is left untouched.
- Blocked cases:
  - AP2428_004 by Q-001.
  - AP2428_007 by the Cost Price vs Total question.
  - AP2428_008 by Q-003.
  - AP2428_012 because no screen shows the contract's stored address (AP-2512).
- Gate D, by reviewer (R4 round 1, APPROVE 0/0/6) — decided, draft only: AP-2428 stays in QC, assignee unchanged, no bug status change and no re-assignment. Edits E-1 to E-5 applied: the comment now mentions Ken Nguyen and Minh Lưu ("Minh, please answer or confirm the answer in a comment."), the Q-003 caption and Next line are reworded, the test report addresses Minh Lưu, and the new bug summary carries "[BUG-005][AP2428_006]". The run state s4c note is fixed (F-6). Plan as approved: AP-2428 stays in QC with a result comment, because 56% is below 90% and AP-2512 (High) is open. The comment:
  - lists the new bug as "pending — draft";
  - says AP-2513 and AP-2514 no longer reproduce;
  - asks the Cost Price vs Total question and keeps Q-001 and Q-003 open.
  
  No bug status changes.

**Left behind**
- Test data on Dev:
  - Quotes 6914 to 6919.
  - Contracts PNA-0000000031 (quote 6914), -32 (6917), -33 (6918) and -34 (6919).
  - Invoices 968 to 971, $258.69 each.
  - Option 20 Dealer Cost restored to 80.00; product link unchanged. No AutoShield contract.
- Drafts waiting for the QA's post (in `qa-artifacts/5-testing-report/comments/`):
  - `AP-2428_comment_2026-11-23.md` — post as a comment on AP-2428, with the three question images.
  - `AP-2428_newbug-006_2026-11-23.md` — create a Bug, priority Low, assigned to Minh Lưu, linked relates AP-2428 and AP-2515, attaching the AP2428_006 screenshot.
  - `AP-2512_comment_2026-11-23.md` — post as a comment on AP-2512, attaching the AP2428_010 screenshot and both network .txt files.
  - `AP-2555_comment_2026-11-23.md` — post as a comment on AP-2555, attaching the AP2428_005 screenshot.
  - `AP-2513_comment_2026-11-23.md` and `AP-2514_comment_2026-11-23.md` — post as comments, attaching the AP2428_005 screenshot; no status change.
- Follow-ups for the next analysis and design runs, recorded in the run state:
  - Record the Cost Price vs Total conflict as Q-013 (or a wider Q-003) and point AP2428_007 at it.
  - Update the owner-card labels and the known-bug list (R3 F-6), together with the open R2 and R3 minors.
- Knowledge files added or changed: `qa-artifacts/qa-docs/quote-creation.md` has a new Dev section dated 2026-11-23.

**Files**
- [execution-log_AP-2428_2026-11-23.md](qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md)
- [AP-2428_bug-report.md](qa-artifacts/5-testing-report/AP-2428_bug-report.md)
- [AP-2428_test-report.md](qa-artifacts/5-testing-report/AP-2428_test-report.md)
- Screenshots: `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/` (22 PNG and 3 TXT)
- Test cases: [001-005](qa-artifacts/3-test-cases/AP2428_TestCases_001-005.md), [006-010](qa-artifacts/3-test-cases/AP2428_TestCases_006-010.md), [011-014](qa-artifacts/3-test-cases/AP2428_TestCases_011-014.md), [015-015](qa-artifacts/3-test-cases/AP2428_TestCases_015-015.md), [016-016](qa-artifacts/3-test-cases/AP2428_TestCases_016-016.md)
- [run state](qa-artifacts/.pipeline/AP-2428.md)

## Automation
Not run yet.
