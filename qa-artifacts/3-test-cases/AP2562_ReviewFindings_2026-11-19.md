# Test Case Review — AP2562

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2562_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2562_test-plan.md, qa-artifacts/3-test-cases/AP2562_TestCases_001-005.md, qa-artifacts/3-test-cases/AP2562_TestCases_006-007.md; knowledge sources `domain` (qa-docs/quote-creation.md — vehicle-first "Create a quote" form, inventory add form, checkout page of 2026-11-15), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md)

The real acceptance criteria were retrieved (four Given / When / Then blocks with their images,
transcribed word for word), so these findings are checked against the ticket's own text. The
seven cases cover every acceptance criterion. The main result of AC block 1 (REQ-001) is BLOCKED
by the Blocking question Q-003 and cannot be judged until the author answers; its objective
checks are judged in a separate case.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

Traceability, criterion by criterion:

| Requirement / criterion | Test cases |
|---|---|
| REQ-001 criterion 1 (AC block 1 — the checkout shows what needs to be completed) | AP2562_001 — BLOCKED by Q-003 |
| REQ-001 criterion 2 (no contract, no redirect to the details page, no error page) | AP2562_002 (steps 3–5) |
| REQ-002 (a) flash, (b) form hidden, (c) VIN as typed, (d) no VIN error (AC block 2) | AP2562_003 (steps 3–4) |
| REQ-002 converse — empty VIN not confirmed as saved | AP2562_004 |
| REQ-003 (a)–(d) (AC block 3) | AP2562_005 (steps 3–4) |
| REQ-003 converse — empty Email not confirmed as saved | AP2562_006 |
| REQ-004 (a) a contract per product, (b) land on `/quote/{id}/details` (AC block 4, Q-009) | AP2562_007 |
| Test plan — refused-click rule (Q-010), submit guard | AP2562_002 |
| Test plan — VIN on the vehicle record (Q-015), landing page (Q-004), container (Q-005), button (Q-002) | Recorded in AP2562_002, _003, _005 |
| Test plan — no second contract for one product | AP2562_007 step 4 |
| Test plan — empty-VIN fallback (R1 F-2) | Shared build values, both files; AP2562_001–_004 |

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| — | None. Every acceptance criterion and every test-plan item traces to at least one test case | — | — | — |

**Guessed expected results:** none found. Two expected results go beyond the AC text and were
checked against the capture: AP2562_004 and AP2562_006 expect an error for an empty VIN / Email.
The AC text says nothing about a save with those fields empty, but AC block 1's image
(`image-20261113-022346.png`) shows the same checkout forms with "VIN*" and "Email*" marked
required and "This value should not be blank." under each, so the expectation comes from the
ticket's own image, and the wording is recorded, not asserted. The landing page after a save,
the button meant by AC block 1 and the form's container are recorded only in every case; no case
asserts AP-2567's step indicator or redirects.

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every case cites REQ-001 to REQ-004 and AC blocks 1–4, which exist in the analysis and the capture.

**Unresolved Open Questions affecting coverage:**
- Q-003 (Blocking) — still open, posted on AP-2562 on 2026-11-19 (comment 19600); AP2562_001 is BLOCKED. Until it is answered, nobody can confirm whether the checkout should show the VIN and client errors on one page or step the dealer through them.
- Q-002 (Judgement) — which "Generate contract" AC block 1 means is recorded in AP2562_002.
- Q-004 (Judgement) — where the dealer lands after a save is recorded in AP2562_003 and _005.
- Q-005 (Judgement) — inline form or modal is recorded in AP2562_003 to _006.
- Q-012 (Info) — whether the header "Generate Contract" stays after generation is recorded in AP2562_007.
- Q-014 (Info) — Dev's AutoShield target; AP2562_007 uses no AutoShield or Chubb product, and the stop rule applies.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | Contracts generated after the client was saved on the checkout carry that client's name and the quote's VIN — one quote taken through the whole process: no client → save client on the checkout → "Generate contract" | Cross-entity | AP2562_007 starts from a quote whose client was made on the old client form, so no case proves that a client saved **on the checkout** reaches the contracts; a contract issued with a blank or stale client would go to the insurer and the client. Priority High because it is the process the ticket is named for. To keep one generate run, this could replace AP2562_007's set-up (vehicle-first quote with VIN `2T1BURHE0NC562007`, client saved on the checkout) rather than add a second run | High |
| 2 | Double-clicking "Generate contract" on a complete checkout creates one contract per product, not two | Error guessing | A second click before the redirect could issue duplicate contracts and invoices the dealer must cancel. Medium because it costs a second set of real contracts to test | Medium |
| 3 | After saving the VIN on a quote that still has no client, the client errors are still shown (or the dealer is sent to the client step) | State transition | A save that clears every error would let the dealer believe the checkout is complete while the client is still missing. Medium because AP2562_003 records but does not judge the remaining errors (AP-2559 AC 5 owns their layout) | Medium |
| 4 | "Back" from the checkout with a VIN typed but not saved leaves the quote's VIN empty | State transition | A form that saves on leaving would store a value the dealer abandoned. Low because AP-2562 says nothing about leaving | Low |
| 5 | A VIN typed in lower case or with spaces around it is stored and shown exactly as accepted | Equivalence partitioning | A VIN silently changed on save would differ from the vehicle's real VIN on the contract. Low because AP-2562 defines no VIN format | Low |
| 6 | Re-opening the client form after a save shows the saved values, not empty fields | State transition | A dealer correcting one value could wipe the others without noticing. Low because AP2562_005 already reads the saved values from the page | Low |
| 7 | The flash messages and errors of the checkout appear in French with `?_locale=fr` | Equivalence partitioning | A Québec dealer would see English confirmations. Low because AP-2562 names no language | Low |
| 8 | "Generate contract" with the VIN and client complete but a product field empty creates no contract for any product | Decision table | A partial generation would leave the quote half-contracted. Low here because AP-2551 (AP2551_005) already tests it on the same page | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Decision table | Work through every combination of two or more settings that interact, so no combination is left untried. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

No further candidates surfaced; nothing was dropped.

---

## Recommendation

The seven cases are ready to execute as they stand: every acceptance criterion has a case, and
the one Blocking question is handled by a BLOCKED case plus a separate case for what holds under
both Stories. One Pass 2 item is High — proposal 1, a client saved on the checkout reaching the
contracts. It can be added without a second generate run by changing AP2562_007's set-up to a
vehicle-first quote whose client is saved on the checkout. Proposals 2 and 3 are worth adding if
the reviewer accepts the extra contracts (2) or wants the remaining errors judged here (3).
