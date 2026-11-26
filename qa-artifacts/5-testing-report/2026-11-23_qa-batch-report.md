# QA Batch Report — 2026-11-23
Generated: 2026-11-24 · Selected: 31 (ready for QA: 30, assigned to me: 31) · Tested: 15 · Skipped: 16
Environment: Dev (v2dev). Carries on from batch 2026-11-19, which paused after 5 slots; that batch's results are listed at the end.

**Draft mode.** The session permission check refused every Jira post, three times. The refusal reasons were "Unsanctioned Communication", "Destructive or Unwanted Actions" and "Undermining Oversight". Nothing in this batch was written to Jira. Every comment, new bug, question and status move is a draft file in `qa-artifacts/5-testing-report/comments/`. Each draft opens with a `<!-- JIRA ACTION: … -->` line that says exactly what to do with it in Jira. Every ticket's status and assignee were read back from Jira after its slot, and none had changed.

## Summary
One story, AP-2550 (checkout UX), passed: 13 of 14 cases, with no blocking question and no stopping bug. It is ready to move to Ready for release once you file its Medium bug and post its comment. Its 13 passed cases are automated, and the automation review approved them; no PR was opened.

The other 14 stories stay in QC. Five of them failed real checks:
- AP-2428, AP-2504, AP-2544, AP-2545 and AP-2546 are held by the contract-page standardisation work, which is only partly on Dev.
- AP-2496 and AP-2535 are held by the PDF download bugs AP-2519 and AP-2512.

The check-out stories found almost no defects. AP-2543, 2551, 2559, 2560, 2562 and 2567 are held by unanswered author questions.

**The one thing to do first:** post the drafts, filing the bug drafts before the comments that name them. Then get Nicolas-Eric Tain or Minh Lưu to answer the open check-out questions.

| Verdict | Tickets |
|---|---|
| Ready for release | AP-2550 (after its bug is filed and confirmed Medium; draft action) |
| Not ready — failed | AP-2496, AP-2428, AP-2504, AP-2544, AP-2545, AP-2546 |
| Not ready — blocked | AP-2535 (AP-2512 blocks 003; 90%, no FAIL) |
| Waiting on author | AP-2536, AP-2543, AP-2551, AP-2559, AP-2560, AP-2562, AP-2567 |
| Parked by reviewer | AP-2428 case 007 only (Cost Price vs Total conflict with AP-2506) |
| Design only (build not in QA) | — (AP-2554 was designed on 2026-11-19; it is In Progress) |
| Skipped | AP-2502 (AP-2542 In Progress); AP-2505 (AP-2554 In Progress, AP-2569 Backlog); AP-2554 (In Progress); AP-1948, 2225, 2374, 2377, 2434, 2477, 2493, 2497, 2498, 2499, 2501, 2503, 2506 (P7/P9: every linked bug still in Backlog) |

