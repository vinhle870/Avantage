# Test Case Review — AP-2504

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2504_requirements-analysis.md (re-checked 2026-11-19), qa-artifacts/2-test-plan/AP-2504_test-plan.md (v2.0), qa-artifacts/3-test-cases/AP2504_TestCases_001-005.md, qa-artifacts/3-test-cases/AP2504_TestCases_006-010.md, qa-artifacts/3-test-cases/AP2504_TestCases_011-011.md, requirements/AP-2504-generate-contract-for-a-quotes-gap.md (*Ticket changes since capture — 2026-11-19*) (knowledge: `domain` quote-creation.md — Dev sections of AP-2493, AP-2499, AP-2501, AP-2503 2026-11-15, AP-2504, AP-2374; `navigation` navigation-map.md; `test-data` test-centralized.md)

The ticket's real acceptance criteria were retrieved (four Given/When/Then blocks and a
Creditor Insurance note), and the sentences of the delivered check-out Stories that
supersede part of AC 2 – AC 4 are quoted in the capture. The eleven re-designed cases are
checked against both, not against a placeholder.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| — | None. Every requirement and acceptance criterion has at least one case: REQ-001 criteria 1 – 2 (GAP row action, same tab, no modal, address unchanged) → AP2504_001, edge AP2504_009; criterion 3 (AC 1 as written) → AP2504_002 (BLOCKED, Q-001); REQ-002 (AC 2 two columns; card names and order from AP-2544, AP-2546, AP-2550; co-owner only with a co-applicant) → AP2504_003, _004, _010; REQ-003 (AC 3 pre-fill and read-only financing; vehicle read-only except the VIN, owner and co-owner editable) → AP2504_004, _005, _006; REQ-004 (AC 4; landing on the quote details AP-2562; client updated AP-2545; error inside the client card with a count AP-2560 / AP-2550) → AP2504_007, _008; REQ-005 (Note; standard cards Q-011) → AP2504_010, _011 | — | — | — |

**Expected results checked against the capture.** Every judged result quotes AP-2504's own
text (description, AC 1 – AC 4, the Note) or a delivered check-out Story sentence on a point
it redesigns, or an `Answered` question (Q-006, Q-007, Q-009, Q-011). Every point resting on
an `Accepted` question (Q-002, Q-003, Q-004, Q-005 field list, Q-008 message / invoice / PDF,
Q-010, Q-012) is marked *record-and-accept* and fails only on an objective fault or contrary
AC text — none fails on a value merely seen on 2026-11-03. Q-014 is record-only in
AP2504_001, _009 and _010. The withdrawn-route rule has two parts (reworked 2026-11-19 on
reviewer R2 round 1 F-1): **(a)** AP2504_001 and AP2504_010, which judge the row action, end
BLOCKED (no bug, never PASS) when the row menu no longer offers "Generate Contract" or an
address no longer opens the page; **(b)** every other case (003 – 009, 011) records a missing
row action (Q-014, screenshot), types the page address and continues, and ends BLOCKED
"per-row route withdrawn (D-3, Q-014)" only if the typed address does not open the contract
page. An error page or HTTP 5xx is a FAIL in both. No case judges the quote-level check-out
`/quote/{id}/checkout`. No guessed answer was found. Expected results no longer judge
wording no Story states: the financing card is judged as "a summary of the financing
(recorded word for word) with its detailed fields hidden" (AP-2546), and the co-owner card
as values that can be changed inline or through a card control (AP-2550) — F-2.

**Plan-level exclusion, not a gap.** REQ-004 criterion 3 also quotes AP-2559 (an invalid
vehicle value is shown in the vehicle card). No case empties the VIN: the plan (§2.2, §9)
excludes changing the VIN because every quote is built on the shared vehicle 915 and
AP-2544 saves the VIN to that vehicle — an accepted empty VIN would wipe the shared
record. The client-card side of the same criterion is covered by AP2504_008, and AP-2559's
own run in this batch tests the vehicle card. Listed as Pass 2 proposal 1 with a safe setup.

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every Requirement row cites REQ-001 – REQ-005, an AC, the Note, or a question ID that exists in the analysis.

**Unresolved Open Questions affecting coverage:**
- Q-001 (Blocking, Open) — acceptance criterion 1 names "the Extended Warranty row actions" for the GAP page; AP2504_002 stays BLOCKED, and the story cannot move to Ready for release until it is answered (asked on AP-2504 in comments 19460 and 19533; AP-2567 / AP-2551 do not settle it).
- No other question is Open. The Accepted ones limit what can fail: a missing premium line in the Product summary (Q-003), a financing field that is simply absent (Q-005), or a different success message (Q-008) would be recorded, not failed.
- Q-014 (Accepted, record-only) — if the build has withdrawn only the per-row action, only AP2504_001 and AP2504_010 end BLOCKED (not PASS), and REQ-001 / REQ-005's row-action criteria stay unjudged; the other cases reach the page by its typed address and run. They end BLOCKED only when the typed address also fails to open the contract page. The plan states this risk. (Reworded 2026-11-19, reviewer R2 round 1 F-5.)

