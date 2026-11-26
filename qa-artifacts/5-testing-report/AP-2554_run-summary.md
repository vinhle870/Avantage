# Run Summary — AP-2554: [BUG-003][AP2505_005] — The roadside contract page does not pre-fill the quote's financing, lets the dealer change it, and saves the contract as "Cash" with no lender
Updated: 2026-11-19T05:56:45Z · Run folder: no-sprint · Stages run: design → review-cases (skipped) · Run status: stopped_at_gate (by --until review-cases, before Gate B; design only)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2554: The roadside contract page does not pre-fill the quote's financing … (bug re-test, design only)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : bug re-test — steps to reproduce are the requirement (analyze, plan skipped)
 Test cases   : 4 designed (0 BLOCKED at design) · 0 proposed by review (review-cases skipped for a bug)
 Execution    : not run (status In Progress — design only)
 Bugs         : 0 filed · 0 linked to existing · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired
 Verdict      : — (not executed)
 Tickets      : AP-2554 unchanged (In Progress) · 0 bugs updated
 Stopped at   : review-cases (--until review-cases; Gate B due, decided by qa-reviewer R2)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Stopped:** after review-cases (skipped for a bug), before Gate B. The orchestrator's reviewer decides Gate B (R2). The cases run in a later batch once AP-2554 reaches QC — resume with "AP-2554 --from execute".

**What passed**
- None. Nothing was executed: the ticket is In Progress, so the build on Dev may not contain the fix.

**Failures**
- None.

**Decisions made**
- Design: four re-test cases on Dev, each on its own new vehicle, client, quote and financing (VINs 2T1BURHE0NC554001–004, inboxes client.stage.2554001–004@yopmail.com). AP2554_001 checks that the page opens with the quote's purchase type, financed amount and rate. AP2554_002 checks that those three cannot be changed, also after a reload. AP2554_003 generates one roadside contract and checks that it is saved with a financed purchase type and that its PDF does not tick "Cash". AP2554_004 edits the quote's financing and checks that the page shows the new amount and rate.
- Judged (stated by both the bug's Expected line and AP-2546): Purchase type, Financed amount and Interest rate pre-filled from the quote and read-only. Purchase type CASH fails the pre-fill check, because CASH is the page's unfilled default on a financed quote (AP-2546 R2 ruling).
- Record-only: whether Financing company is pre-filled with the quote's lender, whether it is editable (the bug says read-only, AP-2546 says editable), the lender list's contents, and the phone format. Ken Nguyen's 2026-11-17 comment is treated as context, not an answer.
- AutoShield: only AP2554_003 submits the page, and only if AP2554_001 passed. Every contract id is logged, and the run stops if Dev reaches AutoShield production (AP-2543 Q-001). Every other case reads the page without submitting.
- Candidate questions for Gate B (not posted): CQ-1 Financing company pre-fill and editability; CQ-2 phone format; CQ-3 which purchase type a "Financing" quote should give; CQ-4 whether the AutoShield contract should carry the purchase type, given AP-2546's "Only save the financing company in road_side_protection_program".

**Left behind**
- Test data on Dev: None (no browser used).
- Observations that are not failures: today's AP-2553 re-test saw "Purchase type CASH" and "Financing company: Choose" on financed quotes 6874 and 6875 (Dev), recorded against this bug.
- Knowledge files added or changed: None.

**Files**
- [requirement capture](requirements/AP-2554-the-roadside-contract-page-does-not.md)
- [test cases](qa-artifacts/3-test-cases/AP2554_TestCases_001-004.md)
- [run state](qa-artifacts/.pipeline/AP-2554.md)

## Automation
Not run yet.