## Per ticket
| Ticket | Plan | Verdict | PASS | FAIL | BLOCKED | Bugs filed (drafts) | Automated | Report |
|---|---|---|---|---|---|---|---|---|
| AP-2496 | resume (s7) | FAIL | 4 | 5 | 1 | — (AP-2569 filed 11-19) | — | [summary](AP-2496_run-summary.md) |
| AP-2428 | resume | FAIL | 9 | 3 | 4 | 1 (BUG-005, Low) | — | [summary](AP-2428_run-summary.md) |
| AP-2504 | resume | FAIL | 7 | 3 | 1 | 1 (BUG-005, Medium) | — | [summary](AP-2504_run-summary.md) |
| AP-2535 | resume | BLOCKED (CONDITIONAL PASS) | 9 | 0 | 1 | — | — | [summary](AP-2535_run-summary.md) |
| AP-2536 | resume | FAIL | 6 | 0 | 10 | — | — | [summary](AP-2536_run-summary.md) |
| AP-2543 | re-plan with answer | FAIL | 5 | 0 | 4 | — | — | [summary](AP-2543_run-summary.md) |
| AP-2544 | resume | FAIL | 8 | 6 | 0 | 3 (2 Medium, 1 Low) | — | [summary](AP-2544_run-summary.md) |
| AP-2545 | resume | FAIL | 7 | 5 | 0 | 4 (Medium) | — | [summary](AP-2545_run-summary.md) |
| AP-2546 | resume | FAIL | 6 | 5 | 0 | 1 (Medium) | — | [summary](AP-2546_run-summary.md) |
| AP-2550 | resume | PASS | 13 | 1 | 0 | 1 (Medium) | 13 TCs | [summary](AP-2550_run-summary.md) |
| AP-2551 | resume | BLOCKED (CONDITIONAL PASS) | 7 | 0 | 1 | — | — | [summary](AP-2551_run-summary.md) |
| AP-2559 | resume | FAIL (no defect) | 3 | 0 | 8 | — | — | [summary](AP-2559_run-summary.md) |
| AP-2560 | resume | FAIL (no defect) | 8 | 0 | 3 | — | — | [summary](AP-2560_run-summary.md) |
| AP-2562 | resume | FAIL (no defect) | 6 | 0 | 1 | — | — | [summary](AP-2562_run-summary.md) |
| AP-2567 | resume | FAIL (no defect) | 12 | 0 | 3 | — | — | [summary](AP-2567_run-summary.md) |

## Ticket details

### AP-2496 — Download all finalized documents
**FAIL — 4 PASS / 5 FAIL / 1 BLOCKED (40%)**
- **Where it is:** s7 · QC → unchanged · Vinh Le - QC.
- **Failures:** AP2496_004–008. The download-all address still returns HTTP 500 (AP-2519, High). The roadside row download also returns 500 (AP-2569, filed 2026-11-19).
- **Decisions:** Gate D (comment only) was approved at R4 on 2026-11-19. The post was then denied three times, so it remains a draft.
- **Needs someone:** you post `AP-2496_comment_2026-11-19.md`. AP2496_009 needs another dealership's quote id.
- **Left behind:** quotes 6906–6913, warranties 26df1-853 to 858 (858 cancelled), AutoShield 2805 and 2806.

### AP-2428 — Dealer Permaplate Contract
**FAIL — 9 / 3 / 4 (56%)**
- **Where it is:** s7 (draft) · QC → unchanged.
- **Failures:**
  - 005: heading reads "Owner identification" (AP-2555).
  - 006: options shown as a bullet list, not a table (new BUG-005, Low).
  - 010: PDF download returns HTTP 500 (AP-2512).
- **Decisions:** R3 parked 007, because AP-2428 AC 1 says "Cost Price" and AP-2506 AC 2 says "Total". R4 approved after 5 edits.
- **Needs someone:** the author must say "Cost Price" or "Total". Q-001 and Q-003 are open. AP-2513 and AP-2514 no longer reproduce (comment drafts written).
- **Left behind:** quotes 6914–6919, PNA-0000000031 to 34.

### AP-2504 — Generate contract: GAP/Creditor
**FAIL — 7 / 3 / 1 (63.6%)**
- **Failures:** 003, 006 and 010 fail on one layout defect (new BUG-005, Medium): the financing card is in the right column, the details open with an arrow instead of "More", and the heading reads "Owner identification".
- **Decisions:** the heading points ("Vehicle identification", "Program Summary") were made BLOCKED under a new question about card headings (named Q-015 on AP-2504). AP-2539 (High) is a stopping bug.
- **Needs someone:** the heading question goes to Nicolas-Eric Tain and Minh Lưu. Q-001 is open.
- **Left behind:** quotes 6920–6924, AVPG000087, AVP000194.

### AP-2535 — Cancelling Esthetic protection
**BLOCKED — 9 / 0 / 1 (90%)**. Cancel works end to end. AP-2512 (High) blocks 003, so the story is not moved.
- **Left behind:** quotes 6925–6934, PNA-35 to 43 (three of them cancelled), cash payment #256.

### AP-2536 — Cancelling Chubb protection
**FAIL (no defect) — 6 / 0 / 10 (37.5%)**. Q-001, Q-006 and Q-007 (comment 19593) are unanswered. AP-2539 blocks 003.
- **Left behind:** quotes 6935–6941; AVPG000088–90 and AVP000195–197 (none cancelled).

