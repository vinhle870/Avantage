# Test Case Review — AP-2428

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill (worker self-check before Gate B; the gate itself is decided by the orchestrator's independent qa-reviewer, R2)
**Sources:** qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md (2026-11-15, R1 minors applied 2026-11-19), qa-artifacts/2-test-plan/AP-2428_test-plan.md (v2.0, 2026-11-19), qa-artifacts/3-test-cases/AP2428_TestCases_001-005.md, AP2428_TestCases_006-010.md, AP2428_TestCases_011-014.md, AP2428_TestCases_015-015.md (all redesigned 2026-11-19); knowledge: `domain` (qa-docs/quote-creation.md, billing-invoices.md), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md)

The ticket has real acceptance criteria, so this is a coverage review against them, not a
placeholder smoke check. All eight requirements and every acceptance criterion have at
least one test case. Two criteria are still not judged this cycle because their cases are
BLOCKED by unanswered Blocking questions: the Year value (REQ-002 AC 3, Q-001) and the
retail price, subtotal, taxes and grand total lines (REQ-005 AC 2, Q-003). The 15 cases
were redesigned today for the redesigned Esthetic protection contract page on Dev, so
none of them has been run against this design yet.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

**Traceability check.** REQ-001 AC 1–2 → AP2428_001, _002, _013 · REQ-002 AC 1, 2, 4, 5, 6
→ AP2428_003; AC 3 → AP2428_004 (BLOCKED, Q-001) · REQ-003 AC 1–6 → AP2428_005, with edits
in _011 and _012 · REQ-004 AC 1–4 → AP2428_006 · REQ-005 AC 1 → AP2428_007; AC 2 →
AP2428_008 (BLOCKED, Q-003) · REQ-006 AC 1–2 → AP2428_009, _011, _015 · REQ-007 AC 1 →
AP2428_010; AC 2 (example PDFs) → AP2428_010, record-only for Q-010 · REQ-008 → AP2428_014.
No acceptance criterion is left without a test case.

**Guessed-answer check.** Every expected result was read against the capture, the Answered
and Accepted questions and the quoted later Stories (batch decision D-3). None asserts an
unstated answer: headings are asserted only where the AC and the later Stories agree
("Owner information"), or accepted where D-3 applies ("Product Summary"); the vehicle
heading, field labels, editability, the client record after an edit, the PDF fields and
the invoice amounts are recorded only.

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| 1 | Q-006 is Accepted with the 2026-11-02 observation "an edited address is not written back to the client record", but AP-2545 (Story, QC, a later check-out Story under D-3) says "WHEN a dealer generates a contract and is succesfull. THEN it update the quote’s client information". The 2026-11-15 lookup for Q-006 did not read AP-2545. AP2428_012 therefore records the client record only. The analysis should re-check Q-006 against AP-2545 at its next run, so the accepted result is not a stale one | Q-006 · test plan §2.1 (D-3 table) | Medium | A client whose corrected address never reaches the client record, or the reverse, is neither passed nor failed by AP-2428 — it rests entirely on AP-2545's own run |
| 2 | AP2428_012 step 5 passes on "no error" when the contract page `/quote/{id}/permaplate-contract` shows no address at all, and the PDF (the other place the address could be read) answers HTTP 500 (AP-2512). In that case nothing in the run shows which address the contract carries | Test plan §9 (PDF risk) | Medium | A contract stored with the old address would pass, because no screen shows the stored address while AP-2512 is open |
| 3 | The contract page's new required "Financing company" picker is chosen in every submitting case but never judged, because it is not in this ticket's AC. A blank-company refusal was judged under AP-2506 (AP2506_008, 2026-11-08), so it is covered elsewhere | Test plan §2.2 | Low | Nothing for AP-2428; noted so the reader knows the picker is out of scope by choice, not by omission |

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every TC cites REQ-001 to REQ-008 and question IDs that exist in the analysis.

**Unresolved Open Questions affecting coverage:**
- Q-001 (Blocking, Open) — Year value; AP2428_004 is BLOCKED.
- Q-003 (Blocking, Open) — whether Retail price, Subtotal, Taxes and Grand Total stay on the page; AP2428_008 is BLOCKED. When answered, the Taxes check uses Q-002's accepted rate (14.975 % on the cost).
- Q-010 (Judgement, Open) — PDF fields and language; AP2428_010 records them.
- Q-011, Q-012 (Info, Open) — no test result depends on them.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | After Generate Contract, pressing the browser's Back button and clicking Generate Contract again on the cached page creates no second contract | Error guessing | AP2428_013 checks only that opening the page address redirects (a GET request). A re-sent form (a POST request) on a quote that already has a contract may not be guarded the same way, so a dealer who goes back and clicks again gets a second contract and a second invoice for one sale | High |
| 2 | The contract page opened in two tabs and submitted in both creates one contract | Error guessing | Two people, or one dealer with two tabs, can bill the same sale twice; the double-click case (AP2428_015) only covers two clicks on one page | Medium |
| 3 | A province changed on the contract page from Québec to Ontario is the province the contract and its taxes use | Decision table | Q-002 accepted only the Québec rate and left "province change" to be recorded. A contract for an Ontario client taxed at Québec rates charges the wrong tax | Medium |
| 4 | The contract page reached by the contract number (`/quote/{id}/permaplate-contract`) shows the same vehicle, owner, term, options and amounts that were submitted | Cross-entity | This page is new on Dev and is the only readable record of the contract while the PDF fails (AP-2512); a wrong or empty value there misleads the dealer | Medium |
| 5 | A VIN corrected on the contract page (the only editable vehicle input, per AP-2544) is the VIN on the contract, and where else it lands is recorded | State transition | A corrected VIN that is silently dropped puts the wrong vehicle on a legal contract. Must run on a fresh inventory vehicle, never vehicle 915 | Medium |
| 6 | A quote with the "5 ans" term shows Program Term "5 ans" and an End date five years after the start | Equivalence partitioning | Every case uses "10 ans"; an End date hard-wired to ten years would pass them all. Needs a second term linked to dealer 1380 and unlinked afterwards (Configuration) | Medium |
| 7 | A quote with a single option ticked lists only that option and its cost | Equivalence partitioning | A summary that always lists every option of the term, or a total that ignores unticked options, would pass the "every option ticked" cases | Low |
| 8 | The contract page and the PDF in French (`?_locale=fr`) show French labels | Equivalence partitioning | A dealer working in French sees English or missing labels on a legal document (Q-010 language part) | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Decision table | Work through every combination of two or more settings that interact, so no combination is left untried. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

---

## Recommendation

The 15 redesigned cases cover every acceptance criterion and are ready to execute on Dev,
with AP2428_004 and AP2428_008 correctly shipped BLOCKED by Q-001 and Q-003. No Pass 1 gap
cites an acceptance criterion without a test case. One Pass 2 proposal is High: row 1, the
Back-button resubmit after a contract exists, which can bill one sale twice and is not
covered by the GET-only check in AP2428_013 or the double click in AP2428_015. Whether to
promote it is the Gate B decision of the independent reviewer. Pass 1 gaps 1 and 2 are
for the next analysis run (Q-006 against AP-2545) and for the executor to note, not for a
redesign now.