**Structure check.** 11 cases in 3 files (5 / 5 / 1), IDs AP2504_001 – 011 without gaps,
2 – 5 steps each, every case ends on a `[Verification]` step, every dynamic record (client,
quote, financing, GAP / creditor quote, co-applicant, contract) is created in a
`[Pre-Condition]` step with its values, and every case carries a Revisions row for the
2026-11-19 re-design. No credential value appears in any file.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | Submitting the GAP page with the VIN emptied shows the error in the "Vehicle information" card, opens the card if it is collapsed, and creates no contract — on a quote built from its own new inventory vehicle | Negative testing (deliberately giving invalid input) | A dealer who clears the VIN could get a contract with no VIN, or an error hidden inside a collapsed card (AP-2559, AP-2550). Medium, not High: AP-2559's own run tests the vehicle card in this batch, and the case needs a dedicated inventory vehicle (about 3 extra minutes) so the shared vehicle 915 is never touched | Medium |
| 2 | With both the per-row GAP route and the quote-level check-out available, generating the GAP contract through one leaves no "Generate Contract" for GAP through the other | Decision table (two conditions that interact — which route, and whether a contract already exists) | Both routes now exist side by side (Q-014); if each checks only its own state, a dealer could create two Chubb GAP contracts — two premiums — for one loan. Medium: the expected behaviour is not stated, so the result would be record-only, and it leaves a contract on Dev | Medium |
| 3 | Double-clicking "Generate Contract" on the GAP page creates only one GAP contract | Error guessing (trying what commonly breaks software) | Without a double-submit guard the dealer could create two contracts for one loan. Expected behaviour not stated; each try leaves contracts on Dev | Medium |
| 4 | After a successful GAP contract, browser Back and a second "Generate Contract" do not create a second contract | State transition (checking the system ends in the right state after an action) | The page stays in the browser history after the contract is made; re-posting it could duplicate the contract. AP2504_009 types the address again but never re-submits | Medium |
| 5 | A quote with both a GAP and a creditor quote: generating the GAP contract leaves the creditor row's "Generate Contract" working, and vice versa | Cross-entity (checking one feature's output is read correctly by the next) | Both products share `/quote/{id}/insurance/create-contract…` and one financing; generating one could consume or overwrite the other's quote, losing a sale | Medium |
| 6 | Typing the GAP page address for a quote that has a financing but no GAP quote does not end on an error page | Error guessing | A dealer following an old link or bookmark would get an HTTP 500 page instead of a message — a pattern already seen on Dev for other contract routes (AP-2518, AP-2553) | Medium |
| 7 | The GAP page address with another dealership's quote id is refused | Security (trying to reach data the user should not see) | A dealer could read another dealership's client and loan details on the pre-filled page. Not runnable today: no other dealership's quote id is known on Dev (`test-data`, AP-2496 fact) | Medium |
| 8 | A co-owner value edited on the GAP page before a successful contract reaches (or does not reach) the quote's co-applicant | State transition | AP-2545 says a successful contract updates the quote's client; it says nothing about the co-applicant, so a co-owner correction could be lost or wrongly saved. Record-only (no Story states it) | Low |
| 9 | A GAP quote older than 10 days shows the contract service's refusal as a message on the redesigned page, not an error page | Boundary value analysis (testing the exact edge of an allowed range) | The Chubb service refuses a quote "at least 10 days older than the original quote date"; the redesigned page might no longer display that refusal. Needs a quote aged 10+ days, so it cannot run in one session | Low |
| 10 | The redesigned GAP page's card headings and "More" read correctly in French (`?_locale=fr`) | Equivalence partitioning (testing one value from each group that should behave the same) | Quebec dealers working in French could see untranslated headings; on 2026-11-03 five financing labels stayed English in French (AP-2538). The story names no French text, so record-only | Low |

Two proposals were considered and dropped as already covered: "the financing card can be
collapsed again after More" (no Story states it; AP2504_006 judges the open and read-only
states) and "Download all documents includes the GAP contract" (already HTTP 500 on Dev for
every quote, AP-2496 — it would only re-find that defect). Nothing past the top 10 was
dropped.

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Negative testing | Give the system input it should refuse and check that it refuses it safely and clearly. |
| Decision table | List the combinations of two or more conditions that change the outcome, and test each combination. |
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Boundary value analysis | Test the exact edges of an allowed range, where off-by-one mistakes hide. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Security | Try to get at data or actions the current user should not be allowed to reach. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

---

## Recommendation

The eleven re-designed cases are ready for execution as they stand. Every acceptance
criterion and every superseded point named in the analysis has a case; no case asserts an
answer to an open question; the one case that cannot be judged (AP2504_002) is BLOCKED on
the Blocking question Q-001 at design time; and the cases never touch the quote-level
check-out route except to record its address. None of the ten Pass 2 proposals is High —
they guard against behaviour the ticket does not state, several would leave extra Chubb
contracts on Dev, and the one tied to a quoted sentence (proposal 1, the VIN error) is
tested by AP-2559's own run — so none needs promoting before execution. If one is promoted
later, take proposal 2 (two routes, one contract) and proposal 1 first: the first can cost a
dealer a duplicated insurance sale now that both routes exist, and the second closes the
only part of REQ-004 criterion 3 this ticket leaves to another run.
