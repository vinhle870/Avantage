# QA Reviews — AP-2545

## R1 — Requirements analysis — round 1 — 2026-11-19T05:02:13Z
Reviewed: requirements/AP-2545-standardize-the-owner-form-when-generating.md, qa-artifacts/1-requirements-analysis/AP-2545_requirements-analysis.md, qa-artifacts/.pipeline/AP-2545.md, qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP-2545_attachment_image-20261104-210233.png, qa-artifacts/qa-docs/quote-creation.md (lines 255–269, 425–430, 676–695, 795–800, 865–869, 894–897, 911–920); Jira read back 2026-11-19: AP-2545, AP-2550, AP-2503, AP-2504, AP-2505, AP-2506, AP-1922, AP-900 (description + customfield_10150), plus own lookups (`date of birth`, `tax exemption band`, `contract owner fields`, `product summary`) and AP-2499, AP-2544
Verdict: **APPROVE** · Gate A: Continue — rule A3
Findings: 0 blocker · 0 major · 3 minor

The analysis maps the description and both acceptance criteria to REQ-001–REQ-004 and invents no scope. Every quoted answer was checked against the Jira text itself, not the build: AP-2550 really says "For each program, all specific field for the contract are shown in the “Product summary”" and "The Owner and Co-owner information can always be updated."; the AP-2503–AP-2506 "pre-filled" sentences, the AP-1922 checkbox label and the AP-900 sentence are quoted word for word. The Q-005 extra-input FAIL is a one-way reading: AC 1 says the card shows "the same input from /quote/{quoteId}/client", AP-2550 sends program-specific fields to "Product summary", and the sibling Story AP-2544 follows the same pattern ("The Purchase date and Delivery date inputs are move to the “Product Summary”"); no Story/Task places Date of birth or Tax exemption band in the owner card (own searches: `date of birth` → AP-2504, AP-2499 financing applicant only; `tax exemption band` → no hit). Q-002 is correctly Blocking (the AC's main result names "the 2 checkboxes") and correctly Answered: the embedded image strikes through exactly the FORM L25 and privacy-policy checkboxes (image read), and the client form has only those two (domain lines 268–269). REQ-004's "hidden values kept" rests on the analyst's objective-fault rule (a value lost or changed by the update), not on invented behaviour. Impact and Status counts recount as claimed (1 Blocking, 7 Judgement, 2 Info; 7 Answered, 3 Accepted, 0 Open); every Accepted row names its queries and none was posted. Scope follows the batch ruling: five Generate Contract pages judged; /quote/{id}/checkout and the GAP/Creditor "Co-owner information" card recorded only. No credential value appears in the three artifacts (compared without printing); no knowledge write-back was made by this run.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP-2545_requirements-analysis.md — REQ-004 AC 3; .pipeline/AP-2545.md Warnings "Client update" | The "kept" rule for the two checkboxes has no stated baseline, and AP-1922 describes "Send a copy of the privacy policy" as a send action that may not be stored, so comparing against the values first entered could give a false FAIL. | s3 must compare the hidden values on `/quote/{id}/client` read just before generation with the same form read after it — a change between those two readings fails, nothing else. |
| F-2 | Minor | AP-2545_requirements-analysis.md — Open Questions Q-007 | Status is `Answered` although only the error location is defined; which inputs are required is undefined and "recorded at execution". | s3 treats the required-input part of Q-007 as record-and-accept (as REQ-002 Out of Scope already says), never PASS/FAIL. |
| F-3 | Minor | .pipeline/AP-2545.md — s1 note "14 queries" | The knowledge-lookup table names 15 distinct queries, not 14. | Correct the count on the next pipeline-file update; no result changes. |

## R2 — Test-case design — round 1 — 2026-11-19T05:15:21Z
Reviewed: requirements/AP-2545-standardize-the-owner-form-when-generating.md, qa-artifacts/.pipeline/AP-2545.md, qa-artifacts/1-requirements-analysis/AP-2545_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2545_test-plan.md, qa-artifacts/3-test-cases/AP2545_TestCases_001-005.md, qa-artifacts/3-test-cases/AP2545_TestCases_006-010.md, qa-artifacts/3-test-cases/AP2545_TestCases_011-012.md, qa-artifacts/3-test-cases/AP2545_ReviewFindings_2026-11-19.md, qa-artifacts/base-test/test-centralized.md (line 101), qa-artifacts/qa-docs/quote-creation.md (routes and warranty page, lines 384–520, 625–700, 792–920), requirements/AP-2550-update-the-checkout-ux.md, qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md (REQ-003). No browser used (Wave 1).
Verdict: **REWORK** · Gate B: not applied yet — after the rework, rule B3 (execute the current cases, no promotion) holds on the review findings as they stand
Findings: 0 blocker · 1 major · 3 minor

The twelve cases cover every requirement and acceptance criterion and can be trusted for the
five card cases, the five update cases and AP2545_012: every judged result traces to AC 1, AC 2
or an Answered question (Q-002–Q-005), the Accepted points (Q-006, Q-008, Q-009) and the
required-input part of Q-007 are record-and-accept, setup is judged on saved state, routes match
the `domain` notes with a typed-URL fallback, and all data is created by the case under the
AP-2545 reservation in `test-data`. Producer claims confirmed: 12 cases, none BLOCKED, files ≤ 5
cases and cases ≤ 5 steps, IDs 001–012 with no gap; six contracts (warranty 002/012, Esthetic 004,
Chubb GAP 006, Chubb creditor 008, one AutoShield roadside 010) with the contract id logged
(010 step 4) and the AutoShield-production stop in the third-party rule and 010 step 3;
AP2545_003 expected to FAIL on AP-2555; the extra-input FAIL rests on AC 1 + AP-2550 (Q-005);
hidden values compared before/after with the privacy box "not stored" recorded (R1 F-1); "with an
error count" in AP2545_011 has a quoted source (AP-2550 description, Q-007 Answered, approved at
R1). Pass 1 has no gap and Pass 2 has 8 proposals (4 Medium, 4 Low, none High) — I agree none
merits High. No credential value appears in any AP-2545 artifact (compared without printing);
the test-data write-back only adds a line. One step in AP2545_011 can still fail on an
assertion no source states, so the negative case must be corrected before execution.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Major | AP2545_TestCases_011-012.md — AP2545_011 steps 3 and 4 | Step 4 judges "no error is shown in another card", which neither AC 1/AC 2 nor the quoted AP-2550 sentence states, and step 3 — unlike every other submit step in the set (002/004/006/008/010/012) — does not tell the executor to fill other empty required fields with the shared fallback values, so an unrelated required field (or the warranty page's standing delivery-date alert, `domain` quote-creation.md line 631) can turn this into a FAIL that AP-2545 does not define, with only one FAIL of margin left above 90 %. | In step 3 add "fill any other empty required field with the shared fallback values (recorded)"; in step 4 replace "no error is shown in another card" with "the Last name error is not shown in another card instead of the owner card; any error or alert in another card is recorded, not judged". |
| F-2 | Minor | AP2545_TestCases_011-012.md — AP2545_011 step 4 | The error count judged here is AP-2550's own REQ-003 (same batch, its own run), so a missing count would be counted on both tickets. | No design change needed; at Gate C link a missing-count FAIL to the AP-2550 bug instead of filing it twice, and say so in the case's Known defects or Why-this-matters note if the case file is touched for F-1. |
| F-3 | Minor | AP-2545_test-plan.md §8 row "Owner values edited on the card" | The plan lists Postal code `H7N 1A1` and Work phone `514-555-0NN9`, but the cases and `test-data` use Work phone `514-555-3NNN` and edit the postal code only in AP2545_002 (`K1A 0B1`). The executor follows the cases, so no result changes. | Align the plan row with the cases at the next plan touch. |
| F-4 | Minor | AP2545_TestCases_001-005.md and _006-010.md — AP2545_001, _003, _005, _007 step 5 | "A value that differs is a FAIL" carries no phone-format allowance, while the update cases say "phones in any format" and _009 records the format (Q-009); a card showing the same digits without dashes could be read as a FAIL. | Add "phones compared by their digits; the format shown is recorded (Q-009)" to step 5 of the four cases. |

## R2 — Test-case design — round 2 — 2026-11-19T05:18:35Z
Reviewed: qa-artifacts/3-test-cases/AP2545_TestCases_001-005.md, qa-artifacts/3-test-cases/AP2545_TestCases_006-010.md, qa-artifacts/3-test-cases/AP2545_TestCases_011-012.md, qa-artifacts/3-test-cases/AP2545_ReviewFindings_2026-11-19.md, qa-artifacts/2-test-plan/AP-2545_test-plan.md (v1.1), qa-artifacts/qa-config/knowledge.md (`env` row), the `env` source (password values compared without printing). No browser used (Wave 1).
Verdict: **APPROVE** · Gate B: Execute the current cases, no promotion — rule B3 (unpromoted: #1–#4 Medium, #5–#8 Low)
Findings: 0 blocker · 0 major · 1 minor

All four round-1 findings are fixed on disk. F-1 (Major): AP2545_011 step 3 now tells the executor to "fill any other empty required field with the shared fallback values (recorded) — never the Last name", and step 4 now judges only that the owner card shows the Last name error with an error count and that "the Last name error is not shown in another card instead of the owner card"; "Any error or alert in another card (e.g. the warranty page's delivery-date alert) is recorded, not judged." Every judged result in the case now traces to AC 2 or the Answered Q-007 location sentence, so no unstated assertion is left. F-2: the case's "Known defects (Gate C note)" links a missing error count to the AP-2550 bug instead of filing a second one. F-3: test plan §8 row now reads Work phone `514-555-3NNN` and Postal code `K1A 0B1` only on AP2545_002, which matches the case (Province "Ontario", `K1A 0B1`); plan version 1.1 with a Revisions row. F-4: step 5 of AP2545_001, _003, _005 and _007 each now carry "Phones are compared by their digits; the format shown is recorded (Q-009)"; AP2545_009 step 5 already records the phone format. Each change has a dated Revisions row naming the round-1 finding. The rest of the set was re-read against the round-1 checklist: no new judged result rests on an open Judgement question, routes and data reservations are unchanged, file and step limits hold (12 cases, IDs 001–012, ≤ 5 per file, ≤ 5 steps). Line endings: `file` reports AP2545_TestCases_001-005.md, AP2545_TestCases_011-012.md and the test plan as LF and AP2545_TestCases_006-010.md as CRLF; all are untracked, and the mix has no effect on content or on how the executor reads the cases. Gate B: Pass 1 has no requirement or acceptance-criterion gap (B1 not met) and none of the 8 Pass 2 proposals is High (B2 not met), so B3 applies. No credential value appears in any AP-2545 artifact (4 password candidates compared without printing, 0 hits).

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP2545_TestCases_001-005.md, _006-010.md, _011-012.md — header line 5 "Source" | Each case file still cites `AP-2545_test-plan.md (v1.0)` although the plan is now v1.1. No step or result depends on the change. | Change the citation to v1.1 the next time the case files are touched; no re-review needed. |

## R3 — Execution results — round 1 — 2026-11-23T15:00:50Z
Reviewed: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md, qa-artifacts/3-test-cases/AP2545_TestCases_001-005.md, AP2545_TestCases_006-010.md, AP2545_TestCases_011-012.md, the 71 `*_Nov23*` files in qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/ (43 images, 23 values files, 5 network files), qa-artifacts/5-testing-report/AP-2545_run-summary.md, qa-artifacts/.pipeline/AP-2545.md, qa-artifacts/1-requirements-analysis/AP-2545_requirements-analysis.md (Open Questions), qa-artifacts/2-test-plan/AP-2545_test-plan.md (version line), requirements/AP-2545-standardize-the-owner-form-when-generating.md, the sibling captures AP-2503, AP-2504, AP-2505, AP-2506 and the related captures AP-2499, AP-2546, AP-2550, AP-2560, AP-2562, AP-2567, qa-artifacts/5-testing-report/AP-2504_bug-report.md (draft BUG-005), Jira AP-2555 and AP-2553 (read only), the git diff of the `test-data` and `domain` sources, and the `env` source (credential values compared without printing). No browser used: the disk evidence was enough.
Verdict: **APPROVE** · Gate C: file 4 new bugs (one per page, GAP and creditor together), comment on AP-2555 for the Esthetic heading, and cover the GAP/creditor heading by the AP-2504 draft BUG-005 — rules C4, C2, C3→E2 (per FAIL point, table below)
Findings: 0 blocker · 0 major · 3 minor

The 2026-11-23 Dev run of all 12 cases can be trusted. I recounted the result rows: 7 PASS, 5 FAIL, 0 BLOCKED and 0 SKIPPED gives 58.3 % (7 of 12). Every screenshot path in the log exists on disk. The ten images I opened show what the Actual Results claim. Every PASS that checks saved values has a values file whose values match the Actual Result and the screenshot. All five FAILs (001, 003, 005, 007, 009) fail against the words of AP-2545 AC 1: "the “Owner information” card show the same input from `/quote/{quoteId}/client`. The `Indian status certificate`, `Drivers license`, and the 2 checkboxes are not shown." No sibling Story sets a different owner-card rule, so none of these points is a two-way conflict. Round-2 R2 F-1 is fixed: all three case files now cite the test plan as v1.1, and the plan reads "Version: 1.1".

**Check of the worker's claims.**
- *Counts:* confirmed (7 / 5 / 0, 58.3 %).
- *001, warranty page:* confirmed. The card is headed "Owner identification" and holds Indian status certificate `ISC2545001` and Drivers license `DL2545001`. Distributor name is absent (values file: "Distributor=false"). Image 001-step5 shows the whole card without it.
- *003, Esthetic page:* confirmed. The card has no Address 2 and no Distributor name (Address2 `Bureau 5` and Distributor `Distrib2545` are on the client form). The four client-only items are absent.
- *005 GAP and 007 creditor pages:* confirmed. The cards show ISC and DL and add "Date of birth*" (a required date input, value 1985-06-15) inside the owner card.
- *009, Roadside page:* confirmed. The card shows Drivers license and "Tax exemption band" and has no Company, Distributor name or Work phone. Its heading reads "Owner information", which fits AP-2553 now being Done.
- *Headings:* "Owner identification" appears on four pages (warranty, Esthetic, GAP, creditor).

**Sibling Stories, re-checked independently (batch ruling: Stories in QC rank equally).**
- AP-2503, AP-2504, AP-2505 and AP-2506 name the card "Owner information" and say only that owner values are pre-filled. None lists owner inputs.
- AP-2546's Roadside exception covers only the financing form.
- AP-2499 places "applicant date of birth" in the financing form, not the owner card.
- AP-2550 says "For each program, all specific field for the contract are shown in the “Product summary”". This points Date of birth and Tax exemption band away from the owner card, so it supports AC 1 rather than contradicting it.
- No capture requires Date of birth for Chubb, or Tax exemption for AutoShield, inside the owner card. Chubb needing a date of birth is a domain fact, not an acceptance criterion.
- Every FAIL point therefore stands under Q-005 (Judgement, Answered — approved at R1). No check needs BLOCKED.

**Gate C.** Duplicate search: `type = Bug AND statusCategory != Done AND text ~ "<words>"`, run with 15 phrasings. The phrasings were: "Owner identification", "owner card", "Indian status certificate", "Drivers license", "Date of birth", "Tax exemption band", "Distributor name", "owner information", "generate contract owner", "Address2", "Work phone", "roadside contract page", "GAP contract page", "warranty contract page owner" and "client form contract page".
- Only one open candidate names the owner card: **AP-2555** (Backlog): "the owner section is headed "Owner identification" … not "Owner information"", for the Esthetic page only.
- AP-2513 and AP-2514 cover other Permaplate form fields. The 2026-11-23 Esthetic card shows Company pre-filled and Province as a select, so neither matches a FAIL. Record only.
- AP-2554 covers Roadside financing, AP-2566 and AP-2541 cover date-of-birth display, and AP-2530 to AP-2532 cover other warranty-page points. None matches.
- C1 does not apply to any FAIL: the capture has 0 comments and no sentence states that any actual result is intended.

| FAIL point | Rule | Decision |
|---|---|---|
| 003 step 4 — Esthetic heading "Owner identification" (quote 6967) | **C2** | Comment on **AP-2555** (still reproduces on Dev on 2026-11-23, quote 6967, AP2545_003). Matching sentence: "the owner section is headed "Owner identification" … not "Owner information"". Draft mode: write the comment draft only |
| 005 / 007 step 4 — GAP and creditor heading "Owner identification" | **C2** against the AP-2504 run's draft **BUG-005** | Same screens, same behaviour ("the owner card is headed "Owner identification"", BUG-005 Actual, GAP and creditor pages). Do **not** put the heading in a new AP-2545 bug. Draft mode, because BUG-005 has no key yet: (a) in `AP-2545_bug-report.md`, record the point as "Linked — AP-2504 BUG-005, pending — draft (`qa-artifacts/5-testing-report/comments/AP-2504_newbug-005_2026-11-23.md`)", not as a ticket key; (b) the AP-2545 GAP/creditor draft (BUG-C) carries the Note line "relates to AP-2504 BUG-005 (pending key)"; (c) the s7 comment draft names "AP-2504 BUG-005 (draft, not yet filed)"; (d) when BUG-005 is filed, replace the placeholder with its key in both drafts, and add the links BUG-005 → relates to AP-2545 and BUG-C → relates to BUG-005. No comment draft on a draft bug |
| 001 step 4 — warranty heading "Owner identification" | **C3 → reviewer rule E2** | AP-2555 names the same heading but a different screen (Esthetic). **File new**: the point goes into BUG-A (warranty), linked *relates to* AP-2555, with a Note line naming AP-2555 and the difference (warranty page, not Esthetic). This follows the R3 precedent for the AP-2504 BUG-005 heading |
| 001 step 4–5 — warranty card shows ISC and DL; Distributor name missing | **C4** | **BUG-A** (new): warranty `/quote/{id}/warranty/generate-contract`. The owner card is headed "Owner identification", shows Indian status certificate and Drivers license, and has no Distributor name. Evidence: quote 6965, images 001-step4 and 001-step5, values file 001-step5 |
| 003 step 5 — Esthetic card lacks Address2 and Distributor name | **C4** | **BUG-B** (new): Esthetic `/quote/{id}/permaplate-create-contract`. The owner card has no Address 2 and no Distributor name. The heading is not included (that is AP-2555). Quote 6967 |
| 005 / 007 step 4–5 — GAP and creditor cards show ISC and DL and add a required Date of birth | **C4** | **BUG-C** (new, one ticket for both pages): GAP `/quote/{id}/insurance/create-contract/gap` and creditor `/quote/{id}/insurance/create-contract`. The owner card shows Indian status certificate and Drivers license and adds a required "Date of birth" that the client form does not have. Quotes 6969 and 6971. The heading is not included (BUG-005) |
| 009 step 4–5 — Roadside card shows DL, lacks Company, Distributor name and Work phone, adds Tax exemption band | **C4** | **BUG-D** (new): Roadside `/quote/{id}/road-side-protection-create-contract`. Quote 6973. Links: relates to AP-2545, AP-2505 |

**Grouping: one bug per page, not one bug across the pages.**
- Each page has its own form and template (`b_contract` for GAP and creditor, `e_contract` for Roadside, separate warranty and Esthetic forms), and each shows a different wrong field set.
- The *bug description shape* allows one line each for Expected and Actual. Five different field sets cannot be described accurately in one line.
- Per-page bugs let each fix be re-tested against its own case (001, 003, 005/007, 009), so Gate D and later bug re-tests map one to one.
- GAP and creditor share one form and an identical field set, so they form one bug. This matches how the AP-2504 run grouped BUG-005.
- Every new bug: Medium / P2 (`medium`): wrong owner inputs on the contract page, but generation still succeeds (AP2545_002–010 PASS). Draft assignee Minh Lưu (`bug_new_assign`). Links: relates to AP-2545. Each Expected line quotes AC 1.
- DRAFT MODE: s5 writes draft files only — 4 new bug drafts and 1 comment draft (AP-2555). No Jira write.

**Data safety.**
- Contracts created: two warranty contracts (26df1-861 on 6966 and 26df1-862 on 6976, by design: cases 002 and 012, approved at R2), plus one each of Esthetic PNA-0000000047, Chubb GAP AVPG000092, Chubb creditor AVP000199 and AutoShield 2832.
- Nothing was voided or cancelled. AutoShield 2832 is open, and the 009 values file shows "autoshield prod=false".
- Vehicle 915's VIN is unchanged. Only clients `client.stage.2545001`–`012`, reserved for AP-2545, were edited.
- Knowledge write-backs only add text: `domain` +269/−0 lines; `test-data` adds two dated AP-2545 lines. The one removed line in that file belongs to the AP-2494 run, not this ticket.
- No credential value appears in any of the 39 AP-2545 text artifacts (6 candidates compared, 0 hits).

**Gate D basis for R4.**
- Pass rate: 7 ÷ (12 − 0 skipped) × 100 = **58.3 %**, below `story_pass_threshold` 90.
- `story_fail_status` is "—", so AP-2545 **stays in QC**, with the assignee unchanged.
- The s7 comment (a draft in draft mode) lists all 12 cases with their status and bug:
  - 001 → BUG-A (+ AP-2555 relation)
  - 003 → BUG-B + AP-2555
  - 005 and 007 → BUG-C + AP-2504 BUG-005 (draft)
  - 009 → BUG-D
  - the 7 PASS cases with no bug
- No Blocking question is open: all 10 are Answered or Accepted, so none is posted.
- The `automation_gate` is not met (58.3 % < 90). qa-automator does not run.
- Stopping bugs: none of the four new bugs is High or Highest.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | execution-log_AP-2545_2026-11-23.md — AP2545_011 step 4 comment; Environment Observations bullet 2 | The log calls the delivery-date alert a "yellow note", but image AP2545_001-step5-WarrantyOwnerCardNoDistributor_Nov23_fail.png shows it in a pink/red alert box. No result depends on it. | Describe the alert as "pink alert box" (or by its text alone) the next time the log or the test report quotes it (s6). |
| F-2 | Minor | screenshots/no-sprint/AP-2545/ — all 28 `*-values_Nov23.txt` / `*-network_Nov23.txt` files | All 28 files have the same file time (14:52:12Z). They were rebuilt in one write after the run from JSON-quoted `browser_evaluate` output, and the raw output was not kept. The checkbox label is cut at different lengths ("FORM-L25 ..." in 001, "I confirm that I have provided a copy of" elsewhere). I cross-checked 001-step5, 005-step5, 007-step5, 009-step5 and 002-step5 against their screenshots: every value matches. So the files are faithful, but the header does not say they were post-processed. | In later runs, add a line "post-processed from browser_evaluate output at <time>" to each rebuilt values file, or write each file at capture time. No re-run needed. |
| F-3 | Minor | execution-log_AP-2545_2026-11-23.md — Step 1 `[Pre-Condition]` rows of AP2545_002–012 | The quote ids 6965–6976 are sequential, but the odd cases ran from 14:42 to 14:46Z and the even cases from 14:46 to 14:51Z, so the 12 quotes were built up front. The log shows each case's set-up inline without a time and does not say the set-up was batched. Set-up is judged on saved state (batch ruling), and every saved state is evidenced, so no result changes. | State "set-up for all 12 cases built 14:38–14:42Z, then cases run odd first, then even" in the log header the next time it is touched. |

Screenshots inspected:
- AP2545_001-step4-WarrantyOwnerIdentificationHeadingIscDl_Nov23_fail.png — matches
- AP2545_001-step5-WarrantyOwnerCardNoDistributor_Nov23_fail.png — matches (full-page capture; the sticky header overlays the top once, with no effect on the card)
- AP2545_003-step4-EstheticOwnerIdentificationHeading_Nov23_fail.png — matches
- AP2545_003-step5-EstheticOwnerCardNoAddress2NoDistributor_Nov23_fail.png — matches
- AP2545_005-step5-GapOwnerCardDateOfBirth_Nov23_fail.png — matches
- AP2545_007-step4-CreditorOwnerIdentificationHeadingIscDl_Nov23_fail.png — matches (ISC and DL labels at the bottom edge; the full set is in 007-step5)
- AP2545_007-step5-CreditorOwnerCardDateOfBirth_Nov23_fail.png — matches
- AP2545_009-step4-RoadsideOwnerInformationDriversLicense_Nov23_fail.png — matches
- AP2545_009-step5-RoadsideOwnerCardNoWorkPhoneTaxBand_Nov23_fail.png — matches
- AP2545_002-step5-ClientAfterReadingUpdated_Nov23_pass.png — matches

## R4 — Outcome plan — round 1 — 2026-11-23T15:08:27Z
Reviewed: qa-artifacts/5-testing-report/AP-2545_test-report.md (Verdict, Summary, Outcome Plan), qa-artifacts/5-testing-report/AP-2545_bug-report.md, qa-artifacts/5-testing-report/comments/AP-2545_newbug-A_2026-11-23.md, AP-2545_newbug-B_2026-11-23.md, AP-2545_newbug-C_2026-11-23.md, AP-2545_newbug-D_2026-11-23.md, AP-2555_comment-2545_2026-11-23.md, AP-2545_comment_2026-11-23.md, qa-artifacts/1-requirements-analysis/AP-2545_requirements-analysis.md (Open Questions), the registry's *QA outcome rules* (qa-artifacts/qa-config/tools.md §2), stlc-ticket-pipeline routing.md §3.1 and template.md §4.1, tracker-manage-child-ticket template.md (*bug description shape*), and the `env` source (credential values compared without printing). No tracker write has happened yet.
Verdict: **APPROVE** · Gate D: AP-2545 stays in QC, assignee unchanged; post the story comment draft; s5 drafts stand as written (4 new bugs + 1 AP-2555 comment) — rule §3.1 (pass-rate check fails)
Findings: 0 blocker · 0 major · 1 minor

The outcome plan is correct and can be applied as written.

**4.1 Pass rate.** I recomputed it: 7 PASS ÷ (12 − 0 SKIPPED) × 100 = 58.3 %. This equals the figure in the test report, the bug report and the comment.

**4.2 Every FAIL has a bug.** 001 → BUG-A. 003 → BUG-B plus AP-2555. 005 and 007 → BUG-C plus AP-2504 BUG-005 (draft). 009 → BUG-D. This matches the R3 Gate C decision.

**4.3 Stopping bugs: none.**
- All bugs linked to this run are Medium: BUG-A to BUG-D, AP-2555 (confirmed in Jira) and AP-2504 BUG-005 (Medium in the AP-2504 bug report).
- None of them blocked a case. Every failing case still ran its step 5, and no case is BLOCKED.
- The one open High bug the bug report mentions is AP-2539 (Chubb PDF 500). It appears only under "Record only (not FAILs)" because no PDF was opened, so no step failed or was blocked on it. It is not in the Defect Summary and is not in scope for this check. The same holds for AP-2512 and AP-2563.

**4.4 Status move.**
- The pass rate (58.3 %) is below `story_pass_threshold` 90, so the story is not moved.
- `story_fail_status` is "—", so AP-2545 stays in **QC** and its assignee does not change.
- No stopping bug, and no Blocking + Open question: all 10 questions are Answered or Accepted.

**4.5 Story comment.**
- The comment covers all 12 cases: 5 FAIL lines, each with its bug, and the 7 PASS cases as ranges.
- It is 15 lines of text after the action header (under the 20-line limit).
- *Questions: None* is right, because no Blocking question and no result-changing Judgement question is open. So the comment has no mention and no screenshot, and 4.6a does not apply.
- The *Next* line names the failed check: "Stays in QC — pass rate 58.3% (needs 90%)".

**4.6 Re-assign target.** Not applicable: no bug is re-tested and no story move happens.

**4.7 Bug drafts.** BUG-A to BUG-D each follow the *bug description shape*:
- A one-sentence summary and an Environment line in the template's form ("Found by <TC> (AP-2545)", the template's parent ref).
- 4 or 5 steps with real values, one-line Expected citing "story AC 1", and a one-line Actual.
- About 15 lines of text plus one embedded image.
- No guessed cause, no gate rule, no analysis and no local path in the description. File paths appear only in the HTML action header, which is not pasted.
- Ticket keys other than the parent ref appear only in the Note line: AP-2555 in A and B, AP-2505 in D, and AP-2504 BUG-005 in C. Each Note line is one line.
- The AP-2555 comment draft quotes the heading, the page and quote 6967, and attaches one screenshot. It contains no analysis.

**Pending AP-2504 BUG-005.** It is referenced consistently and never as an invented key:
- Bug report: "Linked — AP-2504 BUG-005, pending — draft (qa-artifacts/5-testing-report/comments/AP-2504_newbug-005_2026-11-23.md)".
- BUG-C Note line: "relates to AP-2504 BUG-005 (pending key)", with the link deferred in its Links row.
- Story comment: "AP-2504 BUG-005 (draft, not yet filed)".
- Each draft's action header says to replace the placeholder with the key once BUG-005 is filed. This matches the R3 instruction.

**Credentials.** No credential value appears in any of the 46 AP-2545 text artifacts, including the six new drafts (6 candidates compared, 0 hits).

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | comments/AP-2545_comment_2026-11-23.md — *Passed:* and *Bugs:* lines | Template §4.1 asks for "REF (Priority) — title" per line on *Bugs:*, and for ranges only on *Passed:*. The draft puts all six bug refs on one line separated by "·" and adds a descriptive phrase after the passed ranges. No count, status or reference is wrong. | Optional, at s7: put one bug per line and drop the phrase after the passed ranges. No re-review needed. |
