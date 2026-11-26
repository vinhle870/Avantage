# Run Summary — AP-2544: Standardize the vehicule section when generating a contract
Updated: 2026-11-23T14:45:09Z · Run folder: no-sprint · Stages run: execute → update-ticket (correct-cases skipped; update-ticket draft only) · Run status: complete · Environment: Dev

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2544: Standardize the vehicule section when generating a contract
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 6 REQ · 1 High risks (REQ-005: "saved in vehicle" not observable without database access)
 Test cases   : 14 designed (13 + 1 promoted at Gate B) · 7 proposed by review (1 High promoted)
 Execution    : 8 PASS · 6 FAIL · 0 BLOCKED (57.1%, 8 of 14) — Environment: Dev · 4 checks BLOCKED by Q-015
 Bugs         : 3 new (drafts, not filed: 2 Medium, 1 Low) · 0 linked to existing · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS (no C1 decision)
 Verdict      : FAIL
 Tickets      : AP-2544 unchanged (QC, assignee Vinh Le - QC — read back) · 0 bugs updated · draft only
 Stopped at   : complete (update-ticket in draft mode — nothing posted)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Result:** AP-2544 FAIL — 8 of 14 test cases passed on Dev, missing the 90% threshold. 3 bugs drafted (2 Medium, 1 Low), not filed. Ticket comment not posted, because this batch runs in draft mode (the session permission check denies Jira posts). AP-2544 was read back at 2026-11-23T14:45:09Z: still QC, assignee Vinh Le - QC.

**What passed**
- On all five Generate Contract pages the vehicle card is filled from the quote (price CA$22,000, not the inventory CA$18,000, Esthetic included). Every value except the VIN is read-only, and the 16 vehicle-form fields are shown with no manufacturer-warranty part.
- A VIN changed on the Extended warranty page (AP2544_006) or on the Roadside page (AP2544_014) is saved on the inventory vehicle and appears on a new quote (AP2544_007, AP2544_014).
- A blank VIN is refused with the message inside the vehicle card (AP2544_008, AP2544_011). A blank roadside In service date is refused, and no contract is created (AP2544_011).
- GAP and creditor contracts still generate as usual (AP2544_009, AP2544_010). Typing another vehicle's VIN leaves that other vehicle unchanged (AP2544_013).

**Failures**
- AP2544_001 (Extended warranty): there is no In service date input, and the card is headed "Vehicle identification" (AP-2503 names no heading, so AP-2544 decides). Gate C: BUG-001 and BUG-002, new (C4), pending — draft.
- AP2544_002 (Esthetic), AP2544_003 (GAP), AP2544_004 (Creditor): there is no In service date input. The heading check is BLOCKED by Q-015. Gate C: BUG-001, new (C4), pending — draft.
- AP2544_005 (Roadside): the In service date input is only in "Program Summary". The heading and column checks are BLOCKED by Q-015. Gate C: BUG-001, new (C4), pending — draft.
- AP2544_012 (Roadside): the Delivery date was typed as 2026-11-10 and saved as 2026-11-09. Gate C: BUG-003, new (C4), pending — draft. It relates to AP-2541, a date of birth displayed one day early whose stored value is correct, so it is not a duplicate.

**Decisions made**
- Gate B (rule B2, by reviewer, R2 round 2): execute AP2544_001–014.
- Gate C (rule C4 ×3, by reviewer, R3 round 2 APPROVE 0/0/2, after the round-1 rework 0/1/4):
  - BUG-001: Medium, AP2544_001–005.
  - BUG-002: Low, AP2544_001.
  - BUG-003: Medium, AP2544_012.
  - No C1, so correct-cases was skipped.
  - Q-015 applies to the heading checks of AP2544_002–005 and the Roadside column. It is raised once, extended, in the AP-2544 story comment draft, mentioning Nicolas-Eric Tain (reporter, checked in Jira), then Minh Lưu.
- AC 5's In service date save was **not tested**: there is no input on four pages, and no screen shows the saved date. Only the VIN part of AC 5 is proven. The re-test of BUG-001 re-runs AP2544_006, _007, _010 and _014 with the date typed.
- Gate D (by reviewer, R4 round 2 APPROVE 0/0/1, after the round-1 rework 0/1/3): decided — draft only. AP-2544 is not moved: it stays in QC with the assignee unchanged, because 57.1% is below 90% and Q-015 is Blocking and Open. No bug status changes. Drafts to post: the story comment (carries Q-015 once) and BUG-001, BUG-002, BUG-003, all assigned to Minh Lưu. No new bug is High.
- Draft mode: no Jira write was made.

**Left behind**
- Test data on Dev:
  - Vehicles 1401–1406 and 1408–1414. Vehicle 1406 now has VIN …544906, 1413 has …544914, and 1414 has …544001, the same VIN as 1401.
  - Quotes 6949–6955 and 6957–6964.
  - Contracts: APOP01-859 (invoice 981), PNA-0000000044 (invoice 982), PNA-0000000046 (invoice 985), AVPG000091, AVP000198, and AutoShield 2827 and 2828. All are open.
- Observations that are not failures:
  - The roadside add modal opens on the Make/Model step for new vehicles.
  - The text "No applicant" shows after a Chubb contract.
  - The roadside Home phone typed on the page is written back to the client.
  - An Esthetic invoice is "$80" in the flash and "$91.98" with tax.
- Knowledge files added or changed: qa-artifacts/qa-docs/quote-creation.md (2026-11-23 Dev section) and qa-artifacts/base-test/test-centralized.md (AP-2544 records line).

**Files**
- [AP-2544_test-report.md](qa-artifacts/5-testing-report/AP-2544_test-report.md)
- [AP-2544_bug-report.md](qa-artifacts/5-testing-report/AP-2544_bug-report.md)
- [execution log](qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md)
- [run state](qa-artifacts/.pipeline/AP-2544.md)
- Drafts: qa-artifacts/5-testing-report/comments/AP-2544_newbug-001_2026-11-23.md, AP-2544_newbug-002_2026-11-23.md, AP-2544_newbug-003_2026-11-23.md, AP-2544_story-comment_2026-11-23.md

## Automation
Not run yet.
