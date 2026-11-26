# Test Case Review — AP-2496

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2496_requirements-analysis.md (revised 2026-11-15), qa-artifacts/2-test-plan/AP-2496_test-plan.md (v1.1, 2026-11-19), qa-artifacts/3-test-cases/AP2496_TestCases_001-005.md, qa-artifacts/3-test-cases/AP2496_TestCases_006-010.md; knowledge: `domain` (qa-docs/quote-creation.md, qa-docs/admin-portal.md), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md)

The ticket has real acceptance criteria (four, in Given/When/Then form), so this review checks
against them and is not a placeholder-scope review. It reviews the set refreshed on 2026-11-19
after the 2026-11-15 re-analysis (batch decision D-1); the earlier review is
`AP2496_ReviewFindings_2026-11-01.md`.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

No gap found. Every acceptance criterion and every test-plan edge case has at least one case:

| Source | Covered by |
|---|---|
| REQ-001 AC 1 — action shown with a generated contract | AP2496_001 (judged; position and French label asserted from Q-005); AP2496_010 (archived quote, Q-009) |
| REQ-002 AC 2 — action hidden with nothing to download | AP2496_002 (judged, the AC's own example); AP2496_003 (no product, record-only for Q-001); AP2496_008 (direct address) |
| REQ-003 AC 3 — one PDF named with the quote id, `application/pdf` | AP2496_004 (judged; full name and inline/attachment accepted, Q-003); AP2496_005 (every page of each document; extras and order accepted, Q-002/Q-004); AP2496_009 (another dealership, Q-008) |
| REQ-004 AC 4 — removed product / cancelled warranty contract excluded, the rest still merged | AP2496_006 (removed product, judged); AP2496_007 (dealer-cancelled warranty contract, judged) |
| Test plan §3.2 edge cases — exactly one contract; only contract cancelled; archived quote; another dealer's quote | AP2496_001; AP2496_007 step 2 (record-only, Q-007); AP2496_010; AP2496_009 |

The two gaps the 2026-11-01 review left open (Pass 1 #1 "only contract cancelled" and #2
"archived quote") are now covered by AP2496_007 step 2 and the new AP2496_010.

**Guessed answers check.** No expected result asserts something the capture does not say
and no Answered or Accepted question settles. Answered questions are judged with their quoted
answer (Q-006 in AP2496_007, Q-010 in AP2496_002 and 006). Accepted questions are
record-and-accept, with the observed value asserted where the analysis holds one (Q-005 in
AP2496_001 and 010, Q-009 in AP2496_010) and the AC exceptions still judged (AC 3 in
AP2496_004, AC 4 in AP2496_006). The two Open Judgement questions are record-only (Q-001 in
AP2496_002 step 4 and AP2496_003; Q-007 in AP2496_007 step 2).

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every case cites REQ-001 to REQ-004, a quoted part of the description, or a question ID
  that exists in the analysis.

**Unresolved Open Questions affecting coverage:**
- Q-001 — "finalized quote" is still undefined. AP2496_003 can only record whether the action
  shows on a quote that never had a product; AP2496_002 records the quote state but judges the
  hidden action because the AC names that quote shape.
- Q-007 — whether the action shows when the quote's only contract is cancelled. AP2496_007
  step 2 records it, so the author gets an observed answer to confirm; no case judges it.
- No Blocking question is open, so no case is BLOCKED at design.

**Execution risks the reviewer should know about** (not coverage gaps):
- AP2496_009 depends on finding another dealership's quote id on Dev. The `test-data` source
  says none was found on 2026-11-02 (the Admin Esthetic protection pages show no quote id); the
  case now looks in the Admin warranty contract list instead. If that also shows none, it will
  be BLOCKED "test data not on Dev" again.
- AP2496_004, 005 and 007 depend on the roadside contract (AP-2518 fixed, in QC) and on an In
  service date of `2008-06-01`, taken from the Dev page's hint "The date must be the same year as
  the vehicle's year." for the 2008 vehicle 915. A refusal is BLOCKED with the message, not FAIL.
- The merged download is still expected to return HTTP 500 (AP-2519, Backlog). Every case that
  clicks it will then FAIL on the same fault and link AP-2519; the reference documents each case
  records still show the developer that the parts download and the merge fails.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | A warranty contract cancelled in the Admin portal (which stamps "CANCELLED" on its PDF, AP-708) is also left out of the merged file | Equivalence partitioning | AP-708 makes an admin-cancelled contract render a PDF marked CANCELLED instead of disappearing; the merge could include that PDF while the dealer-cancelled route in AP2496_007 passes, and the client would receive a cancelled contract. Medium because AP2496_007 already proves the exclusion for one cancel route and both routes should set the same flag | Medium |
| 2 | Contracts generated together through the new check-out page ("Generate Contract" for the whole quote, AP-2551) all appear in the merged file | Cross-entity | The redesigned check-out generates every contract in one submit; if it stores them differently, the merge could miss one while the per-product route used by the cases passes. Medium because the cases fall back to that route only when the per-product menu is gone | Medium |
| 3 | Generating a new contract after a first "Download all documents" makes the next download include it | State transition | A cached merged file could hand the client a set that misses the contract just signed. Medium because the individual link remains as a workaround | Medium |
| 4 | A voided roadside contract (AP-2543) or a cancelled Esthetic protection / Chubb contract (AP-2535, AP-2536) is left out of the merged file | Cross-entity | AC 4 names only removed products and cancelled warranty contracts, but three newer Stories in QC add other cancellations; a voided roadside contract could still be merged. Medium because these Stories are not part of AP-2496's criteria — the expected result would come from those Stories (AP-2536's comment proposes "Yes" to excluding cancelled GAP/creditor contracts, as Minh Lưu's default, not yet confirmed) | Medium |
| 5 | With the quote's only contract cancelled, clicking the action (if it is shown) returns no server error and no cancelled pages | Decision table | AP2496_007 step 2 only records whether the action shows; if it does, the click could return an empty or broken PDF or an HTTP 500. Low because Q-007 is still open, so only a 5xx or a cancelled page could be judged | Low |
| 6 | The merged file includes an Esthetic protection contract and a GAP / creditor contract when the quote holds them | Equivalence partitioning | One contract type could be left out of the merged file while the warranty + roadside cases pass. Low for now because their individual PDFs return HTTP 500 on Dev (AP-2512, AP-2539), so there is no reference to compare against until those are fixed | Low |
| 7 | Double-clicking "Download all documents" returns one valid PDF and no server error | Error guessing | A double request could produce a corrupt file or an HTTP 500 on a slow merge. Low because a retry recovers | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Decision table | Work through every combination of two or more settings that interact, so no combination is left untried. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

No further candidates surfaced beyond these seven. The 2026-11-01 proposal "the action label
and file in French" is not repeated: AP2496_001 now asserts the French label.

---

## Recommendation

The ten cases cover all four acceptance criteria, every edge case the test plan lists, and
every Answered and Accepted question in the way the designer's Step 1c requires, so the set
is ready for execution in Wave 2 as it stands. No Pass 2 proposal is rated High: the two most
useful ones — an Admin-cancelled warranty contract (#1) and contracts generated through the
new check-out page (#2) — widen REQ-004 and REQ-003 to a second route each, while the current
cases already prove each criterion on one route. They are good candidates for the next cycle,
together with #4 once the cancellation Stories AP-2535, AP-2536 and AP-2543 have their own
results. Be aware that the results will be honest but thin while AP-2519 is open: the merged
download is the step under test in six cases, so one open bug can fail all of them.
