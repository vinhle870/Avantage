<!-- JIRA ACTION: post as comment on AP-2544 (story result comment, Gate D) — planned for s7, only after qa-reviewer R4 approves the outcome plan. Attach AP-2544_Q-015_highlighted.png (qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/). No status change (stays QC), assignee unchanged (Vinh Le - QC). Mentions: Nicolas-Eric Tain (AP-2544 reporter, accountId 557058:fd7f3bd0-545e-44ce-835d-ab014a39ed06, checked in Jira 2026-11-23), then Minh Lưu (557058:676a1873-d151-4fe3-9016-60f809abcd48). Q-015 is posted once, inside this comment. Replace each "pending — draft" with the bug key once BUG-001/002/003 are filed. DRAFT — not posted (draft mode, batch 2026-11-23). -->
h3. QA result — FAIL · Dev · 2026-11-23

*8/14 passed (57.1%, needs 90%)* · 6 failed · 0 blocked

*Failed / blocked:*
* AP2544_001 — warranty: no In service date input; card headed "Vehicle identification" — AP-2582, AP-2583
* AP2544_002 — Esthetic: no In service date input (heading pending Q-015) — AP-2582
* AP2544_003 — GAP: no In service date input (heading pending Q-015) — AP-2582
* AP2544_004 — Creditor: no In service date input (heading pending Q-015) — AP-2582
* AP2544_005 — Roadside: In service date only in Program Summary (heading, column pending Q-015) — AP-2582
* AP2544_012 — Roadside Delivery date 2026-11-10 saved as 2026-11-09 — AP-2584
*Passed:* 006–011, 013, 014

*Bugs:*
* AP-2582 (Medium) — Generate Contract pages: the vehicle card has no In service date input (missing on Extended warranty, Esthetic, GAP and Creditor; only in Program Summary on Roadside)
* AP-2583 (Low) — Extended warranty Generate Contract page: the vehicle card is headed "Vehicle identification" instead of "Vehicle information"
* AP-2584 (Medium) — Roadside Generate Contract saves the Delivery date one day earlier than typed (2026-11-10 saved as 2026-11-09)
*Questions:* [~accountid:557058:fd7f3bd0-545e-44ce-835d-ab014a39ed06] [~accountid:557058:676a1873-d151-4fe3-9016-60f809abcd48]
* Q-015 — AP-2544 names the vehicle card “Vehicle information” and shows it above “Owner information”. AP-2504 AC 2 (GAP / creditor) and AP-2506 AC 2 (Esthetic) name it “Vehicle identification” in the left column. AP-2505 AC 2 (Roadside) names it “Vehicle identification” in the right column, next to “Program Summary”. Dev shows “Vehicle identification” on all five pages, in the right column on Roadside. Which heading is intended, and on Roadside, which column?

*Q-015* — red boxes: the vehicle-card heading "Vehicle identification" (the subject of Q-015) and, for reference, the summary heading "Program Summary" (GAP contract page, quote 6951)
!AP-2544_Q-015_highlighted.png|width=700!

*Next:* Not moved — stays in QC: pass rate 57.1% (needs 90%) and Q-015 unanswered. Re-test after the three bugs are fixed and Q-015 is answered.
