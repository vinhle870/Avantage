# Test Case Review — AP-2559

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2559_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2559_test-plan.md, qa-artifacts/3-test-cases/AP2559_TestCases_001-005.md, AP2559_TestCases_006-010.md; knowledge sources `domain` (qa-docs/quote-creation.md — the quote check-out page, the vehicle-first "Create a quote" form, the warranty and GAP modals, Dev 2026-11-01 to 2026-11-15), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md)

**Standing caveat:** AP-2559 has a real acceptance-criteria field (six Given / When / Then statements), so the
findings below are checked against the ticket's own text. But **five of the six statements (REQ-001 to
REQ-005) cannot be judged yet**: Q-015 (Blocking, Open, posted 2026-11-19) asks whether AP-2559's Vehicle
card or the later Story AP-2567's Vehicle step page governs the vehicle part of the check-out page. Seven
of the ten cases are therefore BLOCKED at design. Only the three REQ-006 cases (the "Financing
information" card) can run in this cycle, so a pass in this cycle proves only that the financing card
is hidden — it proves nothing about the Vehicle card.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

Every requirement traces to at least one test case:

| Requirement / AC | Test cases |
|---|---|
| REQ-001 AC 1 — a missing VIN is reported in the Vehicle card | AP2559_001 (also _002, _004 – _007 reach the same state as set-up) — BLOCKED by Q-015 |
| REQ-002 AC 2 — an invalid-vehicle submit shows the error in the vehicle card | AP2559_002 (empty VIN, and no contract created), AP2559_003 (malformed VIN, Q-004 record-and-accept) — BLOCKED by Q-015 |
| REQ-003 AC 3 — vehicle errors only in the vehicle card | AP2559_004 — BLOCKED by Q-015 |
| REQ-004 AC 4 — edit opens a modal with limited fields | AP2559_005 — BLOCKED by Q-015 |
| REQ-005 AC 5 — save flashes success, re-validates, shows the remaining errors | AP2559_006 (flash, VIN shown, other errors kept), AP2559_007 (VIN kept after reload) — BLOCKED by Q-015 |
| REQ-006 Additional fixes — no "Financing information" card without GAP / Creditor | AP2559_008 (with a financing), AP2559_009 (no financing); AP2559_010 records the GAP case (Q-013) |

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| 1 | Q-003's "other values" — the analysis says vehicle values other than the VIN (price, delivery date, mileage, designation) are recorded at execution, but no step records them: AP2559_001 records only the VIN error. A vehicle-first quote has no delivery date and no stored price, so the vehicle card may list more errors than the VIN | Q-003 (analysis, Accepted) | Low | The author would not learn which other vehicle values the build treats as missing, so a missing delivery-date error in the wrong card would go unrecorded. Not an acceptance-criterion gap: AC 1 is covered for the VIN by AP2559_001 |

Checks made for guessed answers: the VIN as the missing value is Q-003's Answered part (AP-2562 AC and
the AC 1 image); "only" in AP2559_004 is Q-007 (Answered, AP-2559's own word); "modal" in AP2559_005 is
Q-009 (Answered, AC 4 and its image). The arrival-or-submit timing (Q-002), the card heading (Q-006), the
modal's field list (Q-008) and a card headed "Financing" (Q-012) are record-only in every case that meets
them. The error wording (Q-005), the malformed VIN (Q-004), where the VIN is saved (Q-010), the flash
wording (Q-011) and the GAP case (Q-013) are record-and-accept. Two expected results go slightly beyond
the AC text and rest on objective faults rather than on an answer: AP2559_002 step 5 (a refused submit
creates no contract — a contract would be wrong saved data) and AP2559_005 step 5 (closing the modal
without saving saves nothing — a saved value nobody confirmed). No expected result asserts a guessed answer.

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every case cites REQ-001 to REQ-006 or a question that exists in the analysis.

**Unresolved Open Questions affecting coverage:**
- Q-015 (Blocking) — still open; blocks AP2559_001 – AP2559_007, i.e. every check of the Vehicle card, its errors, the edit modal and the save. Posted on AP-2559 on 2026-11-19 (comment 19597).
- Q-002 (Judgement) — whether the VIN error is shown on arrival is recorded only (AP2559_001 step 3).
- Q-006 (Judgement) — the vehicle card's heading is recorded only (AP2559_001, _002, _004).
- Q-008 (Judgement) — the modal's field list against the AC image is recorded only (AP2559_005).
- Q-012 (Judgement) — a card headed "Financing" is recorded only (AP2559_008, _009, _010); only a card headed "Financing information" can fail REQ-006.
- Q-016 (Info) — decisions outside Jira; no case depends on it.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | A quote with two product cards (Extended warranty and Esthetic protection) and no VIN shows the VIN error in the vehicle card only, in neither product card | Equivalence partitioning | Before the redesign each product's contract page checked the VIN itself (AP-2550 refuses an empty VIN on all five products), so a second product card is the likeliest place for the VIN error to be repeated; with one product card (AP2559_004) that repetition can never show. Reason for High: it is the main defect AC 3 exists to prevent. BLOCKED by Q-015 like AP2559_004 | High |
| 2 | Saving the edit modal with the VIN still empty keeps the modal (or the page) showing the VIN error, shows no success flash and saves nothing | State transition | A save that "succeeds" with an empty VIN would flash success and clear the badge while the vehicle still has no VIN, so the dealer would believe the check-out is fixed. Reason for Medium: AC 5 covers the successful save only. BLOCKED by Q-015 | Medium |
| 3 | The check-out page of a financed quote with only an Esthetic protection (no warranty, no GAP, no Creditor) shows no "Financing information" card | Equivalence partitioning | REQ-006 is only tried with an Extended warranty on the quote; a build that hides the card only when a warranty is present would pass AP2559_008 and still show the card on other product mixes. Reason for Medium: the AC says "without a GAP/Creditor insurance", whatever the other products | Medium |
| 4 | A financed quote with Creditor insurance (no GAP) — record which financing card its check-out page shows | Decision table | AP2559_010 records the GAP half of "GAP/Creditor" only; the Creditor half is a separate combination and a separate product page (Chubb). Reason for Low: Q-013 is Accepted, so the result is record-and-accept either way | Low |
| 5 | A VIN of 18 characters typed in the edit modal — record whether it is refused or cut, and what is saved | Boundary value analysis | A VIN stored with a character added or cut off would go onto every contract of the quote. Reason for Low: Q-004 is Accepted (record-and-accept); an altered stored value is still an objective fault. BLOCKED by Q-015 | Low |
| 6 | A VIN already held by another vehicle of the dealer, typed in the edit modal — record whether it is refused and which vehicle is changed | Error guessing | Saving could re-point the quote to another vehicle record or change a vehicle that belongs to other quotes (the Dev "Create a quote" decoder already re-uses vehicle 863 for a known VIN). Reason for Low: Q-010 is Accepted; must use a VIN created by the case itself, never a shared one. BLOCKED by Q-015 | Low |
| 7 | The check-out page in French (`?_locale=fr`) of a financed quote without GAP / Creditor shows no financing card under its French heading | Error guessing | A hide rule keyed on the English heading text would leave the French card visible. Reason for Low: the ticket names only the English heading, so the French heading would be recorded rather than judged | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Boundary value analysis | Test the exact edges of an allowed range, where off-by-one mistakes hide. |
| Decision table | Work through every combination of two or more settings that interact, so no combination is left untried. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |

---

## Recommendation

The REQ-006 cases (AP2559_008 – _010) are ready to execute in Wave 2 as they stand. The REQ-001 to
REQ-005 cases are complete but stay BLOCKED by Q-015; they cannot run until the author answers. The one
Pass 1 gap (Q-003's other vehicle values) cites only an Accepted question, not an acceptance criterion,
so it is not a promotion trigger; it can be folded into AP2559_001's recording step at the next design
touch. Of the Pass 2 proposals, **#1 (two product cards, VIN error in neither) is High** and would be
the one to promote — it is the defect AC 3 targets, and the current single-product case cannot show it;
it would be designed BLOCKED by Q-015 like the other vehicle cases. #2 and #3 are the next most useful
(Medium): #3 is the only one that could run in this cycle, because REQ-006 is not blocked.
