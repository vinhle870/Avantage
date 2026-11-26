# Test Case Review — AP2535

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2535_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2535_test-plan.md, qa-artifacts/3-test-cases/AP2535_TestCases_001-005.md, qa-artifacts/3-test-cases/AP2535_TestCases_006-010.md
**Knowledge read:** `domain` (qa-docs/quote-creation.md — Esthetic protection sections for Dev 2026-11-02 to 2026-11-15; qa-docs/billing-invoices.md), `navigation` (base-test/navigation-map.md index → the same qa-docs files), `test-data` (base-test/test-centralized.md — vehicle 915 on Dev, client inbox rule). All three are `active`; the Execution Context of both files cites them, and its Known blockers line ("None at design time") is consistent with what those sources supply.

The acceptance criteria were retrieved in full (the capture transcribes the AC field and all four images), so this review is against real acceptance criteria, not placeholder scope.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

Every one of the five requirements and every acceptance criterion traces to at least one
test case: REQ-001 AC 1–3 → AP2535_001; REQ-002 AC 1 → _002, _003 (and the wrong-address
risk → _009); REQ-003 AC 1–2 → _004, _005, AC 3 (paid rule, comment only) → _010; REQ-004
AC 1–2 → _006 (twice-cancel risk → _008, invoice side effect → _007); REQ-005 AC 1 → _007.
The gaps below are one guessed expected result and one plan item with no observable check.

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| 1 | **A guessed answer in an expected result.** AP2535_003 step 5 asserts that the embedded PDF and the new-tab PDF are "this quote's Esthetic protection contract — it carries the contract number … and the client". Which document the page must show is exactly Q-008 (Judgement, Open: image A4 embeds an extended-warranty PDF). The step's next sentence then says another document is "not a FAIL", so the cell asserts and un-asserts the same point. It should be record-only: record the document's title, number and client; FAIL only on an objective fault (an error page or HTTP 5xx, or a document of another client or quote) | REQ-002 AC 1 | High | A reader or the executor could fail the case on an unanswered question, or pass it on a guess about what the author meant — either way the result would not be evidence |
| 2 | The extended-warranty notification email (AP-1755), one of the two possible side effects of Q-007, has no check. The test plan puts it out of scope because it goes to a business mailbox QA cannot read; no test case says so | Test plan §2.2, Q-007 | Low | If the email is expected, its absence is never noticed — but it cannot be observed from Dev with the accounts QA has, so the plan's exclusion stands; the test report should name it as not observable |

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every Requirement row cites REQ-001 to REQ-005, an AC quoted from the capture, or a Q-ID that exists in the analysis.

**Unresolved Open Questions affecting coverage:**
- Q-001 (Judgement, Open) — the paid rule. AP2535_010 records what the page offers for a paid contract; it cannot pass or fail on the answer. Context for the author when it is asked at s7: AP-1875's extended-warranty cancel is given only for a warranty in "payment pending" status (R1 finding F-1).
- Q-005 (Judgement, Open) — no database access. AP2535_006 proves the save through the screens and records `cancelled_at`, `cancel_reason` and `cancelled_by_id` as "not observable" where no screen shows them; a save that drops `cancelled_by_id` alone could still go unseen.
- Q-007 (Judgement, Open) — side effects. AP2535_007 records the invoice before and after; the email is not observable (gap 2).
- Q-008 (Judgement, Open) — which PDF and where "Quote" leads. AP2535_002 step 5 records "Quote"; AP2535_003 records the PDF (after gap 1 is fixed). The PDF itself is expected to be BLOCKED by AP-2512 on Dev.
- Q-009 (Info, Open) — the `CVE-180189` typo. No effect; AP2535_001 judges the style against image A1.
- Q-011 (Judgement, Open) — paid test data. AP2535_010 may end BLOCKED "test data not on Dev" if the Admin "Add payment" cannot record a full payment.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

These are what a senior tester would also try; none of them is a confirmed requirement.
Every expected result they would carry is record-only unless the capture states it.

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | After a cancel, the quote's Subtotal no longer counts the cancelled Esthetic protection amount (record) | Cross-entity | If the quote total still includes the CA$80 of a cancelled contract, the dealer charges the client for protection they no longer have. Medium because the AC does not state it, so the result can only be recorded and sent to the author | Medium |
| 2 | Double-clicking "Save" in the cancel modal makes one cancellation, not two or an error | Error guessing | A double submit could store two cancellations, show two messages or answer HTTP 500, leaving the dealer unsure whether the contract was cancelled. Medium because AP2535_008 already covers a second save from a stale page; this is the same-page variant | Medium |
| 3 | After a cancel, the Esthetic protection row's menu (Edit · Generate Contract · Delete) and whether a new contract can be made on the same quote (record) | State transition | If a cancelled row becomes neither re-quotable nor clearly closed, the dealer cannot sell a replacement protection on the same deal, or can generate a second contract unnoticed. Medium: not stated, record-only | Medium |
| 4 | The cancel modal in French offers the five AP-1875 French reasons | Equivalence partitioning | AP-1875 gives each reason a French label; Québec dealers who work in French would see English or missing labels. Medium because the dealer portal is bilingual and the cases run only in English | Medium |
| 5 | Another dealership cannot open or cancel this dealer's Esthetic protection contract through the address | Security | A dealer could withdraw a contract that belongs to someone else. The impact would be High, but Dev offers only one dealer account to QA and no other dealership's quote id is known (test plan §2.2), so it cannot be run now — kept at Medium as a backlog item until a second dealer account exists | Medium |
| 6 | The dealer Esthetic protection contracts list (`/permaplate-contracts`) shows a cancelled contract as cancelled, or no longer lists it (record) | Cross-entity | A dealer working from the contracts list instead of the quote page would still see the contract as active. Low: the list has no status column today and the AC names only the quote page | Low |
| 7 | Cancelling an Esthetic protection contract on an archived quote (record) | Equivalence partitioning | Archived quotes still offer product actions on Dev (quote 6245); if cancel behaves differently there, an old sale could not be withdrawn. Low: rare path, not in the AC | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Security | Try to get at data or actions the current user should not be allowed to reach. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

No other candidates surfaced beyond these seven.

---

## Recommendation

The ten cases cover every acceptance criterion with a case of its own, and each case
builds its own quote and contract, so they can run without touching other tickets' data.
One item should be fixed before execution: **Pass 1 gap 1** — AP2535_003 step 5 asserts
which PDF the page must show, which is the open question Q-008; reword it as record-only.
No Pass 2 proposal is High. If the gate promotes more, the most useful are **Pass 2 #1**
(the Subtotal still counting a cancelled amount) and **Pass 2 #2** (double-click on
"Save"). Both are cheap to add to existing cases as a recorded observation or one extra
action.
