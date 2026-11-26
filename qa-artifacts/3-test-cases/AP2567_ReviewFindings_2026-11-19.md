# Test Case Review — AP2567

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2567_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2567_test-plan.md, qa-artifacts/3-test-cases/AP2567_TestCases_001-005.md, qa-artifacts/3-test-cases/AP2567_TestCases_006-010.md, qa-artifacts/3-test-cases/AP2567_TestCases_011-015.md; knowledge sources `domain` (qa-docs/quote-creation.md — vehicle-first "Create a quote" form, inventory add form, add-roadside modal, roadside contract page, checkout page of 2026-11-15), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md)

The real acceptance criteria were retrieved (one opening block, one block per step page and four
Summary outcomes, with four images, transcribed word for word), so these findings are checked
against the ticket's own text. The fifteen cases reach every acceptance criterion. Three of them
(AP2567_002, _010, _011) are BLOCKED at design by the Blocking questions Q-001, Q-002 and Q-003,
because three QC Stories describe different pages for the vehicle and client. Their objective
checks are judged in separate cases, so what is BLOCKED is only the page the dealer is sent to and
lands on — not whether data is saved correctly or whether a contract is wrongly created.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

Traceability, criterion by criterion:

| Requirement / criterion | Test cases |
|---|---|
| REQ-001 c1 — details "Generate Contract" → Summary (Step 4) on a valid quote | AP2567_001 |
| REQ-001 c2 — one invalid section → that section's step; VIN + client combination | AP2567_004, _009, _012 (single section); AP2567_002 — BLOCKED by Q-003 |
| REQ-001 c3 — no error page, the click creates no contract | AP2567_001, _003 |
| REQ-002 c1 — vehicle page and landing after "Save" | AP2567_010 — BLOCKED by Q-001 |
| REQ-002 c2 (a)–(d) — VIN as typed, no VIN error, no form left, confirmation | AP2567_005 |
| REQ-002 c3 — blank VIN refused, nothing saved | AP2567_006 |
| REQ-003 c1 — client page and landing after "Save" | AP2567_011 — BLOCKED by Q-002 |
| REQ-003 c2 (a)–(d) | AP2567_007 |
| REQ-003 c3 — blank required client field refused | AP2567_008 |
| REQ-004 c1 — Products "Save" keeps values, lands on the Summary | AP2567_013 |
| REQ-004 c2 — one form, one "Save" (Q-013) | AP2567_013 step 3 |
| REQ-004 c3 — blank required product field refused | AP2567_014 |
| REQ-005 c1 — invalid vehicle → Step 1 | AP2567_010 — BLOCKED by Q-001 (and AP2567_002 for the combination, Q-003) |
| REQ-005 c2 (a)–(c) | AP2567_004 |
| REQ-006 c1 — invalid client → Step 2 | AP2567_011 — BLOCKED by Q-002 |
| REQ-006 c2 (a)–(c) | AP2567_009 |
| REQ-007 c1–c2 — invalid product → Step 3, no contract, no value changed | AP2567_012 |
| REQ-008 c1–c2 — Summary with "Generate Contract"; one click issues every contract, lands on details | AP2567_015 |
| REQ-008 c3 — no contract while a section is invalid | AP2567_003, _004, _009 (refused-click rule, Summary reached while invalid), _012, _013, _014 |
| REQ-009 c1 — four steps, in order, current step matches the page | AP2567_001, _012, _013, _015 (judged); AP2567_002, _010, _011 (BLOCKED pages) |
| REQ-009 c2 — step marking, clickable steps (Q-011) | Recorded in every case by the *reading the wizard* rule |

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| — | None. Every acceptance criterion and every judged criterion of the analysis has at least one test case, and every expected result was checked against the capture or an `Answered` question (see the note below) | — | — | — |

