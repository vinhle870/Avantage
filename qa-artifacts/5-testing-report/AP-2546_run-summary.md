# Run Summary — AP-2546: Standardize the Financing section when generating a contract
Updated: 2026-11-23T15:37:38Z · Run folder: no-sprint · Stages run: execute → update-ticket (correct-cases skipped — no C1; update-ticket draft only) · Run status: complete (draft only)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2546: Standardize the Financing section when generating a contract
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 4 REQ · 1 Blocking question open (Q-012, new at Gate C)
 Test cases   : 11 designed · 7 proposed by review (not promoted, rule B3)
 Execution    : 6 PASS · 5 FAIL · 0 BLOCKED (one check inside AP2546_008 parked on Q-012)
 Bugs         : 1 filed as draft (BUG-001, pending — draft) · 1 linked to existing (AP-2554) · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS (correct-cases skipped — no C1)
 Verdict      : FAIL
 Tickets      : AP-2546 → stays QC (assignee unchanged, read back 15:37Z) · 0 bugs updated (AP-2554 comment drafted)
 Stopped at   : update-ticket (complete — draft only, no Jira write)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Result:** AP-2546 FAIL — 6 of 11 test cases passed on Dev, missing the 90% threshold (54.5%). 1 bug drafted (BUG-001, pending — draft), AP-2554 linked. Ticket comment not posted, because the session permission check denies Jira posts (draft mode); all five drafts are ready in qa-artifacts/5-testing-report/comments/.

**What passed**
- No financing (Extended warranty): the contract page opens without error and shows no financing card and no invented value (AP2546_005).
- Esthetic page: the details close on a second click; a blank Product Summary "Financing company" is still refused (AP-2459 holds); the financing values survive the refused submit (AP2546_006).
- Esthetic contract: PNA-0000000048 and invoice #989 are generated from the redesigned page, and the quote's financing is unchanged (AP2546_007).
- Roadside: an emptied lender is accepted without an error (contract 2833). A lender changed to BMO is saved with AutoShield contract 2834 as lenderId 469. The quote keeps its own Desjardins financing (AP2546_009, _010). A quote with no financing shows empty roadside fields and invents nothing (AP2546_011).
- On all four non-roadside pages the resume shows the quote's exact values and the detail rows are collapsed on load (REQ-001, proven at step 3 of AP2546_001–004).

**Failures**
- AP2546_001 (Extended warranty), _002 (Esthetic), _003 (GAP), _004 (Creditor): the details open with an unlabelled arrow (tooltip "Financing details"), not "More" (AC 2 / REQ-002). Every value is correct. Gate C: new bug BUG-001, Medium (rule C4), pending — draft. It relates to AP-2546 and to AP-2504's draft BUG-005, which must be filed first, unchanged.
- AP2546_008 (Roadside): Purchase type is pre-filled CASH on a financed quote, and Purchase type, Financed amount and Interest rate can all be changed (REQ-003). Gate C: linked to AP-2554 (High, In Progress, rule C2) with a re-check comment drafted. AP-2554 is a stopping bug. The "Financing company can be changed" check is BLOCKED by the new Blocking question Q-012 (AP-2546 vs AP-2505 AC 3).

**Decisions made**
- Gate A (rule A3, by reviewer, 2026-11-19): continue, nothing posted — 0 Blocking, 9 Judgement, 2 Info questions.
- Gate B (rule B3, by reviewer, R2 round 1 APPROVE 0/0/2): execute the current 11 cases; proposals #1–#7 not promoted.
- Gate C (by reviewer, R3 round 1 APPROVE 0/0/2): 001–004 → C4, new bug BUG-001. 008 → C2, AP-2554 comment. 008 company check → Q-012, Blocking, drafted in the AP-2546 story comment and on AP-2505. No C1, so correct-cases was skipped.
- Gate D (rules, by reviewer — R4 round 1 APPROVE 0/0/2): AP-2546 not moved — stays in QC, assignee unchanged (Vinh Le - QC); decided, draft only. All three checks fail: 54.5% < 90, AP-2554 is a stopping bug, Q-012 is Blocking + Open. Read back at 15:37Z: QC, Vinh Le - QC, 0 comments.
- Post order when Jira posts are allowed: (1) AP-2504 BUG-005, unchanged; (2) AP-2546 BUG-001 with BUG-005's key in its link and Note line; (3) AP-2554 comment; (4) Q-012 on AP-2505; (5) AP-2546 story comment. R4 F-1 applied to BUG-001's Environment line.
- Environment: Dev (registry execution_env). Run folder: no-sprint. Draft mode: no Jira write. Nicolas-Eric Tain was confirmed in Jira as reporter of AP-2546 and AP-2505. AP-2554 was read: High, In Progress.

**Left behind**
- Test data on Dev: vehicles 1415–1425 (VINs 2T1BURHE0NC546001–011), quotes 6977–6987 (clients client.stage.2546001–011@yopmail.com), Esthetic contract PNA-0000000048 (invoice #989, quote 6983), AutoShield contracts 2833 (quote 6985, RHTWQ-2833) and 2834 (quote 6986, RHTWQ-2834). All are open; none voided or cancelled.
- Observations that are not failures: on the four non-roadside pages the card is first in the right column; on the roadside page it is in the left column (recorded only — AP-2546 does not say where the card goes). After a refused Esthetic submit a red count "1" appears on "Financing information" although the error is in "Product Summary" (AP-2550 area). Contract 2834's lender name is empty although its lender id is saved (noted in the AP-2554 comment). The roadside lender is not required (Q-011).
- Knowledge files added or changed: qa-artifacts/qa-docs/quote-creation.md (new Dev section, AP-2546 s4); qa-artifacts/base-test/test-centralized.md (AP-2546 records).

**Files**
- [AP-2546_test-report.md](qa-artifacts/5-testing-report/AP-2546_test-report.md)
- [AP-2546_bug-report.md](qa-artifacts/5-testing-report/AP-2546_bug-report.md)
- [execution log](qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2546_2026-11-23.md)
- [run state](qa-artifacts/.pipeline/AP-2546.md)
- Drafts: qa-artifacts/5-testing-report/comments/AP-2546_newbug-001_2026-11-23.md, AP-2554_comment_2026-11-23.md, AP-2505_question-Q-012_2026-11-23.md, AP-2546_story-comment_2026-11-23.md

## Automation
Not run yet — not eligible (pass rate 54.5% < 90% and AP-2554, High, is open).
