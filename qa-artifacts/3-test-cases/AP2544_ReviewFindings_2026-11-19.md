# Test Case Review — AP-2544

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2544_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2544_test-plan.md, qa-artifacts/3-test-cases/AP2544_TestCases_001-005.md, AP2544_TestCases_006-010.md, AP2544_TestCases_011-013.md; knowledge sources `domain` (qa-docs/quote-creation.md, qa-docs/vehicle-details.md, qa-docs/chubb-insurance.md), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md)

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
| REQ-001 — AC 1 and the five-product list | AP2544_001 – _005 (one per product) |
| REQ-002 — AC 2 (edit-form inputs, no "Manufacturer warranty", read-only except VIN) | AP2544_001 – _005, steps 4 – 5 |
| REQ-003 — AC 3 (pre-filled from the quote's vehicle) | AP2544_001 – _005 step 5; AP2544_007 |
| REQ-004 — AC 4 (In service date input in the card, Roadside included by Q-013) | AP2544_001 – _005; AP2544_009 |
| REQ-005 — AC 5 (VIN required, date optional, contract as usual, VIN and date saved on `vehicle`) | AP2544_006 – _010, _013 |
| REQ-006 — Roadside exception (both required; Purchase / Delivery date inputs in Product Summary; saved in `quote_vehicle`) | AP2544_011, _012 |

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| — | None found. No acceptance criterion is without a test case, and no expected result asserts a point the capture leaves open without an `Answered` question behind it | — | — | — |

Checks made for guessed answers: the card name accepts both AC spellings (Q-003, Open); "above"
is judged with the column taken from image A1 (the arrow to the top of the left column, analysis
REQ-001 criterion 3); the price check uses the quote's price because AC 3 says "the quote’s vehicle
information" (analysis REQ-003); the message location in AP2544_008 and _011 rests on Q-012's
quoted AP-2559 sentence; the Roadside date placement rests on Q-013. Collapse, rendering, extra
fields, date format, a duplicate VIN and the saved Purchase date are recorded, not judged (Q-004,
Q-005, Q-006, Q-008, Q-010, Q-011 — all Accepted).

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every case cites REQ-001 to REQ-006 and question IDs that exist in the analysis.

**Unresolved Open Questions affecting coverage:**
- **Q-009** (Judgement, Open) — no screen is known to show an In service date saved on the inventory vehicle. AP2544_007 can prove a saved date only if the new quote's Generate Contract page pre-fills it; an empty field there is recorded as "not observable" and not judged. Until the product owner names a screen, a date that is never saved could go unseen.
- **Q-003** (Judgement, Open) — the card's spelling. Either spelling passes in AP2544_001 – _005, so no result waits on it.
- **Q-007** (Info, Open) — the pull-request review comments outside Jira. No result depends on it.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | A roadside contract generated with a changed VIN saves the new VIN, and its In service date, on the inventory vehicle | Equivalence partitioning — the five products' pages are separate forms posted to separate handlers, so "saves the VIN in `vehicle`" is one class per page; only the warranty page is tested for it (AP2544_006). Roadside is the exception product, with its own form and the required date | A roadside dealer corrects the VIN at check-out, AutoShield gets the new VIN, but the inventory vehicle keeps the old one, so every later contract for that car — of any product — starts with the wrong VIN. Priority High because Roadside is the one page AC 5's saving rule meets the required date and the page was rebuilt this week (AP-2518) | High |
| 2 | Esthetic, GAP and creditor contracts generated with a changed VIN each save the new VIN on the inventory vehicle | Equivalence partitioning — same reasoning as #1 for the three remaining pages (AP2544_008 – _010 keep the VIN unchanged) | A VIN corrected on one of these pages goes onto the contract only, and the next quote on the vehicle repeats the wrong VIN. Medium: these pages post one shared Chubb form (GAP / creditor) or were already mapped as saving the VIN field, so one representative check would catch most of the risk | Medium |
| 3 | The generated contract carries the VIN typed at check-out, not the old one | Cross-entity — check that what the page saves is what the next screen (the contract list or contract page) reads | The vehicle is updated but the contract sent to the insurer still holds the original VIN, so a claim cannot be matched to the car. Medium: visible on `/road-side-protection-contracts` (VIN column) and the warranty list without extra setup | Medium |
| 4 | A malformed In service date (`2023-13-45`, or letters) is refused with a message, not an error page | Error guessing — typing what commonly breaks a date field | The page answers HTTP 500 (as the warranty page already does for an empty Start Date) and the dealer loses everything typed on the page. Medium: a date field with a typed text box invites it | Medium |
| 5 | On the roadside page an In service date outside the vehicle's year is refused before AutoShield is called | Boundary value analysis — test the exact edges of an allowed range: the last day of the year before (`2021-12-31`) and the first day of the year after (`2023-01-01`) the 2022 vehicle year shown in the field's hint | A date AutoShield rejects gets through the page and fails after a 20–30 s wait, or is accepted and misdates the coverage. Low: the rule comes from a field hint, not from the AC (Q-008 Accepted) | Low |
| 6 | Double-clicking "Generate Contract" on the roadside page creates one contract, not two | Error guessing — the 20–30 s AutoShield call invites a second click | Two AutoShield contracts for one sale. Low: not changed by AP-2544, and the same risk existed before the card change | Low |
| 7 | A VIN of the wrong length (16 characters) or in lower case is refused or normalised on the contract page | Equivalence partitioning — invalid VIN classes | A malformed VIN is saved onto the inventory vehicle, where the inventory form itself would refuse it. Low: no Story defines VIN validation on this page (Q-010 covers only the duplicate case) | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Boundary value analysis | Test the exact edges of an allowed range, where off-by-one mistakes hide. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

Seven candidates surfaced; none was dropped.

---

## Recommendation

The thirteen cases cover every acceptance criterion and are executable as written: each builds its
own vehicle, so no shared record's VIN is touched. Coverage is thinnest on REQ-005's "saves the vin
and service date in `vehicle`": only the warranty page is shown to save a changed VIN, and the In
service date can be proved only through a new quote's pre-fill (Q-009). Before execution, promote
**proposal #1** (High — roadside VIN and date saved on the vehicle). Proposals #2 and #3 (Medium) are
worth adding if the run has time, because together they would show that every product saves and sends
the corrected VIN; #4 – #7 can stay in the backlog.
