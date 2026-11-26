# Test Case Review — AP-2550

**Date:** 2026-11-19
**Reviewed by:** QA Agent — Test Case Reviewer Skill
**Sources:** qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md, qa-artifacts/2-test-plan/AP-2550_test-plan.md, qa-artifacts/3-test-cases/AP2550_TestCases_001-005.md, AP2550_TestCases_006-010.md, AP2550_TestCases_011-014.md; knowledge sources `domain` (qa-docs/quote-creation.md — the warranty, Esthetic, GAP / Creditor and Roadside contract pages, Dev 2026-11-03 to 2026-11-19), `navigation` (base-test/navigation-map.md), `test-data` (base-test/test-centralized.md)

**Standing caveat:** AP-2550's acceptance-criteria field is empty. Its four description bullets were
retrieved and are used word for word as the criteria (analysis REQ-001 – REQ-006), so the findings
below are checked against the ticket's own text — but that text is four short sentences, and
everything more precise (which fields, which products, where a VIN is saved) comes from other
Stories quoted in the analysis.

---

## Pass 1 — Things the Documents Say We Should Test, But Don't

_Every requirement and acceptance criterion in the analysis and test plan should have
at least one test checking it. This section lists the ones that have none, plus any
test that points at a requirement number which does not exist._

Every requirement traces to at least one test case:

| Requirement / AC | Test cases |
|---|---|
| REQ-001 AC 1 — empty VIN refused, all five products | AP2550_001 – _005 (one per product), AP2550_011 |
| REQ-002 AC 1 — VIN changeable, saved on the vehicle (Q-003) | AP2550_006 – _010 (one per product), AP2550_012 |
| REQ-003 AC 1 — a count on each card holding errors, equal to its errors | AP2550_001 – _005 (vehicle card), _011 (three cards), _012 (owner card), _014 (owner and co-owner cards) |
| REQ-004 AC 1 — a hidden input with an error is shown expanded | AP2550_001 – _005, _011 |
| REQ-005 AC 1 — contract fields in the right-hand summary (Q-007 lists) | AP2550_001 (warranty start date, sale price), _002 (Esthetic five fields), _005 (Roadside purchase / delivery dates); _003, _004 record GAP / Creditor |
| REQ-006 AC 1 — owner (and co-owner) editable before generation; owner saved to the client (AP-2545) | AP2550_006 – _010, _012; co-owner AP2550_008, _009, _014; after generation recorded in AP2550_013 (Q-010) |

| # | Gap | Cites | Priority | What ships undetected |
|---|---|---|:---:|---|
| — | None found. No acceptance criterion is without a test case, and no expected result asserts a point the capture leaves open without an `Answered` question behind it | — | — | — |

Checks made for guessed answers: the five products come from Q-002 (Answered, AP-2544/2545/2546
"The change affects all quote products"); "saved on the vehicle" is Q-003's quoted AP-2544 sentence,
and the quote page's vehicle row is judged too because the approved analysis says so ("judged on the
vehicle (vehicle page and quote page)") — if the quote page reads a separate quote-vehicle copy, that
step is where a reviewer should look first; the owner saved to the client is AP-2545's quoted AC; the
summary field lists are Q-007's quoted AP-2503 / AP-2506 / AP-2544 sentences, and the heading is
recorded under both readings (Q-008); the Extended Warranty delivery date and the In service date are
never judged in the summary (Q-015, AP-2544). The error wording (Q-005), the count's look and the
no-error state (Q-006), VIN format and re-decoding (Q-004) and the co-applicant save (Q-009) are
recorded, not judged — all Accepted. AP2550_011's expected counts (1 / 2 / 1) are stated only "when
Last name, City and Financing company are required on the build"; the judged rule is the count equal
to each card's own errors, which is the bullet's text.

