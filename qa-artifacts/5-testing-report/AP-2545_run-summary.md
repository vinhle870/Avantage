# Run Summary — AP-2545: Standardize the owner form when generating a contract
Updated: 2026-11-23T15:09:15Z · Run folder: no-sprint · Stages run: update-ticket (this dispatch; earlier today execute → report) · Run status: complete (draft only)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2545: Standardize the owner form when generating a contract
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 4 REQ · 0 High risks
 Test cases   : 12 designed · 8 proposed by review (0 High, none promoted)
 Execution    : 7 PASS · 5 FAIL · 0 BLOCKED   (58.3 %, 7 of 12) — Environment: Dev
 Bugs         : 4 filed (drafts, pending) · 2 linked to existing (AP-2555, AP-2504 BUG-005 draft) · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS   (correct-cases skipped — no C1 decision)
 Verdict      : FAIL — Not Ready for Release
 Tickets      : AP-2545 stays QC, assignee unchanged (read back) · 6 drafts to post · 0 bugs updated (0 closed → Done, 0 reopened → In Progress)
 Stopped at   : — (update-ticket done, draft only — nothing posted to Jira)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Completed — draft only:** update-ticket ran in draft mode (no Jira writes, no browser). Gate D was approved by R4 round 1; AP-2545 was read back from Jira at 2026-11-23T15:09:15Z: status **QC**, assignee **Vinh Le - QC**, 0 comments — unchanged, as planned. Six drafts wait to be posted when Jira writes are allowed: BUG-A, BUG-B, BUG-C, BUG-D, the AP-2555 comment and the AP-2545 story comment.

**What passed**
- Saving the owner works on all five products: after a successful Generate Contract on the warranty, Esthetic protection, GAP, creditor and roadside pages, the quote's client carried every owner value edited on the page, and the Indian status certificate, Drivers license and both checkboxes were unchanged (AP2545_002, _004, _006, _008, _010).
- An emptied last name on the warranty page was refused inside the owner card, with an error count, no contract and no change to the client (AP2545_011).
- A second product's page pre-filled the owner saved by the first (AP2545_012).

**Failures**
- AP2545_001 (warranty page): headed "Owner identification", shows the Indian status certificate and Drivers license, no Distributor name — BUG-A (pending — draft).
- AP2545_003 (Esthetic page): no Address 2 and no Distributor name — BUG-B (pending — draft); heading "Owner identification" — AP-2555 (comment draft).
- AP2545_005 and AP2545_007 (GAP and creditor pages): show the Indian status certificate and Drivers license and add a required Date of birth — BUG-C (pending — draft); heading — AP-2504 BUG-005 (draft, not yet filed).
- AP2545_009 (roadside page): shows Drivers license and a Tax exemption band; no Company, Distributor name or Work phone — BUG-D (pending — draft). A dealer cannot record the buyer's company or work phone for a roadside contract.

**Decisions made**
- Gate C: file four new bugs, one per page (GAP and creditor together), comment on AP-2555 for the Esthetic heading, and link the GAP/creditor heading to the AP-2504 run's draft BUG-005 — rules C4, C2 and C3 → E2, decided by the reviewer (R3 round 1 APPROVE). All four are Medium, assigned to Minh Lưu, labelled qa-agent and stlc-automated, and relate to AP-2545 (BUG-A also AP-2555, BUG-D also AP-2505).
- R3's three minor findings were applied: the delivery-date alert is described as a pink alert box (F-1); every values and network file now says it was rebuilt at 14:52:12Z from the browser tool's output (F-2); the log states that the set-up for all 12 quotes was built first (F-3). No result changed.
- correct-cases stays skipped: no FAIL is "Not a bug" (C1).
- Gate D: decided — draft only (session permission check denies Jira posts), approved by the reviewer (R4 round 1 APPROVE 0/0/1). AP-2545 stays in QC with its assignee unchanged, because 58.3 % is below 90 %; no stopping bug and no Blocking question, so no one is mentioned. R4's optional F-1 was applied to the story comment (one bug per line, shorter Passed line).

**Left behind**
- Test data on Dev (Environment: Dev, from execute): quotes 6965–6976 (clients `client.stage.2545001`–`2545012@yopmail.com`); contracts 26df1-861, 26df1-862, PNA-0000000047, AVPG000092, AVP000199 and AutoShield 2832 (open); invoices #986, #987, #988. Nothing new in this dispatch.
- Observations that are not failures: the delivery-date note on the warranty page (pink alert box); "No applicant" alert on GAP/creditor quote pages; the stored privacy-policy checkbox; "Nanavut" in both province lists (AP-2490).
- Knowledge files added or changed: None in this dispatch (the execute dispatch updated `domain` and `test-data`).

**Files**
- [AP-2545_test-report.md](AP-2545_test-report.md)
- [AP-2545_bug-report.md](AP-2545_bug-report.md)
- Drafts: [BUG-A](comments/AP-2545_newbug-A_2026-11-23.md) · [BUG-B](comments/AP-2545_newbug-B_2026-11-23.md) · [BUG-C](comments/AP-2545_newbug-C_2026-11-23.md) · [BUG-D](comments/AP-2545_newbug-D_2026-11-23.md) · [AP-2555 comment](comments/AP-2555_comment-2545_2026-11-23.md) · [story comment](comments/AP-2545_comment_2026-11-23.md)
- [execution log](../4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md)
- [run state](../.pipeline/AP-2545.md)

## Automation
Not run yet. Not eligible this run: the automation gate needs ≥ 90 % (58.3 %).
