<!-- JIRA ACTION: R4 round 1 APPROVE (0/0/3), Gate D rule §3.1 — decided, draft only (session permission check denies Jira posts). Re-read of AP-2567 at 2026-11-24T03:37:27Z: status QC, assignee Vinh Le - QC, reporter Nicolas-Eric Tain (accountId 557058:fd7f3bd0-545e-44ce-835d-ab014a39ed06), 1 comment (19601, ours, mention of Nicolas-Eric Tain only), no reply to Q-001/Q-002/Q-003; attachments 14516–14518 (Q-001–Q-003 images) already on the ticket. Ordered actions: (1) UPLOAD only qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP-2567_Q-018_highlighted.png and qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP-2567_Q-019_highlighted.png to AP-2567 — do NOT re-upload 14516–14518; (2) post this story comment on AP-2567 (REST v2 wiki markup) with the single mention of Nicolas-Eric Tain (accountId 557058:fd7f3bd0-545e-44ce-835d-ab014a39ed06); (3) do NOT change the status — AP-2567 stays QC; (4) do NOT change the assignee (Vinh Le - QC); (5) read AP-2567 back: status QC, assignee unchanged, comment present with 1 mention and 2 images resolved (Q-018, Q-019). No bug to file or link. No automation (pass rate 80.0% < 90%; Q-001–Q-003 Blocking and open). DRAFT — not posted. -->
h3. QA result — FAIL (not ready) · Dev · 2026-11-23

*12/15 passed (80.0%, needs 90%)* · 0 failed · 3 blocked

*Failed / blocked:*
* AP2567_002, AP2567_010, AP2567_011 — page the dealer is sent to and lands on — Q-003, Q-001, Q-002
*Passed:* 001, 003–009, 012–015

*Bugs:* None
*Questions:* [~accountid:557058:fd7f3bd0-545e-44ce-835d-ab014a39ed06]
* Q-001, Q-002, Q-003 — still open; already asked in comment 19601 (2026-11-19), screenshots attached there.
* Q-018 — Step 1 offers only VIN and Delivery date, yet asks for kilometers/price ("vehicle.vehicle.kilometersThis value should not be blank."). Should Step 1 offer the fields it requires, with field names instead of text keys?
* Q-019 — when the Summary sends the dealer to a step, should the missing-field errors show on arrival or only after "Next"? Client and Products show them only after "Next".

*Q-018* — Step 1 after a VIN save: the kilometers text-key alert, and the step's only two fields (VIN, Delivery date).
!AP-2567_Q-018_highlighted.png|width=700!
*Q-019* — Step 3 on arrival: Stock number* and In service date* empty with no error message.
!AP-2567_Q-019_highlighted.png|width=700!

*Next:* Stays in QC — re-test after Q-001, Q-002 and Q-003 are answered (and Q-018 / Q-019 if the answer changes a step).
