# QA Review Record — AP-2428

## R1 — Requirements analysis — round 1 — 2026-11-01T00:58:00Z
Reviewed: qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md, requirements/AP-2428-dealer-permaplate-contract.md, qa-artifacts/.pipeline/AP-2428.md
Verdict: **APPROVE** · Gate A: post the 3 Blocking questions on AP-2428 and continue — rule A2
Findings: 0 blocker · 0 major · 2 minor

The analysis covers every acceptance criterion in the capture across eight requirements,
and the eighth (stored contract values) is quoted from the reporter's 2026-08-06 comment,
so no scope is invented. All twelve open questions carry an Impact and a Status, none is
marked Answered, and the three Blocking ones (Year prefill, tax rules, the AP-2456 retail
conflict) sit on REQ-002 and REQ-005 only, so the other six requirements stay testable.
It can be trusted as the input to test design.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP-2428_requirements-analysis.md — REQ-003 AC 1 | "The section shows 'Information about the client pre-filled'" reads as if that sentence is displayed on screen, while the capture uses it to say the owner fields are prefilled from the client. | Test design should treat it as "each owner field is prefilled from the client record", not as a label to look for. |
| F-2 | Minor | AP-2428_requirements-analysis.md — Open Questions Q-012 | Q-012 is written as a statement, not a question. | None needed for testing; reword on the next re-run of s1. |

Checks: 1.1 pass (all 6 AC groups and the 2026-08-06 comment map to REQ-001–REQ-008) · 1.2 pass (REQ-008 quotes the comment; no other behaviour added) · 1.3 pass (12/12 questions have Impact + Status) · 1.4 pass (every REQ has at least one AC) · 1.5 pass (no question is Answered).
Gate A evidence: Blocking + Open questions Q-001 (REQ-002), Q-002 (REQ-005), Q-003 (REQ-005); REQ-001, REQ-003, REQ-004, REQ-006, REQ-007 and REQ-008 have none, so not every requirement is blocked → A2. Judgement 7 (Q-004–Q-010), Info 2 (Q-011, Q-012).

## R2 — Test cases — round 1 — 2026-11-01T01:20:00Z
Reviewed: qa-artifacts/3-test-cases/AP2428_TestCases_001-005.md, AP2428_TestCases_006-010.md, AP2428_TestCases_011-014.md, AP2428_ReviewFindings_2026-11-01.md, qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2428_test-plan.md, requirements/AP-2428-dealer-permaplate-contract.md
Verdict: **REWORK** · Gate B: promote Pass 1 gap 1 (REQ-007 AC 1) and the one High Pass 2 proposal (double-click Generate Contract), re-run s3 — rule B1
Findings: 1 blocker · 0 major · 2 minor

Fourteen cases cover all eight requirements, the two cases tied to Blocking questions
ship BLOCKED with the question named, and every other Judgement-dependent step is
record-only — except AP2428_010, which fails the PDF on content the ticket never lists.
That one step must be made record-only before the set can be executed; the High
double-submit proposal is promoted by Gate B in the same s3 re-run.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Blocker | AP2428_TestCases_006-010.md — AP2428_010 step 4 | The verification requires the PDF to show the VIN and the owner's name and address, but which fields the PDF carries is Q-010 (Judgement, Open); the capture only says "Example of PDF:" with unread attachments. | Make step 4 record-only: FAIL only on a download error, a blank PDF, or a VIN, owner name or address that differs from the form; record which fields appear and the language for Q-010. |
| F-2 | Minor | AP2428_TestCases_001-005.md — AP2428_001 step 3 | The expected "A success message appears" is not a capture statement; it is a precondition so it decides no result. | Optional: say "the save completes without an error and the Permaplate section shows the selection". |
| F-3 | Minor | AP2428_TestCases_001-005.md — Execution Context, product-link note | The Permaplate product link created in AP2428_001 is restored after the last AP-2428 case rather than in the same case. The deviation is stated and justified (every case needs the link). | None; keep the note so the executor unlinks it at the end. |

Checks: 2.1 pass (REQ-001–REQ-008 each have ≥ 1 case; every case cites one) · 2.2 pass except F-1 · 2.3 pass (5/5/4 cases, ≤ 5 steps, AP2428_001–014 with no gaps) · 2.4 pass (AP2428_004 → Q-001; AP2428_008 → Q-002, Q-003) · 2.5 FAIL (F-1) · 2.6 pending — the High Pass 2 proposal is promoted by Gate B B1 in this re-run · 2.7 pass (vehicle 915 and logins from `test-data`/`env`; clients and quotes created in `[Pre-Condition]` steps with values).
Gate B evidence: Pass 1 gap 1 cites REQ-007 AC 1 → B1. High Pass 2 proposals: 1 (double-click Generate Contract). Not promoted: Pass 2 rows 2–10 (Medium/Low).

=== REVIEW VERDICT ===
ticket: AP-2428
checkpoint: R2
round: 1
verdict: REWORK
gate: Gate B: promote REQ-007 AC 1 gap + 1 High proposal, re-run s3 — rule B1
rework_stage: s3
rework_scope: AP2428_010 (step 4); new case for Pass 2 row 1
findings: 1/0/2
park_reason: —
record: qa-artifacts/7-reviews/AP-2428_review.md
=== END ===

## R2 — Test cases — round 2 — 2026-11-01T01:35:00Z
Reviewed: qa-artifacts/3-test-cases/AP2428_TestCases_001-005.md, AP2428_TestCases_006-010.md, AP2428_TestCases_011-014.md, AP2428_TestCases_015-015.md, AP2428_ReviewFindings_2026-11-01.md, qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md
Verdict: **APPROVE** · Gate B: execute the current 15 cases (promotion done once, s3b not re-run) — rule B1 applied
Findings: 0 blocker · 0 major · 1 minor

AP2428_010 step 4 now fails only on objective faults (download error, blank PDF, a VIN or
owner different from the form) and records the fields and language for Q-010, with a
Revisions row citing B1 and F-1. The promoted double-click case AP2428_015 is in its own
file, cites REQ-006 AC 1, creates its own client and quote with values in the steps, and
ends in a concrete count check. The set is ready for execution.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP2428_TestCases_001-005.md — AP2428_001 step 3 | Carried from round 1 F-2: "A success message appears" on a precondition step. | Optional wording change; decides no result. |

Checks: 2.1 pass (REQ-001–REQ-008 covered; AP2428_015 cites REQ-006) · 2.2 pass · 2.3 pass (5/5/4/1 cases, ≤ 5 steps, AP2428_001–015 with no gaps) · 2.4 pass (AP2428_004, AP2428_008 BLOCKED with questions named) · 2.5 pass (AP2428_010 now record-only for Q-010) · 2.6 pass (the only High Pass 2 proposal is AP2428_015; rows 2–10 not promoted, Medium/Low, logged) · 2.7 pass.

=== REVIEW VERDICT ===
ticket: AP-2428
checkpoint: R2
round: 2
verdict: APPROVE
gate: Gate B: execute current cases after B1 promotion — rule B1
rework_stage: —
rework_scope: —
findings: 0/0/1
park_reason: —
record: qa-artifacts/7-reviews/AP-2428_review.md
=== END ===

## R2 — Test cases — round 1 (independent reviewer) — 2026-11-01T01:07:16Z
Reviewed: qa-artifacts/3-test-cases/AP2428_TestCases_001-005.md, AP2428_TestCases_006-010.md, AP2428_TestCases_011-014.md, AP2428_TestCases_015-015.md, AP2428_ReviewFindings_2026-11-01.md, qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2428_test-plan.md, requirements/AP-2428-dealer-permaplate-contract.md, qa-artifacts/.pipeline/AP-2428.md, qa-artifacts/qa-config/knowledge.md, qa-artifacts/base-test/test-centralized.md, qa-artifacts/base-test/navigation-map.md, qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/qa-docs/admin-portal.md, qa-artifacts/4-execution-results/5.1.0/execution-log_PERMAPLATE_2026-09-06.md (route provenance only)
Verdict: **REWORK** · Gate B: execute the current cases once the rework below is done — rule B2 (the High Pass 2 proposal is already promoted as AP2428_015; promotion is not repeated)
Findings: 1 blocker · 0 major · 6 minor

This is an independent re-review of the current 15 cases; the earlier R2 sections were not relied on. Coverage is complete: all eight requirements are tested, the two cases that depend on Blocking questions (AP2428_004, AP2428_008) are BLOCKED and name them, AP2428_010 is now record-only for Q-010, and the High double-click proposal is in as AP2428_015. One step still decides PASS/FAIL on a guessed answer to a Judgement question: AP2428_002 step 4 fails the build if a contract form opens for a quote with no Permaplate selection, which the ticket never rules on (Q-005). Fix that step and the set can be executed.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Blocker | AP2428_TestCases_001-005.md — AP2428_002 step 4 | The expected result "no contract form offering an empty product selection to submit" makes it a FAIL if the form opens by direct URL for a quote with no Permaplate selection. The capture only says the button appears "when a permaplate quote exists" and says nothing about the form at a direct URL; Q-005 (Judgement, Open) asks exactly this. The case's own "Why this matters" says it fails only on an objective fault such as "a contract created with no product", and step 4 is stricter than that. | Make step 4 record-only for Q-005: FAIL only on an error page or HTTP 5xx in any step; record whether a form opened and what its Selected protection products table holds. Do not submit the form. |
| F-2 | Minor | qa-artifacts/.pipeline/AP-2428.md — Gate log and AP2428_TestCases_015-015.md header | The earlier Gate B decision is logged as rule B1, but Pass 1 gap 1 cites REQ-007 AC 1, which already had a test case (AP2428_010); B1 needs a cited criterion with no test case. The rule that matched is B2 (one High Pass 2 proposal). The AP2428_010 fix was a 2.5 rework, not a promotion. The outcome is the same. | Cite B2 for the promotion of AP2428_015 the next time the run state and the file header are written. |
| F-3 | Minor | AP2428_TestCases_001-005.md, 006-010.md, 011-014.md, 015-015.md — Execution Context, Source column | The routes `/quote/{id}/permaplate-create-contract`, `/admin/dealer/1380/permaplate`, `/admin/dealer/1380/permaplate/link`, `/admin/dealer/{id}/permaplate/{productId}/unlink` and `/admin/permaplate/{termId}/option/{optionId}/edit` (with the "Dealer Cost" field) are credited to `navigation` / `domain` (quote-creation.md), but none of them is in those sources. They were observed in execution-log_PERMAPLATE_2026-09-06.md, so they are real, and the entry route `/vehicle/915/details` and vehicle 915 do come from `navigation` / `test-data`. | Credit those routes to the 2026-09-06 execution log, and fold them into qa-docs/quote-creation.md through the baseline generator so later cases can cite `domain`. |
| F-4 | Minor | AP2428_TestCases_001-005.md — AP2428_001 step 4 | The action looks for the control only on `/quote/{id}/details`, while Q-004 says the button may be on the Permaplate page, and step 5 fails only if the control is missing "anywhere on the quote". | Make step 4 say to look on both `/quote/{id}/details` and `/quote/{id}/permaplate`. |
| F-5 | Minor | AP2428_TestCases_011-014.md — AP2428_014 Test Data and Blocked by | The case needs the contract generated in AP2428_009 but, unlike AP2428_013, does not say it is BLOCKED if AP2428_009 produced no contract. | Add "If AP2428_009 did not generate a contract, this case is BLOCKED by that result". |
| F-6 | Minor | AP2428_TestCases_015-015.md — AP2428_015 step 4 | The step fails on "two new invoices", but the test plan §2.2 puts the invoice raised on contract creation out of scope (AP-2446). A double invoice from one contract would be an AP-2446 defect. | Keep the invoice count, but say in the FAIL wording that two invoices for one contract row is filed against AP-2446, and two contract rows is filed against AP-2428. |
| F-7 | Minor | AP2428_TestCases_001-005.md — AP2428_001 step 3 and AP2428_005 step 4 | "A success message appears" is not stated anywhere for the Permaplate save, and "Province dropdown lists the provinces" names no list. Neither decides the result of the case. | Write "the save completes without an error and the details page shows the selection", and "the dropdown lists the Canadian provinces and territories; record the list". |

