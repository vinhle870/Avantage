<!-- JIRA ACTION: R4 round 1 APPROVE (2026-11-24T00:48:03Z, 0/0/3), Gate D rule §3.1 — ordered actions: (1) attach qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP-2551_Q-013_highlighted.png to AP-2551 (QA-added red boxes on a real screenshot of /quote/7009/checkout after generation; no text injected). AP-2551_Q-002_highlighted.png is already attached (attachment 14512, comment 19596) — do not upload it again; (2) post this story comment on AP-2551 with the mentions of Nicolas-Eric Tain (reporter, accountId 557058:fd7f3bd0-545e-44ce-835d-ab014a39ed06) and Minh Lưu (accountId 557058:676a1873-d151-4fe3-9016-60f809abcd48); (3) do NOT change the status — AP-2551 stays QC; (4) do NOT change the assignee (Vinh Le - QC); (5) read AP-2551 back (status QC, assignee unchanged, comment present with both mentions and both images). No bug to file or link. No automation (pass rate 87.5% < 90%). DRAFT — not posted, not attached, not moved: Gate D decided — draft only (session permission check denies Jira posts). Read-back of AP-2551 at 2026-11-24T00:49:20Z: status QC, assignee Vinh Le - QC, 1 comment (19596), no reply. -->
h3. QA result — CONDITIONAL PASS · Dev · 2026-11-23

*7/8 passed (87.5%, needs 90%)* · 0 failed · 1 blocked

*Failed / blocked:*
* AP2551_008 — "Checkout" button not visible after generation: not run — Q-002
*Passed:* 001–007

*Bugs:* None
*Questions:* [~accountid:557058:fd7f3bd0-545e-44ce-835d-ab014a39ed06] [~accountid:557058:676a1873-d151-4fe3-9016-60f809abcd48]
* Q-002 — still open; asked in the comment of 2026-11-19 above: which button does "The “Checkout” button will not be visible" mean?
* Q-013 — after every product of a quote is contracted, /quote/{id}/checkout opened by address still shows the Summary with an enabled "Generate Contract" (quote 7009, Dev 2026-11-23, not clicked). Should it be hidden or blocked, and would a click create second contracts?

*Q-002* — red box: the quote header's “Generate Contract” button.
!AP-2551_Q-002_highlighted.png|width=700!
*Q-013* — red boxes (added by QA): the Summary's enabled "Generate Contract" and the product rows that already show their contract numbers.
!AP-2551_Q-013_highlighted.png|width=700!

*Next:* Not moved to Ready for release: pass rate 87.5% (needs 90%); Q-002 (Blocking) unanswered — AP2551_008 BLOCKED
