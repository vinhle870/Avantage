# QA Review Record — AP-2550

## R1 — Requirements analysis — round 1 — 2026-11-19T05:17:05Z
Reviewed: requirements/AP-2550-update-the-checkout-ux.md, qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md, qa-artifacts/.pipeline/AP-2550.md, qa-artifacts/qa-docs/quote-creation.md (check-out page sections), qa-artifacts/qa-config/tools.md; Jira read-back (CLI, read-only) of AP-2550, AP-2551, AP-2559, AP-2560, AP-2544, AP-2545, AP-2546, AP-2503, AP-2506 (description + AC field) and the creation dates of AP-2544/2545/2546/2551/2562/2567
Verdict: **REWORK** · Gate A: continue — rule A3 on the current question table (no Blocking + Open question); applied only after the round-2 review approves
Findings: 0 blocker · 1 major · 2 minor

The analysis is faithful to the ticket: the six requirements are the four description bullets word for word, every quoted Story sentence (AP-2544, AP-2545, AP-2503, AP-2506, AP-2551, AP-2559, AP-2560) matches Jira, and the question counts (2 Blocking / 8 Judgement / 4 Info; 6 Answered / 4 Accepted / 4 Open; 9 queries) are correct. The scope ruling Q-001 holds, and is stronger than the analysis says: AP-2544/2545/2546 (created 2026-11-04) already named the per-product pages the "check out" page, AP-2550's text was written on 2026-11-06 13:03, and AP-2551 — the first Story about the quote-level checkout page — was created five minutes later, at 13:08; AP-2550's pull request merged at 13:34 the same day. One thing must change before test design: REQ-005 would fail the Extended Warranty page for a "Vehicle delivery date" missing from the Product summary, on the strength of an older Story that a later Story contradicts.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Major | AP-2550_requirements-analysis.md — REQ-005 AC 1 and Q-007 Answer | The Extended Warranty field list makes "vehicle delivery date" a judged Product-summary field (from AP-2503 AC "The “Program Summary” shows: Vehicle delivery date …"), while the same answer's elimination rule puts every vehicle-form field in the vehicle card (AP-2544 AC: "Display the input from the form in /vehicle/{vehicleId}/edit"), and on Dev 2026-11-15 the delivery date sits in "Vehicle details" (`domain`, quote-creation.md); AP-2550's own words ("all specific field for the contract") do not settle a vehicle field, so the case would FAIL on a contradiction between two other Stories, not on AP-2550's text. | Remove "vehicle delivery date" from the judged Extended Warranty list in REQ-005 AC 1 and in the Q-007 answer, make its section record-only, and add the AP-2503 vs AP-2544 placement conflict to the product-owner notes (Q-013 or a new Info question, Open, no result depending on it); keep "warranty start date" and "warranty sale price" judged. |
| F-2 | Minor | AP-2550_requirements-analysis.md — Q-001 Answer and Knowledge lookup row Q-001 | The ruling cites the ticket's wording and vocabulary but not the ticket-creation order, which is the strongest evidence that "checkout" in AP-2550's title meant the per-product pages (AP-2544–2546 created 2026-11-04; AP-2551 created 2026-11-06 13:08, after AP-2550's description at 13:03). | Add the creation dates (AP-2544/2545/2546 2026-11-04; AP-2550 description 2026-11-06 13:03; AP-2551 created 13:08; AP-2550 PR merged 13:34) to the Q-001 answer. |
| F-3 | Minor | AP-2550_requirements-analysis.md — Q-014 "Assigned to" | Q-014 is assigned to Ken Nguyen, who is in the registry's `not_developers` and whose comments the analysis itself says are "context, never answers", so his reply could not close it. | Assign Q-014 to the reporter, Nicolas-Eric Tain. |

Checklist R1: 1.1 pass (bullet 1 → REQ-001/002, bullet 2 → REQ-003/004, bullet 3 → REQ-005, bullet 4 → REQ-006); 1.2 pass apart from F-1 (REQ-002's "saved on the vehicle" is AP-2544's quoted AC via Q-003, not invented; REQ-006's save to the quote client is AP-2545's quoted AC); 1.3 pass (all 14 rows have Impact and Status); 1.4 pass (AC field empty — Q-001 is Blocking against REQ-001–006); 1.5 pass (Q-001, Q-002, Q-003, Q-007, Q-012 quotes verified against Jira); 1.6 pass (Q-004/005/006/009 Accepted with queries named; Q-008/010/013/014 Open for a stated non-knowledge reason; nothing posted). Q-008 and Q-010 follow Step 3b/3c: each is a two-way reading of AP-2550's own text, left Open, Impact Judgement, and the judged part (section content; editing before generation) is true under both readings. Credentials: none of the three credential values from the env files appears in the capture, the analysis or the run state (compared without printing).

## R1 — Requirements analysis — round 2 — 2026-11-19T05:19:17Z
Reviewed: requirements/AP-2550-update-the-checkout-ux.md, qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md, qa-artifacts/.pipeline/AP-2550.md, qa-artifacts/7-reviews/AP-2550_review.md (round 1), qa-artifacts/qa-config/knowledge.md, .claude/skills/stlc-ticket-pipeline/routing.md §3 Gate A; credential comparison against the `env` source (no values printed)
Verdict: **APPROVE** · Gate A: continue — rule A3 (no Blocking + Open question; nothing posted on AP-2550)
Findings: 0 blocker · 0 major · 0 minor

All three round-1 findings are fixed. F-1: REQ-005 AC 1 and the Q-007 answer now judge only "warranty start date" and "warranty sale price" for Extended Warranty; the vehicle delivery date is record-only, and the AP-2503 vs AP-2544 conflict is the new Q-015 (Info, Open, no result depends on it), carried consistently into the Executive Summary, REQ-005 risks, the knowledge lookup and the Testability Risk Summary. F-2: the Q-001 answer and its lookup row give the creation order (AP-2544/2545/2546 2026-11-04; AP-2550 description 2026-11-06 13:03; AP-2551 13:08; PR merged 13:34). F-3: Q-014 is assigned to Nicolas-Eric Tain. The analysis can be trusted for test design.

Checklist R1 (whole set re-checked): 1.1 pass (bullets 1–4 → REQ-001/002, REQ-003/004, REQ-005, REQ-006); 1.2 pass (no invented scope; every behaviour beyond the bullets is quoted from a named Story or recorded only); 1.3 pass (all 15 rows carry Impact and Status; counts verified — Blocking Q-001, Q-007; Judgement Q-002–Q-006, Q-008–Q-010; Info Q-011–Q-015; Answered 6, Accepted 4 — Q-004/005/006/009, Open 5 — Q-008/010/013/014/015); 1.4 pass (AC field empty, Q-001 Blocking against REQ-001–006, Answered); 1.5 pass (Answered rows Q-001, Q-002, Q-003, Q-007, Q-011, Q-012 quote their sentences with keys, verified against Jira in round 1); 1.6 pass (each Accepted row names its queries; Q-015 is a contradiction between two Stories, not a knowledge gap, so Open/Info is correct; nothing posted). Gate A: 0 Blocking + Open questions → A3, continue. Credentials: none of the env source's credential values appears in the capture, analysis, run state, run summary or review record (compared without printing).

## R2 — Test-case design — round 1 — 2026-11-19T05:33:11Z
Reviewed: requirements/AP-2550-update-the-checkout-ux.md, qa-artifacts/.pipeline/AP-2550.md, qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2550_test-plan.md (AutoShield, 5xx and fallback lines), qa-artifacts/3-test-cases/AP2550_TestCases_001-005.md, AP2550_TestCases_006-010.md, AP2550_TestCases_011-014.md, AP2550_ReviewFindings_2026-11-19.md, qa-artifacts/base-test/test-centralized.md (AP-2550 entry, line 107), qa-artifacts/qa-docs/quote-creation.md (owner / financing-company required lines), qa-artifacts/1-requirements-analysis/AP-2544_requirements-analysis.md (Q-009, REQ-006 quote_vehicle), qa-artifacts/3-test-cases/AP2545_TestCases_011-012.md (AP-2550 bug link)
Verdict: **REWORK** · Gate B: pending — rule B3 will apply after the rework (Pass 1 no REQ/AC gap, Pass 2 has 0 High proposals; execute the 14 cases, unpromoted #1–#7)
Findings: 1 blocker · 0 major · 2 minor

The 14 cases are well built: every REQ-001–REQ-006 has cases on all five products, IDs 001–014 are contiguous (5/5/4 per file, at most 5 steps each), no case is BLOCKED at design and none should be (no Blocking + Open question), every case builds its own vehicle, client and quote with values reserved in test-centralized.md (no clash with the AP-2544, AP-2545 or AP-2553 ranges), the row-action fallback names the typed addresses, 5xx at the step under test is a FAIL, the AutoShield stop for AP-2543 Q-001 is written into every file's Execution Context and the plan, the missing-count bug is filed as the AP-2550 bug (AP-2545's AP2545_011 links to it), AP2550_013 is record-only with its dependency on 006–010 stated, and no credential value appears in any AP-2550 artifact (checked by comparison, not printed). One judged step goes beyond the ticket's text and must be made record-only before execution.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Blocker | AP2550_TestCases_006-010.md — AP2550_006, _007, _008, _009, _010 step 5 part (1), and the AP2550_006 **Requirement** field ("judged on the vehicle page and the quote page") | The step fails the case if the quote page's vehicle row still shows the old VIN, but the only sentence behind REQ-002's saving is AP-2544's "saves the vin and service date in vehicle" — the inventory vehicle — and AP-2544 itself separates `vehicle` from the quote's own copy `quote_vehicle` (which holds the quote's price and delivery date, so the quote row can read a different record); no ticket sentence says the quote page's vehicle row must show the new VIN, so that FAIL would rest on the analysis's extension, not on AP-2550 or AP-2544 text (checklist 2.5). | In each of the five step-5 expected results, judge the VIN only on `/vehicle/{vehicleId}/details` (heading "Vehicle VIN:2T1BURHE0NC5509NN", the old VIN fails); make the quote page's vehicle-row VIN **recorded** (old or new VIN both recorded; it fails only on an objective fault — an error page, HTTP 5xx, or a VIN nobody typed, neither the original nor the changed one); change the AP2550_006 Requirement field to "judged on the vehicle details page; the quote page's vehicle row recorded"; leave the REQ-006 client checks as they are (AP-2545 names "the quote's client information"). AP2550_012 already judges the vehicle page only and needs no change. |
| F-2 | Minor | AP-2550_requirements-analysis.md — REQ-002 AC 1 ("shown wherever the vehicle's VIN is shown afterwards (quote page, vehicle record)") and Q-003 answer ("vehicle page and quote page") | The approved analysis still names the quote page as a judged place, which is what led to F-1; after F-1 no result depends on it. | When s1 is next touched, align the wording with F-1 (vehicle details page judged, quote page recorded). Not required for this rework. |
| F-3 | Minor | AP2550_TestCases_006-010.md — AP2550_008 and _009 step 3 ("with a co-owner card pre-filled with "Coowner" / "Coapp2550-00N"") | The pre-fill expectation is stated without a source; it is defensible under bullet 4 (existing co-owner information must be shown to be updated) and AP-2504, but the step does not say so. | Add the source after the pre-fill expectation, e.g. "(bullet 4 — the existing co-owner information is what can be updated; AP-2504)", so the executor knows why an empty co-owner card fails. |

