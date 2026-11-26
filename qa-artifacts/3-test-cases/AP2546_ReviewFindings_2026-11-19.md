# Test Case Review — AP-2546

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2546_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2546_test-plan.md, qa-artifacts/3-test-cases/AP2546_TestCases_001-005.md, AP2546_TestCases_006-010.md, AP2546_TestCases_011-011.md; knowledge sources `domain` (qa-docs/quote-creation.md), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md)

The ticket's real acceptance criteria were retrieved (field `customfield_10150`), so the findings
below are checked against the AC, not risk-based guesses.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

Every requirement and every acceptance criterion traces to at least one test case:

| Requirement / AC | Test cases |
|---|---|
| REQ-001 — AC 1 (resume shown, detailed content collapsed) on Extended Warranty, Esthetic Protection, GAP and Creditor Insurance | AP2546_001 – _004 step 3 (one per product); AP2546_005 (no financing, Q-005); AP2546_006 (values after a refused submit) |
| REQ-001 — with and without GAP or Creditor insurance (Q-002) | AP2546_001, _002 (financing, no GAP or Creditor); AP2546_003, _004 (GAP, Creditor) |
| REQ-002 — AC 2 ("More" reveals the content; label judged, Q-004) | AP2546_001 – _004 steps 4 – 5; AP2546_006 (second click, Q-007) |
| REQ-003 — Roadside exception (form pre-filled, Financing company pre-filled and editable, every other field read-only) | AP2546_008; AP2546_009 (Financing company emptied, Q-011 record-only); AP2546_011 (no financing, record-only edge) |
| REQ-004 — "Only save the financing company in road_side_protection_program" | AP2546_010 (lender kept on the contract, quote financing unchanged); AP2546_009 step 5 (quote financing unchanged) |
| Description — "The change affects all quote products" (contracts still generated) | AP2546_007 (Esthetic), AP2546_010 (Roadside) |

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| — | None found. No acceptance criterion is without a test case, and no expected result asserts a point the capture leaves open without an `Answered` question behind it | — | — | — |

Checks made for guessed answers:

