# QA Review Record — AP-2494

## R1 — Requirements analysis — round 1 — 2026-11-01T00:00:00Z
Reviewed: qa-artifacts/.pipeline/AP-2494.md, requirements/AP-2494-quotes-list-replace-produits-with-contracts.md, qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md
Verdict: **APPROVE** · Gate A: continue, no questions posted — rule A3
Findings: 0 blocker · 0 major · 1 minor

The analysis was re-read from disk and checked against the capture. All nine acceptance
criteria map to a requirement (AC 1 → REQ-001, AC 2–6 → REQ-002, AC 7 → REQ-003, AC 8 →
REQ-004, AC 9 → REQ-005), each quoted word for word, and no requirement adds behaviour the
capture does not contain — the inferred user stories are labelled as inferred. All fifteen
open questions carry an Impact and a Status; none is `Answered`, and none is `Blocking`,
which is correct because every criterion names an observable outcome in the ticket's own
words. It can be trusted as the input to test planning.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP-2494_requirements-analysis.md — Q-015 | Q-015 (the loose wording "a quote with a partial VIN" in AC 9) is classed Info, although the reading chosen decides what the VIN case searches; Judgement would be the safer class. No result changes, because both readings are tested by searching a substring of the full VIN. | None required; test design should search a substring of the quote's VIN and record the result for the full VIN too. |

## R2 — Test cases — round 1 — 2026-11-01T00:00:00Z
Reviewed: qa-artifacts/.pipeline/AP-2494.md, requirements/AP-2494-quotes-list-replace-produits-with-contracts.md, qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2494_test-plan.md, qa-artifacts/3-test-cases/AP2494_TestCases_001-005.md, AP2494_TestCases_006-010.md, AP2494_TestCases_011-015.md, AP2494_TestCases_016-018.md, AP2494_ReviewFindings_2026-11-01.md
Verdict: **REWORK** · Gate B: promote Pass 1 #1–#3 and High Pass 2 #1, re-run s3 — rule B1
Findings: 3 blocker · 1 major · 0 minor

The 18 cases were re-read from disk. Every acceptance criterion has a case, every case
cites an existing REQ and AC, files and steps stay within the limits, and test data comes
from the `test-data`, `contract-setup` and `domain` sources or is created in a
`[Pre-Condition]` step. Three steps judge a point that an open Judgement question leaves
unsettled, and one expected result is too vague to judge; these must change before the
cases can be executed. Gate B rule B1 holds: Pass 1 rows #1–#3 cite REQ-003 AC 7, REQ-004
AC 8 and REQ-005 AC 9, and Pass 2 #1 is High.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Blocker | AP2494_TestCases_016-018.md — AP2494_017 step 4 | The step expects the full list with the same first-page rows after the search is cleared; how a search is cleared is Q-009 (Judgement, Open). | Make step 4 record-only: judge only that no error page appears and the page shows quote rows or a stated message; record how the search was cleared and what the list shows, for Q-009. |
| F-2 | Blocker | AP2494_TestCases_016-018.md — AP2494_018 step 2 | The step expects the archived quote to be listed when searching on the Archived tab; whether the search covers that tab is Q-011 (Judgement, Open). | Make step 2 record-only: judge only that no error page appears; record whether the archived quote is listed and which tab is selected, for Q-011. |
| F-3 | Blocker | AP2494_TestCases_016-018.md — AP2494_016 step 2 | The step expects the quote "on page 1, as the newest quote on vehicle 915"; ordering and paging under a search are Q-011 (Judgement, Open). | Judge that the quote is listed in the search results (on any page, paging through if needed); record its page and position for Q-011. |
| F-4 | Major | AP2494_TestCases_011-015.md — AP2494_011 step 3 | "The row's other cells … display normally" is not an observable result. | Name the values: the Client cell shows `Vide Contrat-NNN` and the Vehicle cell shows the 2008 Ford Focus of vehicle 915. |

Promotion for Gate B (not a rework round): Pass 2 #1 — "Searching a client name that
belongs only to another dealership lists none of that dealership's quotes" (Security, High),
which also closes Pass 1 #4.

