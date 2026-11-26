# Run Summary — AP-2550: Update the checkout ux
Updated: 2026-11-23T16:13:54Z · Run folder: no-sprint · Stages run: execute → update-ticket · Run status: complete (draft only)

**Environment: Dev** (v2dev, registry `execution_env`)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2550: Update the checkout ux
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 6 REQ · 2 High risks
 Test cases   : 14 designed · 7 proposed by review (none promoted)
 Execution    : 13 PASS · 1 FAIL · 0 BLOCKED (92.9%)
 Bugs         : 1 drafted (not filed — draft mode) · 0 linked to existing · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS
 Verdict      : PASS
 Tickets      : AP-2550 unchanged — QC, Vinh Le - QC (draft: → Ready for release, assign Ken Nguyen) · 0 bugs updated
 Stopped at   : complete — update-ticket done as drafts only (session permission check denies Jira posts)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Result:** AP-2550 PASS — 13 of 14 test cases passed on Dev, meeting the 90% threshold. One bug drafted (BUG-001, Medium), not filed. Ticket comment not posted and ticket not moved, because the session permission check denies Jira posts: Gate D is decided as drafts for the QA, in R4's order. AP-2550 read back at 2026-11-23T16:13:54Z: status QC, assignee Vinh Le - QC.

**What passed**
- **Empty VIN, all five products:** on the warranty, Esthetic, GAP, creditor and roadside Generate Contract pages, an emptied VIN is refused. The hidden vehicle card opens by itself with the error and a red "1", and no contract is made.
- **Contract fields in the summary:**
  - warranty start date (an input) and sale price;
  - the five Esthetic fields (term, start, end, protection products, total);
  - the roadside purchase and delivery dates (inputs).

  GAP and creditor have a summary section, and its content is recorded.
- **Changed VIN and owner, all five products:** a VIN typed on the contract page is saved on the inventory vehicle. Owner edits reach the quote's client. Co-owner edits on GAP and creditor reach the quote's co-applicant. Six contracts were created this way.
- **Error counts:** each card that holds errors counts only its own errors — vehicle 1, owner 2, Product Summary 1 in AP2550_011; owner 1 and co-owner 1 in AP2550_014. A corrected VIN survives a refused submit and is saved by the next one.

**Failures**
- AP2550_011 — with the warranty page's Financing company emptied on a financed quote, the collapsed "Financing information" card shows a red "1" though it holds no error. The one Financing company error is counted on both that card and Product Summary (5 counted for 4 messages). Gate C: new bug, rule C4 → BUG-001 (Medium), drafted as `comments/AP-2550_newbug-001_2026-11-23.md`, not filed.

**Decisions made**
- Gate B (rule B3, by the qa-reviewer, R2 round 2): executed the 14 cases; review proposals #1–#7 were not promoted.
- R3 round 1 (REWORK): AP2550_011 was re-marked FAIL by a log edit only. R3 round 2 (APPROVE 0/0/1): its one minor finding is fixed — the correct-cases note now reads "skipped — Gate C has no C1 decision".
- Gate C (rule C4, by the qa-reviewer, R3 round 2): AP2550_011 → one new Medium bug, relates to AP-2550. The bug report holds this bug only, with no watch-list links.
- Gate D (rule §3.1, by the qa-reviewer — R4 round 1 APPROVE 0/0/2): decided — draft only. The QA's order:
  1. File BUG-001.
  2. Put its key in place of "pending — draft" in the story comment, bug report and test report.
  3. Read BUG-001 back. If its priority is High, post the comment with "Next: Stays in QC" and do not move the ticket.
  4. Post the story comment.
  5. Move AP-2550 to Ready for release.
  6. Assign it to Ken Nguyen.
  7. Read it back.
- R4 F-1: the test plan's exit-criterion wording is to be fixed at the next plan stage (recorded in the run state).
- Automation gate: met for AP2550_001–010 and 012–014 (92.9%, no open High or Highest bug). AP2550_011 is left out. Confirm BUG-001 is still Medium once filed.
- Run folder no-sprint (rule E3). No Jira write in this batch.

**Left behind**
- **Test data on Dev:** vehicles 1427–1439 and quotes 6989–7001.
  - Contracts: APOP01-863 (invoice #990), PNA-0000000049 (#991), AVPG000093, AVP000200, AutoShield #2836 / RHTWQ-2836 (open — never void), APOP01-864 (#992).
  - Changed VINs on vehicles 1432–1436 and 1438. Nothing was voided.
- **Known, not filed:**
  - co-applicant birth date shown one day early — AP-2541;
  - email and phone nobody entered — AP-2558;
  - warranty delivery-date banner — AP-2489 (closed, not a bug);
  - roadside delivery date saved one day early — AP-2544 draft.
- **Recorded for the product owner:** Q-010 — the warranty page stays editable after its contract. Q-013 — "Product Summary" vs "Program Summary".
- **Knowledge files changed this batch:** `domain` (qa-docs/quote-creation.md) and `test-data` (base-test/test-centralized.md), Dev 2026-11-23.

**Files**
- [AP-2550_test-report.md](AP-2550_test-report.md)
- [AP-2550_bug-report.md](AP-2550_bug-report.md)
- Drafts: [comments/AP-2550_newbug-001_2026-11-23.md](comments/AP-2550_newbug-001_2026-11-23.md) · [comments/AP-2550_story-comment_2026-11-23.md](comments/AP-2550_story-comment_2026-11-23.md)
- [execution log](../4-execution-results/no-sprint/execution-log_AP-2550_2026-11-23.md)
- [run state](../.pipeline/AP-2550.md)

## Automation
- Spec: `playwright-automation/src/tests/dealer/checkoutUx_AP2550.spec.ts` · tag `@AP-2550` · report [AP-2550_automation-report.md](../6-automation/AP-2550_automation-report.md)
- 13 of 13 PASSED cases automated — 13 passing, 0 fixme (two separate full runs on Dev, 13/13 each; R5 round 1 REWORK fixed — always-on set 7/7 twice, opt-in 6/6 once). **Approved at R5 round 2** (0/0/2 minor — record-only notes). AP2550_001 – _005, _013 and _014 run every time and create nothing. AP2550_006 – _009 and _012 run only with `ALLOW_CONTRACT_CREATION=true`, and AP2550_010 only with `ALLOW_AUTOSHIELD_CONTRACTS=true`, because each creates a contract that cannot be deleted.
- AP2550_011 — not automated: FAILED manually (collapsed Financing information card shows an error count with no error; new Medium bug, draft).
- PR not opened: --no-pr — the registry vcs base_branch `dev` lacks the automation framework (main only); the PR target is for the QA to decide.