Producer claims checked: 14 cases, none BLOCKED — confirmed. 001–005 per product (empty VIN refused, vehicle-card count, hidden VIN shown before any click, summary heading recorded and content judged under both Q-008 readings, Extended Warranty start date and sale price judged and delivery date recorded per Q-015) — confirmed. 006–010 one contract per product with owner (and co-owner on GAP / Creditor) changes — confirmed, except F-1. 011, 012, 013 (record-only, after 006–010), 014 — confirmed; 012's Last name refusal rests on the `domain` source ("Blank VIN or Last name: … "This value should not be blank.""). Six contracts are planned (006, 007, 008, 009, 010, 012), each id logged; AutoShield stop written in. Accepted-question steps follow 2.5 (record-and-accept, objective faults only); setup judged on saved state. Gate B evidence: Pass 1 no gap citing a REQ/AC, Pass 2 seven proposals with none High (#3 VIN of spaces at Medium is reasonable) — B3 holds once F-1 is fixed; promotion is not needed.

## R2 — Test-case design — round 2 — 2026-11-19T05:35:43Z
Reviewed: qa-artifacts/3-test-cases/AP2550_TestCases_006-010.md (AP2550_006 Requirement field; AP2550_006 – _010 step 5; AP2550_008, _009 step 3; Revisions), qa-artifacts/3-test-cases/AP2550_TestCases_011-014.md (VIN checks in AP2550_011 and _012, to confirm no other case judges the quote-row VIN), qa-artifacts/.pipeline/AP-2550.md (R2 round-1 log line and Warnings), qa-artifacts/7-reviews/AP-2550_review.md (R2 round 1)
Verdict: **APPROVE** · Gate B: execute the 14 cases, no promotion (unpromoted Pass 2 proposals #1–#7) — rule B3
Findings: 0 blocker · 0 major · 1 minor

Both round-1 fixes are in the file as asked. In AP2550_006 – _010 step 5 part (1) now judges the VIN only on `/vehicle/{vehicleId}/details` (heading "Vehicle VIN:2T1BURHE0NC5509NN", old VIN there fails, each case with its own pair of VINs); the quote page's vehicle-row VIN is recorded, old or new, and fails only on an error page, an HTTP 5xx or a VIN nobody typed. The REQ-006 client checks and the Q-009 co-applicant recording are unchanged, and AP2550_006's Requirement field reads "judged on the vehicle details page; the quote page's vehicle row recorded". AP2550_008 and _009 step 3 now name the source of the co-owner pre-fill ("bullet 4 … AP-2504"). Three Revisions rows record the changes. No case in AP2550_011-014 judges the quote-row VIN (AP2550_012 judges the vehicle page only), and the edits add no credential value. The cases can be trusted for execution.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-2 | Minor | AP-2550_requirements-analysis.md — REQ-002 AC 1 and the Q-003 answer | Carried over from round 1: the analysis still names the quote page as a place where the changed VIN is judged, while the test cases now only record it there; no result depends on this wording. It is correctly listed as deferred in the run state's Warnings. | At the next s1 touch, change the wording to "vehicle details page judged; quote page's vehicle row recorded". |

Round-1 findings: F-1 (Blocker) resolved; F-3 (Minor) resolved; F-2 (Minor) deferred, carried as F-2 above. Gate B: Pass 1 has no gap citing a REQ/AC, Pass 2 has 0 High proposals, so rule B3 applies: execute AP2550_001 – _014 with proposals #1 – #7 left unpromoted.

## R3 — 2026-11-23 — round 1 — Execution results — 2026-11-23T16:04:31Z (independent reviewer, batch 2026-11-23, Dev, draft mode)
Reviewed: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2550_2026-11-23.md, qa-artifacts/3-test-cases/AP2550_TestCases_001-005.md, AP2550_TestCases_006-010.md, AP2550_TestCases_011-014.md, qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/ (all 65 files listed, 10 images read, all 6 values files read), qa-artifacts/5-testing-report/AP-2550_run-summary.md, qa-artifacts/.pipeline/AP-2550.md, qa-artifacts/7-reviews/AP-2550_review.md (R1 and R2 rulings), qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md, requirements/AP-2550-update-the-checkout-ux.md, the sibling R3 records in qa-artifacts/7-reviews/AP-2544_review.md, AP-2546_review.md and AP-2504_review.md (2026-11-23), execution-log_AP-2546_2026-11-23.md (AP2546_006 steps 4–5) and execution-log_AP-2504_2026-11-23.md (FAIL rows), .claude/skills/stlc-ticket-pipeline/routing.md §3 (Gate C, Gate D), .claude/skills/stlc-requirements-analyst/SKILL.md Step 3b, git diff of qa-docs/quote-creation.md and base-test/test-centralized.md; Jira read-only: 31 duplicate searches (listed below) and AP-2558
Verdict: **REWORK** · Gate C (applied at s5 after round 2 approves): AP2550_011 → file ONE new bug (Medium) — rule C4; no C1, so correct-cases (s4c) is skipped
Findings: 1 blocker · 0 major · 3 minor

Most of the run can be trusted. All 14 cases are logged and every screenshot path exists. The six values files carry capture times inside the run and match their Actual Results. Every record belongs to this ticket, and the ten images I read show what the log says. One PASS is wrong. In AP2550_011 the collapsed "Financing information" card shows a red "1" although it holds no error. The page counts 5 errors for 4 messages, and Q-006's own accepted answer says "The number must equal the errors inside the card (judged)". The case must be a FAIL, so the run is 13 of 14 (92.9%), not 100%.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Blocker | execution-log_AP-2550_2026-11-23.md — AP2550_011 step 4 (also the Result Overview row, the summary table, the *Environment Observations* bullet "For R3 — error count on an error-free card", the AP2550_011 Result line in AP2550_TestCases_011-014.md, AP-2550_run-summary.md and the .pipeline s4 row) | Step 4 is marked PASS, but its own screenshot `AP2550_011-step4-ThreeCardsErrorCounts_Nov23_pass.png` shows a red "1" on the collapsed "Financing information" card with no error message in it. The only Financing company error sits in "Product Summary", which also shows "1", so one error is counted on two cards (5 counted for 4 messages). This breaks four statements. Bullet 2 asks for "an error count on each card". REQ-003 AC 1 says "the number equals the number of errors shown inside that card". Q-006 (Accepted) leaves open only whether an error-free card shows nothing or "0", and says "The number must equal the errors inside the card (judged)". The step's own fail clause covers "a count that differs from its own card's errors". So "recorded (Q-006)" does not cover a "1". If the "1" stands for an error hidden in the collapsed card, the card should have opened to show it (bullet 2, second sentence). Either way, AP-2550's text states a different result. | Re-classify AP2550_011 step 4 as ❌ FAIL. Keep the Actual Result as observed and give the reason "Financing information card (collapsed, no error message) shows count 1; the Financing company error is counted on both Product Summary and Financing information — 5 counted for 4 messages (REQ-003; Q-006 'number must equal the errors inside the card')". The other judged points of step 4 keep their recorded values: vehicle 1, owner 2, summary 1, hidden VIN opened. Save a copy of the step-4 image as `AP2550_011-step4-FinancingCardCount1NoError_Nov23_fail.png` and point the log at it. Copy only: no edit, no re-run, no browser. Recount to 13 PASS / 1 FAIL / 0 BLOCKED = 92.9%. Update the TC Result line, the run summary ("What passed" error-count bullet and "Failures"), and the .pipeline s4 and Gate C lines to match. Remove the sentence "Whether this breaks REQ-003 … is for R3". |
| F-2 | Minor | AP-2550_run-summary.md — *Left behind*, the out-of-scope bullets | The out-of-scope observations are not tied to their existing tickets. The birth date shown one day early is AP-2541 ("Quote page shows the co-applicant's date of birth one day early (entered 1987-03-20, shown March 19, 1987)"). The email and phone nobody typed are AP-2558 (open, Medium), whose Actual reads "the block shows … email ken@nekken.ca and phone 514-690-6330". The delivery-date banner is AP-2489, closed as not a bug. | When s6 writes the test report, record these three as "known — AP-2541, AP-2558, AP-2489 (not a bug)". Do not file them. Do not link them in AP-2550_bug-report.md, because no AP-2550 step failed on them. |
| F-3 | Minor | execution-log_AP-2550_2026-11-23.md — *Open-question highlights* | Q-008, Q-010, Q-013 and Q-015 are Judgement or Info questions that only record behaviour. Template §4.1 does not list such questions in the story comment, so these images will not be posted. They are harmless. The technique itself is acceptable (ruling 7 below). | No change. At s7, list no Judgement or Info question in the story comment. Keep the images for the test report. |
| F-4 | Minor | AP-2550_requirements-analysis.md — REQ-002 AC 1 and Q-003 | Carried over from R2 (F-2): the analysis still names the quote page as a place where the VIN is judged. The run judged the VIN only on `/vehicle/{id}/details`. The quote row showed the new VIN in every case. | At the next s1, reword to "vehicle details page judged; quote page's vehicle row recorded". |

**Rulings on the orchestrator's points**

1. **Sibling FAILs against AP-2550 PASSes: no contradiction.** AP-2550's four bullets state none of the expectations the siblings failed today:
   - the In service date input (AP-2544 AC 4);
   - the vehicle or owner card headings (AP-2544, AP-2545, AP-2504 AC 2);
   - the owner card's field set (AP-2545);
   - the "More" control (AP-2546);
   - the financing card's column (AP-2504 AC 2).

   No AP-2550 step judges any of them. The In service date's place (AP2550_005) and the headings are recorded only, as the approved R1 risk rows say. The one overlap is the error count. AP-2504 (AP2504_008), AP-2545 (AP2545_011) and AP-2546 (AP2546_006) all defer the count to AP-2550's REQ-003. AP-2546 saw the same stray "1" on the Esthetic financing card ("recorded (AP-2550 error count), not judged here"). AP-2550 is the run that had to judge it, and it did not. So AP-2550's run is the wrong one, and F-1 corrects it. Today's sibling FAILs stand.
2. **Headings.** No AP-2550 case passed on a heading. Every step 3 in AP2550_001–005 judges the summary's content and records the heading word for word. It fails only if no right-hand summary section exists, as Q-008 (Judgement, Open) requires.
   - Dev shows "Product Summary" on the warranty and Esthetic pages and "Program Summary" on the GAP, creditor and roadside pages. This is the contradiction in AP-2550's Q-013 (Info, Open) and in the batch's heading question. The batch calls that question "Q-015" on AP-2504 and AP-2544; it is not AP-2550's Q-015.
   - I re-applied the Step 3b test. REQ-005's main result ("all specific field for the contract are shown in" the summary section) can be written from the capture alone. The heading is a display detail, so Judgement stays correct.
   - AP-2504 holds its heading check as BLOCKED because its own AC 2 makes the card headings its main result. AP-2550's bullet does not.
   - If the product owner answers "Product summary", the three "Program Summary" pages break the ACs of AP-2503, AP-2504 and AP-2505, not a judged AP-2550 result. No result in this run changes.
3. **AP2550_011: a FAIL, not record-only.** See F-1.
4. **AP2550_013: record-only is correct.** Q-010 is Judgement, Open, and the step fails only on an error page or HTTP 5xx. The warranty address answered 200 and opened with an editable owner and a live "Generate Contract" button. The other four products redirected (302). No step showed a fault: nothing was submitted, and step 5 shows exactly one contract per quote and no new invoice. A duplicate contract on a second submit is a guess, not an observation. AP-2550's "can always be updated" even supports an editable owner. Keep it as the Q-010 record for the product owner and file no bug.
5. **Blocking questions and the Gate D basis.** No Blocking question is Open in AP-2550_requirements-analysis.md. Q-001 and Q-007 are Blocking but Answered with quotes. Q-008 and Q-010 are Judgement, Open. Q-013, Q-014 and Q-015 are Info, Open.

   Gate D basis for R4, after F-1:
   - Pass rate: 13 ÷ (14 − 0 SKIPPED) = 92.9%, which meets the 90% threshold.
   - Stopping bug: none. The new bug is Medium. It failed step 4 of AP2550_011, the case's last step, and it blocks no other case.
   - Blocking question: none is Open.

   All three checks hold, so the plan is: post the story comment, then move AP-2550 to `Ready for release` and assign it to Ken Nguyen. DRAFT MODE: s5 and s7 write drafts only, so nothing is posted or moved in this batch. Automation gate: 92.9% ≥ 90 and no open High or Highest bug, so s8 may automate the 13 PASSED cases, without AP2550_011.
6. **Out-of-scope observations: record-only, nothing filed.**
   - The delivery-date banner on today's date is AP-2489, closed as not a bug (2026-10-06 in `.session-state.md`; recorded only in the AP-2503 test plan). Searches for "delivery date has passed", "acceptable timeframe", "delivery date warning" and "delivery date alert" found no open bug. Do not re-file it.
   - The co-applicant birth date shown one day early is AP-2541.
   - "ken@nekken.ca" and 514-690-6330 on untouched quote 7001 are AP-2558 (open, Medium), which names the same block, email and phone.
   - None of these is an AP-2550 step, so none goes into AP-2550's bug report (F-2).
   - The roadside delivery date saved as Nov 22 (quote 6998) is AP-2544's draft BUG C. Record it only.
7. **Evidence technique: acceptable.** The three `*_highlighted_Nov23.png` images carry only a red CSS outline around existing page content (I read Q-008 and Q-010). No text is injected and nothing is covered or replaced. The log's caption says "outlined in red by QA". This meets the AP-2544 R3 round-2 rule: a QA addition is disclosed and does not overlap or pass for application content. An outline is the red box that checklist 4.6a asks for.
8. **Data safety: clean.**
   - Every record belongs to this ticket: vehicles 1427–1439 (`2T1BURHE0NC550NNN`, reserved), quotes 6989–7001 and inboxes `client.stage.2550NNN`.
   - AP2550_013 only opened the quotes of AP2550_006–010 and submitted nothing.
   - Exactly the six contracts the design allows were created (006, 007, 008, 009, 010, 012).
   - AutoShield got exactly one contract, #2836 / RHTWQ-2836. Its PDF is in the `autoshieldcontarinertest` storage, so the AP-2543 Q-001 stop was not triggered.
   - Nothing was voided or deleted.
   - No credential value appears in any AP-2550 artifact. I compared the 4 candidate values from the `env` source without printing them: 0 hits.
   - The knowledge write-backs only add. The one removed line in test-centralized.md is the AP-2494 line, refreshed in place and already noted by the AP-2544 review.

**Gate C decision for s5 (DRAFT MODE: write the draft only, post nothing)**

- **AP2550_011 step 4 → file ONE new bug, rule C4.**
  - **Duplicate search.** Open bugs (`type = Bug AND statusCategory != Done AND text ~ …`) with: "error count", "count badge", "red badge", "error counter card", "card error number", "error count card", "error count financing", "financing card count", "count financing information", "card count wrong", "financing information error", "financing company error", "collapsed financing", "invalid card".
  - **Hits, none a match.** AP-2484 (an earning assignment answers HTTP 500), AP-2566, AP-2564, AP-2532, AP-2512, AP-2508, AP-2530, AP-2526 (the GAP / creditor *add modal*) and AP-2522 (the vehicle *update* form draws its error inside a collapsed form: a different screen and fault). None of them names an error count on a Generate Contract card.
  - **Rule.** No C1 sentence exists, and no candidate names the same screen and behaviour, so C2 and C3 do not apply.
  - **Priority: Medium.** The dealer is pointed to a card with nothing to fix. No value is lost, and the submit is still refused correctly.
  - **Summary:** "Extended warranty Generate Contract page: an empty Financing company is counted on both “Product Summary” and the collapsed “Financing information” card, which shows “1” with no error in it".
  - **Steps:** quote 6999 (financed): `/quote/6999/details` → Extended warranty ⋯ → Generate Contract → set Financing company to "Choose" → Generate Contract → look at the card counts.
  - **Expected:** "Only the card holding the error shows a count; the Financing information card shows no count."
  - **Actual:** "Product Summary shows “1” with the error under Financing company; the collapsed Financing information card also shows a red “1” and contains no error."
  - **Note line:** "Also seen on the Esthetic page (AP-2546 run, quote 6982). Relates to AP-2550."
  - **Link and evidence.** Relates → AP-2550. Evidence: the `_fail` copy of the step-4 image from F-1.
  - **Not a stopping bug.**
- Every other case has no FAIL, so it needs no Gate C decision.

Screenshots inspected:
- AP2550_011-step4-ThreeCardsErrorCounts_Nov23_pass.png — **does not match the PASS**: counts 1 / 2 / 1 as logged, but the Financing information card shows "1" with no error in it (F-1).
- AP2550_001-step5-VinErrorShownCount1_Nov23_pass.png — matches: vehicle card open, empty VIN with "This value should not be blank.", "1" on that card, no other count.
- AP2550_005-step5-VinErrorShownCount1_Nov23_pass.png — matches: right-hand vehicle card open with the VIN error and "1"; Stock, phone and In service date kept; both dates are inputs in "Program Summary".
- AP2550_014-step4-OwnerCoownerCounts_Nov23_pass.png — matches: owner "1" (First name), co-owner "1" (Last name), no other count.
- AP2550_012-step3-LastNameErrorVinKept_Nov23_pass.png — matches: vehicle card collapsed with "…2T1BURHE0NC550912…" in its summary line, owner card "1".
- AP2550_008-step5-QuotePageClientVinCoapp_Nov23_pass.png — matches: title "…550908", client "Ux2550-008-Edit" in Laval, co-applicant "Coapp2550-008-Edit", row AVPG000093; the out-of-scope March 19 date and ken@nekken.ca are visible.
- AP2550_010-step4-AutoShieldContract2836_Nov23_pass.png — matches: RHTWQ-2836, OPEN_SUBMITTED, vin 2T1BURHE0NC550910, lastName Ux2550-010-Edit, city Laval, STK2550010, inServiceDate 2022-06-01.
- AP-2550_Q-008_highlighted_Nov23.png — matches: the outline frames "Product Summary".
- AP-2550_Q-010_highlighted_Nov23.png — matches: the outline frames the editable owner card on quote 6994, beside a live "Generate Contract" button.
- AP2550_011-step4-ThreeCardsErrorCounts_Nov23_pass.png was the only image whose content contradicted its result.

## R3 — 2026-11-23 — round 2 — Execution results — 2026-11-23T16:08:34Z (independent reviewer, batch 2026-11-23, Dev, draft mode)
Reviewed: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2550_2026-11-23.md (summary table, Result Overview, AP2550_011 step rows and screenshot list, Revisions row 16:06:57Z, Environment Observations), qa-artifacts/3-test-cases/AP2550_TestCases_011-014.md (AP2550_011 Result line and the results table), qa-artifacts/5-testing-report/AP-2550_run-summary.md, qa-artifacts/.pipeline/AP-2550.md (s4 / s4c rows, Gate log, Warnings), the AP-2550 screenshots folder (byte comparison of the two AP2550_011 step-4 images), qa-artifacts/5-testing-report/ (no AP-2550 bug report exists yet), qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md (Open Questions, re-read for Gate D)
Verdict: **APPROVE** · Gate C: AP2550_011 → file ONE new bug (Medium, relates to AP-2550) — rule C4; no C1, so correct-cases (s4c) stays skipped; DRAFT MODE — s5 writes the draft only
Findings: 0 blocker · 0 major · 1 minor

F-1 is fixed on disk. The log now reads 13 PASS / 1 FAIL / 0 BLOCKED / 0 SKIPPED = 92.9%. I recounted the 14 rows of the Result Overview: 13 ✅ and one ❌ (AP2550_011). AP2550_011 step 4 is ❌. Its Actual Result is the original observation, and the Comment gives the round-1 reason word for word. The case row reads 3 steps passed and 1 failed.

`AP2550_011-step4-FinancingCardCount1NoError_Nov23_fail.png` exists and is a byte-identical copy of the original capture, so nothing was re-shot or edited. That image shows the failing state: the "1" on a collapsed Financing information card that holds no error (read in round 1). The caption says it is a copy made after R3 round 1.

The rest of the fix was carried through:
- The old "for R3" sentence is gone. The Revisions row (16:06:57Z) says "log edit only — no browser, no re-run".
- The test-case Result line, the run summary (counts, "What passed", "Failures") and the run state (s4 row and Gate log) all match the log.
- F-2, F-3 and F-4 are in the run state's Warnings with the wording asked for.
- No other case changed.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | qa-artifacts/.pipeline/AP-2550.md — s4c row Note | The note still gives the round-1 reason "No FAIL, so Gate C has no "not a bug" (C1) decision". There is now one FAIL. s4c is still skipped, but because Gate C found no C1 decision. | When s5 writes the Gate C line, change the s4c note to "skipped — Gate C has no C1 decision (R3 round 2)". |

Round-1 findings: F-1 (Blocker) resolved. F-2, F-3 and F-4 (Minor) are recorded in the run state for s6, s7 and the next s1, as asked.

**Gate C for s5 (DRAFT MODE: write the draft only, post nothing)**
- **AP2550_011 step 4 → file ONE new bug, rule C4.**
  - No C1 sentence exists. The 31 duplicate searches of round 1 found no open bug that names an error count on a Generate Contract card. AP-2522 is the vehicle *update* form, a different screen.
  - Priority Medium. Use the round-1 draft as it is:
    - Summary: "Extended warranty Generate Contract page: an empty Financing company is counted on both “Product Summary” and the collapsed “Financing information” card, which shows “1” with no error in it".
    - Steps from quote 6999.
    - Expected: "Only the card holding the error shows a count; the Financing information card shows no count."
    - Actual: "Product Summary shows “1” with the error under Financing company; the collapsed Financing information card also shows a red “1” and contains no error."
    - Note: "Also seen on the Esthetic page (AP-2546 run, quote 6982). Relates to AP-2550."
    - Link: relates → AP-2550. Evidence: `AP2550_011-step4-FinancingCardCount1NoError_Nov23_fail.png`.
- **AP-2550_bug-report.md holds that one new bug and nothing else.** The run state's Warnings line "Known bugs to link, not re-file: AP-2555, AP-2556, AP-2563, AP-2538, AP-2554, AP-2532, AP-2512, AP-2539" is a design-time watch list. It is not a set of links. No AP-2550 step failed on any of those bugs:
  - The log mentions AP-2556 only as "not seen", and AP-2539 / AP-2512 only as "not exercised".
  - AP-2554 appears in no step.
  - AP-2541 and AP-2558 are out-of-scope observations (round-1 F-2).

  Do not add any of them to AP-2550_bug-report.md.

**Gate D basis for R4: all three checks hold.**
1. **Pass rate.** 13 PASS ÷ (14 − 0 SKIPPED) × 100 = 92.86%, which rounds to 92.9% and is at least the `story_pass_threshold` of 90.
2. **No stopping bug.** The bugs linked to this run will be only the new AP2550_011 bug.
   - It is Medium, not Critical or High.
   - It failed step 4, the last step of AP2550_011, so no later step went unrun.
   - It made no other case BLOCKED.

   None of AP-2541, AP-2558, AP-2539, AP-2512 or AP-2554 is linked by this run. No AP-2550 bug report exists yet, and nothing in the log ties a step to them. AP-2554 (High, In Progress) would be stopping if it were linked, so s5 must not add it.
3. **No Blocking question Open.** Q-001 and Q-007 are Blocking but Answered with quotes. Q-008 and Q-010 are Judgement, Open. Q-013, Q-014 and Q-015 are Info, Open.

Planned outcome:
- Post the story comment (13 passed; AP2550_011 failed → the new bug; no question listed, round-1 F-3).
- Move AP-2550 to `Ready for release`, then assign it to Ken Nguyen.
- DRAFT MODE: nothing is posted or moved in this batch.

R4 must re-check one condition: the filed bug's severity stays Medium. If s5 raises it to High, check 2 fails and the story stays in QC.

Automation gate: 92.9% ≥ 90 and no open High or Highest bug linked, so s8 may automate the 13 PASSED cases (AP2550_011 excluded).

Credentials: the round-2 edits add no credential value. I compared the 4 candidate values from the `env` source again without printing them: 0 hits in the log, the test-case file, the run summary and the run state.

## R4 — 2026-11-23 — round 1 — Outcome plan — 2026-11-23T16:12:50Z (independent reviewer, batch 2026-11-23, draft mode)
Reviewed: qa-artifacts/5-testing-report/comments/AP-2550_newbug-001_2026-11-23.md, comments/AP-2550_story-comment_2026-11-23.md, qa-artifacts/5-testing-report/AP-2550_test-report.md, AP-2550_bug-report.md, AP-2550_run-summary.md, qa-artifacts/.pipeline/AP-2550.md (s5–s7 rows, Gate log 16:11:29Z), qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2550_2026-11-23.md (summary table and the Result Overview priority column), qa-artifacts/3-test-cases/AP2550_TestCases_011-014.md (Priority fields), qa-artifacts/2-test-plan/AP-2550_test-plan.md §5 Exit Criteria, qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md (Open Questions), qa-artifacts/qa-config/tools.md §2 (QA outcome rules: story_pass_threshold, story_pass_status, story_pass_assign, bug_new_assign, not_developers, apply_mode), .claude/skills/stlc-ticket-pipeline/routing.md §3.1, .claude/skills/stlc-ticket-pipeline/template.md §4.1, .claude/skills/tracker-manage-child-ticket/template.md (bug description shape), .claude/skills/qa-agent/routing.md §7; credential comparison against the `env` source (no values printed)
Verdict: **APPROVE** · Gate D: in this order — file the BUG-001 draft (Medium, Minh Lưu, relates → AP-2550), put its key in place of "pending — draft" in the story comment, bug report and test report, post the story comment, move AP-2550 to `Ready for release`, assign it to Ken Nguyen, and read the ticket back — rule §3.1, all three checks pass. DRAFT MODE: nothing is filed, posted or moved in this batch; these are draft actions for the QA.
Findings: 0 blocker · 0 major · 2 minor

The outcome plan is right and its reasons are right.

**Pass rate.** I recomputed it from the log, not the report: 13 PASS ÷ (14 − 0 SKIPPED) × 100 = 92.86%, which rounds to 92.9% and is at least `story_pass_threshold` (90). The test report, the run summary, the run state and the story comment all say 92.9%.

**No stopping bug.** The bug report holds only BUG-001. It is Medium. It failed step 4, the last step of AP2550_011, and it made no case BLOCKED. That fails both stopping tests in §3.1. None of AP-2541, AP-2558, AP-2539, AP-2512 or AP-2554 is in the bug report. The bug report says the watch list and the out-of-scope observations are not links, which is correct.

**No Blocking question Open.** Q-001 and Q-007 are Blocking but Answered. Q-008 and Q-010 are Judgement, Open. Q-013, Q-014 and Q-015 are Info, Open.

**A failed High-priority case does not stop the move.**
- Routing §3.1 decides the move on three checks: pass rate, stopping bug and Blocking question. A stopping bug is one that blocks testing, or one whose *bug* severity is Critical or High. A test case's own priority is not a condition.
- The test plan's exit criteria (§5) agree. They count the pass rate, "Zero Critical bugs open, and no High bug filed or linked by this run left open", and "Every FAIL is filed as a bug or linked". None of them requires every High-priority case to pass. Its High bug is defined as "a contract issued without a VIN, or with a VIN or owner the dealer corrected but the system lost". BUG-001 is neither: it is a misplaced count on a refused submit.
- The test report's "All High-priority TCs executed — 11 of 11" counts execution, not passing, and is correct.

**Priority correction in the log.** The Result Overview now gives 011 High, 012 Medium, 013 Low, 014 Medium. These match the **Priority** fields in AP2550_TestCases_011-014.md (lines 141, 179, 219, 255). No result or count changes.

**Bug draft against the shape and checklist 4.7.**
- The summary is one sentence.
- The Environment line reads "Found by AP2550_011 (AP-2550)", as the shape requires.
- There are 5 steps, with real values and the portal URL. There is no local path.
- Expected and Actual are one line each.
- The Note is one line, and it is the only place another ticket is named.
- There is one embedded image with a caption, and about 14 lines of text.
- There is no root-cause guess. The bug report's "Suggested Root Cause" stays in the bug report and is not copied into the description.
- The priority is Medium. The assignee is Minh Lưu (`bug_new_assign`), who is not in `not_developers`. The labels and the "relates → AP-2550" link are as in the R3 decision.

**Story comment against §4.1.**
- Heading "QA result — PASS · Dev · 2026-11-23".
- Totals line "13/14 passed (92.9%, needs 90%) · 1 failed · 0 blocked".
- One failed line, 9 words, with its bug ref. Passed "001–010, 012–014", which with 011 covers all 14.
- The Bugs line is in "REF (Priority) — title" form.
- Questions "None". This is correct: §4.1 lists only Blocking questions and Judgement questions whose answer changes a result, and none is open. This follows R3 F-3.
- Next "Moved to Ready for release."
- 13 lines, under the limit. No mention and no attachment.

**Credentials.** I compared the 4 candidate values from the `env` source, without printing them, against both drafts, the test report, the bug report, the run summary, the run state and the log: 0 hits.

**Automation gate (qa-agent routing §7): met.**
- The manual pass rate is 92.9% from the execution log's summary, which is at least 90.
- No open High or Highest bug is filed or linked by this run. BUG-001 is Medium.
- 13 cases PASSED.
- The ticket is not parked and has no `--no-automation` flag.

So s8 may automate AP2550_001–010 and 012–014, and must leave out AP2550_011. One limit: BUG-001 is a draft, so the orchestrator must confirm its tracker priority is still Medium once it is filed (§4 row "Use the tracker's priority for the automation gate").

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP-2550_test-plan.md §5 Exit Criteria, last bullet ("The AP-2550 ticket carries the result comment, including the open questions Q-008, Q-010, Q-013, Q-014 and Q-015") | This bullet asks for the Judgement and Info questions in the story comment. Template §4.1 says "A Judgement question that only records behaviour is not listed", and its Questions line takes only Blocking questions and Judgement questions whose answer changes a result. R3 F-3 applied that rule. The move does not depend on the test plan: routing §3.1 decides it. The five questions are in the test report (lines 128–132), which is where §4.1 sends them. | No change to the drafts. At the next s2 touch, reword the bullet to "The AP-2550 ticket carries the result comment (template §4.1); the open Judgement and Info questions are listed in the test report". This is a one-off wording in this plan, not text from the designer's template. |
| F-2 | Minor | comments/AP-2550_story-comment_2026-11-23.md and AP-2550_newbug-001_2026-11-23.md — JIRA ACTION headers | The actions are right and in the right order. But the story comment's header does not say to re-read BUG-001's priority after filing. If BUG-001 were filed as High, check 2 would fail and the move would be wrong. | When the QA applies the drafts, read BUG-001 back after filing. Only if its priority is still Medium, post the comment, move the story and assign Ken Nguyen. If it is High, post the comment with "*Next:* Stays in QC — re-test after <key> is fixed" instead, and do not move the story. |

## R5 — 2026-11-24 — round 1 — Automation specs — 2026-11-24T01:33:53Z (independent reviewer, batch 2026-11-23, Dev, no PR)
Reviewed: qa-artifacts/6-automation/AP-2550_automation-report.md; playwright-automation/src/tests/dealer/checkoutUx_AP2550.spec.ts; src/flows/ContractCheckoutFlow.ts; src/pages/dealerPortal/ContractCheckoutPage.ts; the Automation section of qa-artifacts/5-testing-report/AP-2550_run-summary.md; qa-artifacts/3-test-cases/AP2550_TestCases_001-005.md, _006-010.md and _011-014.md (step tables); src/flows/QuoteCancelProductFlow.ts (addFinancing); src/pages/dealerPortal/QuoteProductSummaryPage.ts (lnkAddFinancing); src/data/config.ts; `git status` / `git diff --stat` and file times of playwright-automation; qa-artifacts/base-test/test-centralized.md (AP-2550 lines). Runs were my own, on Dev. I did not use the MCP browser. A separate read-only Playwright script, run from the scratchpad, checked two things: the "Add a financing" link on quote 6989, and AutoShield contract 2847.
Verdict: **REWORK** · Gate: — (R5)
Findings: 0 blocker · 1 major · 5 minor

The automation is well built, and it runs green on Dev. It traces case by case to the 13 PASSED manual cases, and AP2550_011 (FAIL) is correctly left out. Its safety design is sound:
- the refused-submit tests skip themselves if their quote gained a contract;
- AP2550_013 aborts every contract POST;
- each contract-creating test needs an opt-in flag;
- every created record is written to the annotations.

One verification is weaker than its manual case. On the quote page, the VIN is recorded only, but the case still fails it when the VIN shown is neither the original nor the changed one. The automation records that state and never fails it. This needs one assertion before the spec can go to a PR.

**Runs (5.1).**
- `npm run lint` (`tsc --noEmit`): clean.
- Default env (BASE_URL is v2dev; neither opt-in flag set), `npx playwright test --project=chromium --grep @AP-2550 --repeat-each=2`, 01:22:25Z – 01:27:23Z: **14 passed, 12 skipped, 0 failed**. The seven always-on tests (001–005, 013, 014) passed both times, and the six opt-in tests skipped with their reason. No test was flaky.
- Opt-in, **once**, `ALLOW_CONTRACT_CREATION=true ALLOW_AUTOSHIELD_CONTRACTS=true … --grep "AP2550_0(06|07|08|09|10|12)"`, 01:27:37Z – 01:32:47Z: **6 passed**. Every annotation read "VIN on the quote page: new". Q-009 recorded the edited co-applicant name on 008 and on 009.

**Records this review created on Dev (opt-in run, all kept — a dealer cannot delete them):**

| Case | Vehicle (VIN → changed VIN) | Quote | Client last name (inbox) | Contract / invoice |
|---|---|---|---|---|
| 006 | 1471 (2T1BURHE9NC664666 → 2T1BURHE7NC164666) | 7033 | Ux2550-006-3664666 → -Edit, Laval (qa.ap2550.006.3664666@yopmail.com) | APOP01-875, invoice #1010 ($456.00) |
| 007 | 1472 (2T1BURHE0NC706402 → 2T1BURHE9NC206402) | 7034 | Ux2550-007-3706402 → -Edit, Laval | PNA-0000000057, invoice #1011 ($80) |
| 008 | 1473 (2T1BURHE2NC742883 → 2T1BURHE0NC242883) | 7035 | Ux2550-008-3742883 → -Edit, Laval; financing + co-applicant Coowner Coapp2550-008-3742883 → -Edit | AVPG000101 (Chubb test) |
| 009 | 1474 (2T1BURHEXNC804076 → 2T1BURHE8NC304076) | 7036 | Ux2550-009-3804076 → -Edit, Laval; financing + co-applicant Coapp2550-009-3804076 → -Edit | AVP000207 (Chubb test) |
| 010 | 1475 (2T1BURHE8NC876555 → 2T1BURHE6NC376555) | 7037 | Ux2550-010-3876555 → -Edit, Laval | AutoShield Contract #2847, App Number RHTWQ-2847 |
| 012 | 1476 (2T1BURHE5NC927218 → 2T1BURHE3NC427218) | 7038 | Ux2550-012-3927218 → -Edit | APOP01-876, invoice #1012 ($456.00) |

AutoShield #2847 (read-only check): the page answered 200, App Number RHTWQ-2847, Vehicle vin 2T1BURHE6NC376555. Its PDF is served through `v2dev…/auto-shield-contract-pdf`. Nothing on the page names a production server (AP-2543 Q-001 not triggered). The always-on runs created nothing: every refused submit stayed on its address with no contract flash, and AP2550_013 aborts POSTs. Together with the automator's debug and two full runs (vehicles 1451–1470, quotes 7013–7032, 18 contracts), the AP-2550 automation has now left vehicles 1451–1476, quotes 7013–7038 and 24 contracts on Dev. 24 of the 26 quotes carry one contract each. Quotes 7015 and 7016, from the automator's two failed debug runs of 008 and 009, have none.

**Unchanged code (5.6).**
- The automator changed no tracked file. `git status` lists only two modified files under playwright-automation, `src/flows/QuoteListFlow.ts` and `quoteListContractsSearch_AP2494.spec.ts`. Both are the QA's AP-2494 edits, last written 2026-11-19 14:14, before this batch.
- The untracked AP-2518 / AP-2553 files (RoadsideContractPage, RoadsideContractSectionsPage, RoadsideGenerateContractFlow, RoadsideContractSectionsFlow and their two specs) all date from 2026-11-19 11:44–12:51 and are untouched.
- The three AP-2550 files are new. They import, without changing, DealerFlow (fixture), WarrantyVehicleFormFlow, QuoteCancelProductFlow, PermaplateFinancingFlow, RoadSideProtectionFlow / Page and QuoteProductSummaryPage.

**Other checklist items.**
- **5.2:** all 13 titles start with a PASSED TC ID, and the describe carries `@AP-2550`.
- **5.4:** no `waitForTimeout` and no `test.only`. Credentials come through the `dealerUser` fixture (`getCredentials`). There is no hard-coded URL: paths are relative, and the suite skips itself off v2dev.
- **5.5:** the page object has no `expect` and no `test.step`, the flow holds every assertion, and the spec calls flows.
- **5.7:** creating tests stamp every record with `Date.now()`. The always-on tests reuse AP-2550's own reserved manual-run quotes, but post only refused forms, so they create nothing.
- **5.8:** there is no fixme.
- **5.9:** every new locator has a count of 1 in the report.

**Record-only points stay annotations — checked in the code:**
- headings: `recordCardHeadings`, and the H1 in `openFromRowMenu`;
- the warranty Delivery date placement: `recordDeliveryDatePlacement`;
- error-free cards: `verifyCardCounts`, which asserts only cards holding errors and records the rest;
- the warranty page staying live after its contract: `openContractAddressAfterContract`, which asserts only status < 500 and no error page;
- the quote-page VIN: `verifyQuoteClient`.

None of these is asserted. Q-009 asserts only its objective floor (one of the two typed names), which follows checklist 2.5. The quote-page VIN does not get the same floor (F-1).

**Shared `QuoteCancelProductFlow.addFinancing()` drift: confirmed.** On quote 6989 the "Add a financing" link's href is `/quote/6989/financing?redirectUrl=...`:
- `QuoteProductSummaryPage.lnkAddFinancing` (`main a.btn[href$="/financing"]`, line 102) matches **0** elements;
- AP-2550's `ContractCheckoutPage.lnkAddFinancing` matches **1**.

So the AP-2493 spec (`cancelQuoteProduct_AP2493.spec.ts`, committed), which calls the shared `addFinancing()`, will fail at that step on Dev. **Raise it**, but not as a Jira product bug: the application works, and only the test locator is stale. It is not a harness defect either, because no skill text caused it. Raise it to the QA as an automation maintenance item, fixed in its own small PR:
- change line 102 to `href*="/financing"` (as `RoadsideContractSectionsPage` already does) or to `^="/quote/"` with the "Add a financing" text;
- first check whether open PR #28 already does this;
- then re-run `@AP-2493`.

AP-2550's PR must not carry that change, by the rule that existing methods stay unchanged.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Major | src/flows/ContractCheckoutFlow.ts — `verifyQuoteClient()` (lines 498–506), used by AP2550_006–010 step 5 | Step 5 (a `[Verification]` step) of AP2550_006–010 records the quote page's VIN, old or new, and says "it fails only on an error page, an HTTP 5xx, or a VIN nobody typed (neither of the two)". The method sets `shown = "neither — …"` in that case and only writes an annotation, so a quote page showing a VIN nobody typed would pass. The objective-fault floor of a record-only step is not asserted (checklist 5.3; the same pattern `verifyCoApplicantName()` already follows for Q-009). | After computing `shown`, add `expect(heading.includes(newVin) \|\| heading.includes(oldVin), 'Quote page shows the original or the changed VIN, not one nobody typed').toBe(true)`. Keep the annotation that says which one, so the VIN choice stays record-only. Re-run lint and the six opt-in tests once (that creates 6 more contracts: log the ids), and the always-on set twice. |
| F-2 | Minor | ContractCheckoutFlow.ts — `submitAccepted()` as used by AP2550_008 / _009 step 4 | The manual step expects the details page "within about 10 s". The automation waits up to 90 s and records nothing about the time. Step 4 is not a `[Verification]` step, so this is not required. | Record the elapsed seconds from click to `/quote/{id}/details` as an annotation (no assertion, to avoid timing flakiness). |
| F-3 | Minor | AP2550_010 (spec lines 203–219) | Step 4 of the manual case opens the contract and records the Contract ID, the App Number and the VIN it shows (AP-2543 Q-001). The test records only "Contract #N". | After `submitAccepted`, open the row's contract link read-only and add an annotation with the App Number and the contract's VIN. Assert nothing new. |
| F-4 | Minor | AP2550_001–005 step 4 (`submitWithEmptyVin`) | The manual step expects "Every other value typed is still shown". The test re-checks the owner Last name (plus Stock, phone and In service date on the roadside page), but not the Financing company it picked or the Start Date. | Add `verifyFieldValue` for the Start Date (warranty) and an expectation that the Financing company select keeps the chosen id (warranty, Esthetic). |
| F-5 | Minor | qa-artifacts/base-test/test-centralized.md (`test-data` source) | The automation's records are not reserved there: inboxes `qa.ap2550.0NN.<stamp>@yopmail.com`, client names `Ux2550-0NN-<stamp>`, random `2T1BURHE?NC` + 6-digit VINs, and vehicles 1451–1476 / quotes 7013–7038. Another ticket could reuse them, and a random serial could in theory hit another ticket's reserved VIN range (for example AP-2544's `2T1BURHE0NC544NNN`). | Add an "AP-2550 automation (Dev, 2026-11-24)" line with these patterns, ids and contracts, marked "do not reuse". Optionally skip serials in reserved ranges (544xxx, 546xxx, 550xxx) in `corollaVin`. |
| F-6 | Minor | qa-artifacts/6-automation/AP-2550_automation-report.md — *Records created on Dev* | The table ends with the automator's run 2. After the F-1 rework it must also list this review's opt-in run (vehicles 1471–1476, quotes 7033–7038, APOP01-875 / #1010, PNA-0000000057 / #1011, AVPG000101, AVP000207, AutoShield #2847 / RHTWQ-2847, APOP01-876 / #1012) and the rework's own run. | Append both runs to the table and update the totals. |

Run: `npm run lint` — clean. `npx playwright test --project=chromium --grep @AP-2550 --repeat-each=2` (default env) — 14 passed, 0 failed, 12 skipped (opt-in), no flaky tests. `ALLOW_CONTRACT_CREATION=true ALLOW_AUTOSHIELD_CONTRACTS=true npx playwright test --project=chromium --grep "AP2550_0(06|07|08|09|10|12)"` (once) — 6 passed, 0 failed, 0 fixme.
Traceability:
| TC ID | Step | Expected result | Assertion |
|---|---|---|---|
| AP2550_001–005 | 3 | Page opens HTTP 200 at the product address, no error page; summary card exists; listed fields inside it, in no other card; date inputs editable | ContractCheckoutFlow.openFromRowMenu() — expect(status).toBeLessThan(400), toHaveURL, lblErrorText toHaveCount(0); verifySummaryHolds() — cardSummary toHaveCount(1), summaryTerm/formTerm toHaveCount(1), input in card toHaveCount(1) + toBeEditable() |
| AP2550_001–005 | 4 | Same address, no 5xx, no contract flash; VIN error shown; other values kept | submitRefused() — POST < 500, toHaveURL, no success alert; verifyFieldError('vehicleVIN') toHaveCount(1); verifyFieldValue(ownerLastName [+ roadside Stock, phone, In service date]) — partly, F-4 |
| AP2550_001–005 | 5 | Hidden VIN visible with its error without a click (REQ-004); vehicle card count = errors (1); other erroring cards match; row still ⋯, no contract | verifyHiddenVinShown() — txtVin toBeVisible, error toBeVisible; verifyCardCounts() — cardErrors toHaveCount(1), cardCount toHaveText('1'), every erroring card badges toEqual([errors]); verifyRowHasNoContract() — btnRowMenu toHaveCount(1), row not.toContainText(contract), no flash; verifyNoServerError() |
| AP2550_006–010 | 3 | VIN, owner Last name, City (and co-owner Last name) accept the changes; co-owner pre-filled (008/009) | typeEdits() — toHaveValue for each, toBeEditable; verifyCoOwnerPrefilled() — toHaveValue('Coowner' / coApp) |
| AP2550_006–010 | 4 | Details page, no error page, contract on the row, no ⋯ | submitAccepted() — toHaveURL(/details/), lblErrorText toHaveCount(0), btnRowMenu toHaveCount(0), row toContainText(contract) |
| AP2550_006–010 | 5 | Vehicle heading shows the new VIN; quote names the edited client; quote VIN old or new (neither fails); client form Last name and City; co-applicant one of the two names (008/009) | verifyVehicleVin() — lblHeading toHaveText(new VIN); verifyQuoteClient() — heading toContainText(client) · **quote VIN "neither" MISSING (F-1)**; verifyClientForm() — toHaveValue(lastName, city); verifyCoApplicantName() — expect(found).not.toBe('') |
| AP2550_012 | 3 | Same address with a Last name error; VIN input still holds the corrected VIN; owner count 1 | submitRefused(); verifyFieldError('ownerLastName'); verifyCardCounts(owner 1); verifyVinKept() — txtVin toHaveValue(newVin) |
| AP2550_012 | 4 | Details page, contract on the row, no ⋯ | submitAccepted() |
| AP2550_012 | 5 | Vehicle heading new VIN; client form Last name | verifyVehicleVin(); verifyClientForm(lastName) |
| AP2550_013 | 2–4 | No error page, no 5xx at each contract address (landing and owner typing recorded) | openContractAddressAfterContract() — expect(final status).toBeLessThan(500), lblErrorText toHaveCount(0); owner restored toHaveValue(before) |
| AP2550_013 | 5 | Exactly one contract per quote; no 5xx | verifyOneContract() — row toContainText(contract), matches toHaveLength(1), btnRowMenu toHaveCount(0); verifyNoServerError(); POSTs aborted by blockContractPosts() |
| AP2550_014 | 3 | Both fields accept being emptied; same address; one error each; other values kept | submitWithEmptyFields() — toBeEditable, toHaveValue(''); submitRefused(); verifyFieldError ×2; verifyFieldValue(ownerLastName, coOwnerFirstName) |
| AP2550_014 | 4 | Owner card 1, co-owner card 1; row still ⋯, no contract | verifyCardCounts(owner 1, co-owner 1) — toHaveText('1') each; verifyRowHasNoContract() |

## R5 — 2026-11-24 — round 2 — Automation specs — 2026-11-24T01:58:01Z (independent reviewer, batch 2026-11-23, Dev, no PR)
Reviewed: playwright-automation/src/flows/ContractCheckoutFlow.ts (verifyQuoteClient, submitAccepted, chooseSubmitFinancingCompany, verifyFinancingCompanyKept, recordAutoShieldContract), src/tests/dealer/checkoutUx_AP2550.spec.ts (refused-case loop, AP2550_010, corollaVin / RESERVED_SERIAL_BLOCKS), src/pages/dealerPortal/ContractCheckoutPage.ts (unchanged since round 1, file time 08:01:46), qa-artifacts/6-automation/AP-2550_automation-report.md (§ "R5 round 1 rework", records table, totals), `git diff` of qa-artifacts/base-test/test-centralized.md, `git status` and file times of playwright-automation; my own runs on Dev. No MCP browser was used, and no env-file line was printed.
Verdict: **APPROVE** · Gate: — (R5): the specs may go to the PR step (`qa-automator --pr-only`) once the two minor record edits below are made, which change no code
Findings: 0 blocker · 0 major · 2 minor

All six round-1 findings are fixed in the code. The suite is green on my own runs. No shared or tracked file was touched.

**Round-1 findings against the code:**
- **F-1 (Major) — fixed.** `verifyQuoteClient()` lines 530–534 still annotate which VIN the quote page shows (new / old). They now also `expect(heading.includes(newVin) || heading.includes(oldVin), 'Quote page shows the original or the changed VIN, not one nobody typed').toBe(true)`. The record-only choice is kept, and the objective floor is asserted.
- **F-2 — fixed.** `submitAccepted()` records "Submit to quote page" in seconds as an annotation, with no assertion. My run recorded 3.8 s / 3.6 s / 6.5 s / 6.1 s / 5.9 s.
- **F-3 — fixed.** `recordAutoShieldContract()` opens the contract read-only and records the HTTP status, Contract ID, App Number and VIN. My run recorded "HTTP 200; Contract ID 2849; App Number RHTWQ-2849; VIN 2T1BURHE4NC914556 (the changed VIN)".
- **F-4 — fixed.** The refused-case loop checks the warranty Start Date with `verifyFieldValue(dateStart)`. `verifyFinancingCompanyKept()` checks that the company sent (read after `chooseSubmitFinancingCompany`, also when it was pre-selected) is still selected on warranty and Esthetic.
- **F-5 — fixed, add-only.** test-centralized.md gains one `+` line: "Dev, 2026-11-24 (AP-2550 automation, s8 and R5 …; do not reuse for another ticket)". It gives the patterns, vehicles 1451–1482, quotes 7013–7044 and the contracts. The file's only `-` line is the AP-2494 inbox line, refreshed in place before this batch (already noted at AP-2544 R3). No AP-2550 line was removed or rewritten. `corollaVin()` skips serial blocks 544, 546 and 550.
- **F-6 — fixed.** The automation report's records table and totals cover the automator's runs, my round-1 run and the rework run (vehicles to 1482, quotes to 7044, AutoShield #2844–#2848).

**Nothing shared or tracked changed.**
- The only tracked modified files under playwright-automation are still the QA's AP-2494 pair, `QuoteListFlow.ts` and `quoteListContractsSearch_AP2494.spec.ts` (file times 2026-11-19 14:14).
- The AP-2518 / AP-2553 untracked files still carry their 2026-11-19 times.
- Only `ContractCheckoutFlow.ts` and `checkoutUx_AP2550.spec.ts` changed in the rework (08:35:56). `ContractCheckoutPage.ts` did not.
- The new code adds no `waitForTimeout` and no `test.only`. Credentials still come through the fixture.

**Runs (5.1).**
- `npm run lint`: clean.
- Default env, `npx playwright test --project=chromium --grep @AP-2550 --repeat-each=2`, 01:47:56Z – 01:53:02Z: **14 passed, 12 skipped, 0 failed**. The seven always-on tests (001–005, 013, 014) passed in both repeats, and none was flaky.
- Opt-in, **once**, limited to the F-1 code path, `ALLOW_CONTRACT_CREATION=true ALLOW_AUTOSHIELD_CONTRACTS=true … --grep "AP2550_0(06|07|08|09|10)_"`, 01:53:16Z – 01:57:50Z: **5 passed**.
- AP2550_012 was not re-run because its path does not call `verifyQuoteClient()`. It passed in my round-1 run and in the automator's rework run.

**Records this review created on Dev (round 2, all kept):**

| Case | Vehicle (VIN → changed VIN) | Quote | Client last name (inbox) | Contract / invoice |
|---|---|---|---|---|
| 006 | 1483 (2T1BURHE9NC202950 → 2T1BURHE0NC702950) | 7045 | Ux2550-006-5202950 → -Edit, Laval (qa.ap2550.006.5202950@yopmail.com) | APOP01-879, invoice #1016 ($456.00) |
| 007 | 1484 (2T1BURHE0NC244553 → 2T1BURHE2NC744553) | 7046 | Ux2550-007-5244553 → -Edit, Laval | PNA-0000000059, invoice #1017 ($80) |
| 008 | 1485 (2T1BURHE6NC280778 → 2T1BURHE8NC780778) | 7047 | Ux2550-008-5280778 → -Edit, Laval; financing + co-applicant Coowner Coapp2550-008-5280778 → -Edit | AVPG000103 (Chubb test) |
| 009 | 1486 (2T1BURHEXNC352016 → 2T1BURHE1NC852016) | 7048 | Ux2550-009-5352016 → -Edit, Laval; financing + co-applicant Coapp2550-009-5352016 → -Edit | AVP000209 (Chubb test) |
| 010 | 1487 (2T1BURHE2NC414556 → 2T1BURHE4NC914556) | 7049 | Ux2550-010-5414556 → -Edit, Laval | AutoShield Contract #2849, App Number RHTWQ-2849 |

Every quote page showed the new VIN. Q-009 recorded the edited co-applicant on 008 and 009. No page named an AutoShield production server.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | qa-artifacts/base-test/test-centralized.md (the AP-2550 automation line) and qa-artifacts/6-automation/AP-2550_automation-report.md (records table, totals) | Both stop at vehicle 1482 / quote 7044 / AutoShield #2848. This review's round-2 run added vehicles 1483–1487, quotes 7045–7049, APOP01-879 (#1016), PNA-0000000059 (#1017), AVPG000103, AVP000209 and AutoShield #2849 / RHTWQ-2849. | In the same AP-2550 line, extend the reservation to vehicles 1451–1487 and quotes 7013–7049 (add-only). Append an "R5 round 2 (reviewer)" block of five rows to the report table and update the totals. |
| F-2 | Minor | checkoutUx_AP2550.spec.ts — `RESERVED_SERIAL_BLOCKS = [544, 546, 550]` | test-centralized.md also reserves `2T1BURHE0NC551NNN` (AP-2551), `…559NNN` (AP-2559), `…560NNN` (AP-2560) and `…567NNN` (AP-2567), and AP-2553 used `…553NNN`. A collision needs a computed check digit of 0 as well, so the risk is very small and no result depends on it. | Optionally add 551, 553, 559, 560 and 567 to the list at the next touch. Not required for the PR. |

**The shared `addFinancing()` drift stands as reported in round 1.** It is an automation maintenance item for the QA, to be fixed in its own PR, not in AP-2550's.

Run: `npm run lint` — clean. `npx playwright test --project=chromium --grep @AP-2550 --repeat-each=2` (default env) — 14 passed, 0 failed, 12 skipped (opt-in), no flaky tests. `ALLOW_CONTRACT_CREATION=true ALLOW_AUTOSHIELD_CONTRACTS=true npx playwright test --project=chromium --grep "AP2550_0(06|07|08|09|10)_"` (once) — 5 passed, 0 failed, 0 fixme.
Traceability: unchanged from round 1. The only change is that AP2550_006–010 step 5's "quote VIN old or new (neither fails)" is now `verifyQuoteClient()` — `expect(heading.includes(newVin) || heading.includes(oldVin)).toBe(true)`. The 001–005 step 4 "other values kept" is now `verifyFieldValue(ownerLastName, dateStart)` + `verifyFinancingCompanyKept()`. No `[Verification]` step is left without an assertion.