Checks: 2.1 pass (REQ-001 → 001, 002, 013; REQ-002 → 003, 004; REQ-003 → 005, 012; REQ-004 → 006; REQ-005 → 007, 008; REQ-006 → 009, 011, 015; REQ-007 → 010; REQ-008 → 014; every case cites a REQ) · 2.2 pass (expected results name values, labels, URLs or counts) · 2.3 pass (5/5/4/1 cases, at most 5 steps each, AP2428_001–015 with no gaps or duplicates) · 2.4 pass (AP2428_004 → Q-001; AP2428_008 → Q-002, Q-003; no other case depends on a Blocking question) · 2.5 FAIL (F-1; AP2428_005 phones, 006 end date and columns, 007 cost comparison, 010 PDF fields, 011, 012, 013 are correctly record-only) · 2.6 pass (the one High Pass 2 proposal is AP2428_015; rows 2–10 are Medium/Low and logged as not promoted) · 2.7 pass with F-3 (vehicle 915, VIN and logins from `test-data` / `env`; every client and quote is created in a `[Pre-Condition]` step with its values written in the case).
Gate B evidence: Pass 1 gap 1 cites REQ-007 AC 1, which has AP2428_010, and gap 2 cites only the test plan, so B1 does not match; Pass 2 row 1 is High, so B2 matches, and it is already promoted as AP2428_015. Promotion happens once per run, so after the F-1 rework the run goes to s4 without re-running s3b.

=== REVIEW VERDICT ===
ticket: AP-2428
checkpoint: R2
round: 1
verdict: REWORK
gate: Gate B: execute current cases after the F-1 fix (AP2428_015 already promoted) — rule B2
rework_stage: s3
rework_scope: AP2428_002 (step 4)
findings: 1/0/6
park_reason: —
record: qa-artifacts/7-reviews/AP-2428_review.md
=== END ===

## R2 — Test cases — round 2 (independent reviewer) — 2026-11-01T01:11:27Z
Reviewed: qa-artifacts/3-test-cases/AP2428_TestCases_001-005.md, AP2428_TestCases_006-010.md, AP2428_TestCases_011-014.md, AP2428_TestCases_015-015.md, AP2428_ReviewFindings_2026-11-01.md, qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md (Open Questions), qa-artifacts/.pipeline/AP-2428.md, qa-artifacts/base-test/navigation-map.md and qa-artifacts/qa-docs/quote-creation.md (route provenance only)
Verdict: **APPROVE** · Gate B: execute the current 15 cases (AP2428_015 already promoted; s3b not re-run) — rule B2
Findings: 0 blocker · 0 major · 1 minor

The round-1 Blocker is fixed: AP2428_002 step 4 now fails only on an error page or HTTP 5xx, records whether the form opened and what its products table holds for Q-005, tells the executor not to submit, and carries a Revisions row naming F-1. All six round-1 minors were applied on disk: the run-state Gate log and the AP2428_015 header cite B2 (F-2); the `permaplate-create-contract`, `/admin/dealer/1380/permaplate…` and option-edit routes are credited to execution-log_PERMAPLATE_2026-09-06.md (F-3); AP2428_001 step 4 looks on both the details and Permaplate pages (F-4); AP2428_014 is BLOCKED if AP2428_009 made no contract (F-5); AP2428_015 step 4 records the invoice count only and routes a double invoice to AP-2446 (F-6); AP2428_001 step 3 and AP2428_005 step 4 use concrete wording (F-7). No new step depends on a guessed answer, so the set can be executed as written.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP2428_TestCases_001-005.md — AP2428_002 "Why this matters" | The paragraph still names "a contract created with no product" as a failing fault, but step 4 now forbids clicking Generate Contract, so the case can never observe that fault. It decides no result. | On the next s3 re-run, drop "or a contract created with no product" from the paragraph so it matches step 4. |

Checks: 2.1 pass (REQ-001 → 001, 002, 013; REQ-002 → 003, 004, 011; REQ-003 → 005, 011, 012; REQ-004 → 006; REQ-005 → 007, 008; REQ-006 → 009, 011, 012, 015; REQ-007 → 010; REQ-008 → 014; every case cites a REQ) · 2.2 pass (expected results name values, labels, URLs, HTTP status or row counts) · 2.3 pass (5/5/4/1 cases, at most 5 steps each, AP2428_001–015 with no gaps or duplicates) · 2.4 pass (AP2428_004 → Q-001; AP2428_008 → Q-002, Q-003; no other case depends on a Blocking question) · 2.5 pass (AP2428_002 step 4 now record-only for Q-005; 001 step 4 Q-004, 005 phones Q-007, 006 Q-008/Q-009, 007 cost comparison, 010 Q-010, 011/012 Q-006, 013 Q-005 all record-only) · 2.6 pass (the one High Pass 2 proposal is AP2428_015; rows 2–10 Medium/Low, logged as not promoted) · 2.7 pass (vehicle 915, VIN and logins from `test-data` / `env`; `/permaplate-contracts` and `/invoice` confirmed in navigation-map.md and quote-creation.md; routes not in a source are credited to the 2026-09-06 execution log; every client and quote is created in a `[Pre-Condition]` step with its values).
Gate B evidence: Pass 1 gap 1 cites REQ-007 AC 1, which has AP2428_010, and gap 2 cites only the test plan, so B1 does not match; Pass 2 row 1 is High → B2, already promoted as AP2428_015. Promotion happens once per run, so the run goes to s4 without re-running s3b.

=== REVIEW VERDICT ===
ticket: AP-2428
checkpoint: R2
round: 2
verdict: APPROVE
gate: Gate B: execute current 15 cases (AP2428_015 already promoted) — rule B2
rework_stage: —
rework_scope: —
findings: 0/0/1
park_reason: —
record: qa-artifacts/7-reviews/AP-2428_review.md
=== END ===


---

## R3 — Execution results — round 1 (independent reviewer) — 2026-11-01T18:45:00Z
Reviewed: qa-artifacts/.pipeline/AP-2428.md, requirements/AP-2428-dealer-permaplate-contract.md, requirements/AP-2456-remove-retail-pricing.md, qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md (questions table), qa-artifacts/3-test-cases/AP2428_TestCases_001-005.md, AP2428_TestCases_006-010.md, AP2428_TestCases_011-014.md, AP2428_TestCases_015-015.md, qa-artifacts/4-execution-results/5.0.0/execution-log_AP-2428_2026-11-02.md, 8 screenshots in qa-artifacts/4-execution-results/screenshots/5.0.0/AP-2428/, write-backs qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/base-test/navigation-map.md, qa-artifacts/base-test/test-centralized.md, registry qa-artifacts/qa-config/knowledge.md, Jira AP-2428 (comments), AP-2459, AP-2461 and 18 duplicate-search queries
Verdict: **APPROVE** · Gate C: file new bugs for every FAIL — rule C4 (4 new bugs: PDF download HTTP 500 for AP2428_010 with AP2428_012 linked; two separate bugs for AP2428_005; one for AP2428_007)
Findings: 0 blocker · 0 major · 5 minor

The Dev (v2dev) run of 15 cases can be trusted. Every case is in the log, and the counts recount to 9 PASS, 4 FAIL, 2 BLOCKED (60%). Every screenshot path exists, and every FAIL names its step with an observed value that differs from the expected result in a stated way. The reviewer re-checked two claims live on v2dev, read-only. The client record of quote 6456 holds "Secondary owner or company" = "Garage Test 2428 Inc" and uses a Province dropdown (Choose / Québec selected / Ontario …). The PDF download of the third contract, quote 6457, which the run did not try, also returns HTTP 500. Only small corrections remain, and none of them changes a result.

**AP2428_003 judgement.** The PASS stands. For each vehicle field, the ticket says "Text field with the vehicle's … prefilled". It never says the field can be edited. The case's own Expected Result fails only on "an empty field or a different value", and all five values are prefilled and correct. Failing the case because Make, Model and Delivery date are read-only would add a requirement the ticket does not state. The word "editable" in the Action text of steps 3 and 4 was added by the designer (F-2).

**Gate C decisions.** Open AP bugs were searched for: permaplate contract, permaplate PDF, contract download, permaplate 500, download 500, contract PDF, esthetic protection, Erreur difficultés, other name on file, Other name, company name contract, permaplate company, province dropdown, province text, cost price, Total cost, permaplate. AP-2428 has no linked issues and no comment after the QA questions comment of 2026-11-01.

| FAIL | Rule | Decision | Evidence |
|---|---|---|---|
| AP2428_010 (steps 2 and 4) | C4 | **File one new bug**, severity High: "Permaplate contract PDF download returns HTTP 500 on Dev". Link it *relates to* AP-2459 | AP-2459 is about a different action on a different screen: "Clicking "Generate Contract" on the Permaplate Contract form returns an HTTP 500 … whenever the "Financing company" dropdown is left on its default "Choose" value". On Dev, generating a contract with "Choose" works (AP2428_009, _012, _015); the 500 comes from `/quote/{id}/permaplate-contract-download`. AP-2461 is about the invoice description ("Permaplate invoice cites contract number PNA-0000000000"), and its own step 7 downloads the PDF successfully on staging. Neither bug says the download link shows an error, so C2 and C3 do not hold. The new bug must say the environment is Dev, and that the same link returned HTTP 200 `application/pdf` on staging on 2026-10-04 (qa-docs/quote-creation.md, AP-2463 re-test). It must also list every quote that fails: 6456, 6457 (checked by the reviewer), 6460 and the older 6284 |
| AP2428_012 (steps 4 and 5) | C4 (same bug) | **Do not file a second bug.** List AP2428_012 in the AP2428_010 bug as a second affected case | Same URL pattern and the same HTTP 500 page. The address edit itself worked, and the client record kept "10 rue Ontario Est" |
| AP2428_005 (step 4), fault 1 | C4 | **File new**: "Other name on file (Company's name)" on the Permaplate contract form is empty although the client has a company. Severity Medium | Capture: "Other name on file — Text field with client's company prefilled". Client record, checked live by the reviewer: "Secondary owner or company" = "Garage Test 2428 Inc". No open bug names this field. AP-2488 matched only on words; it is about HST labels on warranty contracts |
| AP2428_005 (step 4), fault 2 | C4 | **File new, separately**: Province on the Permaplate contract form is a free-text box, not a dropdown of provinces. Severity Medium | Capture: "Province — Dropdown of provinces". The client form uses a dropdown; the contract form does not. AP-2490 (Nunavut spelling in the client province list) and AP-2454 (the province does not control the Quebec disclosures) are about different screens and behaviours |
| AP2428_007 (step 3) | C4 | **File new**: the Program Summary has no "Cost Price" line, and the cost amount is labelled "Total 225.00$". Severity Low | The capture lists "Cost Price" under Program Summary. AP-2456, from the same feature set, says "only the dealer's own cost price is shown", so the cost line is still wanted, and its label tells the dealer which price it is. No open bug names Cost Price. The bug must state that the amount equals the quote Cost (225$), so only the label is wrong |

