# Run Summary — AP-2504: Generate contract for a quote's GAP/Creditor Insurance product
Updated: 2026-11-23T13:07:30Z · Run folder: no-sprint · Stages run: execute → update-ticket · Run status: complete (draft only — no Jira write; session permission check denies Jira posts)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2504: Generate contract for a quote's GAP/Creditor Insurance product
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Environment  : Dev
 Requirements : 5 REQ · Gate A rule A2 by reviewer · Blocking open: Q-001, Q-015 (new, draft)
 Test cases   : 11 · Gate B rule B3 by reviewer (R2 round 3) · proposals 1–10 not promoted
 Execution    : 7 PASS · 3 FAIL · 1 BLOCKED · 0 SKIPPED — 63.6%
 Bugs         : 1 new (BUG-005 Medium, pending — draft) · stopping: AP-2539 (High, open)
 Corrected    : correct-cases skipped (no C1) · 0 retired · re-run 0/0 PASS
 Verdict      : FAIL
 Tickets      : AP-2504 QC, assignee Vinh Le - QC (read back) · 3 drafts to post, none posted
 Stopped at   : — (update-ticket done, draft only)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Draft only:** update-ticket ran in draft mode. Gate D was decided by the independent reviewer (R4 round 2, APPROVE): AP-2504 **stays in QC with its assignee unchanged**, because all three checks fail — pass rate 63.6% (needs 90%), the stopping bug AP-2539 (High) is open, and Q-001 and Q-015 are unanswered Blocking questions. No Jira write was made, because the session permission check denies Jira posts. Read back from Jira at 2026-11-23T13:07:30Z (read only): AP-2504 is in **QC**, assigned to **Vinh Le - QC**, with 3 comments.

**Drafts to post** (`qa-artifacts/5-testing-report/comments/`):
- `AP-2504_comment_2026-11-23.md` — the story result comment (FAIL 7/11). It carries Q-001 and Q-015 and mentions Nicolas-Eric Tain and Minh Lưu. Status unchanged.
- `AP-2538_comment_2026-11-23.md` — observation: raw codes no longer shown; French labels not re-checked. No status change.
- `AP-2504_newbug-005_2026-11-23.md` — create BUG-005 (Medium, Minh Lưu), then replace "pending — draft" with its key in the story comment and the reports.
- **Not posted on AP-2504:** `AP-2504_question-Q-015_2026-11-23.md`. The story comment carries Q-015; this file is the text the orchestrator raises on AP-2544 and AP-2550.

**What passed**
- AP2504_001 and the first steps of AP2504_010: the GAP and Creditors insurance rows' "Generate Contract" open their own pages in the same tab, without a pop-up.
- AP2504_004 and AP2504_005: the vehicle, owner and co-owner are pre-filled correctly. Only the VIN can be changed in the vehicle card; the owner and co-owner can be edited.
- AP2504_006 steps 4–5: the financing values are correct and read-only. The raw-code half of AP-2538 no longer reproduces; its French-label half was not re-checked.
- AP2504_007 and AP2504_011: a valid submit creates the Chubb contract (GAP AVPG000087, creditor AVP000194) and lands on the quote details. The Work phone edited on the GAP page is saved to the client (5145550277, re-checked after R3).
- AP2504_008: an emptied last name is refused inside the owner card, with an error count.
- AP2504_009: a quote with a GAP contract cannot get a second one.

**Failures**
- AP2504_003, AP2504_006 and AP2504_010 fail on the contract-page layout, on both the GAP and the creditor page:
  - "Financing information" is in the right column, where AP-2504 AC 2 says left.
  - Its detail opens with an unlabelled arrow instead of "More" (AP-2546).
  - The owner card is headed "Owner identification", where AP-2504 AC 2 and AP-2545 say "Owner information".
