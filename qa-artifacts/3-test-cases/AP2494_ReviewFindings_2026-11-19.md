# Test Case Review — AP-2494

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2494_requirements-analysis.md (re-run 2026-11-15), qa-artifacts/2-test-plan/AP-2494_test-plan.md (v2.0, 2026-11-19), qa-artifacts/3-test-cases/AP2494_TestCases_001-005.md, AP2494_TestCases_006-010.md, AP2494_TestCases_011-015.md, AP2494_TestCases_016-019.md (all refreshed 2026-11-19)
**Knowledge read:** `domain` (quote-creation.md — Dev sections 2026-11-02 to 2026-11-15; chubb-insurance.md), `navigation` (navigation-map.md), `test-data` (test-centralized.md); Jira acceptance criteria of AP-2551, AP-2562 and AP-2567 (check-out redesign, in QC)

The ticket's nine acceptance criteria were retrieved, so this review checks the 19
refreshed test cases against confirmed criteria. It is the second review of this ticket;
the first (2026-11-01) led to AP2494_019 being added. This review looks at what the refresh
changed: Dev as the environment, every contract made by the case itself, and the
expected results of the 13 questions answered or accepted on 2026-11-15.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

Every acceptance criterion has at least one test case: AC 1 → 001–003, AC 2 → 004,
AC 3 → 005–008, AC 4 → 009–010, AC 5 → 011, AC 6 → 008 and 012, AC 7 → 013 and 017,
AC 8 → 014, 015, 017 and 019, AC 9 → 016 and 017. Every Answered question is asserted
with its quoted answer (Q-003 in AP2494_010, Q-010 in AP2494_013). Every Accepted question
that a case touches is a record-and-accept step stating the value Dev showed on
2026-11-02 (Q-001, 002, 004, 005, 007, 009, 011, 012, 013, 014). The one Open Judgement
question (Q-006) stays record-only in AP2494_003. No expected result asserts something the
capture does not say and no Answered or Accepted question settles.

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| 1 | The test plan (§1 objective 5) lists Q-008 among the Accepted questions to be checked, but no case does: no quote with a cancelled or voided contract is read. Q-008's accepted answer is that a cancelled contract stays listed (archived quote 6041, warranty APOP01-663, 2026-11-02). Q-008 is raised against REQ-002, but no acceptance criterion mentions cancelled contracts, so this gap cites the plan, not a criterion. | Test plan §1 objective 5 / Q-008 | Medium | A change that drops cancelled contracts from the cell, or shows them as if active, would pass unnoticed — the dealer could misread a cancelled sale as active, or lose sight of it. |

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every case cites REQ-001 to REQ-005 and an AC number that exists in the capture.

**Unresolved Open Questions affecting coverage:**
- Q-006 (Judgement, Open) — the French header ("Contracts" or a translation). AP2494_003 records the label; no result depends on it, but the product owner still has to say which is right.
- Q-015 (Info, Open) — what AC 9's "a quote with a partial VIN" means. AP2494_016 tests the reading every other criterion supports (searching part of the quote's VIN). The R1 reviewer (2026-11-15) asked that Q-015 be reclassified as Judgement at the next analysis run; that does not change AP2494_016, because the case already judges only an objective outcome on this point.
- The Accepted answers rest on one observation (Dev, 2026-11-02). If the product owner corrects one, the matching record-and-accept step must be rewritten — named in each case's Requirement row.

**Design notes for the executor (not gaps):**
- Six cases now create a contract through a page that changed four days ago (the check-out page, AP-2551 and AP-2567, in QC). Each case names the values those pages asked for on 2026-11-15 and falls back to the product row's **⋯ → Generate Contract**; a check-out fault is recorded BLOCKED with the page's message, never FAIL, because the check-out page is not this ticket's feature.
- AP2494_005 and AP2494_008 are the re-test of AP-2518 on vehicle 915, the VIN the bug was found on. Known blocker 1 (file 1) covers the chance that AutoShield offers no tier for a 2008 vehicle.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | Archiving a quote that has a generated contract keeps that contract in its Contracts cell on the Archived tab | State transition | The Archived tab builds the cell differently and shows it empty (or different) once a quote moves there, so dealers lose sight of what was sold on archived quotes. It would also show whether archiving is what makes a sale number appear (the AP-2517 hypothesis). Medium: AC 1 requires the column on the Archived tab, but no case reads the cell's content there. Replaces 2026-11-01 Pass 2 #4. | Medium |
| 2 | Cancelling a product after its contract was generated keeps the contract listed, as accepted for Q-008 | State transition | A cancelled contract silently disappears from the list, or a cancelled one shows as active, and the dealer misjudges what is in force. Medium: closes Pass 1 #1; record-and-accept on the Q-008 answer. Replaces 2026-11-01 Pass 2 #3. | Medium |
| 3 | Generating two pending products in one check-out submit lists both contracts in the cell | Cross-entity | The new "generate all" path (AP-2551) creates both contracts but the list picks up only the first, because the column was built when contracts were made one at a time. Medium: AP2494_008 generates its two contracts one after the other, so the one-submit path is not read. | Medium |
| 4 | A sale saved on a quote that also has a generated warranty contract lists the sale number | Decision table | The sale number appears only together with a warranty contract (as on archived quotes 6040 and 6041) and not without one (quote 6480), so the column depends on an unrelated product. Medium: it would show the developer which condition AP-2517 hinges on. | Medium |
| 5 | A search term matching one quote by client name and another by VIN lists both | Decision table | The search checks only the first field that matches and drops quotes matched by another field. Medium: each field is tested alone. Carried from 2026-11-01 Pass 2 #5. | Medium |
| 6 | A quote name or client name containing HTML (`<b>Bold</b>`) is shown as plain text in the Vehicle and Client cells and in the search results | Security | Text a dealer typed is rendered as markup on the list, which is the first step to a stored cross-site scripting attack on every user of the dealership. Low: AP2494_017 already shows the search term is not rendered as HTML; stored values are the untested half. | Low |
| 7 | A search term with leading and trailing spaces finds the same quotes as the trimmed term | Error guessing | A dealer who pastes a name with a trailing space gets "No entities found" and thinks the quote does not exist. Low: the dealer can retype. Carried from 2026-11-01 Pass 2 #6. | Low |
| 8 | The Contracts entries read the same in the French interface | Equivalence partitioning | Contract entries break or change in French. Low: only the header language is in scope. Carried from 2026-11-01 Pass 2 #7. | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Decision table | Work through every combination of two or more settings that interact, so no combination is left untried. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Security | Try to get at data or actions the current user should not be allowed to reach. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

2026-11-01 Pass 2 #2 (paging keeps the search filter) is not carried forward: AP2494_016
step 2 now checks that the page links keep the keyword (Q-011 Accepted). No further
candidates surfaced beyond these eight.

---

## Recommendation

The 19 refreshed cases cover every acceptance criterion and handle every question by its
2026-11-15 status: Answered questions asserted, Accepted ones record-and-accept, the Open
one record-only. Nothing in Pass 1 cites an acceptance criterion, and no Pass 2 proposal is
High, so the set is ready to execute as it stands. The most useful additions, if the
reviewer wants any before Wave 2, are Pass 2 #1 (archiving keeps the contract listed — it
reads the cell on the Archived tab, which no case does) and Pass 2 #2 (closes the Q-008 gap
in Pass 1). Pass 2 #4 would help the developer of AP-2517 but is not needed to judge this
ticket.