**Why AP2428_005 is two bugs, not one.** The two faults are on two different fields and need two different fixes: one is a missing data mapping, the other a changed field type. Each can be fixed and re-tested on its own. A single ticket would stay open while either half is unfixed, and its re-test result would be unclear. Both bugs cite AP2428_005 step 4. The re-test of AP2428_005 passes only when both are closed.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | execution-log_AP-2428_2026-11-02.md — Result Overview rows AP2428_010 and AP2428_012 | The step counts do not match the step tables. AP2428_010 has steps 2 and 4 failed and step 3 blocked, but its row says 1 failed. AP2428_012 has steps 4 and 5 failed, but its row says 1 failed. | The next time s4 updates this log, set AP2428_010 to 1 passed / 2 failed (step 3 blocked) and AP2428_012 to 3 passed / 2 failed. |
| F-2 | Minor | AP2428_TestCases_001-005.md — AP2428_003 steps 3 and 4 (Action column) | The Action asks to verify that "each is an editable text field". The ticket does not say this, and the Expected Result does not check it. Three fields are read-only, so the step text and the PASS appear to disagree. | s3: remove "editable" from step 4's Action, and keep recording editability in step 3 as record-only. Carry "should Make, Model and Delivery date be editable on the contract form?" as a Judgement item in the s7 story comment. |
| F-3 | Minor | execution-log_AP-2428_2026-11-02.md — AP2428_005 step 2 comment | The claim that the client has the company "Garage Test 2428 Inc" is supported only by text; no screenshot shows the client record. The reviewer confirmed it live on v2dev (/quote/6456/client, field "Secondary owner or company"). | s5: in the "Other name on file" bug, name the client field "Secondary owner or company" on /quote/6456/client as the source of the value, and attach a capture of it if one is taken. |
| F-4 | Minor | screenshots — AP2428_012-step5-PdfDownloadHttp500_fail.png | The image was taken while the page was still changing: the error page is faded behind a grey overlay. Like the AP2428_010 image, it shows no URL, so on its own it does not tie the error to quote 6460. The log's HTTP 500 for 6460 and the reviewer's reproduction on 6457 confirm the fault. | s5: use the AP2428_010 image as the bug's main evidence, and write the URLs and HTTP status in the bug text. |
| F-5 | Minor | execution-log_AP-2428_2026-11-02.md — Environment Observations | The log says every Permaplate PDF on Dev returns HTTP 500. It does not mention that the same link returned HTTP 200 `application/pdf` on staging on 2026-10-04. That is the most useful fact for the developer, because it points at Dev's PDF set-up or at the HTMLtoPDF change. | s5: add the staging fact and its source (qa-docs/quote-creation.md, AP-2463 re-test) to the PDF bug's Environment and Notes sections. |

Other checks:
- 3.1: all 15 cases are logged; none is Not Run.
- 3.2: the recount gives 9 PASS, 4 FAIL, 2 BLOCKED and 60%, matching the summary.
- 3.3: every PASS step records an observed value. In AP2428_014, steps 1 and 3 record the PDF 500 and compare option names from the admin list instead of the PDF. This is accepted, because the case fails only on the cost price, and the cost price held.
- 3.4: all 14 screenshot paths exist.
- 3.6: every FAIL names its step.
- 3.7: each HTTP 500 happens on the step under test (the download), not before it, so FAIL is the correct result.
- 3.8: AP2428_004 names Q-001, and AP2428_008 names Q-002 and Q-003. All three are still open on AP-2428.
- 3.9: the s4c decision that no FAIL meets C1 quotes the capture for each FAIL.

**Write-backs.** All changes add or refresh content; none deletes a staging fact.
- quote-creation.md: a new subsection, "On Dev (v2dev) … mapped 2026-11-02 (AP-2428 s4)", was added. The staging subsection above it is unchanged, including "returns HTTP 200 `application/pdf`".
- navigation-map.md: the Permaplate row in §3 was extended with the Dev facts, and its date moved to 2026-11-02. The AP-2463 scope text is kept, and no row was removed.
- test-centralized.md: one line was added (inboxes client.stage.942–946, quotes 6456–6460). Both vehicle rows are unchanged.
- knowledge.md: last written at 00:16 on 2026-11-02, before the run started at 01:21. The run changed no registry binding.

Screenshots inspected:
- AP2428_005-step4-OwnerCompanyEmptyProvinceText_fail.png — matches: Other name on file is empty, and Province is a plain text box with "Québec" and no dropdown arrow.
- AP2428_007-step3-NoCostPriceLabelOnlyTotal_fail.png — matches: the Program Summary shows only "Total 225.00$".
- AP2428_010-step2-PdfDownloadHttp500_fail.png — matches: the French "Erreur … difficultés techniques" page.
- AP2428_012-step5-PdfDownloadHttp500_fail.png — matches, but faded (F-4).
- AP2428_001-step5-ContractFormSections_pass.png — matches: Vehicle identification, Owner information, Program Summary and the Generate Contract button.
- AP2428_003-step4-VehiclePrefillValues_pass.png — matches: VIN 1FAHP35NX8W239204, 5000, Ford, Focus, 11/01/2026; Make, Model and Delivery date are greyed out.
- AP2428_009-step4-QuoteDetailsWithPdfDownload_pass.png — matches: quote #6456, both success banners, and the PDF icon on the Esthetic protection row.
- AP2428_015-step4-OneContractRowAfterDoubleClick_pass.png — matches: one "Double Clic2428" row at 225.00$.

Live re-check (v2dev, read-only, no data changed, browser closed):
- /quote/6456/client: "Secondary owner or company" = "Garage Test 2428 Inc"; Province is a dropdown with "Québec" selected.
- /quote/6457/permaplate-contract-download: HTTP 500.

```
=== REVIEW VERDICT ===
ticket: AP-2428
checkpoint: R3
round: 1
verdict: APPROVE
gate: Gate C: file new for every FAIL — rule C4 (4 bugs: PDF download 500 [AP2428_010 + AP2428_012 linked, relates to AP-2459]; AP2428_005 company not prefilled; AP2428_005 province free text; AP2428_007 no Cost Price label)
rework_stage: —
rework_scope: —
findings: 0/0/5
park_reason: —
record: qa-artifacts/7-reviews/AP-2428_review.md
=== END ===
```

---

## R4 — Outcome plan — round 1 — 2026-11-02T01:55+07:00
Reviewed: qa-artifacts/5-testing-report/AP-2428_test-report.md, qa-artifacts/5-testing-report/AP-2428_bug-report.md, qa-artifacts/4-execution-results/5.0.0/execution-log_AP-2428_2026-11-02.md (Result Overview), qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md (Open Questions), qa-artifacts/qa-config/tools.md §2 (QA outcome rules), the planned s7 story comment (worker scratchpad AP-2428_s7_comment.txt), Jira AP-2428 (status QC, latest comment 19434) and AP-2512 to AP-2515 (status Backlog)
Verdict: **APPROVE** · Gate D: post the story result comment on AP-2428; leave status QC and assignee unchanged; no bug-ticket action — rules §3.1/§3.2, apply_mode automatic
Findings: 0 blocker · 0 major · 0 minor

Run inline by the worker under the fresh-eyes rule (this run is itself a subagent), with every figure recounted from the files on disk. The plan can be applied as written: the story fails all three move checks, so only the comment is posted.

Checks:
- 4.1 pass: PASS ÷ (all − SKIPPED) = 9 ÷ (15 − 0) = 60%; the test report and the comment both say 60%, and the per-case statuses in both match the execution log for all 15 cases.
- 4.2 pass: every FAIL has a filed bug — AP2428_005 → AP-2513 and AP-2514, AP2428_007 → AP-2515, AP2428_010 and AP2428_012 → AP-2512. No FAIL is dismissed.
- 4.3 pass: AP-2512 is stopping on both tests — it is High severity, and it fails AP2428_010 at step 2, not the last step, so step 3 could not run. AP-2513 and AP-2514 (Medium) fail AP2428_005 at its last step (4) and block no other case; AP-2515 (Low) fails AP2428_007 at its last step (3). Those three are not stopping.
- 4.4 pass: no move to Ready for release — pass rate 60% < 90%; stopping bug AP-2512 open; Q-001, Q-002 and Q-003 are Blocking and Open (no comment after 19434 of 2026-11-01). The status stays QC, and the assignee stays Vinh Le - QC because it changes only with a move.
- 4.5 pass: the comment lists all 15 test cases with title, priority, status and bug, the four bugs with severity and status, every Blocking and Judgement question with what the build does today, the new Judgement item on AP2428_003 (are Make, Model and Delivery date meant to be editable — R3 F-2), a reminder to Ken Nguyen that Q-001–Q-003 are unanswered, and "Tested on: Dev (v2dev)".
- 4.6 pass (not applicable): AP-2512 to AP-2515 are in Backlog, not the QA status, so §3.2 takes no action and no re-assignment is planned.

```
=== REVIEW VERDICT ===
ticket: AP-2428
checkpoint: R4
round: 1
verdict: APPROVE
gate: Gate D: story comment on AP-2428; status QC and assignee unchanged (pass rate 60% < 90%, AP-2512 stopping, Q-001–Q-003 open); no bug-ticket action — rules §3.1/§3.2
rework_stage: —
rework_scope: —
findings: 0/0/0
park_reason: —
record: qa-artifacts/7-reviews/AP-2428_review.md
=== END ===
```

---

## R5 — Automation specs — round 1 — 2026-11-02T02:10+07:00
Reviewed: qa-artifacts/6-automation/AP-2428_automation-report.md, playwright-automation/src/tests/dealer/permaplateContract_AP2428.spec.ts, playwright-automation/src/flows/PermaplateContractFlow.ts, playwright-automation/src/pages/dealerPortal/PermaplateContractPage.ts, playwright-automation/src/pages/adminPortal/AdminPermaplateOptionPage.ts, qa-artifacts/3-test-cases/AP2428_TestCases_*.md ([Verification] steps), the execution log's Result Overview, `git status` of playwright-automation/
Verdict: **APPROVE** · Gate —: specs accepted — rule —
Findings: 0 blocker · 0 major · 2 minor