## R2 — Test cases — round 2 — 2026-11-01T00:00:00Z
Reviewed: qa-artifacts/3-test-cases/AP2494_TestCases_011-015.md, AP2494_TestCases_016-019.md (renamed from 016-018), AP2494_ReviewFindings_2026-11-01.md, qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md
Verdict: **APPROVE** · Gate B: promotion applied (Pass 1 #1–#3 corrected, Pass 2 #1 promoted as AP2494_019); proceed to s4 — rule B1
Findings: 0 blocker · 0 major · 1 minor

Round 1 findings were re-checked on disk. F-1 (AP2494_017 step 4), F-2 (AP2494_018 step
2) and F-3 (AP2494_016 step 2) are now record-only for Q-009 and Q-011, with a Revisions
row each; F-4 (AP2494_011 step 3) now names the Client and Vehicle values. The promoted
case AP2494_019 cites REQ-004 AC 8 and the description's "dealer quote list", has five
steps ending in a `[Verification]`, takes its data from an admin list in a
`[Pre-Condition]` step, and judges only a row that is not on dealer 1380's own list — an
objective fault — leaving the rest of Q-014 record-only. The set of 19 cases is ready for
execution.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-5 | Minor | AP2494_TestCases_016-019.md — Coverage Matrix | AP2494_019 (type Security) is placed under the Negative column, since the matrix has no Security column. | None required; the type row of the case states Security. |

## R2 — Test cases — round 1 — 2026-11-01T01:00:00Z
Independent review (separate reviewer; the inline R2 verdicts above were not reused).
Reviewed: qa-artifacts/.pipeline/AP-2494.md, requirements/AP-2494-quotes-list-replace-produits-with-contracts.md, qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2494_test-plan.md, qa-artifacts/3-test-cases/AP2494_TestCases_001-005.md, AP2494_TestCases_006-010.md, AP2494_TestCases_011-015.md, AP2494_TestCases_016-019.md, AP2494_ReviewFindings_2026-11-01.md, qa-artifacts/qa-config/knowledge.md, qa-artifacts/base-test/06-chubb-contract-setup.md, qa-artifacts/base-test/test-centralized.md, qa-artifacts/base-test/execute.env.md, qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/qa-docs/chubb-insurance.md
Verdict: **REWORK** · Gate B: promotion already applied (Pass 1 #1–#3 corrected, Pass 2 #1 promoted as AP2494_019; promotion happens at most once per run) — rework s3 for the named cases, then proceed to s4 — rule B1
Findings: 1 blocker · 2 major · 2 minor

All 19 cases were read from disk. Coverage is complete (every AC 1–9 has a case and every
case cites an existing REQ and AC), the file and step limits hold, IDs AP2494_001–019 have
no gaps, no question is Blocking, and the High Pass 2 proposal was promoted. Most open
Judgement points are correctly record-only. Three things still need fixing before
execution: one step judges paging after a search, which Q-011 leaves open; the
dealer-isolation case cannot tell a leak from a dealer-1380 quote that happens to share
the client and VIN; and two cases build on, and write to, the Chubb register's quote 6276,
which the register forbids test cases to point at.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Blocker | AP2494_TestCases_016-019.md — AP2494_018 step 4 | The step expects that after clearing the search and clicking the first tab, `?page=2` "loads with a different set of rows from page 1". Whether a search persists across tabs and paging is Q-011 ("does it keep paging?") and how a search is cleared is Q-009, both Judgement and Open — the same reason AP2494_017 step 4 was made record-only. If the executor's way of clearing does not drop the filter, page 2 of `Brakwater-NNN` is empty and the case fails on unspecified behaviour. | Make the paging check independent of the search: first record how the search was cleared and what the list shows (for Q-009/Q-011), then open `/quotes?_locale=en&page=2` in a fresh navigation with the search box confirmed empty, and judge only that page 2 loads with no error page and with rows different from page 1. If the box still holds a term or the list is still filtered after clearing, record it for Q-009/Q-011 instead of judging page 2. |
| F-2 | Major | AP2494_TestCases_016-019.md — AP2494_019 steps 1 and 5 | Step 1 takes any admin Permaplate row whose Dealer is not dealer 1380, and step 5 fails if a dealer-1380 search lists "the other dealership's client together with the recorded VIN". Test VINs are shared on staging (vehicle 915's VIN `1FAHP35NX8W239204` sits on many dealer-1380 quotes, e.g. 6276 "Marie Tremblay"), so a dealer-1380 quote can legitimately carry the same client name and VIN, and the case would record a privacy FAIL that is not one. The expected result cannot distinguish a leak from the dealer's own quote. | In step 1, pick a row whose VIN is not `1FAHP35NX8W239204` and whose client last name and VIN appear on no dealer-1380 ("Offical VinhLe870@gmail.com") row of `/admin/permaplate-contracts`; record that check. In step 5, judge a leak only for a listed row whose client and VIN both match the recorded values; for any such row, record its quote id and open `/quote/{id}/details` to show whose quote it is before calling it a FAIL. |
| F-3 | Major | AP2494_TestCases_006-010.md — AP2494_008 steps 1–2 and AP2494_010 steps 1–2 (also AP2494_006 step 1, Execution Context "Test data") | Both cases take quote 6276 / contract `AVP000160` from the `contract-setup` register, which states "No test case may satisfy a data prerequisite by pointing here", with no fallback if 6276 has changed, and both write to it (AP2494_008 generates a roadside contract, AP2494_010 saves a sales contract). The register assigns 6276 to AP-2437 cases (AP2437_001–005, 006, 011, 012), so these writes change data another ticket's tests read. AP2494_006 has a fallback but still names 6276 as its first choice. | In AP2494_006, AP2494_008 and AP2494_010 step 1, select the quote from the domain-mapped list `/creditor-insurance-contracts` (newest row whose quote is not 6276, quote id from the Download link `/quote/{quoteId}/chubb/insurance/contract-pdf`) and record its id and contract number; have AP2494_008 and AP2494_010 reuse the quote AP2494_006 recorded; remove 6276 / `AVP000160` as fixed values from the Test Data tables and the Execution Context. |
| F-4 | Minor | AP2494_TestCases_011-015.md — AP2494_013 step 3 | "Every listed quote has `phyrine` (any case) in its name or another searched field" cannot be read from the list, which shows no quote name column (quote-creation.md, 2026-10-12). | State how to check it: for each listed row other than quote {id}, open `/quote/{id}/details` and record the field that holds the term. |
| F-5 | Minor | AP2494_TestCases_001-005.md — Execution Context "Entry route" | It says rows "are not clickable under automation"; the `contract-setup` source records that note as out of date (corrected 2026-09-03). No result changes, because every case opens a quote by URL. | None required; drop the stale clause on the next edit. |

## R2 — Test cases — round 2 — 2026-11-01T02:00:00Z
Independent review of the rework (separate reviewer; earlier verdicts were not reused).
Reviewed: qa-artifacts/.pipeline/AP-2494.md, qa-artifacts/7-reviews/AP-2494_review.md (round-1 independent findings), qa-artifacts/3-test-cases/AP2494_TestCases_001-005.md, AP2494_TestCases_006-010.md, AP2494_TestCases_011-015.md, AP2494_TestCases_016-019.md, qa-artifacts/qa-config/knowledge.md, qa-artifacts/base-test/06-chubb-contract-setup.md, qa-artifacts/qa-docs/chubb-insurance.md, qa-artifacts/qa-docs/quote-creation.md
Verdict: **REWORK** · Gate B: promotion already applied (Pass 1 #1–#3 corrected, Pass 2 #1 promoted as AP2494_019) — rework s3 for AP2494_006 (and the fallbacks in AP2494_008 and AP2494_010 that reuse its steps), then proceed to s4 — rule B1
Findings: 0 blocker · 1 major · 0 minor

All five round-1 findings are fixed on disk. AP2494_018 step 4 now judges only "no error
page" and records clearing, tab and page 2 for Q-009/Q-011 (F-1). AP2494_019 picks another
dealership's row off VIN `1FAHP35NX8W239204` with no shared client-and-VIN pair, records its
contract number, and step 5 judges a leak on that contract number or a refused details page,
so a dealer-1380 quote on a shared VIN is no longer misread (F-2). No case reads or writes
quote 6276 or `AVP000160` any more: AP2494_006 creates its own creditor contract in its
`[Pre-Condition]` steps, which is exactly what the `contract-setup` registry row requires,
and AP2494_008 and AP2494_010 reuse that quote with a fallback (F-3). AP2494_013 step 3 now
checks each other row on `/quote/{id}/details` (F-4), and the stale "not clickable" clause is
gone (F-5). One problem remains in the new AP2494_006 flow: it depends on two links that the
newer `domain` mapping says are not shown, so the case can be marked BLOCKED for a reason that
is not real, and AP2494_008 and AP2494_010 would be blocked with it.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Major | AP2494_TestCases_006-010.md — AP2494_006 steps 2–3 (also reached through the AP2494_008 step 1 and AP2494_010 step 1 fallbacks) | Step 2 expects "**Add creditors insurance** is now shown" and step 3 says to click **Add creditors insurance** and then **Generate Contract** in the Creditors insurance panel. Those links come from `contract-setup` (verified 2026-09-04); the newer `domain` mapping (chubb-insurance.md §5, mapped 2026-10-03) says the insurance screen has "no visible link when the Creditors insurance row has nothing yet — navigate by URL" and that the "Generate Contract" link "was not found on this page … reach it directly". An executor following the steps can fail a precondition on a missing link and record AP2494_006 — and with it AP2494_008 and possibly AP2494_010 — BLOCKED for no real reason. Step 3 also says only "if either step shows an error", while chubb-insurance.md §5 warns that the Create Contract failure is an `alert`-role banner starting "HTTP/2 400" that a search for "error" misses. | In step 2, judge only the "Financing saved" flash and the Financing panel; record whether **Add creditors insurance** is shown, without expecting it. In step 3, open `/quote/{id}/insurance` (by the link if shown, else by URL), and after the "Chubb insurance quote saved successfully" flash open `/quote/{id}/insurance/create-contract` (by the **Generate Contract** link if shown, else by URL) → **Create Contract**; state that a failure is detected by an `alert`-role banner or the text "HTTP" and that its full text is recorded with the BLOCKED result. |

## R2 — Test cases — round 3 — 2026-11-01T01:45:39Z
Independent review of the round-2 rework, final round (separate reviewer; earlier verdicts were not reused — all 19 cases were judged again).
Reviewed: qa-artifacts/.pipeline/AP-2494.md, qa-artifacts/7-reviews/AP-2494_review.md, requirements/AP-2494-quotes-list-replace-produits-with-contracts.md, qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md, qa-artifacts/3-test-cases/AP2494_TestCases_001-005.md, AP2494_TestCases_006-010.md, AP2494_TestCases_011-015.md, AP2494_TestCases_016-019.md, AP2494_ReviewFindings_2026-11-01.md, qa-artifacts/qa-config/knowledge.md, qa-artifacts/qa-docs/chubb-insurance.md (§5), qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/base-test/test-centralized.md, qa-artifacts/base-test/06-chubb-contract-setup.md, qa-artifacts/base-test/navigation-map.md, .claude/skills/stlc-ticket-pipeline/routing.md (Gate B)
Verdict: **APPROVE** · Gate B: promotion already applied (Pass 1 #1–#3 corrected, Pass 2 #1 promoted as AP2494_019; promotion happens at most once per run) — proceed to s4 — rule B1
Findings: 0 blocker · 0 major · 3 minor

The round-2 finding is fixed on disk. AP2494_006 step 2 now judges only the "Financing
saved" flash and the Financing panel and merely records whether **Add creditors insurance**
is shown; step 3 opens `/quote/{id}/insurance` and `/quote/{id}/insurance/create-contract`
by link if shown, otherwise by URL (both routes confirmed in chubb-insurance.md §5 and
quote-creation.md), and detects a failure by an `alert`-role banner or the text "HTTP"
with the full banner text recorded. The AP2494_008 and AP2494_010 step-1 fallbacks point
at the reworked steps and say a missing link is not a reason to block, and Known blocker 3
matches. Re-checking all 19 cases: every AC 1–9 has a case and every case cites an existing
REQ, files hold 5/5/5/4 cases with at most 5 steps, IDs AP2494_001–019 have no gaps, no
question is Blocking, every Judgement point (Q-001–Q-012, Q-014) is record-only except where
a case judges only an objective fault, no case reads or writes another ticket's quote, and
every route used is in the `domain` / `navigation` sources. The set can be trusted for
execution; the three points below are wording only and change no result.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP2494_TestCases_016-019.md — AP2494_016 step 3 | Step 3 expects quote {id} "listed in the results" and "every listed row's vehicle" on the full-VIN search, but unlike step 2 it does not say to page through; vehicle 915 carries many quotes and ordering under a search is Q-011, so an executor reading only page 1 could misjudge it. | On the next edit, add "page through the results as in step 2" to step 3 and record the page on which quote {id} appears. |
| F-2 | Minor | AP2494_TestCases_006-010.md — AP2494_009 step 2 | The admin row is found by "the same client and vehicle" only; the admin list has a Dealer column and test VINs are shared across dealerships on staging. Dealer 1380's three Permaplate rows have distinct client names today (e.g. "Perma Testclient", "Perma Retest0913"), so the pairing is unambiguous now. | On the next edit, also require Dealer = "Offical VinhLe870@gmail.com" in step 2 and record BLOCKED if more than one admin row matches. |
| F-3 | Minor | AP2494_TestCases_006-010.md — Execution Context, Known blocker 3 | It says the Create Contract failure banner "contains neither 'error' nor 'success'", but the quoted banner contains `"success":false`. Detection is by `alert` role or "HTTP", so no result changes. | On the next edit, say the banner contains no "error" and no success flash text, rather than no "success". |

## R3 — Execution results — round 1 — 2026-11-01T21:01:29Z
Reviewed: qa-artifacts/.pipeline/AP-2494.md, requirements/AP-2494-quotes-list-replace-produits-with-contracts.md, qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md (Open Questions), qa-artifacts/3-test-cases/AP2494_TestCases_006-010.md, qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-02.md, 10 screenshots under qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/, qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/base-test/06-chubb-contract-setup.md, qa-artifacts/base-test/test-centralized.md, qa-artifacts/base-test/navigation-map.md, playwright-automation/src/pages/dealerPortal/QuoteDetailPage.ts, Jira AP-2508 and six duplicate searches
Verdict: **REWORK** · Gate C: AP2494_010 file new — rule C4; roadside HTTP 500 (blocks AP2494_005, 008, 012) file new, linked *relates to* AP-2508 — rule C3 → reviewer rule E2
Findings: 1 blocker · 1 major · 4 minor

The log is complete and its counts are right: 19 cases, 14 PASS, 1 FAIL, 4 BLOCKED, 74 % (14 of 19), every screenshot path exists, and every PASS step states an observed value. The AP2494_010 FAIL is a real FAIL on the plain words of AC 4. The sale page has no generate or finalize step, so a saved sale is as "generated" as a sale gets, and no capture sentence or comment says a saved sale is meant to stay off the list. But the run holds no image of the sale it says exists, and the AP2494_016 screenshot cannot be told apart from the unfiltered list. Re-capture those two pieces of evidence (both read-only on Dev) before the bugs are filed.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Blocker | execution-log_AP-2494_2026-11-02.md — AP2494_016 step 4; screenshot AP2494_016-step4-LowercaseVinSearch_pass.png | The step claims a lower-case VIN search returned 43 rows over 5 pages with quote 6483 first. The image shows only the top of the Active tab: no search keyword, no row count and no pagination. Page 1 of the unfiltered list (6483, 6482, 6481, 6480, 6479, then AP-2493 quotes, all on VIN 1FAHP35NX8W239204) looks exactly the same, so the image does not prove a search was applied (checklist 3.5). | Re-run AP2494_016 step 4 only (read-only search `1fahp35nx8w239204` on v2dev). Save a full-page screenshot that shows the pagination with 5 pages (the unfiltered list has 57), and record the URL `/quotes?quote_search[keyword]=1fahp35nx8w239204` in the Actual Result. |
| F-2 | Major | execution-log_AP-2494_2026-11-02.md — AP2494_010 steps 2 and 4 | The FAIL rests on the sale `AP2494-S-957` existing on quote 6480, and the comment compares it with archived quotes 6040 and 6041. No image shows the sale on `/quote/6480/details`, and none shows the 6040/6041 cells. The only image is the list row, which proves the cell but not that a sale was there to show, so the bug s5 files would carry no proof of its precondition. | Re-run AP2494_010 step 2 as a read-only check (do not save the sale again). Screenshot the Sale section of `/quote/6480/details` showing "#AP2494-S-957", and screenshot the `/quotes/archived` rows of 6040 and 6041 with their Contracts cells. Also record whether 6040 and 6041 carry a finalized warranty, since both list a warranty number next to the sale (see F-5). Add the paths to the log. |
| F-3 | Minor | execution-log — AP2494_005, 007, 008 screenshots | The images of the three BLOCKED cases end in `_fail` (`AP2494_005-step2-RoadsideGenerateContractHttp500_fail.png`, `AP2494_005-step2-RoadsideModalStuckLoading_fail.png`, `AP2494_007-step1-GapContractListEmpty_fail.png`, `AP2494_008-step2-RoadsideGenerateContractHttp500_fail.png`), so a reader scanning the folder counts four failures that are not failures. No result changes. | On the next execution of these cases, name blocked evidence with a `_blocked` suffix. |
| F-4 | Minor | execution-log — AP2494_005, 008, 012 BLOCKED reasons; Gate C | The block is correct under checklist 3.7: HTTP 500 at `/quote/{id}/road-side-protection-create-contract` is a precondition failure before the step under test, tried 3 times on 6479 and once on 6480. But the reason names a fault, not a bug, and the fault is a reproducible product defect, not an outage. AP-2508 (Backlog) covers the same page family but a different behaviour: it says the page has **no** Generate Contract button and "No error message and no HTTP 500 appear". This run reached the contract route from the row's ⋯ menu and by URL and got HTTP 500. That is a partial match (rule C3), so reviewer rule E2 applies. | At s5, file a **new** bug for the HTTP 500 (and the ⋯ modal stuck on "Loading..."), linked *relates to* AP-2508, with one line naming AP-2508 and the difference. Note that both quotes were on vehicle 915, whose page warns "There's already a contract created for the same VIN. Contract #2697, 2698". Name the new bug in the BLOCKED reason of AP2494_005, 008 and 012. Do not comment on AP-2508. |
| F-5 | Minor | qa-artifacts/qa-docs/quote-creation.md — "Sales contract on Dev" bullet (line ~106) | The bullet says "No separate generate/finalize step" without saying where. That is true of the sales page and of the details page of quote 6480, which has no warranty. But the automation page objects (`QuoteDetailPage.btnFinalizeSale`, `WarrantyDetailsPage.lnkFinalizeSale`, `a[href*=finalize]`) show a finalize action on quotes with a warranty, and both quotes whose sale does show in the list (6040, 6041) also carry a warranty contract. Left unscoped, the line could mislead the AP2494_010 bug and later designers. Otherwise the four write-backs (quote-creation.md, 06-chubb-contract-setup.md, test-centralized.md, navigation-map.md) only add dated Dev entries and keep the staging facts. The files are untracked, so this was checked by content, not by diff. | When F-2 is re-run, change the bullet to "no generate/finalize step on the sales page or on the details page of a quote without a warranty (6480)", and add what F-2 finds for 6040/6041. |
| F-6 | Minor | AP2494_019 screenshot | The image shows "No entities found" but not which of the two searches (`Nguyen` or the VIN) it belongs to. It still supports the claim, because the unfiltered list is never empty. | On the next run, include the URL or the search term in the evidence. |

Gate C (own duplicate search, `type = Bug AND statusCategory != Done`, text ~ "roadside contract", "road-side-protection-create-contract", "Generate Contract 500", "sale contract number quote list", "Contracts column", "sales contract"):
- **AP2494_010 → File new (C4).** C1 is not met. The capture's description says the column "lists the quote's finalized contract", but no sentence states that a saved sale stays off the list, and the ticket has 0 comments. Candidates AP-2508, AP-2488, AP-2459, AP-2512, AP-2515 and AP-2461 concern the roadside page, warranty tax labels and Permaplate contracts, PDFs and invoices; none names the `/quotes` Contracts cell or sales contracts. The new bug must ask the author Q-003 directly: "Does a sale contract number appear only once a warranty is finalized or the quote is archived (as on 6040/6041), or as soon as the sale is saved?"
- **Roadside HTTP 500 (blocks 005, 008, 012) → File new, linked *relates to* AP-2508 (C3 → reviewer rule E2)**, see F-4. AP-2459 (HTTP 500 on Permaplate generation with no financing company) is a different screen.

Answers to the caller's points: (1) 010 is a FAIL, not a PARK. The rules route the unanswered "generated vs finalized" question through the bug ticket (routing §3 Gate C: "the bug ticket asks the question for you"), and the AC words are concrete. Its evidence is incomplete (F-2). (2) The 500 is a legitimate BLOCK for this ticket's cases and a product defect to file as a new bug linked to AP-2508, not folded into it (F-4). (3) Minor (F-3). (4) See Gate C above. (5) Add/refresh only, with one wording fix (F-5).

Screenshots inspected: AP2494_010-step4-SalesContractMissingInCell_fail.png — matches (Credito Chubbline-957 row, Contracts "AVP000170" only); AP2494_005-step2-RoadsideGenerateContractHttp500_fail.png — matches (French "Erreur … difficultés techniques" page; URL not in frame); AP2494_008-step2-RoadsideGenerateContractHttp500_fail.png — matches (same page); AP2494_001-step3-ActiveTabContractsHeader_pass.png — matches (Vehicle · Client · Contracts · Date Created); AP2494_004-step4-WarrantyContractInCell_pass.png — matches (Marie Tremblay row outlined, "26df1-844"); AP2494_006-step5-CreditorContractInCell_pass.png — matches ("AVP000170"); AP2494_009-step4-PermaplateNumberInCell_pass.png — matches ("PNA-0000000019"); AP2494_011-step3-BlankContractsCell_pass.png — matches (Vide Contrat-958, empty cell); AP2494_016-step4-LowercaseVinSearch_pass.png — does not match (F-1); AP2494_019-step5-OtherDealerVinNoResult_pass.png — matches, search term not shown (F-6). Not inspected because of the 10-image cap: AP2494_014 (High PASS), the Medium and Low PASS images, and AP2494_007.

Browser re-check: not done. v2dev opened and redirected to `/login`, and reading the Dev credential was denied, so this review was judged from disk. The tab was closed and no data was changed.

## R3 — Execution results — round 2 — 2026-11-01T21:10:47Z
Reviewed: qa-artifacts/7-reviews/AP-2494_review.md (R3 round 1), qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-02.md (Execution Summary, AP2494_010, AP2494_016, "Evidence re-capture — R3 round 1"), 9 of the 10 new screenshots under qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/
Verdict: **APPROVE** · Gate C: AP2494_010 file new — rule C4; roadside HTTP 500 (blocks AP2494_005, 008, 012) file new, linked *relates to* AP-2508 — rule C3 → reviewer rule E2
Findings: 0 blocker · 0 major · 1 minor

This round judged only the evidence re-captured for round-1 F-1 and F-2. Both are closed: the AP2494_016 images now prove a lower-case VIN search was applied (4 numbered pages plus Last on page 1, a 3-row page 5 with no Next, and the term `1fahp35nx8w239204` in the dialog), and the AP2494_010 images prove the sale `#AP2494-S-957` exists on quote 6480 while its Contracts cell holds only "AVP000170". All 10 new paths exist on disk, the re-capture was read-only, and the counts are unchanged (19 cases: 14 PASS, 1 FAIL, 4 BLOCKED, 74 %). The results can be trusted and handed to s5.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | execution-log — AP2494_010 step 4 re-capture; screenshots AP2494_010-step4-Warranty671PendingApprovalRow_fail.png and AP2494_010-step4-Warranty663CancelledRow_fail.png | The log says APOP01-671 is in "Pending approval" and APOP01-663 is "Cancelled … Warranty created in error", but both images are row crops: they show the client, contract number, invoice and credit memo, not the tab name, the status or the cancel reason. The statuses only add context to the bug and do not decide the FAIL, so nothing is blocked. | When s5 files the AP2494_010 bug, either quote these statuses as "seen in the log" or attach a frame that includes the `/warranty` tab heading (Pending approval / Cancelled). Round-1 F-5 (scope the "no generate/finalize step" bullet in quote-creation.md) still stands and now has its input: 6040 and 6041 both carry a generated warranty, 6480 has none. |

Gate C (confirmed from round 1; the new evidence changes neither decision):
- **AP2494_010 → File new (C4).** The precondition is now proven, and the archived rows show the list does display sale numbers on some quotes (6041 "APOP01-663 · ContractNumber_12345", 6040 "APOP01-671 · 11111"), both of which carry a generated warranty and are archived, while active 6480 (no warranty) does not. No capture sentence or ticket comment settles whether that is intended, so the bug carries Q-003 to the author: "Does a sale contract number appear only once a warranty exists or the quote is archived (as on 6040/6041), or as soon as the sale is saved?"
- **Roadside HTTP 500 → File new, linked *relates to* AP-2508 (C3 → reviewer rule E2)**, name the new bug in the BLOCKED reasons of AP2494_005, 008 and 012 (round-1 F-4).

Screenshots inspected: AP2494_016-step4-LowercaseVinSearchPage1of5FullPage_pass.png — matches (10 rows on VIN 1FAHP35NX8W239204, first row Ysolde Brakwater-960 = quote 6483, pagination 1 2 3 4 Next Last); AP2494_016-step4-LowercaseVinSearchPage5of5FullPage_pass.png — matches (3 rows, all on the same VIN, page 5 active, no Next); AP2494_016-step4-LowercaseVinSearchTermInDialog_pass.png — matches (dialog box holds `1fahp35nx8w239204`); AP2494_010-step2-Quote6480SaleSectionAP2494-S-957_fail.png — matches (#6480 Sale "#AP2494-S-957 · Sales rep: QA Agent · Edit sale"; Extended warranty "- None Selected -"; Creditors insurance AVP000170); AP2494_010-step4-Archived6040And6041ContractsCells_fail.png — matches (Archived tab: "APOP01-663 / ContractNumber_12345" and "APOP01-671 / 11111"); AP2494_010-step4-Quote6040DetailsSaleAndWarranty_fail.png — matches (Sale "#11111", Extended warranty APOP01-671); AP2494_010-step4-Quote6041DetailsSaleAndWarranty_fail.png — matches (Sale "#ContractNumber_12345", Extended warranty APOP01-663); AP2494_010-step4-Warranty671PendingApprovalRow_fail.png and AP2494_010-step4-Warranty663CancelledRow_fail.png — match the contract, invoice and credit-memo details, but do not show the status (F-1). Not opened: AP2494_010-step4-Warranty671ContractOf6040_fail.png (context only).

Browser re-check: not done, by the caller's instruction. Judged from disk.

## R4 — Outcome plan — round 1 — 2026-11-01T21:18:20Z
Reviewed: qa-artifacts/.pipeline/AP-2494.md, qa-artifacts/qa-config/tools.md (QA outcome rules), qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md (Open Questions), qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-02.md (Result Overview, Blocked table, "Bugs filed at s5"), qa-artifacts/5-testing-report/AP-2494_bug-report.md, qa-artifacts/5-testing-report/AP-2494_test-report.md, qa-artifacts/4-execution-results/comment_AP-2494_2026-11-02.md (planned story comment), Jira AP-2494, AP-2517, AP-2518 (read back)
Verdict: **APPROVE** · Gate D: post the story result comment on AP-2494; do not move it (stays QC, assignee unchanged); no bug-ticket action — rule D (§3.1, §3.2)
Findings: 0 blocker · 0 major · 0 minor

Reviewed inline, inside the AP-2494 worker, under the fresh-eyes rule (every figure re-read from disk; the Result Overview was re-parsed by script and compared with the planned comment table: 19 rows, identical TC IDs, priorities and statuses). The plan follows the rules: the pass rate is under the threshold and a stopping bug is open, so the story must not move, and neither new bug is in a QA status, so neither gets a re-test action. It can be applied as planned.

| # | Check | Result |
|---|---|---|
| 4.1 | Pass rate recomputed | 14 PASS ÷ (19 − 0 SKIPPED) = 73.7 % → 74 %; equals the test report, bug report and comment |
| 4.2 | Every FAIL has a bug | AP2494_010 (the only FAIL) → AP-2517 (filed, Relates → AP-2494, Ken Nguyen) |
| 4.3 | Stopping bugs | AP-2518 is stopping on both counts: it made AP2494_005, _008 and _012 BLOCKED, and it is High. AP-2517 is not: Medium, and it fails AP2494_010 at step 4 of 4 (the last step), blocking no other case |
| 4.4 | Status move vs the three checks | Pass rate 74 % < 90 % ✗; stopping bug AP-2518 open ✗; Blocking questions open: 0 ✓ → no move to Ready for release, no assignee change. Comment's last line names both failed checks |
| 4.5 | Comment lists every case | 19 of 19 rows with status and bug; AP2494_007's reason "test data not on dev: no GAP contract" stated; 15 open questions listed with Dev behaviour; "Tested on: Dev (v2dev)" present |
| 4.6 | Re-assign target not in `not_developers` | Not applicable — no bug in `{KEY}_bug-report.md` is in the QA status (AP-2517 and AP-2518 are Backlog), so no re-assignment is planned |

## R5 — Automation specs — round 1 — 2026-11-01T21:40:26Z
Reviewed: qa-artifacts/6-automation/AP-2494_automation-report.md, playwright-automation/src/tests/dealer/quoteListContractsSearch_AP2494.spec.ts, playwright-automation/src/flows/QuoteListFlow.ts, playwright-automation/src/pages/dealerPortal/QuoteListPage.ts, qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-02.md, qa-artifacts/3-test-cases/AP2494_TestCases_*.md
Verdict: **APPROVE** · Gate —: specs accepted — rule R5
Findings: 0 blocker · 0 major · 2 minor

Reviewed inline inside the AP-2494 worker under the fresh-eyes rule, after the spec's inline assertions were moved into QuoteListFlow (5.5). The 14 tests map one-to-one to the 14 manual PASS cases, all three files are new (no existing method changed, 5.6), the spec is read-only and generates no contract, and it passed twice in a row on Dev. It can be trusted as a regression check for the Contracts column and the search, on Dev only.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | spec — AP2494_009 and AP2494_019 | The admin-portal steps (009 step 2 cross-check of PNA-0000000019; 019 step 1 lookup of PNA-0000000016) are not repeated; the numbers recorded by the manual run are used as constants. | Accept; if the admin numbers change on Dev, update `LEFT_ON_DEV` from `/admin/permaplate-contracts`. |
| F-2 | Minor | spec — `LEFT_ON_DEV` | The tests depend on Dev quotes left by the manual runs (6245, 6454, 6460, 6480–6483). Checklist 5.7 (unique data per run) does not apply because nothing is created, but archiving or editing those quotes breaks the tests with a clear message. | None now; note it for Dev clean-ups. |

Run: `npm run lint` — pass; `npx playwright test --project=chromium --grep @AP-2494 --repeat-each=2` — 28 passed, 0 failed, 0 fixme, no flaky tests (4.4 min).
Checks: 5.2 every title starts with a PASS TC ID, describe carries `@AP-2494` · 5.4 no `waitForTimeout`, no `test.only`, credentials via `DealerFlow.loginToDealerPortal()` → `getCredentials` · 5.5 page object has no `expect`/`test.step`; spec calls flow methods only · 5.8 no fixme · 5.9 every new locator has a count recorded.
Traceability:
| TC ID | Step | Expected result | Assertion |
|---|---|---|---|
| AP2494_001 | 3 | Headers Vehicle · Client · Contracts · Date Created, no "Produits" | QuoteListFlow.verifyHeaders() — expect(headers).toEqual(EN) / not.toContain('Produits') |
| AP2494_002 | 3 | Same headers on Archived | verifyTabSelected('Archived') — toHaveClass(/active/); verifyHeaders() |
| AP2494_003 | 3, 5 | French "Contrats", no "Produits"; English restored | verifyHeaders(FR) on both tabs; switchLanguage('en') — heading toHaveText('Quotes'); verifyHeaders(EN) |
| AP2494_004 | 4 | Cell shows "26df1-844", no null/undefined | verifyContractsCell() — li toHaveText(['26df1-844']); verifyCellClean() |
| AP2494_006 | 5 | Cell identifies AVP000170 | verifyContractsCellContains() — expect(entries).toContain('AVP000170') |
| AP2494_009 | 4 | Cell shows PNA-0000000019 exactly | verifyContractsCell() — li toHaveText(['PNA-0000000019']) |
| AP2494_011 | 3 | Blank cell, no placeholder | verifyContractsCellBlank() — li toHaveCount(0); text toBe('') |
| AP2494_013 | 3 | Quote 6482 listed; every row contains "phyrine" | verifyQuoteListed() — row toHaveCount(1); verifyEveryRowContains() |
| AP2494_014 | 5 | 6483 listed for the full name; every row's client matches | verifyQuoteListed(); verifyEveryRowContains('Ysolde Brakwater-960') |
| AP2494_015 | 4 | Every search lists 6483 with no error | search() — no error text; verifyQuoteListed('6483') |
| AP2494_016 | 4 | Every row on vehicle 915; lower-case search returns the list | verifyEveryRowOnEveryPageContains('VIN: 1FAHP35NX8W239204'); verifyFewerPagesThan() |
| AP2494_017 | 4 | Clearing restores the full list, no error | verifyFullListBack(unfilteredPages) — rows toHaveCount(10), same last page |
| AP2494_018 | 4 | No error; clearing, tab and page 2 behave as recorded | verifyFullListBack(); clickTab('Active') toHaveURL; verifyPage2DiffersFromPage1() |
| AP2494_019 | 5 | No row is the other dealership's contract | verifyNoRowMentions('PNA-0000000016'); verifyNoEntities() |

## R1 — Requirements analysis — round 1 — 2026-11-15T10:00:50Z
Reviewed: qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md (incl. "Knowledge Lookup Log — 2026-11-15"), requirements/AP-2494-quotes-list-replace-produits-with-contracts.md (incl. "Ticket changes since capture — 2026-11-15"), qa-artifacts/.pipeline/AP-2494.md, .claude/skills/stlc-requirements-analyst/SKILL.md Steps 3b–3c; Jira read back with `--raw` (description, customfield_10150, comments): AP-2494, AP-2493, AP-2477, AP-2535, AP-2543, AP-2536, AP-2537, AP-2443; own Story/Task searches ("cancelled contract list", "cancelled warranty quote", "cancelled contract quotes", "dealer own quotes", "other dealer quotes", "quotes list dealership", "Contracts column", "quote list contracts", "quote search keyword", "search quotes VIN"); AP-2503–AP-2506 and AP-2431 scanned for any `/quotes` list sentence (none)
Verdict: **APPROVE** · Gate A: continue, no questions posted — rule A3
Findings: 0 blocker · 0 major · 1 minor

The 2026-11-15 knowledge-lookup re-run of the AP-2494 analysis was re-checked against Jira. Every quoted answer and every "no Story/Task defines it" claim held. AP-2494's description and its nine acceptance criteria are unchanged, and its only two comments are by the QA account. The analysis can be trusted for Gate A: no question is Blocking + Open, so rule A3 applies and nothing is posted. The AP2494_010 FAIL (AP-2517) stands, because AC 4 itself says the column "shows those contract numbers" for sale contracts.

Checks done:
- 1.1: all nine ACs map to a REQ: AC 1 → REQ-001, AC 2–6 → REQ-002, AC 7 → REQ-003, AC 8 → REQ-004, AC 9 → REQ-005. 1.2: no invented scope. 1.3: all 15 questions have an Impact and a Status. 1.4: every REQ has an AC.
- 1.5, Q-003: the quote is word for word in AP-2493's description: "A product can only be cancelled while it is not finalized — that is, while it has no generated contract." AP-2493's own AC repeats it ("a non-finalized product … that has no generated contract"). AP-2493 only defines a term and redesigns nothing on `/quotes`, so its QC status does not limit it. The plural answer quotes AC 3 and AC 4, which is the ticket's own text, and AC 4 states the sale result. Valid.
- 1.5, Q-010: the AP-2477 description quote is word for word. The AC field (customfield_10150, read with `--raw`) contains "Only these five fields are shown, in this order: Quote name — at the top of the form, above the VIN field". The Answer joins this onto one line, but the text is the same. AP-2477 overrides nothing in AP-2494. Valid.
- 1.6, Accepted set: the observed values for Q-001, 002, 004, 005, 007, 008, 009, 011, 012, 013 and 014 are cited from the 2026-11-02 Dev log, and every row names its queries. The set-aside hits are correctly out of scope. AP-2535 and AP-2543 (and also AP-2536 and AP-2537) say only "WHEN the dealer is on the quote's detail page THEN it shows that the contract is cancelled", which is the details page and not `/quotes`. AP-2443's owner and non-owner visibility rule is for the Permaplate contracts datagrid under the "Contracts" menu, not for the quote list. The orchestrator says AP-2435 and AP-2433 are about the admin warranty-search API; I did not re-read them, and neither one shows up in any `/quotes`-specific search.
- Spot-checks (item 5), Q-008 and Q-014, with my own searches plus each hit's AC field read with `--raw`: no Story or Task defines either point for `/quotes`, so Accepted is confirmed. Extra searches for Q-001 and Q-012 ("Contracts column", "quote list contracts", "quote search keyword", "search quotes VIN") found AP-2448 and AP-2500 as well as the logged hits. Their summaries are about other pages (admin Permaplate contracts, the creditor-insurance quote table). AP-2503–AP-2506 and AP-2431 contain no `/quotes` sentence. The two search queries return only AP-2494.
- Q-006 (Judgement, Open): this ruling is correct. The ticket names the old header in French ("Produits") and the new one in English ("Contracts"), so "Contrats" on the French screen fits two readings: a literal header, or a translated one. The build's "Contrats" must not decide between them. Judgement is the right Impact under the Step 3b test, because the main AC 1 result ("Produits" gone, "Contracts" in its place) can be written and is judged on the English interface. Only the French label is a display edge, so it stays record-only (AP2494_003).
- No credential value appears in the analysis, the capture or the run state (compared without printing). No knowledge write-back was made in this re-run. Nothing was posted to Jira.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP-2494_requirements-analysis.md — Open Questions, Q-015 | Q-015 is classed Info, but under a literal Step 3b test 3 the answer can change a test. A second reading of AC 9, "a quote whose stored VIN is partial", is possible now that AP-2477 makes VIN optional. That reading needs its own case, which AP2494_016 (a substring of a full VIN) does not cover. No gate or result changes: the run state already keeps Q-015 record-only, and Gate A is A3 either way. | At the next s1/s3 pass, reclassify Q-015 as Judgement (still Open, for the author). Add a record-only check that a quote saved with a partial VIN is found by that value. |

harness_defect: stlc-requirements-analyst — Step 3b (SKILL.md:73-77) says an Open question whose ticket text "reads two ways" takes the Impact the Step 3b test gives it, while Step 3c (SKILL.md:101-103) says "a contradiction stays a `Blocking` + `Open` question". The two rules disagree for a two-way reading that affects only an edge or display result (here Q-006 and Q-015). This review followed Step 3b.

## R2 — Test-case design — round 1 — 2026-11-19T04:09:28Z
Reviewed: qa-artifacts/.pipeline/AP-2494.md, qa-artifacts/.pipeline/_batch-2026-11-19.md, requirements/AP-2494-quotes-list-replace-produits-with-contracts.md, qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2494_test-plan.md (v2.0), qa-artifacts/3-test-cases/AP2494_TestCases_001-005.md, AP2494_TestCases_006-010.md, AP2494_TestCases_011-015.md, AP2494_TestCases_016-019.md, AP2494_ReviewFindings_2026-11-19.md, qa-artifacts/base-test/test-centralized.md (diff), qa-artifacts/qa-docs/quote-creation.md (Dev sections 2026-11-02 to 2026-11-15), requirements/AP-2518-roadside-generate-contract-page-http-500.md, qa-artifacts/3-test-cases/AP2518_TestCases_001-005.md (route comparison only)
Verdict: **REWORK** · Gate B: execute the current cases after the rework, no promotion — rule B3
Findings: 0 blocker · 1 major · 4 minor

The 19 refreshed cases cover all nine acceptance criteria. They handle every question by its 2026-11-15 status: Q-003 and Q-010 are asserted, the ten Accepted questions a case touches are record-and-accept steps, and Q-006 is record-only. The AP-2517 link in AP2494_010, the reuse of the AP2494_004 quote by AP2494_012, and the test-data write-back (one line added, nothing removed) are correct. One change is needed before Wave 2. Six cases make their contracts first through the check-out wizard, which the domain notes have not confirmed. The product row's ⋯ menu, which the notes do confirm, is used only when the header has no **Generate Contract** link, and the notes say the header always has one. Contract cases could therefore end BLOCKED when they did not need to, and AP2494_005/008 would not go through AP-2518's own page.

Producer claims checked: Q-008 left uncovered is acceptable. The only gap cites the test plan, not an acceptance criterion, and no Pass 2 proposal is High, so rule B3 applies and no case is promoted (Pass 2 #2 stays in the backlog). "Check-out failure = BLOCKED, not FAIL" is sound in principle. AP-2494's criteria judge the quote-list cell and the search, not contract generation. The check-out Stories (AP-2550/2551/2562/2567) are tested by their own runs in this batch, so a check-out fault is not hidden. But BLOCKED is only honest after the confirmed route has also been tried (F-1). Credential check: no `.env` secret value appears in the plan, the cases, the review findings, the run state or test-centralized.md (compared without printing).

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Major | AP2494_TestCases_001-005.md — AP2494_004 step 3, AP2494_005 step 3; AP2494_TestCases_006-010.md — AP2494_006 step 4, AP2494_007 step 4, AP2494_008 step 3, AP2494_009 step 3; Execution Context "Contract generation (Dev)" in both files | Each case first generates its contract through the header **Generate Contract** → `/quote/{id}/checkout`. The steps assume a wizard (Vehicle → Client → Products → Summary → **Generate Contract**) that comes only from the Jira AC of AP-2567, which is still in QC. The domain notes (quote-creation.md lines 489-494 and 949, Dev 2026-11-15) show the check-out page with only Vehicle and Client cards, no product card and no generate submit. The cases fall back to the confirmed per-product route (row ⋯ → Generate Contract / its direct URL) only "if the header has no Generate Contract", but the notes show the header always has that link. So when the check-out page offers no product or submit, or fails, the executor records BLOCKED without trying the route that worked on Dev (warranty 26df1-851 and Permaplate PNA-0000000028 on 2026-11-15, roadside 2782 on 2026-11-07). For AP2494_005 and AP2494_008 this also means the step never opens `/quote/{id}/road-side-protection-create-contract`. Their claim to "follow AP-2518's own path" then does not hold, and a check-out fault would wrongly be recorded as "BLOCKED by AP-2518". | Make the domain-confirmed per-product route the primary route in all six cases: the product row's **⋯ → Generate Contract**, with its direct URL as the fallback when the menu link is hidden. Use the check-out page only as an optional route to record, or as a second try. Record BLOCKED only when the confirmed route fails, and name the failing page and URL. Name AP-2518 only for an HTTP 500, the technical-error page or a stuck "Loading..." on `/quote/{id}/road-side-protection-create-contract`. A fault seen only on `/quote/{id}/checkout` is recorded and attributed to the check-out Story (AP-2551/AP-2567), not to AP-2518. Update both Execution Context rows to match. |
| F-2 | Minor | AP-2494_test-plan.md — §1 objective 5 | The objective lists Q-008 among the Accepted questions "checked with a record-and-accept step", but no case checks it. The review findings record this as Pass 1 #1 (test plan only) and Pass 2 #2 (Medium, not promoted). | Remove Q-008 from objective 5, or add "Q-008 has no case this cycle (review 2026-11-19 Pass 2 #2, not promoted — Gate B rule B3)". |
| F-3 | Minor | AP2494_TestCases_011-015.md — AP2494_013 step 3 | The expected result says quote 6482 "is expected among" the results. No knowledge source confirms 6482 is still on Dev, and four other quotes from the same 2026-11-02 run (6454, 6460, 6480, 6481) have since gone. A missing 6482 could be read as a FAIL. | Make it record-only: "record whether quote 6482 is listed; its absence is not judged". |
| F-4 | Minor | AP2494_TestCases_016-019.md — AP2494_018 step 1 and Test Data | The case takes its archived quote from the first (newest) row of the Archived tab, not from a knowledge source or a quote the case created. The case only reads it, so no result changes. | Use archived quote 6040 or 6041 (named in the test-data source) first. If neither is there, archive the case's own quote with the quote page's **Archive** header action (`/quote/{id}/cancel`, quote-creation.md, Dev 2026-11-02), for example the AP2494_011 quote. Use the first Archived row only as the last fallback, and record its id. |
| F-5 | Minor | AP2494_TestCases_006-010.md — AP2494_008 step 4 | The expected result includes "the sale number if AP2494_010 already ran". If the cases run out of order, the known open defect AP-2517 would also fail AP2494_008 for a reason outside its AC 3/AC 6 check. | Change it to: "if AP2494_010 already ran, record whether the sale number is listed; it is judged only in AP2494_010 (AP-2517)". |

Write-back check (test-centralized.md): one line was added at line 47 and no existing line was changed or removed. It reserves the `client.stage.2494NNN` series. It marks the 2026-11-02 "no GAP / no roadside contract on Dev" facts as superseded, and the facts it cites exist in quote-creation.md (AVPG000064, contract 2782). It records quotes 6454/6460/6480/6481 as gone. The change is correct and minimal.

## R2 — Test-case design — round 2 — 2026-11-19T04:15:20Z
Independent review of the round-1 (2026-11-19) rework; the round-1 findings were checked first, then all 19 cases again.
Reviewed: qa-artifacts/.pipeline/AP-2494.md, qa-artifacts/2-test-plan/AP-2494_test-plan.md (v2.1), qa-artifacts/3-test-cases/AP2494_TestCases_001-005.md, AP2494_TestCases_006-010.md, AP2494_TestCases_011-015.md, AP2494_TestCases_016-019.md, qa-artifacts/qa-docs/quote-creation.md (lines 228-240, 485-496, 504-523, 788-794, 822-828, 852-863, 943-952), qa-artifacts/base-test/test-centralized.md (6040/6041), /.env (compared without printing)
Verdict: **APPROVE** · Gate B: execute the current cases in Wave 2, no promotion — rule B3
Findings: 0 blocker · 0 major · 3 minor

All five round-1 findings are fixed on disk. F-1: AP2494_004, 005, 006, 007, 008 and 009 now make every contract from the product row's **⋯ → Generate Contract**, with the direct URL as the fallback when the menu link is hidden, and each step says not to use the header check-out link. The five routes (warranty `/warranty/generate-contract`, roadside `/road-side-protection-create-contract`, creditor `/insurance/create-contract`, GAP `/insurance/create-contract/gap`, Permaplate `/permaplate-create-contract`) match quote-creation.md lines 518-520 and 792. The cited lines 232-238, 489-494, 855-861, 949 and AVPG000064 at line 825 say what the Execution Context claims. BLOCKED is limited to the row's own contract page, with page, URL and status recorded. AP-2518 is named only in AP2494_005 and 008 step 3, and only for an HTTP 500, the technical-error page or a stuck "Loading..." on `/quote/{id}/road-side-protection-create-contract`. A check-out-only fault is recorded against AP-2551/AP-2567 and blocks no case. F-2: plan §1 objective 5 now says Q-008 has no case this cycle. F-3: AP2494_013 step 3 records whether 6482 is listed and does not judge its absence. F-4: AP2494_018 takes 6040, else 6041, else archives the AP2494_011 quote through the header **Archive** (`/quote/{id}/cancel`, quote-creation.md line 508), with the first Archived row only as the last fallback. F-5: AP2494_008 step 4 only records the sale number and leaves the judgement to AP2494_010 (AP-2517).

The changes outside the listed scope are correct. Plan v2.1 changes §scope (line 50), the suspension criterion (line 136) and the check-out risk (line 218) so that they say exactly what the cases now do. Without those changes the plan would still describe generation through the check-out page. Every other change found is a Revisions row (001-005 line 21; 006-010 lines 27-28; 011-015 line 19; 016-019 line 26; plan line 17) or the Execution Context rewrite that F-1 asked for. The full re-check holds: all of AC 1-9 are covered, IDs AP2494_001-019 have no gaps, the files hold 5/5/5/4 cases with at most 5 steps each, Q-006 stays record-only, the Accepted questions are record-and-accept, every route is in the `domain` source, no case uses quote 6276 or another ticket's data, and no credential value appears in the plan, the cases or the run state. The cases are ready for Wave 2 execution.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | AP2494_TestCases_016-019.md — Known blockers row 2 | The row says to record BLOCKED "if the Archived tab is empty". AP2494_018 step 1 now first archives the AP2494_011 quote, so an executor who reads only the table could block too early. Step 1 is the more specific instruction and decides. | On the next edit, change the status to "BLOCKED only if neither 6040/6041 is listed nor the AP2494_011 quote can be archived". |
| F-2 | Minor | All four case files — header "Source" line | The header still cites the test plan as "(v2.0)", but the plan is now v2.1. No result changes. | On the next edit, cite v2.1. |
| F-3 | Minor | AP2494_TestCases_006-010.md — Known blocker 1 | The row still says the Chubb banner "contains neither 'error' nor 'success'" (carried over from the 2026-11-01 round-3 F-3). Detection is by the `alert` role or "HTTP", so no result changes. | On the next edit, say it contains no "error" and no success flash text. |

Browser re-check: not done, by the caller's instruction (Wave 1, no browser). Judged from disk.

## R3 — Execution results — round 1 — 2026-11-19T06:35:10Z
Reviewed: qa-artifacts/.pipeline/AP-2494.md, requirements/AP-2494-quotes-list-replace-produits-with-contracts.md (AC 4), qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md, qa-artifacts/3-test-cases/AP2494_TestCases_006-010.md (AP2494_008/010 step 4), every path under qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2494/ marked Nov19 (existence) and both .txt files, git diff of qa-artifacts/qa-docs/quote-creation.md and qa-artifacts/base-test/test-centralized.md, qa-artifacts/5-testing-report/AP-2494_bug-report.md (Gate C lines), Jira AP-2494, AP-2517, AP-2518, AP-2461, AP-2508, AP-2512 and five open-bug duplicate searches
Verdict: **APPROVE** · Gate C: AP2494_010 → comment on existing AP-2517 (do not file new) — rule C2
Findings: 0 blocker · 0 major · 2 minor

All 19 cases are in the log; the recount is 18 PASS, 1 FAIL, 0 BLOCKED, 0 SKIPPED = 18/19 = 94.7%, reported as 95%. Every PASS step quotes an observed value (URL, flash text or cell HTML), every screenshot path exists, the ten images inspected show what the log claims, and no earlier evidence (the 2026-11-02 log and its images) was changed. The one FAIL is against the wording of AC 4 on the last step of AP2494_010 and matches open bug AP-2517 exactly, so it is commented there, not refiled. I also checked read-only on Dev that contracts 2803 and 2804 keep their documents at `autoshieldstorage.blob.core.windows.net/autoshieldcontarinertest/…` (App Numbers RHTWQ-2803 / RHTWQ-2804), that quote 6900 shows "Sale #AP2494-S-2494003", and that its list row still reads only "2804 | AVP000188".

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Minor | execution-log_AP-2494_2026-11-19.md — AP2494_005 step 3, AP2494_008 step 3, Environment Observations | The AutoShield test-container claim (`autoshieldcontarinertest`), which other tickets in this batch rely on for AP-2543 Q-001, is stated only in log text; no screenshot or values file on disk shows it. The reviewer confirmed it on Dev at 06:34Z (three blob URLs on contract 2803, the same container on 2804), so no result changes. | When AP-2543 cites this, cite this review record or capture `/quote/6899/auto-shield-contract/2803` with the document links visible. |
| F-2 | Minor | qa-docs/quote-creation.md — new "AP-2494 s4" section, Roadside add modal bullet | The new bullet says the roadside modal on vehicle 915 has no Make / Model / Year step. The AP-2518 section added the same day says Make / Model start on "Choose" and must be picked before Continue. The write-back only adds (correct), but it leaves two same-day facts that contradict each other without saying which is current. | At the next write-back, add "(supersedes the AP-2518 bullet of the same day, seen later on 2026-11-19)" or mark the AP-2518 bullet superseded. |

Screenshots inspected: AP2494_010-step4-SaleNumberMissing-Nov19_fail.png — matches (row Credito Chubbline-2494003 lists 2804 and AVP000188, no sale number); AP2494_004-step4-WarrantyContractInCell-Nov19_pass.png — matches (26df1-852); AP2494_005-step4-RoadsideContractInCell-Nov19_pass.png — matches (2803); AP2494_006-step5-CreditorContractInCell-Nov19_pass.png — matches (AVP000188); AP2494_008-step4-TwoContractsTwoLines-Nov19_pass.png — matches (2804 / AVP000188 on two lines); AP2494_009-step5-PermaplateContractInCell-Nov19_pass.png — matches (PNA-0000000030); AP2494_011-step3-BlankContractsCell-Nov19_pass.png — matches (empty cell, Vide Contrat-2494006); AP2494_012-step4-NoEntryForUncontractedProduct-Nov19_pass.png — matches (only 26df1-852); AP2494_016-step4-LowerCaseVinSearch-Nov19_pass.png — matches (6905 first, all rows on VIN 1FAHP35NX8W239204; the counts and keyword are in AP2494_016-step4-values-Nov19.txt); AP2494_019-step5-OtherDealerVinNoResult-Nov19_pass.png — matches ("No entities found").

Checklist notes:
- 3.5a: no step re-reads a value the tester typed after a save or reload; the Contracts-cell steps read numbers the system generated, quoted as cell HTML, and the two .txt files cover AP2494_010 and _016. Not applicable.
- 3.7/3.8: no environment failure, no BLOCKED case.
- Stale facts (roadside modal, Permaplate number on the dealer row, Esthetic "- None Selected -", quotes 6454/6460/6480/6481 still active, warranty delivery-date note) are recorded under Environment Observations and changed no case result. The first three and the delivery-date note were added to quote-creation.md; the quote-list fact went to test-centralized.md (the `test-data` source), the right file. Both write-backs only add, and the test-data line marks the 2026-11-02 facts superseded.
- Records left on Dev (quotes 6898–6905, vehicle 1399, contracts 26df1-852, 2803, 2804, AVP000188, AVPG000080, PNA-0000000030, sale AP2494-S-2494003, invoices #958/#959, inboxes 2494001–2494008) agree across the log, the run state and test-centralized.md.
- Credentials: the Dev password and the env-file e-mail addresses appear in none of the reviewed files (checked by value comparison; values not printed).

Gate C evidence (AP2494_010): C1 does not hold — no capture sentence or ticket comment says a saved sale stays off the list, and AC 4 says "Given a quote with generated Permaplate or sale contracts, when its row renders, then the \"Contracts\" column shows those contract numbers." C2 holds — AP-2517 is open (Backlog, Medium) and its summary names the same screen, field and wrong behaviour: "A saved sale contract number does not appear in the Contracts column of the quote list". Searches for open bugs ("Contracts column", "sale contract number", "quote list contracts", "sales contract quote list", "AP2494") returned AP-2517 as the only match on the quote-list Contracts cell.

Note for R4 (routing §3.1), from Jira at 06:3xZ: AP-2494 links only to AP-2517 (Medium, Backlog) and AP-2518 (High, **Done** = `bug_pass_status`). AP-2461 (High, QA), AP-2508 and AP-2512 (High, Backlog) are **not** linked to AP-2494 and are not tracker rows in AP-2494_bug-report.md (only named there as rejected duplicate candidates), so they are not "linked to this run". AP-2517 fails the last step of AP2494_010 and blocks no other case, and is Medium, so it is not a stopping bug. AP-2518 is Done, so it is no longer linked to the run. Result: no stopping bug, 18/19 = 94.7% ≥ 90%, and no Blocking question is Open. The bug report and run-state s5 row still show AP-2518 as Backlog and must be refreshed at s5/s6.

Browser re-check: Dev, read-only, one existing tab (contract pages 2803 and 2804, quote 6900 details, the quote-list search for Chubbline-2494003); no button pressed.

## R4 — Ticket outcome plan — round 1 — 2026-11-19T06:43:41Z
Reviewed: qa-artifacts/.pipeline/AP-2494.md, qa-artifacts/5-testing-report/AP-2494_test-report.md (TR-20261119-001), qa-artifacts/5-testing-report/AP-2494_bug-report.md (BR-20261119-001), qa-artifacts/5-testing-report/comments/comment_AP-2494_2026-11-19.md, qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md, qa-artifacts/3-test-cases/AP2494_TestCases_006-010.md (AP2494_010), qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md (Open Questions), qa-artifacts/qa-config/tools.md (QA outcome rules), .claude/skills/stlc-ticket-pipeline/routing.md §3.1–§3.3 and template.md §4.1, Jira AP-2494 / AP-2517 / AP-2518 (fields, links, changelog, comments — REST, read-only)
Verdict: **APPROVE** · Gate D: post the s7 comment draft unchanged on AP-2494, move AP-2494 QC → Ready for release (`story_pass_status`), assign Ken Nguyen (`story_pass_assign`); no action on AP-2517 or AP-2518 — rule D §3.1 (all three checks hold) / §3.2 (no bug in the QA status)
Findings: 0 blocker · 0 major · 0 minor

The outcome plan can be trusted. My own recount of the execution log gives 18 PASS, 1 FAIL, 0 BLOCKED, 0 SKIPPED, so 18 ÷ (19 − 0) = 94.7 %, at or above the 90 % threshold and equal to the report's figure (the log rounds it to 95 %). No stopping bug is linked to this run and no Blocking question is open, so the story moves; nothing needs to change before the plan is applied.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| — | — | — | No finding. | — |

Checklist notes:
- 4.1 Pass rate: execution log rows AP2494_001–019 — 18 ✅, 1 ❌ (AP2494_010), 0 blocked, 0 skipped → 94.7 %. Matches the test report (94.7 %), the bug report and the comment ("18/19 passed (94.7%, needs 90%)").
- 4.2 The only FAIL, AP2494_010, is linked to the existing bug AP-2517 (Gate C rule C2, R3 round 1). Jira: comment 19602 on AP-2517 by the QA account at 2026-11-19T06:37:29Z, and it is the ticket's only comment — posted once.
- 4.3 Stopping bugs (routing §3.1): "linked to this run" = AP-2517 only (AP-2518 is Done = `bug_pass_status`, so it is excluded). AP-2517 is Medium (not severe), blocked no other case (0 BLOCKED), and failed step 4 of AP2494_010, which is that case's last step (case file 006-010 and the log both have 4 steps) → not stopping. Jira links on AP-2494 are only Relates AP-2517 (Backlog) and Relates AP-2518 (Done); AP-2461, AP-2508 and AP-2512 are **not** linked to AP-2494 and are correctly not counted.
- 4.4 All three checks hold: pass rate 94.7 % ≥ 90 %; no stopping bug; no Blocking question in the analysis (Q-006 Judgement + Open, Q-015 Info + Open; the other 13 Answered or Accepted). Planned move QC → Ready for release and assignee Ken Nguyen (accountId 5ae11c42b076312e0e25c600) follow `story_pass_status` and `story_pass_assign`. Jira now: AP-2494 status QC, assignee Vinh Le - QC — no tracker write has been made for Gate D yet.
- 4.5 Comment follows template §4.1: totals, the one failed case with its bug (AP2494_010 — AP-2517), passed IDs as ranges (001–009, 011–019 — together all 19 cases), bugs with priority and title, "Questions: None" (correct — Q-006 is record-only and Q-015 is Info, so neither changes a result and neither may be listed), next step. 12 lines, no @-mention, no credential.
- 4.6 / §3.2: no bug re-assignment is planned. AP-2517 is Backlog and AP-2518 is Done — neither is in the QA status, so neither gets an action.
- 4.6a: the comment lists no question and no Gate A question was posted this run — not applicable.
- 4.7: no bug was filed in this run — not applicable.
- AP-2517 assignee: the bug report's "assigned to Minh Lưu (filed 2026-11-02 assigned to Ken Nguyen)" is correct. The changelog shows Ken Nguyen → Minh Lưu on 2026-11-07T17:29Z by the QA account (the `bug_new_assign` change), before this run; nothing in this run changed AP-2517's assignee. Its only change today is comment 19602.
- Credentials: the Jira token and the env-file password values appear in none of the ticket's artifacts (test report, bug report, comment draft, run state, execution log and .txt evidence, case files, analysis, review record, AP-2517 comment file) — checked by value comparison, values not printed.
- Knowledge write-backs of this run (quote-creation.md, test-centralized.md) only add lines or mark an older line superseded; nothing was removed.

Gate D plan for the next worker (apply in this order, `apply_mode: automatic`, no question to the user): (1) post qa-artifacts/5-testing-report/comments/comment_AP-2494_2026-11-19.md on AP-2494 as written and read it back; (2) move AP-2494 to "Ready for release" and read the status back; (3) only if the move succeeded, assign AP-2494 to Ken Nguyen and read it back. If the transition is refused, leave the assignee as it is, report the current status, and do not retry another status. No action on AP-2517 or AP-2518.

## R5 — Automation specs — round 1 — 2026-11-19T07:13:09Z
Reviewed: playwright-automation/src/tests/dealer/quoteListContractsSearch_AP2494.spec.ts, playwright-automation/src/flows/QuoteListFlow.ts (full file and `git diff`), the QuoteListPage locators it uses (contractEntries, contractsCell, readRowQuoteIds), qa-artifacts/6-automation/AP-2494_automation-report.md, qa-artifacts/5-testing-report/AP-2494_run-summary.md (Automation section), qa-artifacts/3-test-cases/AP2494_TestCases_001-005.md, AP2494_TestCases_006-010.md, AP2494_TestCases_011-015.md, AP2494_TestCases_016-019.md, qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md, qa-artifacts/.pipeline/AP-2494.md
Verdict: **REWORK** · Gate —: rework at s8 — checklist items 5.3 and 5.5
Findings: 0 blocker · 3 major · 5 minor

This review covers the 2026-11-19 rewrite of the AP-2494 spec (18 tests) and the three new QuoteListFlow methods. I ran lint and the spec twice on Dev myself: all 36 runs passed, and no test was flaky. The spec is read-only. It only opens list pages and submits GET searches. The only shared-state change is AP2494_003's language switch to French, and its `finally` block switches back. The `git diff` of QuoteListFlow.ts only adds lines (44 added, none removed), so every existing method is unchanged. No credential value appears in the spec, the flow, the automation report or the run summary (compared without printing).

The deliberate changes to how cases are checked are acceptable:
- **AP2494_006 and AP2494_008:** a "contains" check is enough. The cases say the cell "lists" the number and holds "one entry per contract checked here", and the sale number is only recorded.
- **AP2494_016:** the case never required quote 6905 to be first. It only requires the quote to be listed and its position recorded.
- **AP2494_018:** dropping the fixed id still checks the search scope.

Three things must change before approval:
- AP2494_003 asserts the French header "Contrats". The case keeps that label record-only because Q-006 is still Open.
- AP2494_015 drops the case's check that every row holds the searched term.
- The spec makes three assertions itself instead of calling a flow.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-1 | Major | quoteListContractsSearch_AP2494.spec.ts:38, :69, :71 — AP2494_003 step 3 | `verifyHeaders(FR_HEADERS)` asserts the exact French headers, including "Contrats", "Véhicule" and "Date de création". AP2494_003 step 3 says the third header is "record-only — any label is accepted here", because Q-006 (Judgement) is still Open. If the author answers Q-006 with "Contracts", this test fails. | On both French tabs, assert only that a header row exists and that no header reads "Produits". Record the French headers you see with `test.info().annotations`, not with `expect`. Keep the English `verifyHeaders(EN_HEADERS)` check after the language is restored. Rename the test so its title no longer says "ShowsContrats". |
| F-2 | Major | quoteListContractsSearch_AP2494.spec.ts:184-187 — AP2494_015 step 4 | Step 4 is a [Verification] step. It expects that "no listed row holds none of the searched term". The spec only checks that quote {id} is listed for each of the four terms, so half of that expected result has no assertion (checklist 5.3). | After each search, assert that every row holds the term: call `verifyEveryRowContains` for `ysolde`, `brakw` and `stage.2494008@yopmail`. For the reversed full name, assert that every row contains both `Ysolde` and `Brakwater-2494008`. Add a flow method if needed. |
| F-3 | Major | quoteListContractsSearch_AP2494.spec.ts:205, :206, :231 — AP2494_016, AP2494_017 | The spec calls `test.expect` itself three times. Checklist 5.5 and the generate-flow skill say flows own every assertion and specs only call flows. | Move each check into a QuoteListFlow method inside a `test.step`, for example `verifyIdsInclude(ids, id)`, `verifySameIdsInSameOrder(ids, firstIds, term)` and `verifyPage1Ids(expected)`. Call those methods from the spec. |
| F-4 | Minor | spec:133-139 — AP2494_011 step 3 | Step 3 also expects the Client cell to read `Vide Contrat-2494NNN` and the Vehicle cell to show the 2008 Ford Focus with VIN `1FAHP35NX8W239204`. Neither is asserted. The search on the unique client email already identifies the row, so no result changes. | Add `verifyEveryRowContains(VIN_915)` after `findQuoteIdBySearch`, or explain why it is left out in the report's Cases table. |
| F-5 | Minor | spec:251, QuoteListFlow.ts:46-47 — AP2494_018 step 4 | The case expects the "Active" tab at `/quotes` with no keyword in the URL. The regex in `clickTab` accepts any query string, so the "no keyword" part is never checked. | Add a new flow method that asserts `quote_search[keyword]` is not in the URL, and call it after the tab click. Do not change `clickTab`. |
| F-6 | Minor | spec:199-209 — AP2494_016 step 2 | Q-011 accepts that "the page links keep the keyword", but `readIdsOnEveryPageContaining` builds each page URL itself and never reads a page link. Also, the `toEqual(firstIds)` check across the three searches can fail if another run adds a quote on vehicle 915 between them. The report says such runs happen. | Read the keyword from one rendered page link, or record this gap in the report. Consider letting the comparison ignore quotes newer than the top id of the first search. |
| F-7 | Minor | QuoteListFlow.ts:236-260 | `readIdsOnEveryPageContaining` repeats the page loop of the existing `verifyEveryRowOnEveryPageContains`. `verifyNewestFirst` is the only new flow method without a `test.step`. | Move the loop into a private helper that both methods call, without changing the existing method's behaviour. Wrap `verifyNewestFirst` in a `test.step`. |
| F-8 | Minor | spec:64-77 — AP2494_003 steps 1 and 4 | The case reads the original language first and restores that language. The spec assumes the original is English and always restores English. This does no harm while every flow opens the list with `_locale=en`. | State this assumption in the report's Cases row, or read the language first and restore what was read. |

Run: `npm run lint` passed. `npx playwright test --project=chromium --grep @AP-2494 --repeat-each=2` (Dev v2dev, 1 worker, 8.6 min): 36 passed, 0 failed, 0 fixme, no flaky tests.
Traceability:
| TC ID | Step | Expected result | Assertion |
|---|---|---|---|
| AP2494_001 | 2–3 | Active tab at /quotes. Headers Vehicle · Client · Contracts · Date Created, no Produits | QuoteListFlow.verifyTabSelected('Active'), verifyHeaders — expect(headers).toEqual / not.toContain('Produits') |
| AP2494_002 | 2–3 | Archived tab at /quotes/archived, same headers | clickTab — toHaveURL; verifyHeaders |
| AP2494_003 | 2 | French tabs Créé / Archivée | verifyTabSelected('Créé'); clickTab('Archivée') |
| AP2494_003 | 3 | No Produits; the French label is record-only | verifyHeaders(FR_HEADERS) — asserts a record-only label (F-1) |
| AP2494_003 | 5 | Back in the original language, no Produits | verifyTabSelected('Active'), verifyHeaders(EN_HEADERS) |
| AP2494_004 | 4 | Exactly the warranty number, as plain text, no link, no null | verifyContractsCell — toHaveText(['26df1-852']) + verifyCellClean |
| AP2494_005 | 4 | Exactly one entry: the roadside id | verifyContractsCell — toHaveText(['2803']) |
| AP2494_006 | 5 | Lists the creditor number, as plain text | verifyContractsCellContains('AVP000188') + verifyCellClean |
| AP2494_007 | 5 | One entry identifying the GAP contract | verifyContractsCell — toHaveText(['AVPG000080']) |
| AP2494_008 | 4 | One entry per contract checked, no blank entry, no link | verifyContractsCellContains('2804') and ('AVP000188') — li entries + verifyCellClean |
| AP2494_009 | 5 | Permaplate number, as one plain-text entry | verifyContractsCell — toHaveText(['PNA-0000000030']) |
| AP2494_011 | 3 | Blank cell; Client and Vehicle cells identify the quote | verifyContractsCellBlank — toHaveCount(0), text ''; Client and Vehicle cells not asserted (F-4) |
| AP2494_012 | 4 | Only the warranty number | verifyContractsCell — toHaveText(['26df1-852']) |
| AP2494_013 | 2–3 | Keyword in the URL, quote listed, every other row holds "phyrine" | search — URL keyword; verifyQuoteListed; verifyEveryRowContains('phyrine') |
| AP2494_014 | 2–5 | Quote listed for all 4 terms; Client cell reads the full name | verifyQuoteListed; verifyEveryRowContains(full name / email / first name) |
| AP2494_015 | 2–3 | Quote listed for all 4 terms | verifyQuoteListed, once per term |
| AP2494_015 | 4 | No listed row lacks the searched term | MISSING (F-2) |
| AP2494_016 | 2–4 | Quote listed, newest first, VIN on every row of every page, lower-case search lists the same quotes | verifyNewestFirst; readIdsOnEveryPageContaining — verifyEveryRowContains; test.expect toContain / toEqual written in the spec (F-3) |
| AP2494_017 | 2–4 | No entities, term not rendered as HTML, empty search shows the same page 1 | verifyNoEntities; verifyKeywordBoxHolds; verifyTermNotRenderedAsHtml; verifyFullListBack; test.expect toEqual written in the spec (F-3) |
| AP2494_018 | 2 | Archived URL, Archived tab stays selected, rows for the term listed | search(…, 'archived') — URL path and keyword; verifyTabSelected; verifyEveryRowContains |
| AP2494_018 | 3 | The active client is not found from Archived | verifyNoEntities |
| AP2494_018 | 4 | Active tab at /quotes with no keyword, newest first, page 2 differs | clickTab; verifyNewestFirst; verifyPage2DiffersFromPage1; "no keyword" not checked (F-5) |
| AP2494_019 | 3–5 | No row shows PNA-0000000016; the VIN search shows No entities | verifyNoRowMentions(contract), once per term; verifyNoEntities |

Checklist:
- 5.1: pass.
- 5.2: pass. 18 titles, every one a case that passed manually; the describe carries @AP-2494. AP2494_010 is left out because it FAILED (AP-2517).
- 5.3: fails, see F-1 and F-2.
- 5.4: pass. No waitForTimeout and no test.only. Credentials come through the login fixture, and the Dev URL comes from config.
- 5.5: fails, see F-3.
- 5.6: pass. The diff only adds lines.
- 5.7: does not apply. The spec creates no data; it reads quotes from the client.stage.2494NNN inbox series, which is reserved for AP-2494.
- 5.8: pass. No test is marked fixme.
- 5.9: pass. No new locator.

## R5 — Automation specs — round 2 — 2026-11-19T07:33:11Z
Reviewed: playwright-automation/src/tests/dealer/quoteListContractsSearch_AP2494.spec.ts, playwright-automation/src/flows/QuoteListFlow.ts (`git diff`: 116 lines added, 0 removed), the QuoteListPage locators lnkPages and readHeaders (already there, not changed), qa-artifacts/6-automation/AP-2494_automation-report.md, qa-artifacts/3-test-cases/AP2494_TestCases_001-005.md, AP2494_TestCases_011-015.md, AP2494_TestCases_016-019.md
Verdict: **APPROVE** · Gate —: automation accepted — R5 checklist 5.1–5.9 pass
Findings: 0 blocker · 0 major · 2 minor

I checked each round-1 finding against the code, then ran the whole checklist again. Lint passes. I ran the spec twice on Dev myself and all 36 runs passed, with no flaky test. The spec now contains no `expect` call. The flow diff only adds lines, so every existing method is unchanged; the new pagination walk reuses the existing `lnkPages` locator. No credential value appears in the spec, the flow, the report or the run summary (compared without printing). The two new minor findings are wording and edge-case handling only, so the specs can be trusted as they are.

Round-1 findings, checked against the code:
- **F-1, closed.** On both French tabs, `verifyHeadersHaveNoProduits` asserts only that a header row exists and that no header reads "Produits". It records the French labels as an annotation tagged Q-006. The test is renamed `..._FrenchQuoteListHasNoProduitsAndLabelsAreRecorded`, and the English headers are still checked in English.
- **F-2, closed.** Spec lines 191-199 assert that every row holds `ysolde`, `brakw` and `stage.2494008@yopmail`. For the reversed name, every row must hold both `Ysolde` and `Brakwater-2494008`.
- **F-3, closed.** `verifyIdsInclude`, `verifySameIdsInSameOrder` and `verifyPage1Ids` are flow methods, each inside a `test.step`. The spec makes no assertion of its own.
- **F-4, closed.** AP2494_011 now checks that the row holds `Vide Contrat-2494006` and `VIN: 1FAHP35NX8W239204`.
- **F-5, closed.** `verifyNoKeywordInUrl` runs after the Active tab is clicked, and `clickTab` is unchanged.
- **F-6, closed, and still faithful to AP2494_016.**
  - `readIdsOnEveryPageContaining` now follows the page links the list renders, and asserts that each link keeps `quote_search[keyword]` (step 2, Q-011). It also checks that every row on every page holds the VIN (steps 2-4).
  - `verifySameIdsInSameOrder` ignores only ids greater than the first search's top id. Any quote that existed at the first search must still appear in the same order, so a missing or extra older quote still fails the test. That keeps step 4's "the same number of quotes as step 3" for every quote that existed when the comparison began. The only thing tolerated is a quote another run creates during the test, which the case does not judge.
  - The page-1 newest-first check and quote 6905 being listed are unchanged.
- **F-7, accepted as partly fixed.** `verifyNewestFirst` is now inside a `test.step`. The loop is not shared because sharing it would mean editing an existing method, and the new loop is no longer a copy: it walks the rendered page links instead of building the URLs.
- **F-8, closed.** `readInterfaceLanguage` reads the heading ("Quotes" or "Cotations") without a `?_locale=` switch, and the `finally` block restores that language.

| # | Severity | Where | What is wrong | Required fix |
|---|---|---|---|---|
| F-9 | Minor | quoteListContractsSearch_AP2494.spec.ts:78-81 — AP2494_003 | After the `finally` block, the test switches to English to check the English headers and only then goes back to the original language (line 81). Line 81 is outside any `finally`, so if the original language were French and the English check failed, the account would stay in English. On Dev the original is English, so no result changes. | At the next edit, wrap lines 78-80 in a `try` and move line 81 into its `finally`. |
| F-10 | Minor | AP-2494_automation-report.md, "Left on Dev" section | The section still says AP2494_003 "restores English in `finally`". Since F-8 it restores the language it read first. | Change the sentence to "restores the language it read before switching". |

Run: `npm run lint` passed. `npx playwright test --project=chromium --grep @AP-2494 --repeat-each=2` (Dev v2dev, 1 worker, 8.3 min): 36 passed, 0 failed, 0 fixme, no flaky tests.
Traceability: the same as the round-1 table, with these changes. AP2494_003 step 3 → verifyHeadersHaveNoProduits (no "Produits"; labels recorded only). AP2494_011 step 3 → verifyEveryRowContains(client name, VIN) + verifyContractsCellBlank. AP2494_015 step 4 → verifyEveryRowContains for each term (both names for the reversed term). AP2494_016 steps 2-4 → readIdsOnEveryPageContaining (page links keep the keyword, VIN on every row) + verifyIdsInclude + verifySameIdsInSameOrder. AP2494_017 step 4 → verifyPage1Ids. AP2494_018 step 4 → verifyNoKeywordInUrl. No [Verification] step is left without an assertion.

Checklist: 5.1–5.6, 5.8 and 5.9 pass. 5.7 does not apply: the spec creates no data.