### AP-2543 — Voiding Roadside protection
**FAIL (no defect) — 5 / 0 / 4 (55.6%)**
- Ken Nguyen answered Q-001 (comment 19606), but the answer does not count. He is in not_developers, and part (b) reads two ways.
- The void steps were never submitted.
- One story comment draft carries Q-001, Q-002 and Q-004. Do **not** post `AP-2543_comment_2026-11-23.md`; it is superseded.
- **Left behind:** quotes 6942 and 6944–6948, AutoShield 2822–2826 (open).

### AP-2544 — Standardize vehicle section
**FAIL — 8 / 6 / 0 (57.1%)**. Three new bugs:
- BUG-001 (Medium): no In service date input.
- BUG-002 (Low): warranty heading.
- BUG-003 (Medium): roadside delivery date saved one day early.

The heading and column checks are BLOCKED by the widened heading question.
- **Left behind:** vehicles 1401–1414 (1401 and 1414 share a VIN on purpose), quotes 6949–6964, 7 contracts.

### AP-2545 — Standardize owner form
**FAIL — 7 / 5 / 0 (58.3%)**. Every product page's owner card has the wrong field set: four new Medium bugs, A to D, one per page. There is also a heading comment on AP-2555.
- **Left behind:** quotes 6965–6976, one contract of each type.

### AP-2546 — Standardize Financing section
**FAIL — 6 / 5 / 0 (54.5%)**
- The financing details open with an arrow, not "More", on 4 pages (new BUG-001, Medium).
- Roadside still pre-fills CASH and its financing can be edited (AP-2554, High, stopping).
- New Q-012: AP-2546 says the financing company is editable, AP-2505 says read-only.
- **Left behind:** vehicles 1415–1425, quotes 6977–6987, PNA-48, AutoShield 2833 and 2834.

### AP-2550 — Update the checkout UX
**PASS — 13 / 1 / 0 (92.9%)**. The 100% first run was wrong. R3 changed 011 to a FAIL: a collapsed card shows an error count with no error inside it (new BUG-001, Medium).
- **Plan:** file the bug, check that it is still Medium, post the comment, move to Ready for release and assign to Ken Nguyen.
- **Automation:** 13 TCs, approved at R5 round 2. Seven tests always run; six that create contracts are opt-in through `ALLOW_CONTRACT_CREATION` and `ALLOW_AUTOSHIELD_CONTRACTS`.
- **Left behind:**
  - Manual run: vehicles 1427–1439, quotes 6989–7001, 6 contracts.
  - Automation: vehicles 1451–1487, quotes 7013–7049, 35 contracts, invoices #1001–#1017.

### AP-2551 — Generate all quote contract
**BLOCKED (no defect) — 7 / 0 / 1 (87.5%)**
- One click creates every contract, and the submit guard worked.
- Q-002 is still open.
- New Q-013: check-out still offers "Generate Contract" after every contract exists.
- **Left behind:** quotes 7004–7010; on 7009 and 7010, nine contracts across the product types.

### AP-2559 / AP-2560 / AP-2562 / AP-2567 — check-out wizard
None of the four failed a case; each is held by unanswered questions.

| Ticket | Result | Held by |
|---|---|---|
| AP-2559 | 3 / 0 / 8 | its own Q-015 (comment 19597) |
| AP-2560 | 8 / 0 / 3 | Q-001 (19599); a client with no Work phone cannot be created |
| AP-2562 | 6 / 0 / 1 | Q-003 (19600) |
| AP-2567 | 12 / 0 / 3 | Q-001, Q-002, Q-003 (19601) |

- **AP-2567:** the first run's 3 failures came from test vehicles without kilometers or price. The cases were corrected and re-run, and all passed. New questions: Q-018 (Step 1 asks for fields it does not show) and Q-019 (errors not shown on arrival).
- **Left behind:**
  - Vehicles 1488–1523 and quotes 7050–7085.
  - AP-2562: 26df1-880 and PNA-60.
  - AP-2567: PNA-61 and AutoShield 2850.