- The reviewer decided these three FAILs are **one new bug, BUG-005** (Medium, for Minh Lưu), related to AP-2504, AP-2546 and AP-2555. It is written as a draft, "pending — draft".
- Not failed: the headings "Vehicle identification" and "Program Summary" are AP-2504's own words, but AP-2544 / AP-2550 name them differently. Those checks are BLOCKED by the new Blocking question Q-015.
- AP2504_002 stays BLOCKED on Q-001, which asks which row's action AC 1 means.

**Decisions made**
- Gate B: rule B3 by the reviewer (R2 round 3).
- Gate C: decided by the reviewer (R3 round 2): one new bug (rules C4 and C3 → E2). C1 was rejected for the two headings, so correct-cases was skipped.
- R3 round 1 rework applied: the headings were parked on Q-015, AP2504_007 step 4 was re-checked read-only, and the AP-2538 wording and notes were fixed. R3 round 2 minors applied: the log's two AP-2538 cells were qualified, and the run state's status and correct-cases row were fixed.
- Gate D (R4 round 2 APPROVE): AP-2504 **stays in QC with the assignee unchanged**. All three rule checks fail: the pass rate is 63.6% (needs 90%), the stopping bug AP-2539 (High) is open, and Q-001 and Q-015 are Blocking. BUG-005 is open too but is not a stopping bug.
- R4 round 1 (REWORK 1/1/2) applied: E-1 stopping-bug row and status reason in the test report; E-2 the comment's Next line names AP-2539; E-3 BUG-005's Expected and Note lines cite other tickets only in the Note; E-4 the comment now tags Nicolas-Eric Tain (reporter) with Minh Lưu; E-5 the Q-015 file is not posted on AP-2504 — the story comment carries Q-015, and the file is kept for AP-2544 and AP-2550.
  - The story comment draft lists AP-2539, AP-2540 and AP-2541 as still open and the new bug as "pending — draft".
  - It tags Nicolas-Eric Tain (reporter) together with Minh Lưu and asks Minh to answer or confirm the questions.
  - An observation comment on AP-2538 is planned for s7 (raw codes gone, French labels not re-checked), with no status change.
- Not eligible for automation: the pass rate is below 90% and AP-2539 (High) is open.

**Left behind**
- Test data on Dev: quotes 6920–6924 (clients `client.stage.2504001/004/007/008/010.1123@yopmail.com`), the co-applicant on 6921, GAP contract **AVPG000087** (6922) and creditor contract **AVP000194** (6924). No invoice. Vehicle 915's VIN is unchanged.
- Still-open known bugs: AP-2539 (High, contract PDFs HTTP 500 — the stopping bug for this story), AP-2540, AP-2541.
- An observation for the AP-2545 run (R3 F-5): the owner card shows "Indian status certificate" and "Drivers license".
- Q-015 must also go on AP-2544 and AP-2550; the orchestrator passes it to those slots.
- Knowledge files changed: `domain` (qa-docs/quote-creation.md), a dated Dev entry for 2026-11-23.

**Files**
- [test report](qa-artifacts/5-testing-report/AP-2504_test-report.md), [bug report](qa-artifacts/5-testing-report/AP-2504_bug-report.md)
- [execution log 2026-11-23](qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2504_2026-11-23.md)
- Jira drafts: [new bug BUG-005](qa-artifacts/5-testing-report/comments/AP-2504_newbug-005_2026-11-23.md), [Q-015](qa-artifacts/5-testing-report/comments/AP-2504_question-Q-015_2026-11-23.md), [AP-2504 comment](qa-artifacts/5-testing-report/comments/AP-2504_comment_2026-11-23.md), [AP-2538 comment](qa-artifacts/5-testing-report/comments/AP-2538_comment_2026-11-23.md)
- Screenshots: `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2504/`. This covers the files carrying "Nov23", `AP-2504_Q-015_highlighted.png`, `AP2504_003-step3-LayoutFaultsHighlighted-Nov23_fail.png` and `AP2504_007-step4-values.txt`.
- [run state](qa-artifacts/.pipeline/AP-2504.md)

## Automation
Not run yet — not eligible (pass rate 63.6% < 90%, AP-2539 High open).
