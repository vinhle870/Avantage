# Run Summary — AP-2536: Cancelling a quote's Chubb protection (gap/creditor insurance)
Updated: 2026-11-23T13:48:43Z · Run folder: no-sprint · Stages run: execute → update-ticket (correct-cases skipped; update-ticket draft only) · Run status: complete

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2536: Cancelling a quote's Chubb protection (gap/creditor insurance)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 5 REQ · 5 High risks
 Test cases   : 16 designed · 1 promoted at Gate B (AP2536_016)
 Execution    : 6 PASS · 0 FAIL · 10 BLOCKED (37.5%, 6 of 16) — Environment: Dev
 Bugs         : 0 filed · 1 linked to existing (AP-2539, High) · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS
 Verdict      : FAIL (not ready — 37.5% < 90%, no defect in the tested scope)
 Tickets      : AP-2536 unchanged (QC, Vinh Le - QC) · 0 bugs updated — 2 comments drafted, not posted
 Stopped at   : update-ticket (complete — draft only, Jira posts denied)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Result:** AP-2536 FAIL (not ready) — 6 of 16 test cases passed on Dev (37.5%), missing the 90% threshold; no case failed. 0 bugs filed, AP-2539 linked. Ticket comment not posted, because the session permission check denies Jira posts: the story comment and the AP-2539 comment are drafts in `qa-artifacts/5-testing-report/comments/`.

**What passed**
- Contract-number links (AP2536_001, 002): on Dev the GAP and creditor contract numbers on the quote page are red links with an external-link icon that open the contract's own page (`/quote/{id}/gap/insurance`, `/quote/{id}/chubb/insurance`) in the same tab, and the page loads with a "Cancel" button.
- Rows without a contract (AP2536_004): the GAP and creditor rows keep their "⋯" menu and show no contract link and no Cancel, also after a reload.
- Typed addresses (AP2536_007): the contract-page address of a quote with no contract, or of an unknown quote, gives a plain 404 page and creates nothing.
- Cancel pop-up (AP2536_008, 009): "Cancel" asks "Please provide a reason for cancellation" with exactly the five extended-warranty reasons; closing it without saving (Escape or a click outside) leaves the contract active.

**Failures**
- None. No case failed.

**Decisions made**
- Gate C (by reviewer — qa-reviewer R3 round 1, APPROVE 0/0/3, 2026-11-23T13:41:13Z): skipped, because the log has no FAIL. Nothing filed, linked as a duplicate or dismissed; correct-cases skipped (no C1 decision).
- R3 minors applied: m-1 the six helper scripts moved out of the evidence folder to the session scratchpad and the log's line 55 rewritten; m-2 the AP2536_004 step 5 values file now says plainly its capture time is a window (the exact second was not recorded); m-3 the AP2536_009 step 3 row lists the five creditor reasons read from the creditor pop-up's own list.
- file-bugs: AP-2539 (High, Backlog, open, still reproduces) linked as the known bug blocking AP2536_003; a "still reproduces" comment drafted with quote ids and the network file; no status change. Nothing new filed.
- Gate D plan (for R4, draft only): AP-2536 stays in QC with no assignee change. All three checks fail: pass rate 37.5% < 90%; AP-2539 is a stopping bug; Q-001, Q-006 and Q-007 are Open. Story comment drafted, tagging the reporter Nicolas-Eric Tain and Minh Lưu, referring to the questions already asked in comment 19593 (not re-asked), with the Q-001, Q-002, Q-004 and Q-011 observations as records only.
- Gate D (by reviewer — R4 round 1 APPROVE 0/0/4): decided, draft only. AP-2536 stays in QC, assignee unchanged; no status change on AP-2539. Story comment edited per R4 (only the Q-001 context kept as a record; "No screenshot yet: Q-006, Q-007" added). Read back 2026-11-23T13:48Z: AP-2536 QC / Vinh Le - QC; AP-2539 Backlog / Ken Nguyen.
- R4 m-4: the AP2536_009 step 3 reason list in the log is annotated — it comes from the execute run's observation and has no saved snapshot; result unchanged.
- Verdict FAIL by the test plan's exit criteria (pass rate < 80%); no case failed, the gap is untested scope.

**Left behind**
- Test data on Dev: quotes 6935–6941 on vehicle 915 with clients `client.stage.2536001/002/003/004/007/008/009@yopmail.com` and a financing each; GAP contracts AVPG000088 (6935), AVPG000089 (6937), AVPG000090 (6940); creditor contracts AVP000195 (6936), AVP000196 (6937), AVP000197 (6941). No invoice or credit memo; nothing cancelled.
- Observations that are not failures: the PDF embedded on every contract page shows the French error page (AP-2539); the contract number is not shown as text on the contract page (Q-001 record); "Summary of products" lists Esthetic protection before Roadside Protection.
- Knowledge files added or changed: `qa-artifacts/qa-docs/chubb-insurance.md` (§8), `qa-artifacts/base-test/navigation-map.md` (Chubb row), `qa-artifacts/base-test/test-centralized.md` (AP-2536 records) — at execute.

**Files**
- [AP-2536_test-report.md](qa-artifacts/5-testing-report/AP-2536_test-report.md)
- [AP-2536_bug-report.md](qa-artifacts/5-testing-report/AP-2536_bug-report.md)
- [execution log](qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2536_2026-11-23.md)
- [run state](qa-artifacts/.pipeline/AP-2536.md)
- Comment drafts: [AP-2536](qa-artifacts/5-testing-report/comments/AP-2536_comment_2026-11-23.md) · [AP-2539](qa-artifacts/5-testing-report/comments/AP-2539_comment-2536_2026-11-23.md)

## Automation
Not run yet.