Run inline by the worker under the fresh-eyes rule (this run is itself a subagent), from the files on disk. The seven tests are traceable to passed manual cases, pass twice in a row on Dev, create no quote, contract or invoice, and restore the one configuration value they change. The two minor points below are trade-offs the report already states; neither blocks the specs.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | permaplateContract_AP2428.spec.ts — AP2428_014 step 5 | Step 5 also asks that the contract's option names stay unchanged; only the cost price and the restored Dealer Cost are asserted, because the PDF that would show the option names returns HTTP 500 (AP-2512). The manual run accepted the same gap. | When AP-2512 is fixed, add a PDF option-name comparison to AP2428_014. |
| F-2 | Minor | permaplateContract_AP2428.spec.ts — constants QUOTE_WITH_SELECTION / QUOTE_WITHOUT_SELECTION / QUOTE_WITH_CONTRACT | Check 5.7 asks for unique data per run; the spec instead reads fixed Dev quotes 6456, 6458 and 6459. This is the read-only choice for this ticket (a fresh quote per run would leave undeletable data), and a guard step fails with a clear message if 6459 gets a contract. | None now. If the Dev data is reset, point the constants at new quotes with the same state. |

Run: `npm run lint` — pass · `npx playwright test --project=chromium --grep @AP-2428 --repeat-each=2` — 14 passed, 0 failed, 0 fixme, no flaky tests (2.0 m, one worker, Dev v2dev).

Other checks: 5.2 pass — the seven titles start with AP2428_001, _002, _003, _006, _011, _013, _014, all PASS in the log; the describe carries `@AP-2428`. 5.4 pass — no `waitForTimeout`, no `test.only`; credentials only through DealerFlow/AdminFlow → `getCredentials`; URLs built from `config`. 5.5 pass — both page objects hold locators and actions only; every `test.step` and `expect` is in PermaplateContractFlow; the spec calls flows only. 5.6 pass — `git status` shows only the four new untracked files from this run; no existing file in playwright-automation/ changed. 5.8 pass — no fixme. 5.9 pass — every new locator in the report has a recorded count.

Traceability:
| TC ID | Step | Expected result | Assertion |
|---|---|---|---|
| AP2428_001 | 4 | A page opens without error from the create-contract control | PermaplateContractFlow.openContractFormFromRowMenu() — expect(page).toHaveURL(/permaplate-create-contract$/), heading "Esthetic protection Contract", alertError count 0 |
| AP2428_001 | 5 | Vehicle, Owner information, Program Summary sections and the Generate Contract button are visible | verifyContractFormSections() — three headings toBeVisible, button toHaveText(/Generate Contract/) and toBeVisible |
| AP2428_002 | 4 | No error page or HTTP 5xx; the form does not open | verifyNoContractControl() count 0; verifyContractFormUrlRedirects() — status < 400, URL /details, form count 0, "Please create a quote first" count 1 |
| AP2428_003 | 4 | Make Ford, Model Focus, VIN 1FAHP35NX8W239204, Odometer 5000, Delivery date 2026-11-01 prefilled | verifyVehiclePrefill() — five toHaveValue |
| AP2428_006 | 4 | Term, Start Date = delivery date, End date as read-only text; every option listed | verifyProgramSummary() — three toHaveText, input count 0, options toEqual the three names |
| AP2428_011 | 4 | No server error; no contract made | verifyBlankSubmitRefused() — URL still the form, 2 "This value should not be blank." messages, both fields is-invalid, no row for "Vide Champs2428" on /permaplate-contracts |
| AP2428_013 | 4 | No error page or 5xx; no second contract control | verifyContractExistsControls() — PDF link 1, Generate Contract 0; verifyContractFormUrlRedirects(null) — status < 400, URL /details, form 0, alertError 0 |
| AP2428_014 | 5 | Cost price unchanged after the Dealer Cost change; Dealer Cost restored | verifyCostPriceUnchanged() — toBe(before); restoreDealerCost() — toHaveValue(original). Option names: not asserted (F-1) |

```
=== REVIEW VERDICT ===
ticket: AP-2428
checkpoint: R5
round: 1
verdict: APPROVE
gate: —
rework_stage: —
rework_scope: —
findings: 0/0/2
park_reason: —
record: qa-artifacts/7-reviews/AP-2428_review.md
=== END ===
```

## R1 — Requirements analysis — round 1 (independent reviewer, re-analysis 2026-11-15) — 2026-11-15T10:00:00Z
Reviewed: qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md, requirements/AP-2428-dealer-permaplate-contract.md, qa-artifacts/.pipeline/AP-2428.md, qa-artifacts/4-execution-results/5.0.0/execution-log_AP-2428_2026-11-02.md, Jira AP-2456 and AP-2506 (description, acceptance-criteria field customfield_10150, comments), two knowledge-lookup queries re-run by the reviewer
Verdict: **REWORK** · Gate A: not applied this round — on the corrected table rule A2 (Q-001 and Q-003 Blocking + Open; already asked in comments 19434 and 19538, post nothing; continue)
Findings: 2 blocker · 2 major · 1 minor

