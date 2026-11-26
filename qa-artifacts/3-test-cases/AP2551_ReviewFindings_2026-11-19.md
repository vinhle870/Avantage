# Test Case Review — AP2551

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2551_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2551_test-plan.md, qa-artifacts/3-test-cases/AP2551_TestCases_001-005.md, qa-artifacts/3-test-cases/AP2551_TestCases_006-008.md; knowledge: `domain` (qa-docs/quote-creation.md — Dev sections 2026-11-02 to 2026-11-19), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md)

The ticket's real acceptance criteria were retrieved (four GIVEN/WHEN/THEN blocks and three
images), so this review checks against real criteria, not placeholders. Every requirement
has at least one test case; REQ-005's only case is BLOCKED by Q-002, so that requirement is
designed but cannot yet be proven.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| 1 | AP2551_005 asserts that the check-out page shows errors for the roadside **Stock number** and **In service date**. Those two fields are required on the per-product roadside page (`domain`, 2026-11-07), but nobody has seen them on the check-out page, and Q-007 (Accepted) says the check-out page's required list is unknown. If the page does not ask for them, the case's "all but roadside filled" submit would **succeed and create real contracts** (warranty, Esthetic protection, AutoShield) instead of testing Q-008. The case needs a guard: leave empty the roadside part's required fields **as the page shows them** (record which); if the page shows no product-specific required field, do not submit — mark the case BLOCKED "no product-specific required field on the check-out page" | REQ-003 AC 1 | High | A case built on an assumed field list either fails falsely or creates three real contracts the plan did not budget for |
| 2 | AP2551_004 has the same dependency: its *Fields left empty* (Stock number, In service date, Financing company, Last name) are taken from the per-product pages. If none of them is a required field on the check-out page, its submit is not a "required fields empty" submit and would create real contracts. The case needs the same guard: confirm at least one field the page marks required is empty before clicking submit; otherwise do not submit and mark it BLOCKED with the reason | REQ-003 AC 1 | High | An unplanned generate-all run with real outside-provider contracts, and a REQ-003 result that does not test REQ-003 |
| 3 | The analysis recommends testing REQ-001 also "with a quote where only one of several products is left without a contract". AP2551_007 checks the header with two of three products still open, not one. The criterion's own wording ("at least 1") is covered by AP2551_001 and AP2551_007; the exact one-left boundary is not | Analysis risk recommendation (AC 1 already has test cases) | Low | A button that disappears when only one product is left — unlikely, since the rule is "at least one" |

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every test case cites REQ-001 to REQ-005 or Q-001 to Q-012 as they appear in the analysis.

**Unresolved Open Questions affecting coverage:**
- **Q-002** (Blocking, Open — posted on AP-2551 on 2026-11-19, comment 19596) — blocks AP2551_008, the only REQ-005 case. Until it is answered, nothing proves REQ-005; AP2551_006 step 5 records the header after generation so the answer can be checked without another generate-all run.
- **Q-012** (Info, Open) — which AutoShield server Dev calls. Not a coverage gap, but AP2551_006 and AP2551_007 create AutoShield contracts; both carry the stop rule.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | Opening `/quote/{id}/checkout` by address on a quote whose products are all contracted (AP2551_006's quote, after step 5) shows no submit control, or a submit that creates no second contract — read-only, no submit | State transition | A dealer who bookmarked or went back to the check-out page could start a second generation and bill the client twice | Medium — real duplicate contracts at providers, but it needs a stale page to happen |
| 2 | After the first click on the check-out submit control, record whether the control disables or shows a wait state (in AP2551_006 step 3 — observe only, never click twice) | Error guessing | A 20–90 s submit with an active button invites a second click, which could create a second set of contracts at AutoShield and Chubb | Medium — likely on a slow submit; observing costs nothing |
| 3 | An outside provider refuses one product during a fully filled submit (e.g. Home phone typed without dashes, `5145550009`, which AutoShield refuses on the roadside page) — record which contracts exist afterwards | Error guessing · Cross-entity | A half-generated quote: warranty and Esthetic contracts made while the roadside one failed, with no clear message to the dealer. AP-2551 does not state the expected result, so it would be record-only | Medium — partial contracts are costly, but no AC defines the expected behaviour |
| 4 | After the failed submit of AP2551_004, fill the missing fields and submit again — every contract is created once | State transition | A page that keeps a stale error state or loses the entered values after a refusal, so the dealer cannot finish the quote | Medium — common recovery path; it would add one generate-all run |
| 5 | An archived quote with products without contracts — record whether the header still offers "Generate Contract" | Equivalence partitioning | Contracts generated on a quote the dealer has cancelled | Low — archiving is a separate flow and the AC does not mention it |
| 6 | The check-out page and its error messages in French (`?_locale=fr`) | Equivalence partitioning | French-speaking dealers see untranslated labels or messages; the ticket's own images are French | Low — wording is not judged by AP-2551 (Q-009, Q-010) |
| 7 | The invoices raised by a generate-all submit match what the per-product pages raise (warranty and Esthetic protection invoice amounts) | Cross-entity | A dealer billed differently depending on which button they used | Low — contract contents are out of scope; ids are already logged in AP2551_006 |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

No more candidates surfaced beyond these seven.

---

## Recommendation

The set covers every acceptance criterion and keeps the real-contract runs to two (AP2551_006
and AP2551_007), but it is **not ready to execute as-is**: Pass 1 items 1 and 2 must go back to
the designer first. AP2551_004 and AP2551_005 assume the check-out page asks for the same
required fields as the per-product roadside page; if it does not, their "failed" submits would
succeed and create real AutoShield and warranty contracts, and they would no longer test
REQ-003. Each needs a guard — confirm a field the page marks required is empty before
submitting, otherwise do not submit and mark the case BLOCKED. No Pass 2 proposal is High;
proposals 1 and 2 (Medium) can be folded into AP2551_006 as observe-only steps without
another generate-all run, if the designer has room.
