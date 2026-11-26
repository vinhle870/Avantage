# Test Case Review — AP-2543

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2543_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2543_test-plan.md, qa-artifacts/3-test-cases/AP2543_TestCases_001-005.md, qa-artifacts/3-test-cases/AP2543_TestCases_006-009.md; knowledge: `domain` (qa-docs/quote-creation.md, Dev sections 2026-11-02 to 2026-11-19), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md, vehicle 915 notes)

**Standing caveat:** The ticket's real acceptance criteria were retrieved (customfield_10150, read raw at intake and re-checked by R1), so this is not a placeholder test set. But the purpose of the story — the void itself (REQ-005) and its effect on the quote page (REQ-006) — cannot be executed until Q-001 is answered. Until then the runnable cases prove that the link, the page, the "Cancel" rule and the modal work; **they do not prove that a contract can be voided.** Three of nine cases (AP2543_006, 007, 008) are BLOCKED by Q-001 at design time.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| — | None found. Every acceptance criterion traces to at least one case: REQ-001 AC 1 (link, image A1 style) → AP2543_001; REQ-002 AC 1 (title) and AC 2 (status read, judged by its visible effect) → AP2543_002, wrong address → AP2543_003; REQ-003 item 1 → AP2543_002, AP2543_005; item 2 → AP2543_006, AP2543_008 (BLOCKED); item 3 → AP2543_004; REQ-004 AC 1–2 → AP2543_005, AP2543_009; REQ-005 AC 1–5 → AP2543_006 (BLOCKED); REQ-006 AC 1 → AP2543_007 (BLOCKED). The test plan's objectives (no void without "Submit", record Q-002/Q-003/Q-004/Q-005, contract list after a void) each have a case | — | — | — |

**Checked for guessed answers** (expected results that assert something the capture does not say):

- AP2543_004 step 4 fails a contract with a non-`OPEN_` status that offers an **enabled** "Cancel". AC 2 states only the positive rule ("WHEN the `statusCode` … starts with `OPEN_*` THEN the 'Cancel' button is available"). The negative rests on the ticket's own description, "Implement AutoShield contract to void that is still open", which the case cites in its Requirement row, and on AC 4 ("The cancel button is unavailable" once voided). Whether the button is hidden or disabled is left to Q-003 (Accepted, recorded). Not a guessed answer, but the reviewer at R2 should weigh this citation.
- AP2543_006 step 5 asserts the status `CANCELED_VOID` after a reload. Source: the Tech approach in the AC field ("`PUT /api/Integration/Contract/{contractId}/Status/CANCELED_VOID`") and the API guide's status legend. Not a guess.
- AP2543_006 step 4 asserts the badge "shows that the contract is **voided**" — AC 4's wording, as R1 finding F-3 requires; the label is recorded under Q-007.
- AP2543_007 step 5 asserts a cancelled marker "in the same form as the extended warranty's" — AC 5 text plus image A4 (grey ⊖ "Cancelled").
- AP2543_001 step 3 asserts red text with an external-link icon — AC 1 ("apply the same style … in the screenshot") with image A1.

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every case cites REQ-001 to REQ-006 or a question Q-001 to Q-013 that exists in the analysis.

**Unresolved Open Questions affecting coverage:**
- **Q-001** (Blocking, Open — posted on AP-2543 on 2026-11-19, comment 19595) — blocks AP2543_006, 007 and 008, i.e. all of REQ-005, all of REQ-006 and REQ-003 item 2. Until it is answered, nothing proves that "Submit" voids the contract, saves who and when, shows the badge, or marks the quote page.
- **Q-004** (Judgement, Open — test data) — AP2543_004 may end BLOCKED "test data not on Dev" when no non-`OPEN_` contract exists. Then "Cancel is not offered on a paid contract" stays unproven, and a paid contract wrongly offered "Cancel" could ship.
- **Q-002** (Judgement, Open) — the page layout beyond the title is recorded only (AP2543_002 step 5).
- **Q-008** (Judgement, Open) — `cancelled_at` / `cancelled_by_id` are judged only through the cancellation info on the page (AP2543_006); a void that saves the wrong user but shows the right one cannot be seen.
- **Q-010** (Judgement, Open) — what the Roadside row shows for an open contract is recorded (AP2543_001 step 3, AP2543_007 step 2).
- **Q-011**, **Q-013** (Info) — no effect on any result.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | Double-clicking "Submit" in the void modal sends one void and shows one result, with no error page | Error guessing | Two void requests in quick succession could give an error page or overwrite `cancelled_at`, leaving the dealer unsure whether the contract was voided. Medium because AP2543_008 already covers a second "Submit" from a stale tab; needs Q-001 to run | Medium |
| 2 | The dealer contract list's "Details" link opens the same contract page with "Cancel" for an open contract | Cross-entity | AC 2 starts from "the dealer visits" the contract address, whatever the entry point. If the list's Details link went to a different page without the void action, a dealer starting from the list could not void. Medium because the quote-page link (AP2543_001) is the entry the AC names first | Medium |
| 3 | Closing the modal, then reopening it with "Cancel" and pressing "Submit" voids the contract once | State transition | A modal that keeps stale state after a close could submit nothing or twice on the second opening. Low because AP2543_005 and 009 already show closing changes nothing; needs Q-001 | Low |
| 4 | The browser "Back" button after a void returns to a cached page still offering "Cancel", and "Submit" there gives no error page | Error guessing | Same defect class as AP2543_008 (stale page); Low because 008 covers it | Low |
| 5 | The contract page in French (`?_locale=fr`) shows a translated title and "Cancel" | Equivalence partitioning | A French-speaking dealer would see an English or missing label. Low because the ticket names no French text and the plan puts French out of scope | Low |
| 6 | "Cancel" on the contract page of an **archived** quote | Equivalence partitioning | An archived quote's contract might still be voidable, or the page might error. Low because the ticket says nothing about archived quotes | Low |
| 7 | Another dealership's contract address opened by dealer 1380 is refused | Security | A dealer could read or void another dealer's customer contract. Low **here** only because no other dealer's Roadside contract is known on Dev (plan §2.2); it would be High if such data existed — AP2543_003 records the same-dealer wrong-quote case | Low |
| 8 | Each `OPEN_` sub-status (`OPEN_UNPAID`, `OPEN_DEFERRED`, `OPEN_UNDER REVIEW`, `OPEN_WAITING CONSENT`) offers "Cancel" | Equivalence partitioning | A rule coded as `== OPEN_SUBMITTED` instead of "starts with `OPEN_`" would hide "Cancel" from contracts the dealer may void. Low because these statuses are set by AutoShield and cannot be produced on Dev (Q-004) | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Decision table | Not used. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Security | Try to get at data or actions the current user should not be allowed to reach. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

> 8 candidates surfaced; none was dropped. A failure path where AutoShield refuses the void (Q-009) was considered and left out because QA cannot provoke it on Dev.

---

## Recommendation

The test set is ready for execution as it stands for the runnable scope (AP2543_001 to 005 and 009). Pass 1 found no
acceptance criterion without a case and no guessed answer; Pass 2 proposes no High-priority case. The two Medium
proposals — a double-click on "Submit" (#1) and the contract list's "Details" entry point (#2) — are the ones worth
promoting if the reviewer wants more: #2 can run now without pressing "Submit", while #1 would join the Q-001-blocked
group. The biggest limit is not the design but Q-001: until it is answered, the run proves the path up to the modal and
not the void itself, so the story cannot pass Gate D whatever the pass rate.
