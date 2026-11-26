# Test Case Review — AP2536

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2536_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2536_test-plan.md, qa-artifacts/3-test-cases/AP2536_TestCases_001-005.md, AP2536_TestCases_006-010.md, AP2536_TestCases_011-015.md; knowledge: `domain` (qa-docs/quote-creation.md, chubb-insurance.md), `navigation` (base-test/navigation-map.md index), `test-data` (base-test/test-centralized.md)

**Standing caveat:** The ticket's own acceptance criteria are partly unfinished — AC 3 and AC 4 read "[TO COMPLETE]", and AC 2 and AC 5 describe the Esthetic product instead of GAP / creditor insurance. Eight of the fifteen cases (AP2536_005, 006, 010–015) are BLOCKED at design time on Q-001 and Q-007. Until those are answered, the runnable cases only prove that the contract number links to a page, that the page offers "Cancel", and that the pop-up asks for the right reasons. **They do not prove that a cancellation is saved, emailed or shown** — the heart of the story.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| 1 | AC 5's cancelled display is checked for a **GAP** contract only (AP2536_013). No case checks how the quote page shows a cancelled **creditor** contract; AP2536_012 step 4 records "evidence of cancellation" but does not compare the Creditors insurance row with the AC 5 display. The analysis lists REQ-005 for both products ("a GAP or creditor contract") | REQ-005 AC 5 | Medium | A creditor contract that is cancelled but still looks active on the quote page would pass every case. Priority Medium, not High, because the case would ship BLOCKED on Q-001 and Q-007 anyway, so it changes nothing in this run's execution — it only keeps the cover complete for the re-run |

No other requirement, acceptance criterion or test-plan objective is without a case:
REQ-001 AC 1–3 → AP2536_001–004; REQ-002 AC 1–2 → AP2536_005–007; REQ-003 AC 1–3 →
AP2536_008, 009 (and 014 for the "not cancelled" GIVEN); REQ-004 AC 1–3 → AP2536_010–012,
014, 015; the plan's regression objective (download icon, "⋯" menu) → AP2536_003, 004.

**Guessed answers in expected results:** none found. Every expected result was checked
against the capture: the style and download icon come from the AC 1 image, the modal
title and label from the AC 3 image and AP-917, the five reasons from AP-1875 (Q-003,
Answered), and every point the ticket leaves open is either `Not known — Q-00N`
(Blocking) or recorded (Accepted). The "a FAIL if no Cancel button" in AP2536_008 step 2
rests on the description's quoted sentence "A dealer can cancel an existing GAP/Creditor
insurance contract", not on the Esthetic image.

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None.

**Unresolved Open Questions affecting coverage:**
- Q-001 (Blocking) — still open (asked 2026-11-19, comment 19593); blocks AP2536_005, 006 and 013: the detail-page view and the cancelled display for GAP / creditor cannot be judged.
- Q-006 (Blocking) — still open; blocks the email step (step 5) of AP2536_011 and 012: recipient and content cannot be judged.
- Q-007 (Blocking) — still open; blocks AP2536_010–015: no Save may be clicked on Dev while it would email a real outside mailbox. This is the question that decides whether the story can be tested at all.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

All rows are risk-based proposals — what a senior tester would check — not confirmed
requirements.

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | A dealer user of another dealership who opens this quote's contract page address cannot see the contract or cancel it | Security | If the page only checks that the user is signed in, any dealer could cancel another dealer's client insurance and trigger a cancellation request to Chubb. High because the action cannot be undone and reaches an outside company. Test data caveat: needs a second dealer login on Dev that no other ticket reserves — the only known one (dealer user 110, dealer 1510) is reserved for AP-2441, so the case would likely ship BLOCKED "test data not on Dev" | High |
| 2 | Clicking "Save" twice quickly in the cancel pop-up saves one cancellation and sends one email | Error guessing | A double submit could send Chubb two cancellation requests and record two cancellation times. Medium because it needs a Save, so it stays BLOCKED on Q-007 like the other Save cases | Medium |
| 3 | A cancelled GAP or creditor contract is shown correctly in the dealer's contract lists (`/gap-insurance-contracts`, `/creditor-insurance-contracts`) | Cross-entity | The lists from AP-2431 may keep showing a cancelled contract as an ordinary active one, so a dealer working from the list would treat it as in force. Medium because the ticket does not say what the lists should show; the step would be record-only | Medium |
| 4 | Pressing the browser's Back button after a successful Save does not resubmit the cancellation | Error guessing | Returning to the pop-up's page and re-posting could send a second cancellation email. Low because modern forms usually redirect after a post, and AP2536_014 already covers a second cancel from a stale page | Low |
| 5 | Cancelling a creditor contract made with the "Monthly Premium PM50" form behaves the same as with PM30 | Equivalence partitioning | The PM30 and PM50 forms map to different templates; a cancellation path that reads form-specific data could fail for one group only. Low because AC 4 stores only three fields that do not depend on the form | Low |
| 6 | A cancelled contract's PDF and "Download all documents" still behave as the business expects | State transition | A cancelled contract may still be handed to the client as if valid. Low because the question is Info only (Q-012), both PDFs answer HTTP 500 on Dev (AP-2539) and "Download all documents" answers HTTP 500 too, so nothing could be judged now | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Security | Try to get at data or actions the current user should not be allowed to reach. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

> Six candidates surfaced; none was dropped. "Each of the five reasons saves its own value"
> (equivalence partitioning) was considered and not listed, because AP2536_011–015 already
> save four different reasons and AP2536_014 tries the fifth.

---

## Recommendation

The set is ready to execute as far as Dev allows today: AP2536_001–004 and 007–009 can run
in Wave 2 without clicking "Save", and the eight BLOCKED cases are fully written so they run
as soon as Q-001 and Q-007 are answered. Two items are worth deciding at Gate B before
execution: Pass 1 gap 1 (a creditor counterpart of AP2536_013 for REQ-005 AC 5, which
would also ship BLOCKED), and Pass 2 item 1 (the other-dealer security check, High, which
will probably be BLOCKED for lack of a second dealer login). The remaining proposals are
Medium or Low and can wait for the re-run after Q-007 is answered.