**Orphan references** (TC cites an AC/requirement that doesn't exist upstream):
- None. Every case cites REQ-001 to REQ-006 and question IDs Q-001 – Q-015 that exist in the analysis.

**Unresolved Open Questions affecting coverage:**
- **Q-008** (Judgement, Open) — the section's heading. AP2550_001 – _005 judge the content under both readings and record the heading, so no result waits on it; but the product owner's answer decides whether bug AP-2555 stays valid (Q-013).
- **Q-010** (Judgement, Open) — "always" after a contract exists. AP2550_013 only records what each page offers then; if the product owner means "also after", no case would catch a page that refuses the edit.
- **Q-013, Q-014, Q-015** (Info, Open) — conflicting Stories on the heading and the delivery date's section, and decisions possibly taken outside Jira. No result depends on them.

---

## Pass 2 — Tests a Senior Tester Would Add

_Gaps found by working through the feature with standard test-design techniques rather
than by reading the documents. Each row names the technique used and explains it, so the
reasoning is checkable by someone who does not know the terms._

Because the criteria are four short bullets, every case below is risk-based — what a senior tester
would test — not a confirmed requirement.

| # | Case title | Technique | Defect it would catch | Priority |
|---|---|---|---|:---:|
| 1 | After a refused submit with errors in two cards, fixing one card and resubmitting removes that card's count and keeps the other's | State transition — checking that the counts follow the errors that remain after the next submit, rather than only the first refusal (AP2550_011 stops after one refusal) | A count that sticks or adds up across submits tells the dealer a fixed card is still wrong, so they hunt for an error that is not there. Medium: the bullet says "when form is invalid", so a stale count contradicts it directly, but the field messages themselves still guide the dealer | Medium |
| 2 | On the Roadside page an empty In service date, inside a collapsed vehicle part, is shown expanded with its error and counted on the vehicle card | Equivalence partitioning — the VIN is the only hidden input any case empties; the Roadside In service date is the other required input AP-2544 put in the vehicle card, so it is a second "hidden input" class | A required date that stays hidden after a refused submit leaves the dealer on a refused page with no visible error. Medium: REQ-004 is proved only with the VIN today, and whether the date sits behind the toggle is not yet known on Dev | Medium |
| 3 | A VIN made only of spaces is refused like an empty VIN | Error guessing — deliberately trying the input that most often slips past a "required" check | A contract goes to the insurer with a blank VIN because "   " counts as filled. Medium: the bullet says "always required", and spaces are the cheapest way round it; no Story says whether the page trims them, so the result may need a question | Medium |
| 4 | The contract created with a corrected VIN carries that VIN (roadside contract list VIN column, Chubb and warranty contract pages) | Cross-entity — checking that what the page saves is what the next screen reads | The vehicle is updated but the contract sent to the insurer keeps the old VIN, so a claim cannot be matched to the car. Medium, not High: AP2550_010 already records the AutoShield contract's VIN, and the other products' PDFs answer HTTP 500 (AP-2512, AP-2539), so most of this check would be BLOCKED today | Medium |
| 5 | The Creditor page with an owner and a co-owner field emptied counts one error on each card | Equivalence partitioning — the Creditor page is the second page with a co-owner card (AP2550_014 covers GAP only) | A count fix made only on the GAP template leaves the Creditor co-owner card without a count. Low: the two pages share one form on Dev (`insurance_chubb_contract`), so GAP is a strong stand-in | Low |
| 6 | A VIN of 16 or 18 characters, or in lower case, typed at check-out is refused or normalised before it is saved on the vehicle | Boundary value analysis — testing the exact edges of an allowed range, here one character either side of the standard 17 | A malformed VIN is saved onto the inventory vehicle and every later contract. Low: no Story defines VIN rules on this page (Q-004, Accepted), so the result would be recorded, not judged | Low |
| 7 | Double-clicking "Generate Contract" after correcting the VIN creates one contract, not two | Error guessing — the slow Chubb (about 6 s) and AutoShield (20–30 s) calls invite a second click | Two contracts, or two invoices, for one sale. Low: not changed by AP-2550, and the same risk existed before the check-out changes | Low |

**What the techniques mean** — include only the rows you actually used above:

| Technique | In plain terms |
|---|---|
| Equivalence partitioning | Group inputs that should behave the same way and test one from each group, instead of testing every possible value. |
| Boundary value analysis | Test the exact edges of an allowed range, where off-by-one mistakes hide. |
| State transition | Check that the system ends up in the right state after an action, and that counters and flags update with it. |
| Error guessing | Deliberately try the things that commonly break software, such as double-clicking, going back, or two people editing at once. |
| Cross-entity | Check that what this feature produces is read correctly by the next feature in the workflow. |

Seven candidates surfaced; none was dropped. None is rated High.

---

## Recommendation

The fourteen cases cover every bullet of the ticket on all five products and are executable as
written: each builds its own vehicle, client and quote, so no shared record's VIN or client is
changed, and the only cases that reach Chubb or AutoShield are AP2550_008 – _010. Coverage is
thinnest on REQ-004, which is proved only with the VIN (proposal #2), and on the error count after a
second submit (proposal #1). Both are worth adding if the run has time; #3 and #4 are cheap but
partly unobservable today; #5 – #7 can stay in the backlog.