- The "More" label is judged because AC 2 names it (Q-004, Answered); the resume is judged only as "a resume" whose values equal the quote's financing, never as one line (Q-003, Accepted — its text is recorded).
- The detail values in AP2546_001 – _004 step 5 rest on REQ-002 criterion 2 (the revealed content is the detailed content of AC 1, with the quote's financing values); the row list is recorded against image A2, not required, and raw codes are recorded and linked to AP-2538.
- The roadside pre-fill of "Financing company" (not "Choose" or empty) rests on the AC sentence "use the current financing form and prefill the fields" (Q-006, Answered). The case records, and does not judge, whether the pre-filled lender is the same company as the quote's, because the AutoShield list differs from the quote's.
- AP2546_008 step 3 fails a roadside Purchase type of CASH. That is not a guess about the build: the case's own financing is saved with Type "Financing", so CASH is a value different from the one entered (an objective fault under "prefill the fields"). Gate C checks it against AP-2554.
- Whether the roadside "Financing company" is required (Q-011), which field set is shown (Q-008) and where the saved company can be seen (Q-009) are recorded, not judged.
- AP2546_006 step 4 expects a blank Product Summary "Financing company" to be refused on the Esthetic page. This is not from AP-2546's text; it is the regression of known behaviour mapped on Dev (`domain`, quote-creation.md "Blank Financing company is now refused") and of AP-2459, as the batch rules list it.

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every case cites REQ-001 to REQ-004 and question IDs that exist in the analysis.

**Unresolved Open Questions affecting coverage:**
- **Q-009** (Judgement, Open) — no database access. AP2546_010 proves the saved lender only if the roadside contract details page shows one; otherwise it is recorded "not observable", and a lender that is never saved in `road_side_protection_program` could go unseen. The "only" half of REQ-004 (the quote's financing unchanged) is still judged.
- **Q-008** (Judgement, Open) — which roadside field set is "the current financing form". AP2546_008 judges the rule that holds under both readings and records the set shown.
- **Q-011** (Judgement, Open) — whether the roadside "Financing company" is required. AP2546_008 and _009 record it; no result waits on it.
- **Q-010** (Info, Open) — decisions kept outside Jira. No result depends on it.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | After the quote's financing is edited (amount `30000`, Weekly), reopening a product's Generate Contract page shows the new values in the resume and the details | State transition — check that the page ends up showing the financing's new state after an edit, not a copy taken earlier | The dealer edits the financing, then generates a contract while the summary still shows the old amount or frequency, and signs a contract against figures that are no longer true. Medium: the page reads the financing when it loads, so a stale copy is unlikely but would be costly | Medium |
| 2 | A Lease financing (Type "Lease", Residual `5000`) shows its type and residual in the details, and on the roadside page pre-fills Purchase type LEASE | Equivalence partitioning — group inputs that should behave the same way and test one from each group; every case here uses Type "Financing" with Residual `0`, so the Lease class and a non-zero residual are untested | A roadside page that always pre-fills FINANCE (or CASH) whatever the quote says, or a summary that drops a residual, would pass every current case. Medium: lease deals are common for dealers, and AutoShield receives the purchase type | Medium |
| 3 | A Weekly financing (as in image A1) shows the weekly payment and frequency in the resume | Equivalence partitioning — payment frequency classes (Monthly is the only one tested) | The resume prints a monthly figure or a raw code for a weekly loan, so the dealer reads the wrong payment. Low: the frequency is copied from the same record as the monthly case | Low |
| 4 | Roadside page on a quote that also has GAP insurance: the financing form is pre-filled and locked exactly as on a roadside-only quote | Decision table — work through the combination of two settings that interact: a roadside product together with a Chubb product on the same quote | A roadside page that reads the financing differently when a GAP quote exists (the analysis' REQ-003 risk table says to judge "with or without GAP or Creditor insurance"). Medium: it cites the analysis' recommendation, not an acceptance criterion, so it is not a Gate B rule B1 gap | Medium |
| 5 | A roadside read-only financing field re-enabled in the browser and changed before submit is not saved | Security — try to get at data the current user should not be able to change; a field locked only in the page can be unlocked with the browser's tools | A dealer (or a script) changes the financed amount or interest rate sent to AutoShield although the AC says those fields are read-only. Low: it needs deliberate tampering, and this project tests through the UI only | Low |
| 6 | Double-clicking "Generate Contract" on the roadside page creates one contract, not two | Error guessing — deliberately try what commonly breaks software; the 20–30 s AutoShield call invites a second click | Two AutoShield contracts for one sale. Low: not changed by AP-2546, and the same risk existed before | Low |
| 7 | The financing section and its "More" control in French (`?_locale=fr`) | Equivalence partitioning — the two interface languages | The control or the resume stays in English, or the French label differs from what the product owner expects. Low: the ticket names no French wording, and the batch runs in English | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Decision table | Work through every combination of two or more settings that interact, so no combination is left untried. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Security | Try to get at data or actions the current user should not be allowed to reach. |

Seven candidates surfaced; none was dropped.

---

## Recommendation

The eleven cases cover every acceptance criterion on every product page, with values chosen so a
wrong summary figure is visible at once, and the roadside cases judge only what holds under both
readings of the AC. No Pass 1 gap was found and no Pass 2 proposal is rated High, so the set can be
executed as it stands. If the reviewer wants more depth before execution, the two most useful
additions are Pass 2 #2 (a Lease financing, which would expose a roadside Purchase type that never
follows the quote) and #1 (the summary after the financing is edited). The weakest point is REQ-004:
unless the roadside contract details page shows a lender, the saved company can only be recorded as
"not observable" until the product owner answers Q-009.
