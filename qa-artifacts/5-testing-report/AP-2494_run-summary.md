# Run Summary — AP-2494: Quotes list: replace "Produits" with "Contracts" and add quote search
Updated: 2026-11-19T06:45:14Z · Run folder: no-sprint · Stages run: file-bugs → report, update-ticket · Run status: done

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2494: Quotes list: replace "Produits" with "Contracts" and add quote search
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 5 REQ · no High risk left open
 Test cases   : 19 executed (refreshed 2026-11-19, Gate B rule B3 — no promotion)
 Execution    : 18 PASS · 1 FAIL · 0 BLOCKED · 0 SKIPPED — 94.7% (18 of 19) on Dev
 Bugs         : 0 filed · 1 linked to existing (AP-2517, comment 19602) · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS (correct-cases skipped — no C1)
 Verdict      : PASS
 Tickets      : AP-2494 QC → Ready for release, assigned Ken Nguyen, comment 19603 · 1 bug updated (AP-2517 comment; 0 → Done, 0 → In Progress)
 Finished at  : update-ticket (Gate D applied by reviewer R4)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Finished:** update-ticket — Gate D applied by the reviewer (R4 round 1): result comment 19603 posted on AP-2494 and read back, AP-2494 moved QC → Ready for release and assigned to Ken Nguyen (read back). Earlier the same batch run (Wave 2 slot 4) applied Gate C and wrote the test report (verdict PASS, 18 of 19 = 94.7% on Dev). Environment: Dev.

**What passed**
- Column header: both tabs of the dealer quote list show "Contracts" (French "Contrats") and no "Produits" column (AP2494_001–003).
- Contracts column: each generated contract appears by its number as plain text — warranty `26df1-852`, roadside `2803`, creditor `AVP000188`, GAP `AVPG000080`, Permaplate `PNA-0000000030` (AP2494_004–007, _009).
- Several contracts on one quote appear one per line with no blank line; a quote with no contract has an empty cell; a product saved without a contract adds nothing (AP2494_008, _011, _012).
- Search: quote name, client first name, last name, email, full and reversed name, and VIN — partial and in any letter case — find the right quotes; a no-match term shows "No entities found"; an empty search restores the list; the Archived tab searches only archived quotes; another dealership's client and VIN are not found (AP2494_013–019).
- AP-2518 (roadside HTTP 500, High) is fixed: it is Done in Jira, and the three cases it blocked on 2026-11-02 now pass.

**Failures**
- AP2494_010 — the saved sale `AP2494-S-2494003` on quote 6900 is not listed in its Contracts cell, which shows only `2804` and `AVP000188` (last step of the case). Gate C: linked to AP-2517 (rule C2, by the reviewer) — "seen again" comment id 19602 posted and read back; no new bug.

**Decisions made**
- Gate C (rule C2, decided by the reviewer R3 round 1 2026-11-19): AP2494_010 → comment on existing AP-2517 — its summary "A saved sale contract number does not appear in the Contracts column of the quote list" names the same screen, field and wrong behaviour; AP-2517 had 0 comments before, so the comment was posted exactly once.
- Bug report and status refresh: AP-2518 read as Done (was shown Backlog); AP-2517 Backlog, Medium, assigned to Minh Lưu. AP-2461, AP-2508 and AP-2512 are not linked to AP-2494 (only duplicate-search candidates in 2026-11-02) and are not counted.
- Test report verdict PASS: 94.7% ≥ 90%, 0 Critical/High open, every High-priority case passed.
- Gate D (rule D §3.1/§3.2, decided by the reviewer R4 round 1 2026-11-19, apply_mode automatic): comment comment_AP-2494_2026-11-19.md posted unchanged (id 19603, read back, body matches the draft); AP-2494 QC → Ready for release (story_pass_status), then assigned to Ken Nguyen (story_pass_assign, accountId 5ae11c42b076312e0e25c600), both read back. No action on AP-2517 (Backlog) or AP-2518 (Done).
- R3 minors: F-1 — the AutoShield test-container evidence (contracts 2803/2804, documents under `autoshieldstorage.blob.core.windows.net/autoshieldcontarinertest/`) is cited from the R3 review record as an observation for AP-2543 Q-001 in the test report. F-2 — the AP-2494 roadside-modal note in quote-creation.md (no Make/Model/Year step, seen 06:10–06:27Z) is the current one; it supersedes the AP-2518 note of the same day (seen 04:21–04:29Z), and a line saying so was added.

**Left behind**
- Test data on Dev (from the execute run, unchanged here): quotes 6898–6905, vehicle 1399, contracts 26df1-852, 2803, 2804, AVP000188, AVPG000080, PNA-0000000030, sale AP2494-S-2494003, invoices #958/#959. Inboxes `client.stage.2494001`–`2494008` used.
- Tracker: comment 19602 on AP-2517 (Environment: Dev). Comment 19603 on AP-2494 (Environment: Dev); AP-2494 status Ready for release, assignee Ken Nguyen.
- Observations that are not failures: AutoShield contracts on Dev store their documents in the test container (AP-2543 Q-001); stale case-file facts listed in the test report (roadside modal, Permaplate number on the row, Esthetic "- None Selected -", quotes 6454/6460/6480/6481 still listed, delivery-date note).
- Knowledge files added or changed: qa-artifacts/qa-docs/quote-creation.md (`domain` — "current" note under the Dev 2026-11-19 AP-2494 roadside-modal bullet).

**Files**
- [AP-2494_test-report.md](qa-artifacts/5-testing-report/AP-2494_test-report.md)
- [AP-2494_bug-report.md](qa-artifacts/5-testing-report/AP-2494_bug-report.md)
- [execution log](qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md)
- [run state](qa-artifacts/.pipeline/AP-2494.md)
- AP-2517 comment: qa-artifacts/4-execution-results/comment_AP-2517_2026-11-19.md · story comment draft: qa-artifacts/5-testing-report/comments/comment_AP-2494_2026-11-19.md

## Automation
- Spec `playwright-automation/src/tests/dealer/quoteListContractsSearch_AP2494.spec.ts`, tag `@AP-2494` (Dev only, read-only; finds the 2026-11-19 quotes 6898–6905 by client email or quote name instead of fixed ids)
- 18 of 18 PASSED cases automated — 18 passing, 0 fixme (two clean runs on Dev after the R5 round-1 rework: F-1–F-6 and F-8 fixed, F-7 partly fixed)
- AP2494_010 — not automated: FAILED manually, known bug AP-2517
- PR skipped: `--no-pr` — base branch `dev` lacks the automation framework; reviewer R5 runs next. Report: `qa-artifacts/6-automation/AP-2494_automation-report.md`