The 2026-11-15 knowledge lookup was run and recorded properly: every Accepted question names its queries, nothing was posted, the values quoted from the 2026-11-02 log are accurate (Year "2008", invoice #938 $258.69 = 225.00 × 1.14975, phones 5145550100/5145550101, End date 2036-11-01, bullet list), and no credential value appears in the analysis, the capture or the run state. It cannot be trusted yet on two Blocking questions: Q-003 lets later stories override a result this ticket's own acceptance criterion states, and Q-001 accepts the build's value for an acceptance criterion that contradicts itself, which the lookup cannot settle. Both must go back to Blocking + Open; they are already asked on AP-2428, so nothing new is posted.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Blocker | AP-2428_requirements-analysis.md — Q-003 row, REQ-005 blockquote "superseded in part", REQ-005 risk rows, Executive-summary update, Risk summary row; capture "Ticket changes since capture — 2026-11-15" bullet "This replaces …" | Q-003 is marked Answered and AC 2 is declared "not tested as written", although AP-2428's own AC 2 states the result ("Retails Price / Subtotal / Taxes … / Grand Total") and Step 3c says the AC wins; Q-003 is a conflict between this ticket's AC text and other tickets, not unknown knowledge. The quoted evidence also does not cover this form: AP-2456's only matching AC sentence (verified in Jira) is "When Permaplate PDF is generated, remove the retail pricing and taxes displayed on the PDF" — it names the PDF, quote form, quote-details section, invoice and admin form, never the contract form; AP-2506 is a different reporter's layout story still in status QA, with its own open Blocking question, whose description says "Contract creation, invoice, financing, and PDF behaviour stay unchanged". | Set Q-003 to Blocking + Open, Answer: "Not settled by lookup — AP-2428 AC 2 states Retail price, Subtotal, Taxes and Grand Total; AP-2456 (AC names the PDF, not the form) and AP-2506 AC 2 (Program Summary ends with "Total") conflict with it; only the author can say which applies. Already asked in comments 19434 (2026-11-01) and 19538 (2026-11-08)." Remove "AC 2 is therefore not tested as written" from REQ-005: AC 2 stays the expected result, and every check of the Retail price, Subtotal, Taxes or Grand Total line stays BLOCKED by Q-003, with the observed "Total 225.00$" recorded only. In the capture, change "This replaces …" to "This conflicts with …" (Q-003). Update the summary, risk tables and the run-state s1/s3 notes to match. |
| F-2 | Blocker | AP-2428_requirements-analysis.md — Q-001 row, REQ-002 risk row 1, Executive-summary update, Risk summary row | Q-001 is Accepted (Year = "2008") on the argument that the AC "states no single result" because it contradicts itself. A contradiction inside the AC text is exactly what the lookup cannot settle (checklists §6 E4; analyst Step 3b test 1 "two statements contradict" → Blocking), so the build's value cannot become the expected result. | Set Q-001 to Blocking + Open, Answer: "Contradiction inside the AC text (label "Year", text "vehicle's model prefilled") — lookup cannot settle it (searched: … — no defining hit). Observed 2026-11-02: Year = "2008", read-only number input, recorded only. Already asked in comments 19434 and 19538." AP2428_004 stays BLOCKED by Q-001. |
| F-3 | Major | AP-2428_requirements-analysis.md — Q-002 row, REQ-005 risk row 1 | Q-002's Accepted answer includes "the contract form shows no tax line (see Q-003)". Whether a Taxes line appears is stated by AC 2 and is the subject of Q-003, so it cannot be accepted from the actual result. The row also says "no other province could be picked" although a free-text Province box lets the dealer type another province. | Keep Q-002 Accepted only for the tax rule: "No Story/Task defines the Permaplate tax rule (searched: …) — current actual result accepted: 14.975 % (Québec GST 5 % + QST 9.975 %) on the 225.00$ cost, invoice #938 $258.69 (execution log 2026-11-02). Presence of the Taxes line on the form: see Q-003. Province change: recorded at execution." |
| F-4 | Major | AP-2428_requirements-analysis.md — Q-004 row, Knowledge-lookup row Q-004 | The quote of AP-2506 AC 1 replaces words with "…": the actual text (verified in Jira) is "when the dealer chooses “Generate Contract” from the Extended Warranty row actions", and that contradiction is AP-2506's own open Blocking question (QA comments 2026-10-31 and 2026-11-08). The elided quote presents a contested sentence as a clean answer. | Answer Q-004 from the AP-2506 description sentence only ("The “Generate Contract” action for Esthetic protection on the dealer quote … open a dedicated page"), or set it Accepted with the observed location ("Generate Contract" in the ⋯ menu of the Esthetic protection row on quote details, 2026-11-02). Quote no sentence with an ellipsis that removes words changing its meaning, and note AP-2506's own open question. No test result changes (Judgement). |
| F-5 | Minor | AP-2428_requirements-analysis.md — Q-009 row | The row leaves "the next design pass" to decide how "Table" applies. The AC wins over the actual result. | State that Accepted covers only the columns (option names only, no columns), and that the form of display is AC text: s3 judges the bullet list against "Table with all the selected options". |

Checked and accepted as written: REQ mapping (every AC maps to REQ-001…REQ-008, no invented scope apart from F-1); every question has Impact and Status; Q-005–Q-008 Accepted with queries named and values matching the 2026-11-02 log; Q-010 (content only in the two unread attachments — "what an attachment shows"), Q-011 (whether two QA reports were fixed) and Q-012 (a library instruction) Open as non-knowledge questions under Step 3b — acceptable, none Blocking. Reviewer spot-checks with the adapter's knowledge-lookup query (`issuetype in (Story, Task) AND text ~ "<words>"`): "permaplate contract year" → AP-2491, AP-2448, AP-2428, AP-2427 (none defines the Year value; AP-2491 "Cleanup deprecated functions" is not plausible, its omission from Hits read is not a finding); "phone1 phone2" → AP-2428 only — both consistent with the recorded result "—".

Recorded only (not findings): QA comment 19538 (2026-11-08) re-posted Q-001–Q-010 with screenshots, including Judgement questions, under the rules then in force — nothing to change now. The worker's note that AP-2506 AC 2 ("Total") may make AP-2515 / AP2428_007 a rule C1 "not a bug" case is left for the next Gate C; note that after F-1, AP-2428's own AC still states "Cost Price".

## R1 — Requirements analysis — round 2 (independent reviewer) — 2026-11-15T09:35:00Z
Reviewed: qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md, requirements/AP-2428-dealer-permaplate-contract.md (with `git diff HEAD`), qa-artifacts/.pipeline/AP-2428.md, requirements/AP-2506-generate-contract-for-a-quotes-esthetic.md (quote check), qa-artifacts/qa-config/knowledge.md and the `env` source (credential comparison only, values not printed), file timestamps of every AP-2428 artifact. No browser, no tracker write.
Verdict: **APPROVE** · Gate A: post nothing new and continue — rule A2 (Q-001 on REQ-002 and Q-003 on REQ-005 are Blocking + Open; both already asked in comments 19434 and 19538)
Findings: 0 blocker · 0 major · 2 minor

All five round-1 findings are closed on disk. Q-001 and Q-003 are back to Blocking + Open, their observed values ("2008", "Total 225.00$") are recorded only, and AC 2 is again the expected result, with the Retail price, Subtotal, Taxes and Grand Total checks BLOCKED by Q-003. Q-002 is Accepted for the tax rate only, Q-004 is Accepted with the observed location and no longer leans on AP-2506's contested AC 1, and Q-009 leaves "Table" to s3. Since the round-1 record was written, only the three named files changed for AP-2428, and the capture change adds text only. The analysis can be trusted as the input to the next design pass.

Round-1 findings, re-checked:
- F-1 closed: Q-003 is Blocking + Open and cites comments 19434 and 19538. The REQ-005 blockquote is headed "conflicts with later stories", says AC 2 stays the expected result, puts the Retail price / Subtotal / Taxes / Grand Total checks BLOCKED by Q-003 and records "Total 225.00$" only. AP-2456 is described as naming the PDF, not the form. AP-2506 is given as status QA, with its own open question, and "Contract creation, invoice, financing, and PDF behaviour stay unchanged" is quoted. The capture bullet now reads "This conflicts with …". The summary, risk rows and run-state s1/s3 notes match.
- F-2 closed: Q-001 is Blocking + Open as a contradiction inside the AC, names five queries, records "2008" only, keeps AP2428_004 BLOCKED and cites 19434 and 19538.
- F-3 closed: Q-002 is Accepted for the rate only (14.975 % Québec, GST 5 % + QST 9.975 %, on the 225.00$ cost; invoice #938 $258.69). It says "Presence of the Taxes line on the form: see Q-003" and "Province change: recorded at execution". The "no other province could be picked" claim is gone.
- F-4 closed: Q-004 is Accepted with the observed location ("Generate Contract" in the ⋯ menu of the Esthetic protection row on the quote details page, 2026-11-02). It quotes the AP-2506 description without an ellipsis, notes that AP-2506 AC 1 ("Extended Warranty row actions") is AP-2506's own open question and does not use it. The knowledge-lookup row matches.
- F-5 closed: Q-009 is Accepted for the columns only, and says s3 judges the bullet list against "Table with all the selected options".

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP-2428_requirements-analysis.md — Q-004 row; capture "Ticket changes since capture" AP-2506 bullet | The AP-2506 description sentence is cut after "open a dedicated page (no modal)". The full sentence continues "with a two-column card — vehicle and owner information on the left, Program Summary and the “Generate Contract” button on the right". The cut part is about layout and does not change the meaning, and no ellipsis hides words in the middle. | On the next s1 re-run, add "…" at the end of the quote, or quote the sentence in full. |
| F-2 | Minor | AP-2428_requirements-analysis.md — REQ-005 risk row 3 (indentation of Subtotal/Taxes/Grand Total) | The recommendation still says "Covered by Q-002". Q-002 now covers only the tax rate. Whether Subtotal, Taxes and Grand Total belong to the retail price is part of the AC 2 lines that Q-003 blocks. | On the next s1 re-run, change it to "Covered by Q-003 (Blocking + Open)". |

Other checks:
- 1.1 pass: every AC group of the capture and the 2026-08-06 comment map to REQ-001 to REQ-008.
- 1.2 pass: no invented scope. The later stories appear only as quoted conflicts, not as replacement expected results.
- 1.3 pass: 12 of 12 questions have an Impact and a Status. Impacts follow the analyst's Step 3b tests: the AC contradiction (Q-001) and the AC-versus-later-story conflict (Q-003) are Blocking; Q-004 to Q-010 are Judgement; Q-011 and Q-012 are Info.
- 1.4 pass: every REQ has at least one AC.
- 1.5 pass: no question is Answered. Accepted is used only where the Step 3c lookup found no defining Story or Task, with the queries named. Nothing new is posted.
- Credentials: the password values from the `env` source were compared against the analysis, the capture and the run state without being printed. None appears.
- Knowledge write-backs: none in this rework. The capture diff against HEAD has 36 added lines and no removed or changed line, so the transcription is untouched.
- Scope of change: since the round-1 record (16:20:27 +07:00), only the three named AP-2428 files changed. No AP-2428 test plan, test case, log or report changed. The run state's s2 to s7 rows are pending, as the orchestrator decided (not re-raised).

Gate A evidence: Q-001 (REQ-002) and Q-003 (REQ-005) are Blocking + Open. REQ-001, REQ-003, REQ-004, REQ-006, REQ-007 and REQ-008 have no Blocking + Open question, so not every requirement is blocked, which is rule A2. Q-002 is Blocking but Accepted, so it is not counted. Both open questions are already on AP-2428 in comments 19434 (2026-11-01) and 19538 (2026-11-08), and the analysis shows no answer since. Rule A2's "post the Blocking questions" is therefore already done, and no new comment is posted. AP2428_004 (Q-001) and the retail and tax checks of AP2428_008 (Q-003) stay BLOCKED. Gate D cannot move the story while Q-001 and Q-003 are open.

```
=== REVIEW VERDICT ===
ticket: AP-2428
checkpoint: R1
round: 2
verdict: APPROVE
gate: Gate A: post nothing new (Q-001 and Q-003 Blocking + Open, already asked in comments 19434 and 19538) and continue; AP2428_004 and AP2428_008 retail/tax checks stay BLOCKED — rule A2
rework_stage: —
rework_scope: —
findings: 0/0/2
park_reason: —
record: qa-artifacts/7-reviews/AP-2428_review.md
=== END ===
```

## R2 — Test cases — round 1 — 2026-11-19T04:27:39Z (independent reviewer, batch 2026-11-19, P11 resume)
Reviewed: qa-artifacts/.pipeline/AP-2428.md, requirements/AP-2428-dealer-permaplate-contract.md (unchanged, append-only), qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md (Open Questions Q-001–Q-012, Testability Risk Summary), qa-artifacts/2-test-plan/AP-2428_test-plan.md (v2.0, D-3 table, §3.3, §8), qa-artifacts/3-test-cases/AP2428_TestCases_001-005.md, AP2428_TestCases_006-010.md, AP2428_TestCases_011-014.md, AP2428_TestCases_015-015.md, AP2428_ReviewFindings_2026-11-19.md, qa-artifacts/qa-config/knowledge.md, qa-artifacts/qa-docs/quote-creation.md (Dev Permaplate contract page 2026-11-08/11-15, contract lists), qa-artifacts/base-test/navigation-map.md, qa-artifacts/base-test/test-centralized.md, qa-artifacts/5-testing-report/AUTOMATION-2026-10-06_bug-report.md (AP-2490), qa-artifacts/.pipeline/_batch-2026-11-19.md (D-3, AP-2555 status), .claude/skills/stlc-testcase-designer/SKILL.md Step 1c, .claude/skills/stlc-ticket-pipeline/routing.md §3 Gate B, qa-artifacts/7-reviews/AP-2496_review.md (R2 2026-11-19, for consistency). Credential values from the `env` file compared against every reviewed AP-2428 artifact without printing: none found. Browser not used (Wave 1).
Verdict: **REWORK** · Gate B: promote Pass 2 row 1 (Back-button resubmit after a contract exists, High) as AP2428_016, re-run s3 together with F-1 and F-2, then go to s4 without re-running s3b — rule B2
Findings: 1 blocker · 1 major · 2 minor

The 15 redesigned cases were read from disk against the capture, the 2026-11-15 analysis, the v2.0 plan and the `domain` notes for the Dev contract page. Most producer claims hold: AP2428_004 (Q-001) and AP2428_008 (Q-003) are correctly BLOCKED; the D-3 table is applied as stated ("Owner information" asserted where the AC, AP-2544 and AP-2545 agree, so "Owner identification" fails against open AP-2555; "Product Summary" accepted; vehicle heading, field labels, editability and the client record after an edit recorded only); AP2428_006 judging "Table" follows AC text, so a bullet list may fail; every submitting case (009, 011, 012, 015) chooses "AutoCapital Canada", which `quote-creation.md` lists; AP2428_014 changes and restores option 20 inside the case; all clients and quotes are created in `[Pre-Condition]` steps, and no case picks data by "newest" or uses another ticket's quote. The claim that the accepted questions now **check** the accepted result does not hold against check 2.5: three verification steps write an explicit FAIL for a value that differs from an Accepted observation, where neither the AC nor an objective fault supports it. AP2428_012 can also PASS without any evidence of the address the contract carries.

Checklist: 2.1 pass (REQ-001 → 001, 002, 013; REQ-002 → 003, 004; REQ-003 → 005, 011, 012; REQ-004 → 006; REQ-005 → 007, 008; REQ-006 → 009, 011, 015; REQ-007 → 010; REQ-008 → 014; every case cites a REQ) · 2.2 fail (F-2) · 2.3 pass (5 + 5 + 4 + 1 cases, at most 5 steps each, IDs 001–015 with no gap or duplicate) · 2.4 pass (004 Q-001, 008 Q-003, both name the question in **Blocked by**) · 2.5 **fail** (F-1; Minor F-3) · 2.6 handled by Gate B rule B2 below (1 High Pass 2 proposal, not yet promoted) · 2.7 pass (routes, Financing company, the option 20 route and the contract-number link all appear in `quote-creation.md` / `navigation-map.md`; the dealer list paging claim comes from the batch hand-off while `quote-creation.md` says "None seen", but 014 and 015 work either way).

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Blocker | AP2428_TestCases_006-010.md — AP2428_006 step 4; AP2428_TestCases_001-005.md — AP2428_005 step 4 and AP2428_001 step 5 | Each step turns an Accepted observation into a FAIL condition that no AC sentence states and that is not an objective fault, which check 2.5 forbids (record-and-accept "fails only on an objective fault or contrary AC text"). 006 fails "an End date other than start + 10 years", although the analysis says the End date rule "is not defined" (Q-008). 005 fails "any other ... different value", which covers the home and work numbers appearing swapped, although the AC's "phone1/phone2" is undefined (Q-007). 001 fails "No 'Generate Contract' item in the row menu", although AC 1 only says "There is a button to create the contract" on the quote page and the row-menu location is the Accepted Q-004 observation. | AP2428_006 step 4: FAIL the End date only when it is missing, an input, not a date, or not later than the Start Date; record a date other than start + 10 years as a changed accepted value for Q-008. AP2428_005 step 4: FAIL a phone field only when it is empty or holds a number the client does not have; record a swapped mapping as a changed accepted value for Q-007. AP2428_001 steps 4–5: if the row menu has no "Generate Contract", look for any other control on `/quote/{id}/details` that opens `/quote/{id}/permaplate-create-contract` (the header button to `/quote/{id}/checkout` does not count) and record where it is; FAIL only when no control on the quote page opens the contract page, or on an error page / HTTP 5xx. |
| F-2 | Major | AP2428_TestCases_011-014.md — AP2428_012 step 5 | "If the contract page shows no address at all, record it and the step passes on 'no error'" lets a case titled "An address edited on the contract page is the address the generated contract carries" PASS with nothing showing which address the contract holds. The PDF, the only other place to read it, still answers HTTP 500 (AP-2512). Review findings Pass 1 gap 2 raised this and the design was not changed. | In step 5, when `/quote/{id}/permaplate-contract` shows no address, try the PDF link once; if it also shows no address or answers HTTP 5xx, mark the case BLOCKED "no screen shows the contract's stored address (contract page shows none; PDF AP-2512)" instead of PASS. |
| F-3 | Minor | AP2428_TestCases_001-005.md — AP2428_002 step 4; AP2428_TestCases_011-014.md — AP2428_011 step 4 and AP2428_013 step 4 | The Expected Result names the Accepted message or redirect ("Please create a quote first", "This value should not be blank.") as expected, while the FAIL sentence lists only objective faults. An executor could still read a different message text as a FAIL. | In the same s3 pass, add to each step: "a different message or landing page that still refuses the action is recorded for Q-005 / Q-006, not failed". |
| F-4 | Minor | AP2428_TestCases_001-005.md — AP2428_005 step 4, against AP-2428_test-plan.md §3.3 | The step records a misspelled province (AP-2490) as "not a new FAIL", while plan §3.3 says a step under test that meets a known open bug is a FAIL naming the bug. Recording is right here, because the AC says only "Dropdown of provinces", but the two documents disagree. | Add one sentence to the step (or to plan §3.3) saying AP-2490 is recorded because no AC sentence covers the spelling. |

Gate B: Pass 1 gaps 1–3 cite Q-006, test plan §9 and §2.2, not a REQ or AC without a case, so B1 does not match. Pass 2 row 1 is High, so B2 applies: promote it as AP2428_016 (new file AP2428_TestCases_016-016.md). The earlier promotion (AP2428_015, 2026-11-01) belonged to the previous run; this run's s3b is new, so the once-per-run limit is not reached. The promoted case creates its own client, quote and contract (inbox `client.stage.2428016@yopmail.com`, Financing company "AutoCapital Canada"). After the first submit it uses the browser's Back button from the quote details page and clicks Generate Contract once on the cached page. It judges two contract numbers for this quote, two rows for the client on `/permaplate-contracts`, or an error page / HTTP 5xx as FAIL. It records any refusal message, and records the invoice count only (AP-2446). It leaves at most two contracts and two invoices on Dev. Unpromoted: Pass 2 rows 2–8 (Medium/Low).

Rework scope for `s3`: AP2428_001, AP2428_005, AP2428_006 (F-1), AP2428_012 (F-2), new AP2428_016 (B2). F-3 and F-4 may be fixed in the same pass. Do not re-run `s3b`. R2 round 2 reviews these cases and the new file only.

## R2 — Test cases — round 2 — 2026-11-19T04:34:35Z (independent reviewer, batch 2026-11-19, P11 resume)
Reviewed: qa-artifacts/3-test-cases/AP2428_TestCases_001-005.md (AP2428_001, _002, _005 and the Execution Context), AP2428_TestCases_006-010.md (AP2428_006 and the Revisions table), AP2428_TestCases_011-014.md (AP2428_011, _012, _013 and the Execution Context), new AP2428_TestCases_016-016.md, the header of AP2428_TestCases_015-015.md, AP2428_ReviewFindings_2026-11-19.md (Pass 2 row 1), qa-artifacts/2-test-plan/AP-2428_test-plan.md §2.2, qa-artifacts/base-test/navigation-map.md and qa-artifacts/qa-docs/billing-invoices.md (the `/invoice` route), qa-artifacts/.pipeline/AP-2428.md. Credential values from the `env` file compared against every AP-2428 test-case file and the run state without printing: none found. Browser not used (Wave 1). Tracker not read (not needed for R2).
Verdict: **APPROVE** · Gate B: execute the current 16 cases (14 Not Run; AP2428_004 BLOCKED by Q-001, AP2428_008 BLOCKED by Q-003) — rule B2 already applied (Pass 2 row 1 promoted as AP2428_016); s3b not re-run; go to s4
Findings: 0 blocker · 0 major · 3 minor

Every round-1 finding is closed on disk, and the promoted case is sound. The three steps that failed an Accepted observation now fail only on an objective fault or on AC text and record the changed value against its question. AP2428_012 can no longer pass without evidence of the stored address. AP2428_016 creates its own client, quote and contract with a reserved inbox used nowhere else, judges only a duplicate contract (wrong saved data) or an error page, and records the refusal message and the invoice count. The cases can be trusted as the input to execution.

Round-1 findings, re-checked:
- F-1 closed. AP2428_001 step 4 records the control's place for Q-004 and looks for any other control on `/quote/{id}/details` that opens `/quote/{id}/permaplate-create-contract`, excluding the header button to `/quote/{id}/checkout`; step 5 fails only when no control on the quote page opens the contract page, a section or the submit button is missing, or on an error page / HTTP 5xx. AP2428_005 step 4 fails a phone field only when it is empty or holds a number the client does not have, and records swapped home/work numbers for Q-007. AP2428_006 step 4 fails the End date only when it is missing, an input, not a date or not later than the Start Date, and records a date other than start + 10 years for Q-008. "Table" is still judged as AC text (R1 2026-11-15 F-5), which is correct.
- F-2 closed. AP2428_012 step 5 tries the PDF link once when the contract page shows no address, and marks the case BLOCKED "no screen shows the contract's stored address (contract page shows none; PDF AP-2512)" instead of PASS. The file's Known open bugs row says the same.
- F-3 closed. AP2428_002, _011 and _013 step 4 each say a different message or landing page that still refuses the action is recorded for Q-005 / Q-006, not failed.
- F-4 closed. AP2428_005 step 4 says AP-2490 is recorded because no AC sentence covers the spelling.

AP2428_016 (new, B2 promotion of Pass 2 row 1): cites REQ-006 AC 1 and REQ-001 with Q-005 Accepted; five steps; all data created in `[Pre-Condition]` steps (client "Retour Arriere2428", inbox `client.stage.2428016@yopmail.com`, fallback `2428116`, neither used by any other artifact); Financing company "AutoCapital Canada" is listed in `quote-creation.md`; `/permaplate-contracts` and `/invoice` are confirmed in `navigation-map.md` and `billing-invoices.md`; no "newest" pick (the highest invoice ID is a baseline for counting, not a data choice); a first submit that makes no contract BLOCKS the case rather than failing it here; the FAIL conditions are two contract numbers for this quote, two rows for the client, or an error page / HTTP 5xx; the refusal message and the invoice count are recorded only (plan §2.2, AP-2446).

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP2428_TestCases_001-005.md, _006-010.md, _011-014.md, _015-015.md — file headers | The four older files still say "File 1 of 4" to "File 4 of 4", while the new file says "File 5 of 5". No result changes. | On the next s3 re-run, change the four headers to "File N of 5". |
| F-2 | Minor | AP2428_TestCases_011-014.md — AP2428_012 Revisions (first 2026-11-19 entry) and the file Revisions row 2026-11-19 (redesign) | Both still say AP2428_012 "no longer depends on the PDF" / "AP-2512 is re-tested by AP2428_010 only", while step 5 now opens the PDF once as a fallback. The later rework entry explains the change, so an executor is not misled. | On the next s3 re-run, add "(superseded by the R2 round 1 rework: PDF used once as a fallback)" to the earlier entries. |
| F-3 | Minor | AP2428_TestCases_016-016.md — AP2428_016 steps 4–5 and the Execution Context "Known open bugs" row | When Back does not show the contract form, step 4 submits nothing and step 5 then passes with one contract, but the case does not say that this outcome is a PASS because the dealer cannot resubmit; an executor must infer it. AP-2446 is listed under "Known open bugs" although the plan §2.2 treats it as the story that covers invoices, not a bug. | On the next s3 re-run, add to step 5: "If step 4 could not show the contract form, the case passes on one contract and the page Back showed is recorded." Move AP-2446 to a "Scope note" row. |

Checklist: 2.1 pass (REQ-001 → 001, 002, 013, 016; REQ-002 → 003, 004; REQ-003 → 005, 011, 012; REQ-004 → 006; REQ-005 → 007, 008; REQ-006 → 009, 011, 015, 016; REQ-007 → 010; REQ-008 → 014) · 2.2 pass (every reviewed expected result names a value, a message, a URL or a count) · 2.3 pass (5 + 5 + 4 + 1 + 1 cases, at most 5 steps each, IDs 001–016 with no gap or duplicate; header numbering Minor F-1) · 2.4 pass (004 Q-001, 008 Q-003) · 2.5 pass (no FAIL rests on an Accepted observation or an open Judgement answer in the reviewed cases) · 2.6 pass (the only High Pass 2 proposal is promoted as AP2428_016; rows 2–8 Medium/Low, unpromoted) · 2.7 pass.

Recorded only (not findings): the run state's s4–s7 rows still say "the other 13 cases" and do not name AP2428_016; the s3 row is correct (16 cases: 14 Not Run, 2 BLOCKED). The orchestrator owns those rows.

Gate B evidence: rule B2 was decided in round 1 and applied in this s3 re-run (AP2428_016 promoted from Pass 2 row 1, High). No Pass 1 gap cites a REQ or AC without a case, so B1 does not match. Promotion is once per run, so s3b is not re-run. Unpromoted: Pass 2 rows 2–8 (Medium/Low). Next stage: s4 with 16 cases.

```
=== REVIEW VERDICT ===
ticket: AP-2428
checkpoint: R2
round: 2
verdict: APPROVE
gate: Gate B: execute the current 16 cases (14 Not Run; AP2428_004 BLOCKED by Q-001, AP2428_008 BLOCKED by Q-003); Pass 2 row 1 already promoted as AP2428_016; unpromoted Pass 2 rows 2–8; s3b not re-run; go to s4 — rule B2
rework_stage: —
rework_scope: —
findings: 0/0/3
park_reason: —
record: qa-artifacts/7-reviews/AP-2428_review.md
=== END ===
```

## R3 — 2026-11-23 — round 1 — Execution results — 2026-11-23T12:31:00Z (independent reviewer, batch 2026-11-23, Dev)
Reviewed: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md, qa-artifacts/3-test-cases/AP2428_TestCases_001-005.md, _006-010.md, _011-014.md, _015-015.md, _016-016.md, qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/ (22 PNG, 3 TXT), qa-artifacts/5-testing-report/AP-2428_run-summary.md, qa-artifacts/.pipeline/AP-2428.md, requirements/AP-2428-dealer-permaplate-contract.md, requirements/AP-2506-generate-contract-for-a-quotes-esthetic.md, qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2428_test-plan.md (D-3), Jira (read only): AP-2428 comments, AP-2506/AP-2512/AP-2513/AP-2514/AP-2515/AP-2555 status, AP-2515 and AP-2555 descriptions, 15 duplicate-search queries
Verdict: **PARK** (scoped to AP2428_007) · Gate C: comment on existing AP-2555 (AP2428_005) — rule C2; file new, relates to AP-2515 (AP2428_006) — rule C3 → reviewer rule E2; comment on existing AP-2512 (AP2428_010, also naming AP2428_012) — rule C2; AP2428_007 no Gate C decision — moved to BLOCKED by the park question (rule C1 rejected)
Findings: 0 blocker · 1 major · 5 minor

The Dev run of 2026-11-23 can be trusted: all 16 cases are in the log, the counts match the rows (9 PASS, 4 FAIL, 3 BLOCKED, 9/16 = 56%), every screenshot path exists, the ten images inspected show what the Actual Results claim, and the one persistence PASS (AP2428_014) has its values file. None of the execution deviations the worker reported (AP2428_011, _014, _015, _016) changes a result. One FAIL cannot stand as a FAIL: AP2428_007 judges AP-2428 AC 1 "Cost Price", but sibling Story AP-2506 AC 2 (status QA, not released) lists the same Program Summary as ending with "Total", which is what the build shows. Under the batch ruling neither Story outranks the other, so this is a two-way conflict that only the author can settle; it is neither a C1 "not a bug" nor a confirmed bug. AP2428_007 is parked as BLOCKED on that question; the other three FAILs go to s5 with the decisions above. Counts after the park: 9 PASS, 3 FAIL, 4 BLOCKED, pass rate 56% (9 of 16).

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Major | execution-log_AP-2428_2026-11-23.md — AP2428_007 step 3; AP2428_TestCases_006-010.md — AP2428_007 | The case is recorded as FAIL against AP-2428 AC 1 "Cost Price", but AP-2506 AC 2 (Story, status QA) says the same Program Summary "shows: Program Term / Start Date / End date / Selected protection products / Total", and the page shows "Total CA$225.00". The two sibling Stories contradict each other, so the step rests on an unanswered conflict, not on stated AC wording alone. Rule C1 does not hold either: no sentence in the capture or in a non-developer comment says AP-2428's page should show "Total" instead of "Cost Price", and choosing AP-2506 would be choosing the source that matches the build. The analysis left this point "for the next Gate C decision" (analysis lines 68–70 and 220–221; plan D-3 row "Cost Price label"), but Gate C has no rule that settles a conflict between requirement sources. | PARK AP2428_007: post on AP-2428 (a draft in this batch) the question "AC 1 lists 'Cost Price' in the Program Summary; AP-2506 AC 2 lists the same summary ending with 'Total', and the page shows 'Total CA$225.00'. Which label should the Esthetic protection contract page show?", mark AP2428_007 BLOCKED by it, and leave AP-2515 untouched (no comment, no status change) until the author answers. At the next s1 run, record it as a Blocking + Open question on REQ-005 (widen Q-003 or add Q-013); at the next s3 run, set AP2428_007 "Blocked by" to that question. |
| F-2 | Minor | execution-log_AP-2428_2026-11-23.md — AP2428_011 step 3 | The Actual Result says the browser bubble "Please fill out this field." appeared on both fields in the same attempt that the server answered with "This value should not be blank."; a bubble that stops the submit and a server reply to it cannot both come from one click, and the screenshot shows only the server messages. The extra first submit (Last name only) and opening the contract page by the menu item's URL are harmless: both submits were refused, quote 6916 has no contract, and the precondition is judged on the page reached. The PASS stands. | At the next s4 of this case, record only what was seen for each attempt (bubble or server message), and clear both fields before the first submit. |
| F-3 | Minor | AP2428_TestCases_015-015.md — AP2428_015 steps 2 and 4 | The client name "Double Clic2428" was already used by the 2026-11-02 run (quote 6457), so step 4's "exactly one row for Double Clic2428" literally counts two rows. The worker counted after the submit and by quote id (one row linked to /quote/6918/…), which is the exact check, so the PASS stands; but the baseline was not taken before the submit as step 2 says. | At the next s3 run, have steps 2 and 4 of AP2428_015 and AP2428_016 count the `/permaplate-contracts` rows linked to `/quote/{id}/…`, not by client name, and give each run a name that cannot repeat (for example with the run date). |
| F-4 | Minor | AP2428_TestCases_011-014.md — AP2428_014 steps 1, 3 and 5 | The contract page `/quote/{id}/permaplate-contract` shows only an embedded PDF (HTTP 500), so the "contract page option names and amounts" half of step 5 compared nothing. The PASS rests on the `/permaplate-contracts` Contract cost price (225.00$ before and after Dealer Cost 80.00 → 90.00; values file present), which is the contract's own stored value, so it stands. The quote-row reading is the quote's selection, not the contract's, and proves nothing here. | At the next s3 run, name the list's Contract cost price as the read point in AP2428_014 and drop the contract-page reading, or add a BLOCKED fallback like AP2428_012's for the option-level check. |
| F-5 | Minor | execution-log_AP-2428_2026-11-23.md — AP2428_016 step 4 | Back was pressed a second time, beyond the step's "press Back once". Both presses showed `/quote/6919/details` with no form, nothing was submitted, and step 5 found one contract (PNA-0000000034), so the PASS stands. | None for this run; keep to one press at the next s4. |
| F-6 | Minor | AP2428_TestCases_001-005.md — Execution Context "Known open bugs" and AP2428_005 step 4 | The file still describes AP-2513 as "Other name on file" not prefilled and Q-007 as "Phone (res)/Phone (cell)"; on Dev 2026-11-23 the labels are "Company", "Home phone" and "Work phone", and AP-2513/AP-2514 no longer reproduce. The R2 round 2 minors (file headers, AP2428_012 Revisions wording, AP2428_016 step 5) are also still open. | At the next s3 run, update the labels and the known-bug list, and apply the open R2 minors. |

**Execution notes judged (no PASS invalidated):** AP2428_011 — URL open and the extra Last-name-only submit (F-2); AP2428_015 — count after the submit, by quote id (F-3); AP2428_016 — Back pressed twice (F-5); AP2428_014 — values from the list and the quote row (F-4). Setup steps were judged on saved state: quotes 6914–6919 and contracts PNA-0000000031 to -34 as recorded; option 20 Dealer Cost read back at 80.00.

**BLOCKED cases judged:** AP2428_004 — Q-001 Blocking + Open; latest AP-2428 comment still 2026-11-08 (read 2026-11-23): valid. AP2428_008 — Q-003 Blocking + Open: valid. AP2428_012 — the case's own step 5 rule ("no screen shows the contract's stored address … PDF AP-2512" → BLOCKED); the contract page has no owner fields and `GET /quote/6917/permaplate-contract-download => 500` (TXT file): valid, names AP-2512. AP2428_007 — BLOCKED by the park question (F-1).

**FAILs judged:** AP2428_005 — fails on stated AC wording: capture heading "Owner information" (also AP-2544 and AP-2545 per plan D-3); the screenshot shows "Owner identification" with every value correct. AP2428_006 — fails on stated AC wording "Table with all the selected options"; no source contradicts it (AP-2506 AC 2 says only "Selected protection products"; Q-009 is Accepted for the columns only); the screenshot shows a three-item bullet list. AP2428_010 — HTTP 500 on the step under test (step 2), an objective fault, not an environment failure; the screenshot shows the French error page and the TXT file the 500 request line.

**Gate C — per FAIL.** Duplicate search on open Bug tickets, 15 phrasings: "selected protection products", "options table", "bullet list", "permaplate table", "selected options table", "program summary", "product summary", "esthetic protection contract", "permaplate contract page", "selected options list", "not a table", "displayed as a list", "options list", "protection products table", "list instead of a table"; plus key reads of AP-2506, AP-2512 to AP-2515 and AP-2555, and the AP-2428 comments (latest 2026-11-08, QA account — no C1 sentence).
- **AP2428_005 → C2, comment on existing AP-2555** (Backlog). Matching sentence: "the owner section is headed "Owner identification" … not "Owner information"". C1 fails: no capture sentence or comment says "Owner identification" is intended (AP-2506 AC 2 itself says "Owner information"). Comment: re-confirmed on Dev 2026-11-23 by AP2428_005, quote 6914, with the screenshot.
- **AP2428_006 → C3 (AP-2515 names the same Program Summary section, with a different behaviour) → reviewer rule E2: file new**, linked *relates to* AP-2515, with the description line: "AP-2515 is about the missing 'Cost Price' label in the same Program Summary; this bug is about 'Selected protection products' shown as a bullet list instead of the table the AC asks for ('Table with all the selected options')." No open bug names the options display. Suggested priority Low (every option is shown; display form only). Assignee per `bug_new_assign`.
- **AP2428_007 → no Gate C decision; PARK (F-1).** C1 rejected: AP-2506 AC 2 is a sibling Story's contrary text, not a sentence saying AP-2428's actual result is intended; picking it would match the build. AP-2515 stays untouched.
- **AP2428_010 → C2, comment on existing AP-2512** (Backlog, High). Matching sentence (summary): "Downloading a Permaplate contract PDF from the quote details page returns an HTTP 500 error page on Dev". Comment: still reproduces on Dev 2026-11-23 for PNA-0000000031 (quote 6914) and PNA-0000000032 (quote 6917); it also blocks AP2428_012.
- All tracker actions above are drafts at s5 in this batch (Jira posts are denied by the session permission check).

**AP-2513 and AP-2514 (Backlog) no longer reproduce.** They are not FAILs, so Gate C does not apply. At s7 the outcome should: (1) add a draft comment on each bug — AP-2513: "Not reproduced on Dev 2026-11-23 by AP2428_005 (quote 6914): the owner card's Company field is prefilled with 'Garage Test 2428 Inc'"; AP-2514: "Not reproduced on Dev 2026-11-23 by AP2428_005 (quote 6914): Province is a drop-down with 'Québec' selected" — each with the AP2428_005 screenshot; (2) change no status, because neither bug was handed to QA for re-test (both are in Backlog), so closing them is a triage decision; (3) list both as "no longer reproduce" in the AP-2428 story comment. R4 confirms this plan.

**Other checks.** No credential value from the `env` source appears in the log, the five TC files, the run summary, the run state or the three TXT files (compared without printing). The knowledge write-back to `qa-artifacts/qa-docs/quote-creation.md` only adds lines (137 insertions, 0 deletions). The browser was not used. Outcome preview for R4: 56% < 90% and AP-2512 (High) open, so AP-2428 stays in QC.

Screenshots inspected: AP2428_005-step4-OwnerIdentificationHeading_Nov23_fail.png — matches; AP2428_006-step4-SelectedProductsBulletList_Nov23_fail.png — matches; AP2428_007-step3-NoCostPriceOnlyTotal_Nov23_fail.png — matches; AP2428_010-step2-PdfDownloadHttp500_Nov23_fail.png — matches (URL and status in the TXT file); AP2428_001-step5-ContractPageSections_Nov23_pass.png — matches; AP2428_003-step4-VehicleDetailsValues_Nov23_pass.png — matches; AP2428_009-step4-ContractGeneratedPdfLink_Nov23_pass.png — matches; AP2428_015-step4-OneContractAfterDoubleClick_Nov23_pass.png — matches (list count in text only); AP2428_016-step5-OneContractFirstContract_Nov23_pass.png — matches; AP2428_011-step4-BlankLastNameVinRefused_Nov23_pass.png — matches (server messages only, see F-2). TXT files AP2428_010-step2-PdfDownloadNetwork_Nov23_fail.txt, AP2428_012-step5-PdfDownloadNetwork_Nov23_blocked.txt and AP2428_014-step5-values.txt — present and consistent with the log.

Parked because: AP-2428 AC 1 ("Cost Price") and AP-2506 AC 2 ("… / Total") contradict each other for the same Program Summary; only the author (Ken Nguyen) can say which label the Esthetic protection contract page should show.

```
=== REVIEW VERDICT ===
ticket: AP-2428
checkpoint: R3
round: 1
verdict: PARK
gate: Gate C: AP2428_005 comment on existing AP-2555 — rule C2; AP2428_006 file new, relates to AP-2515 — rule C3 → E2; AP2428_010 comment on existing AP-2512 (also naming AP2428_012) — rule C2; AP2428_007 no bug action, BLOCKED by the park question (C1 rejected)
rework_stage: —
rework_scope: AP2428_007 (mark BLOCKED by the park question; no re-run)
findings: 0/1/5
park_reason: AP-2428 AC 1 says the Program Summary shows "Cost Price" while sibling Story AP-2506 AC 2 says it ends with "Total" (what the build shows); the author must say which label the Esthetic protection contract page should show.
record: qa-artifacts/7-reviews/AP-2428_review.md
=== END ===
```

## R4 — 2026-11-23 — round 1 — Outcome plan — 2026-11-23T12:45:00Z (independent reviewer, batch 2026-11-23, draft mode)
Reviewed: qa-artifacts/5-testing-report/comments/AP-2428_comment_2026-11-23.md, AP-2428_newbug-006_2026-11-23.md, AP-2512_comment_2026-11-23.md, AP-2513_comment_2026-11-23.md, AP-2514_comment_2026-11-23.md, AP-2555_comment_2026-11-23.md, qa-artifacts/5-testing-report/AP-2428_bug-report.md, AP-2428_test-report.md, AP-2428_run-summary.md, qa-artifacts/.pipeline/AP-2428.md, qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md (Q-001, Q-003), qa-artifacts/qa-config/tools.md (QA outcome rules, `not_developers`), .claude/skills/stlc-ticket-pipeline/routing.md Gate D §3.1–§3.3 and template.md §4.1, .claude/skills/tracker-manage-child-ticket/template.md (bug description shape), .claude/skills/stlc-bug-reporter/SKILL.md (subject format), qa-artifacts/7-reviews/AP-2543_review.md (R1 2026-11-23 Ruling 1), AP-2428 in Jira (reporter read only), AP-2428_Q-001_highlighted.png, AP-2428_Q-003_highlighted.png
Verdict: **APPROVE** · Gate D: AP-2428 stays in QC, assignee unchanged; post the story result comment after edits E-1 to E-3; no bug status change; the four bug comments as drafted; file BUG-005 after edit E-5 — rules §3.1 / §3.2
Findings: 0 blocker · 0 major · 6 minor

The outcome plan is right. I recomputed the pass rate: 9 PASS ÷ (16 − 0 SKIPPED) = 56.25% → 56%, below the 90% threshold. AP-2512 is a stopping bug on both counts (High, and it makes AP2428_012 BLOCKED). Q-001 and Q-003 are Blocking + Open, and the Cost Price vs Total conflict is waiting to be added as a third. All three checks of §3.1 fail, so AP-2428 stays in QC with its assignee unchanged. No bug is in the QA status and no bug is re-assigned, so §3.2 and §3.3 do nothing. Every FAIL has a bug: AP2428_005 → AP-2555, AP2428_006 → BUG-005 (pending — draft), AP2428_010 → AP-2512. AP2428_007 is BLOCKED with AP-2515 untouched, as R3 decided. None of the drafts, reports or the run state contains a credential (compared against the `env` source and `/.env` without printing). The new bug's key is written as "pending — draft" in the story comment, the bug report and the test report. The findings below are wording fixes the worker applies to the drafts at s7. None of them changes a status, a count or a bug action.

**Who the story comment addresses.** The reporter and creator of AP-2428 is Ken Nguyen (Jira, read 2026-11-23), who is in `not_developers` (tools.md line 87). Under the AP-2543 R1 ruling of 2026-11-23 (Ruling 1), an answer from someone in `not_developers` does not make a question `Answered`. "Minh Lưu … can settle [it] with a clear statement, or by confirming Ken's statement in a comment." So the comment must mention **both**: Ken Nguyen as the reporter who wrote the AC, and Minh Lưu (not in `not_developers`, the developer assigned the AP-2428 bugs), whose answer or confirmation is the one that counts. The draft mentions only Ken (E-1).

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | comments/AP-2428_comment_2026-11-23.md — "*Questions:*" line | The mention is Ken Nguyen alone (`[~accountid:5ae11c42b076312e0e25c600]`). He is the reporter but is in `not_developers`, so his answer alone would leave Q-001, Q-003 and the Cost Price question Open (AP-2543 R1 Ruling 1). The run would ask a question whose answer cannot count. | Apply E-1. |
| F-2 | Minor | comments/AP-2428_comment_2026-11-23.md — caption above `AP-2428_Q-003_highlighted.png` | The caption says "the only money line, 'Total', outlined in red", but the red box frames the whole Product Summary (Program Term to Total). The Q-001 image matches its caption: Year 2008 is boxed. | Apply E-2. |
| F-3 | Minor | comments/AP-2428_comment_2026-11-23.md — "*Next:*" line | Routing §3.1 asks the last line to name the failed check. The line names only AP-2512 and the questions, although AP2428_005 (AP-2555) and AP2428_006 (BUG-005) also fail. | Apply E-3. |
| F-4 | Minor | AP-2428_test-report.md — "Outcome plan (Gate D — for R4)" bullet 2 and "Recommendations" item 2 | Both say Ken Nguyen is to answer the questions. That is the same addressee problem as F-1. | Apply E-4. |
| F-5 | Minor | comments/AP-2428_newbug-006_2026-11-23.md — Summary row | The summary has no `[BUG-005][AP2428_006] — ` prefix. stlc-bug-reporter SKILL.md line 79 sets the subject format "[BUG-XXX][TC ID] — <short title>", and AP-2512 to AP-2515 and AP-2555 all use it. The description follows the bug description shape: one-sentence summary, 4 steps, one Expected and one Actual line, an AP-2515 reference only in the Note line, no local path, about 14 lines. | Apply E-5. |
| F-6 | Minor | comments/AP-2428_comment_2026-11-23.md — Cost Price question image; qa-artifacts/.pipeline/AP-2428.md — s4c row | The Cost Price question uses `AP2428_007-step3-NoCostPriceOnlyTotal_Nov23_fail.png`, not an `AP-2428_Q-0NN_highlighted.png`. Its red boxes frame the "Total" / "CA$225.00" line, so it is acceptable until s1 gives the question an ID. Separately, the s4c note still says R3 "has not run". | No change to the comment. At the next s1 run, copy the image as `AP-2428_Q-0NN_highlighted.png` once the ID exists. At s7, add to the s4c note: "R3 2026-11-23: no C1; AP2428_007 parked (BLOCKED)". |

**Required edits (E-1 to E-5), applied by the worker at s7 in draft form:**
- **E-1** — `AP-2428_comment_2026-11-23.md`: replace `*Questions:* [~accountid:5ae11c42b076312e0e25c600]` with `*Questions:* [~accountid:5ae11c42b076312e0e25c600] [~accountid:557058:676a1873-d151-4fe3-9016-60f809abcd48]`. Directly under the three question lines, add: `Minh, please answer or confirm the answer in a comment.`
- **E-2** — same file: replace the caption `*Q-003* — the only money line, "Total", outlined in red` with `*Q-003* — the Product Summary outlined in red; its only money line is "Total"`.
- **E-3** — same file: replace the Next line with `*Next:* Stays in QC — pass rate 56% (needs 90%), AP-2512 (High) open, 3 Blocking questions open. Re-test after AP-2512, AP-2555 and the options-table bug are fixed and Q-001, Q-003 and the Cost Price question are answered.`
- **E-4** — `AP-2428_test-report.md`: in the Outcome plan bullet, change "It asks Ken Nguyen which label…" to "It asks Ken Nguyen (reporter) and Minh Lưu which label… — Minh Lưu's answer or confirmation is the one that counts (Ken Nguyen is in `not_developers`)". In Recommendations item 2, change "Ken Nguyen to answer" to "Minh Lưu to answer, or to confirm Ken Nguyen's answer,".
- **E-5** — `AP-2428_newbug-006_2026-11-23.md`: Summary = `[BUG-005][AP2428_006] — Esthetic protection contract page lists "Selected protection products" as a bullet list instead of a table`.

**Bug drafts checked.** AP-2555, AP-2512, AP-2513 and AP-2514: each is a short `h3.` comment with the environment, date, TC, quote and observed result. There is no status change and no re-assignment, and the screenshot is the right one: AP2428_005 for AP-2555/2513/2514, AP2428_010 plus both TXT files for AP-2512. AP-2513 and AP-2514 say "Status left unchanged for triage", as R3 asked. The §4.2 re-test template does not apply, because none of these bugs was in the QA status for re-test. The story comment lists all 16 cases: 7 on failed/blocked lines and 9 on the Passed line ("001–003, 009, 011, 013–016"). It lists at most 3 questions, each with an image. Its text stays within the 20-line limit.

```
=== REVIEW VERDICT ===
ticket: AP-2428
checkpoint: R4
round: 1
verdict: APPROVE
gate: Gate D: AP-2428 stays in QC, assignee unchanged (pass rate 56% < 90%; stopping bug AP-2512 High, blocks AP2428_012; Q-001, Q-003 and the Cost Price question Blocking + Open); post the story comment (draft) after E-1 to E-3; no bug status change and no re-assignment; AP-2512, AP-2555, AP-2513, AP-2514 comments as drafted; file BUG-005 (draft) after E-5; apply E-4 to the test report — rules §3.1/§3.2. E-1: comment "*Questions:*" mentions [~accountid:5ae11c42b076312e0e25c600] [~accountid:557058:676a1873-d151-4fe3-9016-60f809abcd48] and adds under the questions "Minh, please answer or confirm the answer in a comment." E-2: Q-003 caption "*Q-003* — the Product Summary outlined in red; its only money line is "Total"". E-3: Next line "*Next:* Stays in QC — pass rate 56% (needs 90%), AP-2512 (High) open, 3 Blocking questions open. Re-test after AP-2512, AP-2555 and the options-table bug are fixed and Q-001, Q-003 and the Cost Price question are answered." E-4: test report outcome-plan bullet and Recommendation 2 address Minh Lưu (answer or confirm Ken Nguyen's answer), not Ken Nguyen alone. E-5: new-bug Summary "[BUG-005][AP2428_006] — Esthetic protection contract page lists "Selected protection products" as a bullet list instead of a table".
rework_stage: —
rework_scope: —
findings: 0/0/6
park_reason: —
record: qa-artifacts/7-reviews/AP-2428_review.md
=== END ===
```
