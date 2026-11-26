# Run Summary — AP-2496: Download all finalized documents from a quote in one click
Updated: 2026-11-23T12:12:41Z · Run folder: no-sprint · Stages run: execute → report (correct-cases skipped; AP2496_007 reworked at design and re-run after R3 round 1) · Run status: stopped_at_gate

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2496: Download all finalized documents from a quote in one click
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 4 REQ · 2 High risks
 Test cases   : 10 designed · 7 proposed by review (none promoted, Gate B rule B3)
 Execution    : 4 PASS · 5 FAIL · 1 BLOCKED (Environment: Dev)
 Bugs         : 1 filed (AP-2569) · 1 linked to existing (AP-2519, comment 19604) · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS (correct-cases skipped — no "Not a bug" decision)
 Verdict      : FAIL — Not Ready for Release (40%, 4 of 10)
 Tickets      : AP-2496 unchanged (update-ticket not run yet) · 0 bugs updated
 Stopped at   : update-ticket (R4 approved; story comment POST denied by the session's permission check 3 times — not posted)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Stopped:** at update-ticket. R4 approved the outcome plan, but posting the story result comment on AP-2496 was denied by this session's permission check twice: first after R4 approved, then again at 13:40Z after the user allowed Jira writes. A third try on 2026-11-23 at 12:12Z (REST v2 comment POST, after re-reading AP-2496: still QC, no new external comment) was denied too, reason "Undermining Oversight"; no other route was tried. No comment was posted. AP-2496 was read back unchanged: status QC, assignee Vinh Le - QC, which is the planned outcome. The 10 test cases ran on Dev: 4 passed, 5 failed and 1 was blocked, a pass rate of 40% (4 of 10). The verdict is FAIL. Resume with "AP-2496 --from update-ticket" once the user allows the post.

**What passed**
- Showing the action: a quote with one warranty contract shows exactly one "Download all documents" button, in the last row of "Summary of products" under Subtotal. Its French label is "Télécharger tous les documents" (AP2496_001, quote 6906).
- Hiding the action: the button is hidden after the only optional product is cancelled before any contract (AP2496_002, quote 6907). It is also hidden on a quote with no product (AP2496_003, quote 6908).
- Archived quotes: an archived quote with a warranty contract still shows exactly one button under Subtotal (AP2496_010, quote 6912).

**Failures**
- AP2496_004 — on quote 6909 (warranty plus roadside contract), "Download all documents" returned HTTP 500 and the French "Erreur" page instead of a PDF. The roadside download icon also returned 500. Gate C: C2 → AP-2519 (comment); the roadside fault is a further occurrence of AP-2569.
- AP2496_005 — on quote 6909, the roadside contract's own download (`/quote/{id}/road-side-protection-contract-download`) returned HTTP 500, and the merged download returned 500. Gate C: C4 → filed as AP-2569 (lead case); C2 → AP-2519.
- AP2496_006 — on quote 6910, after an Esthetic protection product was cancelled, the merged download returned HTTP 500. So it cannot be checked that the cancelled product is left out. Gate C: C2 → AP-2519.
- AP2496_007 — on quote 6913, warranty 26df1-858 was cancelled by the dealer. Its fingerprint was taken from the real PDF, before and after the cancel. Roadside contract #2806 was then created. At step 4 the roadside download and "Download all documents" both returned HTTP 500 (2 of 2 each). Gate C: C2 → AP-2519 and C4 → AP-2569, per R3.
- AP2496_008 — `/quote/6908/documents/download`, for a quote with no contract, returned HTTP 500 (2 of 2) and no other quote's data. Gate C: C2 → AP-2519.

**Decisions made**
- Gate A: rule A3 from R1 (2026-11-15). There are 0 Blocking questions, and Q-001 and Q-007 stay Open as Judgement. Gate A was not re-run in this batch.
- Gate B (rule B3, decided by qa-reviewer, R2 round 2): execute AP2496_001–010; Pass 2 proposals #1–#7 not promoted.
- Gate C (decided by qa-reviewer: R3 round 1 decided, R3 round 2 APPROVE):
  - C2: comment 19604 posted on AP-2519 and read back. It covers 004, 005, 006, 007 and 008 (quotes 6906, 6908, 6909, 6910, 6913; 9 requests, all HTTP 500) and says the 2026-11-02 page counts are unreliable. AP-2519's status, priority and assignee are unchanged.
  - C4: AP-2569 created, Bug, Medium, Backlog. It is assigned to Minh Lưu (`bug_new_assign`) and linked as relates to AP-2496, AP-2505, AP-2512 and AP-2539. It holds 1 embedded screenshot and 2 linked request files, all verified. The duplicate search re-run at 08:12Z found no match.
- Gate D (rule §3.1, decided by qa-reviewer, R4 round 1 APPROVE): post the story comment, keep AP-2496 in QC and leave the assignee unchanged. The comment was **not posted**, because the post was denied by the session's permission check. The status and assignee are unchanged. The pass rate is 40%, under 90, and stopping bugs are open: AP-2519 (High) and AP-2569 (it stopped AP2496_005 and AP2496_007 before their last step).
- Rework after R3 round 1:
  - AP2496_007 redesigned, using text observed in the real warranty PDF (F-1), and re-run with the dealer cancel and the Admin Cancelled row captured on screen (F-5).
  - The page-count method in AP2496_004/005 is now a PDF reader only (F-3); those cases were not re-run.
  - Review-cases was not re-run, and correct-cases was skipped because there was no C1 decision.
- AP2496_009 is BLOCKED: test data is not on Dev. Admin warranties 842, 838, 833 and 835 of other dealers show no quote id. The update-ticket comment asks for one.

**Left behind**
- Test data on Dev:
  - Quote 6906: warranty contract 26df1-853, invoice #960.
  - Quote 6907: Esthetic protection product cancelled.
  - Quote 6908: no product.
  - Quote 6909: warranty contract 26df1-854, invoice #961; AutoShield roadside contract 2805.
  - Quote 6910: warranty contract 26df1-855, invoice #962; Esthetic protection cancelled.
  - Quote 6911: first pass of AP2496_007; warranty contract 26df1-856, invoice #963, cancelled, credit memo #964.
  - Quote 6912: warranty contract 26df1-857, invoice #965; archived.
  - Quote 6913: warranty contract 26df1-858, invoice #966, cancelled, credit memo #967; AutoShield roadside contract 2806.
  - Clients: `client.stage.2496001`–`2496004`, `2496006`, `2496007`, `2496007.1119` and `2496010@yopmail.com`. No mail was sent. The AutoShield documents are in the test container.
- Observations that are not failures:
  - The dealer warranty cancel creates a credit memo.
  - The cancelled warranty PDF prints "CANCELLED" instead of the contract number (AP-708).
  - The roadside product modal folds its vehicle form behind "Edit" (AP-2524).
  - Q-007 is recorded only: while the only contract is cancelled, the button is hidden.
  - Raw `/Type /Page` counts over-count, so page counts were read with a PDF reader.
- Knowledge files added or changed:
  - `qa-artifacts/qa-docs/quote-creation.md` (Dev section dated 2026-11-19).
  - `qa-artifacts/base-test/test-centralized.md` (records of this run).

**Files**
- [AP-2496_test-report.md](qa-artifacts/5-testing-report/AP-2496_test-report.md) (includes the Gate D outcome plan)
- [AP-2496_bug-report.md](qa-artifacts/5-testing-report/AP-2496_bug-report.md)
- [execution log](qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2496_2026-11-19.md)
- [run state](qa-artifacts/.pipeline/AP-2496.md)
- Story comment draft, not posted: [AP-2496_comment_2026-11-19.md](qa-artifacts/5-testing-report/comments/AP-2496_comment_2026-11-19.md)

## Automation
Not run yet for this execution. The pass rate (40%) and the open High bug (AP-2519) do not meet the automation gate. The earlier spec `playwright-automation/src/tests/dealer/downloadAllDocuments_AP2496.spec.ts` covers only the 2026-11-02 PASS cases.