**Expected results checked for guessed answers.** Each judged expected result rests on the
capture or an `Answered` question: the Summary landing (AC "redirected to the checkout summary
page (Step 4)", Q-004 for REQ-001 / REQ-004), the confirmation flash for vehicle and client
(Q-005 Answered), the blank VIN as invalid (Q-006 Answered), one products "Save" (Q-013 Answered,
AP-2567's own Step 3 sentence), the generate landing (Q-010 Answered). Two wordings were looked at
closely and kept:
- AP2567_014 step 3 says the dealer "is not shown the Summary as ready to generate" after a
  refused products save. It follows from the capture: only "validated information" is saved, and
  the Summary that then finds an invalid product sends the dealer to Step 3 (REQ-007). The page
  and step shown are recorded, not judged.
- AP2567_003 step 3 says the dealer is not left on `/quote/{id}/details` after the click. Every
  Story in conflict (AP-2567, AP-2559, AP-2560, AP-2562) takes the dealer to a checkout page, so
  this holds whichever one governs.

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every case cites REQ-001 – REQ-009 and questions Q-001 – Q-016 that exist in the analysis.

**Unresolved Open Questions affecting coverage:**
- Q-001 (Blocking) — still open; AP2567_010 is BLOCKED. Until it is answered nobody can say whether the vehicle should be edited on a Step 1 page (AP-2567) or in a modal on the checkout (AP-2559), or where the dealer lands after saving it.
- Q-002 (Blocking) — still open; AP2567_011 is BLOCKED. The same for the client (AP-2560).
- Q-003 (Blocking) — still open; AP2567_002 is BLOCKED. The landing for a quote with no VIN and no client (AP-2562).
- Q-015, Q-016, Q-017 (Info) — no test result depends on them. Q-016 (which AutoShield server Dev calls) sets the stop rule for AP2567_015.
- Data risk, not a question: whether Dev saves a quote with an **empty VIN**, and whether a client can be added to it. AP2567_002 – _006 and _010 depend on it; a refusal is BLOCKED "test data not on Dev", so in the worst case six of fifteen cases end BLOCKED for data. The set would then still judge REQ-001, REQ-003, REQ-004, REQ-006 – REQ-009, but nothing about the vehicle (REQ-002, REQ-005).

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms. These are what a senior tester
would test, not confirmed requirements._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | The Stock number and In service date typed on the Products step are the ones on the AutoShield contract | Cross-entity | AP2567_013 proves the values are stored and AP2567_015 proves a contract exists, but no case reads the contract itself. If the generate step sent the old (empty) or another product's values, AutoShield would issue a policy with a wrong stock number or start date, and the dealer would not see it. Priority High because the analysis gives this as REQ-004's reason ("a wrong or lost value produces a wrong contract") and it needs no extra generate run — it can be read in AP2567_015 step 5 from the roadside contract list or detail | High |
| 2 | Pressing the Summary's "Generate Contract" twice quickly issues one contract per product, not two | Error guessing | A double submit would create two AutoShield policies and two invoices for one sale. Priority Medium, not High: AP2567_015 step 5 already fails on "two contracts" for one product, and testing a real double-click costs a second generate run; recording whether the button disables after the first click in AP2567_015 would catch most of it for free | Medium |
| 3 | Clicking wizard step "4 Summary" from the Products step of an invalid quote and pressing its "Generate Contract" creates no contract | State transition | If the wizard lets the dealer jump past an invalid step (Q-011 says jumping is recorded) and the Summary then generates, contracts go out with missing product fields. The refused-click rule would catch it, but only if a case actually tries the jump; today the cases only try it when the build lands on a Summary by itself | Medium |
| 4 | The wizard shows the four steps on the page where the vehicle or client form is opened | Equivalence partitioning | REQ-009 says every checkout page shows the wizard. The judged cases read it on the Summary and Products pages only; on the vehicle and client pages (AP2567_005, _007, _009) the current step is recorded but the presence of the four steps is not judged, although it holds under every Story that has a wizard. A vehicle step page with no wizard would ship unnoticed while Q-001 / Q-002 are open | Medium |
| 5 | A Products step error on an Esthetic protection (not only Roadside) sends the dealer to Step 3 | Equivalence partitioning | Only the Roadside product is used to make the Products step invalid. If the redirect works for AutoShield fields but not for in-house products (for example a Financing company the Permaplate contract needs), a dealer could reach the Summary with an Esthetic protection that cannot be contracted. Which fields are required is Q-008 (Accepted), so the case would record the fields first | Medium |
| 6 | The "Back" link on a checkout step returns to the quote details without saving the form or creating a contract | Error guessing | A "Back" that posts the half-filled form or triggers generation would store partial data or issue contracts the dealer did not ask for | Medium |
| 7 | A client saved on the Client step is the client printed on the generated contract | Cross-entity | AP2567_015 uses a client made on the client form; no case generates after a client saved on the checkout. AP2562_007 covers this chain for AP-2562, so priority stays Medium for AP-2567 | Medium |
| 8 | A quote with a missing client and an invalid Roadside product: the order of the steps and that both are fixed before the Summary allows generation | Decision table | With two invalid sections the Summary must send the dealer to each in turn; a build that forgets the second one would let the dealer generate with an incomplete product. The order itself is Q-009 (Accepted, recorded) | Low |
| 9 | Leaving the checkout after saving the vehicle and coming back later keeps the saved VIN and goes straight to the next invalid step | State transition | A wizard that only keeps progress in the browser session would make the dealer redo steps, or show a stale error | Low |
| 10 | The wizard step names and errors appear in French with `?_locale=fr` | Equivalence partitioning | Quebec dealers use the French interface; untranslated step names ("Vehicle", "Client", "Products", "Summary") would ship. Not in AP-2567's text, so Low | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Decision table | Work through every combination of two or more settings that interact, so no combination is left untried. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

> 2 additional lower-priority candidates not listed: a quote whose products already all have contracts (AP-2551 Q-002 / Q-012, recorded elsewhere) and a very long Stock number (no length limit is stated anywhere).

---

## Recommendation

The set is ready to execute once the review gate is decided. Pass 1 found no acceptance criterion
without a test case, and no expected result that rests on a guess. The highest-value addition is
Pass 2 #1 (High): read the Stock number and In service date on the AutoShield contract created by
AP2567_015 — it closes the gap between "the value was saved" and "the contract carries it" at no
extra contract cost. Everything else is Medium or Low and can wait for the backlog.

> **Gate B decision (2026-11-19T06:18:53Z, rule B2, by reviewer — R2 round 1):** Pass 2 #1 (High) promoted into
> AP2567_015 step 5 as record-and-accept (no new case, no second generate run). Not promoted:
> Medium #2–#7 (including #2 — R2 F-4: rule B2 promotes only High proposals), Low #8–#10.
Execution should also expect up to six cases to end BLOCKED "test data not on Dev" if Dev refuses an
empty VIN; that would be a data limit, not a product result.
