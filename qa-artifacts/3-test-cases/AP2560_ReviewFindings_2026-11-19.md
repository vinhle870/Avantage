# Test Case Review — AP2560

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2560_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2560_test-plan.md, qa-artifacts/3-test-cases/AP2560_TestCases_001-005.md, qa-artifacts/3-test-cases/AP2560_TestCases_006-010.md, qa-artifacts/3-test-cases/AP2560_TestCases_011-011.md; knowledge sources `domain` (qa-docs/quote-creation.md — vehicle-first form, client form fields, check-out page of 2026-11-15), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md)

The real acceptance criteria were retrieved (five AC blocks, transcribed word for word), so
these findings are checked against the ticket's own text, not risk-based guesses. The
eleven cases cover every acceptance criterion. One criterion (REQ-003 criterion 2, the form's
container) is BLOCKED by the Blocking question Q-001 and cannot be judged until the author
answers.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

Traceability, criterion by criterion:

| Requirement / criterion | Test cases |
|---|---|
| REQ-001 criterion 1 (AC block 1 — missing value → error in the Client card) | AP2560_001 (no client), AP2560_002 (one value missing) |
| REQ-001 criterion 2 (AC block 2 — invalid client → error in the client card, under both readings) | AP2560_001, AP2560_002, AP2560_003 |
| REQ-001 criterion 3 (starting button record-only; missing on both pages = FAIL) | AP2560_001 step 2 and the shared starting rule used by every case |
| REQ-001 criterion 4 (count record-only; a shown count equals the client messages) | AP2560_001 step 4, AP2560_002 step 4, AP2560_004 step 3, AP2560_008 step 5 |
| REQ-002 criterion 1 (AC block 3 — only in the Client card, every page) | AP2560_005 |
| REQ-003 criteria 1 and 3 (reduced form, nothing extra) | AP2560_006 |
| REQ-003 criterion 2 (modal or Client step page) | AP2560_007 — BLOCKED by Q-001 |
| REQ-004 criterion 1 (success message) | AP2560_008 step 4 |
| REQ-004 criterion 2 (fixed client errors gone; count) | AP2560_008 step 5 |
| REQ-004 criterion 3 (remaining errors shown; landing recorded) | AP2560_009 |
| REQ-004 criterion 4 (values saved as entered) | AP2560_008 step 5, AP2560_010 |
| Test plan — invalid save (Q-013), wrong format (Q-008) | AP2560_011, AP2560_003 |
| Test plan — valid client regression | AP2560_004 |

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| — | None. Every acceptance criterion and every test-plan item traces to at least one test case | — | — | — |

**Guessed expected results:** one was found during this review and corrected in the case
file before this record was written: AP2560_004 step 3 said "no count badge" for a complete
client, which Q-005 (record-only) does not decide. It now reads "a count badge, if shown,
reads 0; whether one is shown is recorded". No other expected result asserts something the
capture does not say. The landing page after saving, the starting button and the container
are recorded only in every case, and no case asserts AP-2567's step indicator or redirects.

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every case cites REQ-001 to REQ-004 and AC blocks 1–5, which exist in the analysis and the capture.

**Unresolved Open Questions affecting coverage:**
- Q-001 (Blocking) — still open, posted on AP-2560 on 2026-11-19 (comment 19599); AP2560_007 is BLOCKED. Until it is answered, nobody can confirm whether the client form should be a modal or the Client step page.
- Q-002 (Judgement) — the exact field list of the reduced form is recorded against the AC image in AP2560_006, not judged.
- Q-003 (Judgement) — which "Generate Contract" starts the check is recorded in every case; only a button missing on both pages is a FAIL.
- Q-004 (Judgement) — the error layout (list at the top or under each field) is recorded in AP2560_001.
- Q-005 (Judgement) — whether a count is shown is recorded; only a count that differs from the number of client messages fails.
- Q-010 (Judgement) — where the dealer lands after saving is recorded in AP2560_008 to AP2560_011.

**Test data that may not be buildable:** AP2560_002 (client without a work phone) and
AP2560_003 (postal code `12345`) depend on the client form `/quote/{id}/client` accepting
that data; the form requires the nine fields (`domain`), so AP2560_002 is likely to end
BLOCKED "test data not on Dev". This is the correct handling (never FAIL), and REQ-001 stays
covered by AP2560_001.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | A quote with a complete client but an empty VIN — after "Generate Contract" is pressed and refused, the Client card shows no client error while the vehicle error is shown | Decision table | AP2560_004 never presses the check-out's own "Generate Contract" (it must not make a contract), so under AP-2560's reading it may pass without any validation having run. With an empty VIN the submit is refused anyway, so the Client card is checked after a real validation: a build that marks a complete client as invalid would stop every sale and would ship undetected | Medium |
| 2 | A client saved from the check-out is the one pre-filled in the Extended warranty's own contract page ("Owner identification") | Cross-entity | If the check-out saves the client to a copy and not to the quote's client, the per-product contract page (AP-2545) would still be empty or show old values, and the contract would be issued without the corrected client | Medium |
| 3 | Pressing "Save" twice quickly in the client form saves one client and shows one success message | Error guessing | A double submit could create two clients or leave the quote pointing at a half-saved one; the dealer would see duplicates on the details page | Low |
| 4 | A client name with HTML characters (`<b>Test</b>`) is shown as typed, not rendered, in the Client card and in its error-free state | Security | Unescaped output in the Client card would let a typed value change the page — a stored script risk on a page every dealer user opens | Low |
| 5 | After saving the client, the Client card's control changes from "Add" to "Edit" and reopening it shows the saved values | State transition | A card that still says "Add" after the save invites the dealer to create a second client; recorded under Q-006 (record-and-accept), fails only if the saved values are not shown | Low |
| 6 | The client errors inside the Client card in French (`?_locale=fr`) | Equivalence partitioning | A French-speaking dealer could see the errors outside the card or untranslated; the project has French users and the error page is already French-only | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Decision table | Work through every combination of two or more settings that interact, so no combination is left untried. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Security | Try to get at data or actions the current user should not be allowed to reach. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

No further candidates surfaced; none were dropped.

---

## Recommendation

The set is ready for execution as it stands: every acceptance criterion has a case, the one
criterion the author has not settled (the form's container) is held BLOCKED by Q-001, and
the points the two QC Stories read differently are recorded rather than judged. Before
Wave 2, the most useful addition is Pass 2 item 1 (complete client + empty VIN), because it
is the only way to see a complete client pass a real, refused validation without risking a
contract; item 2 (the saved client reaching the product contract page) is the next most
valuable. Items 3–6 are low-priority backlog candidates.
