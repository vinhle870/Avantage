# Run Summary — AP-2535: Cancelling a quote's Esthetic protection
Updated: 2026-11-23T13:26:41Z · Run folder: no-sprint · Environment: Dev · Stages run: execute → file-bugs → report → update-ticket (correct-cases skipped; update-ticket draft only) · Run status: complete

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2535: Cancelling a quote's Esthetic protection
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 5 REQ · 0 High risks (4 Medium, 2 Low)
 Test cases   : 10 designed · 7 proposed by review (not promoted, Gate B rule B3)
 Execution    : 9 PASS · 0 FAIL · 1 BLOCKED (90%, 9 of 10)
 Bugs         : 0 filed · 1 linked to existing (AP-2512, High) · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS
 Verdict      : CONDITIONAL PASS (worker result: BLOCKED)
 Tickets      : AP-2535 unchanged (QC, Vinh Le - QC) · 0 bugs updated · 2 comment drafts
 Stopped at   : — (complete; update-ticket done as drafts only)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Stopped:** — the run is complete. Update-ticket ran in draft mode: the session permission check denies Jira posts, so the two comments are drafts for the QA to post. The ticket was read back from Jira at 2026-11-23T13:26:41Z: AP-2535 is in QC, assigned to Vinh Le - QC, unchanged.

**What passed**
- All ten cases ran on Dev on 2026-11-23, each on its own new quote and Esthetic protection contract. Nine passed. The contract number on the quote page is a red link that opens the contract's own page (001). That page matches the mock-up (002). "Cancel" offers exactly the five extended-warranty reasons (004). Leaving the pop-up without "Save" keeps the contract active (005). "Save" cancels it with the message "The Esthetic protection contract is cancelled successfully", and the reason and date survive a reload (006). The quote page marks the contract "Cancelled" the same way as a cancelled extended warranty (007). A second "Cancel" from a page opened earlier cannot save again (008). The contract address on a quote with no contract answers "not found" and changes nothing (009). A contract whose invoice is paid in full offers no "Cancel" (010, recorded only).

**Failures**
- None. One case is BLOCKED: AP2535_003 could not check the contract PDF, because the dealer PDF address still answers HTTP 500 on Dev (AP-2512, High, open). The Admin contract page does render the same contract's PDF.

**Decisions made**
- Gate B (rule B3, decided by the independent qa-reviewer, R2 round 2): the ten current cases were executed.
- R3 round 1 sent back REWORK (0 blocker, 1 major, 4 minor). F-1: AP2535_009 steps 4–5 were re-run read-only, with a values file and a new screenshot, and still pass. F-3: the AP2535_006 wording now says the Admin page renders the PDF. F-5: the evidence count was corrected. F-2 and F-4 wait for the next design pass. R3 round 2 approved, with no findings.
- Gate C was skipped by the reviewer, because no case failed. Correct-cases was skipped too, because there was no "Not a bug" decision.
- File-bugs: no new bug was filed. AP2535_003 is listed as BLOCKED by AP-2512, which is linked to this run.
- Gate D (rule §3.1), approved by the independent qa-reviewer (R4 round 1, APPROVE, 0/0/2) — decided, draft only:
  - The pass rate is 9 ÷ 10 = 90%, which meets the threshold.
  - No Blocking question is open.
  - AP-2512 is a stopping bug: it is High and it blocks AP2535_003.
  - So AP-2535 is not moved: it stays in QC and the assignee stays Vinh Le - QC. Read back from Jira at 2026-11-23T13:26:41Z: QC / Vinh Le - QC.
  - The story comment draft asks Q-001 (may a paid contract be cancelled?). It tags the reporter, Nicolas-Eric Tain (read from Jira), and Minh Lưu. It ends "Not moved to Ready for release: AP-2512 blocks AP2535_003".

- Verdict mapping: the test report keeps "CONDITIONAL PASS"; the worker result reports BLOCKED, as the orchestrator ruled after R4, because AP-2512 blocks AP2535_003 and the story cannot move.

**Left behind**
- Test data on Dev:
  - Quotes 6925 to 6934, for clients `client.stage.2535001` to `2535010@yopmail.com`.
  - Contracts PNA-0000000035 to -43; quote 6933 has a product only. Of these, -40, -41 and -42 are cancelled, and -43 is paid.
  - Invoices 972 to 980, and payment #256 (Cash, $91.98) on invoice 980.
  - No credit memo was made.
- Drafts waiting for the QA to post:
  - On AP-2535: attach `AP-2535_Q-001_highlighted.png` first, then post `qa-artifacts/5-testing-report/comments/AP-2535_comment_2026-11-23.md`. No status change.
  - On AP-2512: post `qa-artifacts/5-testing-report/comments/AP-2512_comment-2535_2026-11-23.md`. No status change, no re-assignment. The AP-2428 run's AP-2512 draft is kept as it was.
- Observations that are not failures:
  - The cancelled icon is light red, the same as a cancelled extended warranty; mock-up A3 shows it grey.
  - The 404 page is in French despite `?_locale=en`.
  - The time and the user of a cancel are not shown anywhere (Q-005).
  - The invoice stays "Payment pending" after a cancel (Q-007).
  - "Download all documents" disappears after the quote's only contract is cancelled (Q-010).
  - The AP-1755 notification email could not be observed.
- Knowledge files added or changed: `qa-artifacts/qa-docs/quote-creation.md` (the cancel flow, and the Admin PDF note) and `qa-artifacts/qa-docs/billing-invoices.md` (the invoice tabs and the "Add payment" modal), both as dated Dev entries.

**Files**
- [AP-2535_test-report.md](qa-artifacts/5-testing-report/AP-2535_test-report.md)
- [AP-2535_bug-report.md](qa-artifacts/5-testing-report/AP-2535_bug-report.md)
- [execution-log_AP-2535_2026-11-23.md](qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2535_2026-11-23.md)
- [screenshots](qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/) — 30 PNG and 12 TXT (29 + 11 at the first execution, plus 1 + 1 from the R3 rework)
- [story comment draft](qa-artifacts/5-testing-report/comments/AP-2535_comment_2026-11-23.md) · [AP-2512 comment draft](qa-artifacts/5-testing-report/comments/AP-2512_comment-2535_2026-11-23.md)
- [run state](qa-artifacts/.pipeline/AP-2535.md)

## Automation
Not run yet. The automation gate is not met while AP-2512 (High) is open and linked to this run.
