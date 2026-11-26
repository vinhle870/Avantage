<!-- JIRA ACTION: post as comment on AP-2546 (story result comment, Gate D) — planned for s7, only after qa-reviewer R4 approves the outcome plan. Attach AP-2546_Q-012_highlighted.png (qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/) to AP-2546 first, then post and read back. No status change (stays QC), assignee unchanged (Vinh Le - QC). Mentions: Nicolas-Eric Tain (AP-2546 reporter, accountId 557058:fd7f3bd0-545e-44ce-835d-ab014a39ed06, confirmed in Jira 2026-11-23), then Minh Lưu (557058:676a1873-d151-4fe3-9016-60f809abcd48). Q-012 is posted once here (and on AP-2505 via AP-2505_question-Q-012_2026-11-23.md). Q-008, Q-009, Q-011 are Judgement questions that only record behaviour, so per the story-comment template (§4.1) they stay in the test report, not here — flagged for R4. Replace "pending — draft" with the BUG-001 key once filed. DRAFT — not posted (draft mode, batch 2026-11-23). -->
h3. QA result — FAIL · Dev · 2026-11-23

*6/11 passed (54.5%, needs 90%)* · 5 failed · 0 blocked

*Failed / blocked:*
* AP2546_001 — Extended warranty: details open with an unlabelled arrow, not "More" — AP-2589
* AP2546_002 — Esthetic protection: unlabelled arrow, not "More" — AP-2589
* AP2546_003 — GAP: unlabelled arrow, not "More" — AP-2589
* AP2546_004 — Creditor: unlabelled arrow, not "More" — AP-2589
* AP2546_008 — Roadside: Purchase type CASH; type, amount, rate editable — AP-2554; company check Q-012
*Passed:* 005–007, 009–011

*Bugs:*
* AP-2589 (Medium) — Extended warranty, Esthetic protection, GAP and creditor contract pages open the “Financing information” details with an unlabelled arrow instead of “More”
* AP-2554 (High, In Progress) — roadside financing not pre-filled and editable; re-checked, comment added
*Questions:* [~accountid:557058:fd7f3bd0-545e-44ce-835d-ab014a39ed06] [~accountid:557058:676a1873-d151-4fe3-9016-60f809abcd48]
* Q-012 — AP-2546 says "All fields are required and read-only except the “Financing company”"; AP-2505 AC 3 says "financing is read-only" with no exception. Which applies to the roadside page's “Financing company”? (Dev lets the dealer change it.)

*Q-012* — the roadside “Financing company” field outlined in red (roadside contract page, quote 6984)
!AP-2546_Q-012_highlighted.png|width=700!

*Next:* Stays in QC — re-test after AP-2589 and AP-2554 are fixed and Q-012 is answered.
