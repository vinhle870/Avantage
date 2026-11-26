<!-- JIRA ACTION: post as a comment on AP-2543 (story result comment, Gate D rule §3.1). This is the ONE comment to post: it carries Q-001 (Blocking), Q-002 and Q-004. The earlier Q-001 follow-up draft comments/AP-2543_comment_2026-11-23.md is SUPERSEDED (R4 F-2) — do not post it. Attach AP-2543_Q-002_highlighted_Nov23.png and AP-2543_Q-004_highlighted_Nov23.png (qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/). No status change: AP-2543 stays in QC, assignee stays Ken Nguyen — pass rate 55.6% (5 of 9) is below 90% and Q-001 (Blocking) is still Open. No bug filed or linked. Mentions: Minh Lưu (557058:676a1873-d151-4fe3-9016-60f809abcd48), reporter Nicolas-Eric Tain (557058:fd7f3bd0-545e-44ce-835d-ab014a39ed06, confirmed in Jira 2026-11-23T14:00Z) and Ken Nguyen (5ae11c42b076312e0e25c600, story_pass_assign in tools.md — resolved by a read-only Jira user lookup 2026-11-23T14:07:57Z: "Ken Nguyen", active, atlassian account; also the current assignee of AP-2543). DRAFT — not posted (session permission check denies Jira posts); approved by qa-reviewer R4 round 2 (APPROVE 0/0/0); Gate D recorded 2026-11-23T14:07:57Z. After posting, verify the three mentions render on the v3 read-back. -->
h3. QA result — FAIL (not ready: the void is untested) · Dev · 2026-11-23

*5/9 passed (55.6%, needs 90%)* · 0 failed · 4 blocked — no defect found

*Failed / blocked:*
* AP2543_004 — no paid or voided contract on Dev; a voided one needs Q-001 — Q-004, Q-001
* AP2543_006 — "Submit" void not run until the AutoShield test server is confirmed — Q-001
* AP2543_007 — quote page "Cancelled" marker needs a voided contract — Q-001
* AP2543_008 — second "Submit" from a stale tab not run — Q-001
*Passed:* 001–003, 005, 009

*Bugs:* None
*Questions:* [~accountid:557058:676a1873-d151-4fe3-9016-60f809abcd48] [~accountid:557058:fd7f3bd0-545e-44ce-835d-ab014a39ed06] [~accountid:5ae11c42b076312e0e25c600]
* Q-001 — Thanks for 19606. Does a void sent from Dev go only to the AutoShield test server (autoshield-test.azurewebsites.net), so no real customer's coverage can be cancelled? Minh, please confirm yes or no.
* Q-002 — Should the Roadside contract page keep its AutoShield field list (as on Dev) or follow mock-up A2's layout?
* Q-004 — Can a paid or other non-OPEN_ Roadside contract exist on Dev for dealer 1380? All 19 are OPEN_SUBMITTED.
*No screenshot yet:* Q-001 — it is about the environment set-up, so there is no screen to show.

*Q-002* — the "Status Code" field of the AutoShield field list, outlined in red (contract 2826)
!AP-2543_Q-002_highlighted_Nov23.png|width=700!
*Q-004* — contract 2697, the oldest of the 19 on Dev: Status Code OPEN_SUBMITTED, outlined in red (all 19 read the same — execution log, AP2543_004 step 2)
!AP-2543_Q-004_highlighted_Nov23.png|width=700!

*Observations (not filed):* each generated contract's PDF is titled "Protection Hasards Routiers ILLIMITÉ" while the product is "PNEU + ROUE". The quote page shows the delivery date one day early (Nov 22, 2026).

*Next:* Stays in QC — re-test AP2543_004 and 006–008 after Q-001 is answered by Minh Lưu or Nicolas-Eric Tain.