## Bugs filed in this batch (all drafts — nothing filed in Jira)
| Draft | Severity | Ticket | Summary |
|---|---|---|---|
| AP-2428_newbug-006 | Low | AP-2428 | Esthetic contract page lists selected products as a bullet list, not a table |
| AP-2504_newbug-005 | Medium | AP-2504 | GAP/creditor pages: financing card in right column, arrow instead of "More", "Owner identification" — **file first** |
| AP-2544_newbug-001 | Medium | AP-2544 | No In service date input in the vehicle card |
| AP-2544_newbug-002 | Low | AP-2544 | Warranty vehicle card headed "Vehicle identification" |
| AP-2544_newbug-003 | Medium | AP-2544 | Roadside delivery date saved one day early |
| AP-2545_newbug-A–D | Medium ×4 | AP-2545 | Owner card field set wrong on warranty / Esthetic / GAP+creditor / Roadside |
| AP-2546_newbug-001 | Medium | AP-2546 | Financing details open with an arrow, not "More" (after AP-2504 BUG-005) |
| AP-2550_newbug-001 | Medium | AP-2550 | Collapsed card shows an error count with no error |

Comment drafts on existing bugs: AP-2512 (×2), AP-2513, AP-2514, AP-2538, AP-2539, AP-2554, AP-2555 (×2). Question draft: Q-012 on AP-2505.

## Open questions
- **AP-2428:** Q-001 and Q-003, plus "Cost Price or Total?". Author: Ken Nguyen, reporter; answer must come from Minh Lưu.
- **AP-2504 / AP-2544 / AP-2550:** the card-heading question ("Vehicle identification/information", "Program/Product summary"; named Q-015 on AP-2504). AP-2504 Q-001 is also open. Author: Nicolas-Eric Tain.
- **AP-2505 / AP-2546:** Q-012, financing company editable or read-only. Author: Nicolas-Eric Tain.
- **AP-2536:** Q-001, Q-006, Q-007 (comment 19593).
- **AP-2543:** Q-001, void on Dev safe? Needs Minh Lưu or Nicolas-Eric Tain to confirm Ken's answer.
- **AP-2551:** Q-002 (19596) and the new Q-013.
- **AP-2559:** Q-015 (19597). **AP-2560:** Q-001 (19599). **AP-2562:** Q-003 (19600).
- **AP-2567:** Q-001, Q-002, Q-003 (19601) and the new Q-018, Q-019.

## Reviews
Every ticket passed R3 and R4 with an independent reviewer. Rework rounds:
- **R3:**
  - AP-2504, 2535, 2544, 2550 and 2567: rework once each.
  - AP-2428: case 007 parked.
- **R4:** AP-2504 and AP-2543 needed a rework once each.
- **R5:** AP-2550 had one rework round.

The review records are in `qa-artifacts/7-reviews/{KEY}_review.md`. Minor findings left open are listed in each run summary's Warnings.

## Automation pull requests — waiting for you
None opened.
- **AP-2550 (13 tests):** `checkoutUx_AP2550.spec.ts`, `ContractCheckoutFlow.ts` and `ContractCheckoutPage.ts` are untracked on local main.
- **AP-2494 (18 tests, batch 2026-11-19):** an uncommitted spec change and a `QuoteListFlow.ts` change.
- **AP-2518 / AP-2553:** untracked; they must ship together.

The registry PR target `dev` lacks the framework, so you choose the target.

## Batch 2026-11-19 results (paused batch, for the record)
| Ticket | Result | Jira |
|---|---|---|
| AP-2542 | Bug, FAIL 0/4 (form still 500) | In Progress (comment 19592) |
| AP-2518 | Bug, PASS | Done (19594); automated |
| AP-2553 | Bug, PASS | Done (19598); automated |
| AP-2494 | Story, PASS 18/19 | Ready for release, Ken Nguyen (19603); automated, 18 TCs |
| AP-2496 | Story, FAIL | listed above |
