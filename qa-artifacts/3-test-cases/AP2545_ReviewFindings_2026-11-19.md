# Test Case Review — AP2545

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2545_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2545_test-plan.md, qa-artifacts/3-test-cases/AP2545_TestCases_001-005.md, AP2545_TestCases_006-010.md, AP2545_TestCases_011-012.md; knowledge sources `domain` (qa-docs/quote-creation.md), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md)

The ticket's real acceptance criteria were retrieved (field `customfield_10150`), so this
review checks coverage against confirmed criteria, not against guesses. The twelve cases
are not smoke checks: every card case compares the owner card with the same quote's client
form input by input, and every update case reads the client form just before and just
after the generation.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| — | None. REQ-001 AC 1–2 → AP2545_001, _003, _005, _007, _009. REQ-002 AC 1–4 → the same five card cases (inputs, kinds, pre-fill, edit, both directions of Q-005), plus _012 for pre-fill after an update. REQ-003 AC 1–2 → the five card cases, including collapsed parts of the card. REQ-004 AC 1–3 → AP2545_002, _004, _006, _008, _010, _012 (the update and the hidden values kept), _011 for the refused side | — | — | — |

The test-plan items also trace: the record-and-accept points Q-006 and Q-007 (second part)
are recorded in every card case and in _011; Q-008 in _011; Q-009 in _009 and _010. Q-010
(Info, AP-900 tax) is out of scope by the plan (§2.2) and has no case, which is correct.

**Self-check for guessed answers.** Every expected result was read against the capture and
the Answered questions. None asserts something they do not say: the heading, the same
inputs, the four hidden items and the client update are the ticket's words; pre-fill,
editability and "nothing extra" are Q-003, Q-004 and Q-005; the error inside the owner card
with a count is the AP-2550 sentence quoted in Q-007. Label wording, order, required inputs,
the client after a refused submit and the phone format are record-and-accept, as the
analysis classifies them.

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every case cites REQ-001 – REQ-004 and Q-002 – Q-009 as they appear in the analysis.

**Unresolved Open Questions affecting coverage:**
- None. The analysis has 0 Open questions (7 Answered, 3 Accepted). The Accepted ones
  (Q-006, Q-008, Q-009) are record-and-accept in the cases, never BLOCKED.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | Submitting the roadside (or GAP) contract page with the owner's last name emptied shows the error inside the owner card with a count | Equivalence partitioning | The five pages are five separate forms on Dev (`warranty_finalize`, `permaplate_contract`, `insurance_chubb_contract`, `quote_auto_shield_create_contract`); only the warranty form's error placement is tested (_011), so a dealer on another product could get the error in the wrong card, or no visible error at all, and not know what to fix. Medium because AP-2559/AP-2560 runs also look at error placement | Medium |
| 2 | Clearing an optional owner input that the client holds (Company or Address2) on the card and generating the contract empties it on the client | Equivalence partitioning | Update code that copies only non-empty values would keep the old company on the client, so a dealer who removes a wrong company name on the contract still sees it on every later document. All update cases only change or add values | Medium |
| 3 | Editing the owner's email on the card and generating the contract changes the client's email | State transition | The client's email is where compliance documents and the privacy policy are sent; if the card edit is dropped or saved only to the contract, documents go to the old address. No update case edits the email | Medium |
| 4 | When AutoShield refuses the roadside contract (owner Home phone typed without dashes), the client is left as it was before the submit — record it | Error guessing | Q-008 is Accepted (record only); a refused third-party call that still writes the edited owner to the client would change a client with no contract issued. _011 records this only for a page-level refusal, not a third-party one | Medium |
| 5 | The quote page's "Client" section (`/quote/{id}/details`) shows the updated owner after a generation | Cross-entity | The analysis names the quote page's Client section as a second place the update must show (REQ-004 AC 2 proof); a stale cached display would mislead the dealer although the client form is right. The update cases read only `/quote/{id}/client` | Low |
| 6 | Double-clicking "Generate Contract" on an update case creates one contract and updates the client once | Error guessing | A double submit could make two contracts (two invoices for the buyer) or write the client twice; seen safe on the old Esthetic form (one contract) but not re-checked on the redesigned pages | Low |
| 7 | A client with no Indian status certificate and no Drivers license keeps them empty after a generation | Boundary value analysis | The "kept" check uses filled values only; an update that writes a placeholder (e.g. "N/A") into an empty hidden value would not be caught | Low |
| 8 | Owner inputs filled to their maximum length (e.g. a 255-character last name) are accepted on the card and saved to the client unchanged | Boundary value analysis | A shorter limit on the card than on the client form would cut a long company or address name on the client without telling the dealer | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Boundary value analysis | Test the exact edges of an allowed range, where off-by-one mistakes hide. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

> 8 candidates surfaced; all are listed. None is High: each either repeats a check already
> made on another product or covers a point the Story does not state.

---

## Recommendation

The twelve cases are ready for execution as they stand. Pass 1 found no gap: every
requirement and acceptance criterion has a case, and no case asserts a guessed answer.
None of the Pass 2 proposals is High. If the reviewer wants more depth before execution,
the most valuable additions are #1 (error placement on a second product's form, since each
product has its own form), #2 (clearing an optional input reaches the client) and #3 (an
edited email reaches the client, because documents are sent there). Each costs one more
quote; #1 on the roadside page also calls AutoShield.
