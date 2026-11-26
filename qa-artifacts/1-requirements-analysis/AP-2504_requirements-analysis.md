# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote page → GAP insurance / Creditors insurance → "Generate Contract" page `/quote/{quoteId}/insurance/create-contract/gap` and `/quote/{quoteId}/insurance/create-contract` (Jira AP-2504)
**Date:** 2026-11-03 · **Re-checked:** 2026-11-15 (Step 3c knowledge lookup on every Open question — see *Knowledge lookup — 2026-11-15*; no Jira change, nothing posted) · **Re-checked:** 2026-11-19 (re-capture after the assignee change; the delivered check-out Stories supersede part of AC 2 – 4 but not AC 1 or the creditor note — see *Supersession by the delivered check-out Stories — 2026-11-19*; reworked 2026-11-19T04:24Z on review R1 round 1; nothing posted)
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2504-generate-contract-for-a-quotes-gap.md` (including its sections *Ticket changes since capture — 2026-11-15* and *— 2026-11-19*); observed values from `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2504_2026-11-03.md`; Stories AP-2544, AP-2545, AP-2546, AP-2550, AP-2551, AP-2559, AP-2560, AP-2562, AP-2567 read from Jira on 2026-11-19 (description and Acceptance Criteria field)
**Total requirements found:** 5

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/qa-docs/chubb-insurance.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2504 changes the screen a dealer uses to turn a **GAP insurance** quote on a vehicle
quote into a contract. GAP insurance (Guaranteed Asset Protection) covers the gap between
what the client still owes on the loan and what the vehicle is worth if it is written off;
on this product it is sold through the insurer Chubb, alongside Chubb *creditor insurance*
(insurance that pays the loan if the borrower dies, falls ill or becomes disabled). The
story asks that the "Generate Contract" action open a **dedicated page** — a full page, not
a *modal* (a pop-up window drawn over the quote page) — holding a two-column card: the
vehicle, owner, co-owner and financing information on the left, the Program Summary and
the "Generate Contract" button on the right. The address
`/quote/{quoteId}/insurance/create-contract/{type}` stays the same, and contract creation,
the invoice, the financing and the PDF must keep working exactly as before. A note extends
the same change to Creditor Insurance, whose button leads to
`/quote/{quoteId}/insurance/create-contract`.

Five requirements were extracted: the GAP action opens the dedicated page in the same tab
at the GAP address (REQ-001); the page shows the named sections in two columns, with the
co-owner section only when the quote has a co-applicant (REQ-002); vehicle, owner,
co-owner and financing values are pre-filled and the financing is read-only (REQ-003);
submitting valid values creates the contract through the existing process (REQ-004); and
the creditor-insurance action follows the same process at its own address (REQ-005).

**One question blocks part of the testing (Q-001).** The first acceptance criterion starts
from "a quote with a GAP insurance quote" but has the dealer choose "Generate Contract"
from "the Extended Warranty row actions", and then expects the GAP address. On the current
Dev build the Extended Warranty row's "Generate Contract" leads to the extended-warranty
page (`domain`, quote-creation.md, AP-2503 section), so the criterion contradicts itself
about which row is under test. The description's own sentence about "the “Generate
Contract” action for GAP product" is clear, so the dedicated page can still be tested from
the GAP row; only the criterion as written stays blocked. The same wording was raised as a
Blocking question on the sibling ticket AP-2506. Ten Judgement questions remain — among
them which lines the Program Summary shows for GAP, what "financing is read-only" covers,
how the page looks without a co-applicant, and what the dealer sees after submitting —
plus two Info questions.

> **Update 2026-11-15 — knowledge lookup.** Jira Story and Task tickets were searched for a
> sentence that settles each open question (queries in *Knowledge lookup — 2026-11-15*).
> Three questions are now `Answered` by quoted sentences: Q-006 (which fields the dealer
> may edit, and what an edit changes — AP-2544, AP-2545, AP-2550), Q-009 (where the GAP
> contract PDF is offered — AP-2431) and Q-011 (the creditor page uses the same standard
> sections — AP-2544, AP-2545, AP-2546). Nine are `Accepted`: no Story or Task defines them,
> so the build's current actual result, as recorded on 2026-11-03, is the expected result.
> **Q-001 stays Blocking and Open.** It is a contradiction inside this ticket's own text
> (AC 1 names the Extended Warranty row but starts from a GAP quote and expects the GAP
> address; the description names the GAP action), not a gap in product knowledge. The
> lookup found no sentence that settles it — the sibling stories AP-2505 and AP-2506 carry
> the same copied wording, and AP-2506's identical question is unanswered — and the actual
> result is never used to pick one reading. AP2504_002 therefore stays BLOCKED and no test
> case becomes runnable. Q-006 and Q-011 are answered by **later** Stories on the same
> check-out page (created 2026-11-04 and 2026-11-06, status *Deploy to staging* /
> *In Progress*); see the note under the questions table. Nothing is posted to Jira.

> **Update 2026-11-19 — re-capture and partial supersession (reworked after review R1).**
> The only Jira change since 2026-11-15 is the assignee: Ken Nguyen re-assigned AP-2504 to
> the QA account (Vinh Le - QC) on 2026-11-18; the description, the acceptance criteria and
> the comments are unchanged and Q-001 has still not been answered. What has changed is the
> product around the ticket: nine Stories that standardise the contract **check-out page**
> (the page where the dealer reviews the vehicle, client, financing and product before the
> contract is made), GAP and Creditor Insurance included — AP-2544, AP-2545, AP-2546,
> AP-2550, AP-2551, AP-2559, AP-2560, AP-2562 and AP-2567 — are now delivered and in QC
> (not yet verified). Under the batch decision D-3 ("Delivered later Stories supersede older
> AC on the points they redesign"), their sentences replace AP-2504's criteria **only on the
> points they redesign**: the card names and order, the read-only vehicle except the VIN,
> the collapsed financing summary, the validation display and the landing page after
> submit. **They do not supersede AC 1 or the creditor note.** AP-2567 and AP-2551 add a
> separate, **quote-level** "Generate Contract" button on the details page that leads to the
> check-out page (`/quote/{id}/checkout`); neither names the product rows' actions, the
> per-product contract page or its address, and on Dev both routes existed side by side
> (`domain`, quote-creation.md). So the description's "route … stays the same" and the
> creditor note's address still stand and are judged, and **Q-001 stays Blocking and
> Open** on REQ-001: which row's action opens `/quote/{quoteId}/insurance/create-contract/gap`
> is still the author's to settle (asked in comments 19460 and 19533; nothing new to post).
> The new check-out route is recorded, not judged as AP-2504 (Q-014). **Effect on testing:**
> the 2026-11-03 cases must be re-designed for the card names, the collapsed financing, the
> VIN-only vehicle edit, the error display and the landing page; the entry from the GAP and
> Creditors row actions and the two addresses stay as designed; AP2504_002 (AC 1 as written)
> stays BLOCKED on Q-001. Detail: *Supersession by the delivered check-out Stories —
> 2026-11-19*. Nothing is posted to Jira.

Three testability risks are rated High. First, no GAP contract has ever been created on
the Dev environment (`/gap-insurance-contracts` was empty on 2026-11-02), so "the current
process" for GAP has no observed baseline. Second, contract creation calls Chubb's external
contract service, which refuses a quote older than 10 days and is outside this team's
control. Third, the setup path — adding a financing and a GAP quote through the GAP /
creditors add modal — carries three open bugs filed for AP-2499 (AP-2526, AP-2527,
AP-2528); a case whose setup trips on one of them is BLOCKED, not failed. The Chubb
creditor contract PDF also returned HTTP 500 on Dev on 2026-11-02 (quote 6480), which
matters for "PDF behaviour stay[s] unchanged".

Overall testability is rated **MEDIUM**: the page, its columns, the pre-fill and the
read-only financing are easy to observe, but the entry criterion contradicts itself, the
Program Summary content is not listed, and the post-submit behaviour for GAP has no
documented baseline.

---

## Requirements Detail

### REQ-001 — "Generate Contract" for GAP opens a dedicated page in the same tab at the GAP address

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the GAP "Generate Contract" action to open its own page instead of a modal, so that I can review the contract details on a full page. *(Inferred — the ticket has no user story.)* |
| **Priority** | High — it is the entry point to the whole change; if the action still opens a modal or the address changes, nothing else in the story is reachable as specified. |
| **Source File** | AP-2504-generate-contract-for-a-quotes-gap.md |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. "The “Generate Contract” action for GAP product on the dealer quote should match Esthetic Protection: open a dedicated page (no modal)" (description).
2. "The route `/quote/{quoteId}/insurance/create-contract/{type}` (`quote-insurance-create-contract`) stays the same." (description).
3. "Given a quote with a GAP insurance quote and no contract, when the dealer chooses “Generate Contract” from the Extended Warranty row actions, then `/quote/{quoteId}/insurance/create-contract/gap` opens in the same tab with no modal." (AC 1) — its *then* clause is clear; its *when* clause names the Extended Warranty row, which contradicts criterion 1 (Q-001). **The row choice is Blocked on Q-001**; the destination (the GAP address, same tab, no modal) is judged from the GAP row's action per criteria 1 – 2.
4. **Not superseded (re-checked 2026-11-19, review R1 F-2).** AP-2567 ("**When** the dealer clicks on “Generate Contract” on the details page **Then** the dealer will be redirected to the checkout summary page **(Step 4)**") and AP-2551 ("the dealer will be redirected to the checkout page") add a **separate quote-level check-out route** (`/quote/{id}/checkout`); they do not name the product rows' actions, the per-product contract page or its address. Criteria 1 – 2 therefore stay the judged expectations: the GAP action opens a dedicated page in the same tab with no modal, at `/quote/{quoteId}/insurance/create-contract/gap`. The check-out route is recorded at execution (Q-014), and AP-2504 is not judged on it — AP-2567's own run tests it.

**Out of Scope:**

- None stated. The internal route name `quote-insurance-create-contract` cannot be observed in the browser; only the address can.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| AC 1 names the Extended Warranty row as the starting point but expects the GAP address; the description names the GAP action. The criterion cannot be judged as written | High | Q-001 (Blocking, Open) — asked 2026-11-02 (19460) and 2026-11-08 (19533), still unanswered 2026-11-19; AP-2567 / AP-2551 do not settle it (quote-level button, not the row actions). Test the destination from the GAP row; AP2504_002 (AC 1 as written) stays BLOCKED on Q-001 |
| The build under test may have withdrawn the per-row "Generate Contract" or the GAP / creditor address in favour of the quote-level check-out (AP-2567 / AP-2551) | Medium | Q-014 (Judgement, record-only). If so, the conflict with the description ("route … stays the same") and the creditor note is recorded under D-3 and **not filed as a bug**, and the affected case is **not marked PASS** (BLOCKED naming the conflict) |
| "Should match Esthetic Protection" names a model page without saying on which points beyond the named sections | Low | Q-002 — Accepted 2026-11-15: no Story/Task lists the matching points; the differences recorded on 2026-11-03 are the expected result |
| What the action and the address do on a quote whose GAP contract already exists is not stated (AC 1 says "and no contract") | Medium | Q-010 — Accepted 2026-11-15: the action is withdrawn and the address redirects to the quote with a message (wording: bug AP-2540) |

---

### REQ-002 — The page shows the named sections in two columns; the co-owner section only with a co-applicant

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the vehicle, owner, co-owner and financing details on one side and the program summary and button on the other, so that I can check everything before generating the contract. *(Inferred.)* |
| **Priority** | Medium — a layout requirement; a wrong layout does not stop a contract from being created, but it is the visible point of the story. |
| **Source File** | AP-2504-generate-contract-for-a-quotes-gap.md |
| **Recommended Test Types** | UI · Functional · Edge-case |

**Acceptance Criteria:**

1. "Given the page has loaded, when the dealer inspects it, then it shows the “Vehicle identification”, “Owner information”, “Co-owner information” (if has co-applicant), “Financing information” in a left column, and “Program Summary” with a “Generate Contract” button in a right column." (AC 2)
2. "a two-column card — vehicle and owner information on the left, Program Summary and the “Generate Contract” button on the right." (description)
3. **Superseded 2026-11-19 (D-3) on the card names, order and financing display:** "the “Vehicle information” card is shown above the “Owner information”" (AP-2544); "the “Financing information” show a resume of the financing contract and the detailed content is collapsed." / "**WHEN** the dealer click on “More” **THEN** the content is revealed" (AP-2546); "For each program, all specific field for the contract are shown in the “Product summary”" (AP-2550). So the vehicle card is "Vehicle information" (AC 2's "Vehicle identification" is replaced), the owner card is "Owner information" (unchanged), the financing card is a collapsed summary with "More", and the product lines sit in the "Product summary". Not redesigned, so still AP-2504's: the co-owner section only with a co-applicant, and a "Generate Contract" button on the summary. The **two-column** arrangement is not named by any check-out Story; it stays AC 2's expectation on the GAP and creditor contract pages (reached from the row actions); the quote-level check-out of AP-2567 / AP-2551 is a separate route, recorded and not judged here (Q-014; wording aligned 2026-11-19 with review R1 F-2).

**Out of Scope:**

- None stated.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The lines of the GAP Program Summary are not listed (AP-2506 lists five for Esthetic protection; this ticket lists none) | Medium | Q-003 — Accepted 2026-11-15: the GAP lines recorded on 2026-11-03 (Form, Rate table, Language, Tax exempt, coverage/premium/tax table) are the expected lines |
| "(if has co-applicant)" says when the co-owner section shows, but not what the page shows without a co-applicant | Medium | Q-004 — Accepted 2026-11-15: without a co-applicant the section is absent |
| How a co-applicant is added to a quote is not mapped in `domain` (only a "No applicant" notice in the financing panel is recorded) | Medium | Q-012 (Judgement — re-classed from Info 2026-11-19, AP2504_004 depends on it) — Accepted 2026-11-15: the "Add co-applicant" link of the Financing card, opening a modal (found 2026-11-03) |
| No statement on how the two columns behave at a narrow screen width | Low | Not raised as a question — the story names no width; judge at 1280 × 800 only |

---

### REQ-003 — Vehicle, owner, co-owner and financing values are pre-filled; financing is read-only

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the form filled from the quote and the financing locked, so that I do not retype the details and cannot change the loan on the contract. *(Inferred.)* |
| **Priority** | High — a wrong VIN, client name or loan figure would put the insurance contract on the wrong vehicle, person or amount. |
| **Source File** | AP-2504-generate-contract-for-a-quotes-gap.md |
| **Recommended Test Types** | Functional · UI · Edge-case |

**Acceptance Criteria:**

1. "Given the quote has a vehicle, a client, a co-applicant or a financing, when the page renders, then vehicle and owner, co-owner and financing values are pre-filled and financing is read-only" (AC 3)
2. **Refined 2026-11-19 (D-3), not replaced:** "the form is prefilled with the quote’s vehicle information." and "All inputs are read-only except for the VIN input." (AP-2544); "The Owner and Co-owner information can always be updated." (AP-2550). Pre-fill and read-only financing still come from AC 3; the financing values are now judged in the collapsed summary and behind "More" (AP-2546).

**Out of Scope:**

- None stated.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The field list of each section is not given, so "pre-filled" can only be judged for values the test itself entered on the quote | Low | Compare each shown value with the value entered when the quote was built |
| "Financing information" is not defined — the loan terms (amount, term, rate, payment) or the financing company's name and address (as on the AP-2503 warranty page) | Medium | Q-005 — Accepted 2026-11-15: the nine fields recorded on 2026-11-03; read-only is set by AC 3 itself; the raw codes stay bug AP-2538 |
| Which vehicle and owner fields the dealer may edit is not stated (only financing is said to be read-only) | Medium | Q-006 — Answered 2026-11-15 by later Stories AP-2544, AP-2545, AP-2550 (vehicle read-only except the VIN; owner and co-owner editable; a successful contract updates the quote's client) |

---

### REQ-004 — Submitting valid values creates the GAP contract through the existing process

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want submitting the page to create the GAP contract exactly as before, so that invoices, financing and the contract PDF are not affected. *(Inferred.)* |
| **Priority** | High — contract creation produces the insurance contract the client signs and the invoice; a regression here costs money and client trust. |
| **Source File** | AP-2504-generate-contract-for-a-quotes-gap.md |
| **Recommended Test Types** | Functional · Regression · Negative |

**Acceptance Criteria:**

1. "Given valid form values, when the dealer submits, then contract is created following the current process." (AC 4)
2. "Contract creation, invoice, financing, and PDF behaviour stay unchanged." (description)
3. **Superseded 2026-11-19 (D-3) on validation and landing:** "**Given** the dealer validates all the fields **When** the dealer clicks on “Generate contract” **Then** it will create the contracts and redirects to the quote detail" (AP-2562); errors are shown only in the vehicle or client card (AP-2559, AP-2560); for a contract generated **through `/quote/{id}/checkout`** only, an invalid vehicle, client or product value sends the dealer to the Step 1, 2 or 3 page (AP-2567) — on the GAP / creditor contract pages reached from the row actions AP-2567's step redirects do not apply; "a dealer provide the VIN (required) … it generates the contract as usual and saves the vin and service date in `vehicle`." (AP-2544); a successful contract "update the quote’s client information" (AP-2545). Contract creation itself, the invoice and the PDF are not redesigned and stay "unchanged".

**Out of Scope:**

- None stated.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| No GAP contract has been created on Dev before (`/gap-insurance-contracts` empty on 2026-11-02), so "the current process" for GAP has no observed baseline. The only recorded baseline is the creditor one: flash "Chubb insurance contract created successfully" and a contract number on the quote row | High | Q-008 — Accepted 2026-11-15 (redirect to the quote details, flash "Chubb insurance contract created successfully", contract number and PDF link on the row, no invoice). Judge that a contract exists afterwards — a contract number on the quote's GAP row, or a row on `/gap-insurance-contracts`; record landing page, message, invoice and PDF |
| Contract creation calls Chubb's external contract service, which refuses a quote older than 10 days ("Contract date entered was at least 10 days older than the original quote date") | High | Each submitting case builds a fresh GAP quote the same day; an error from the external service is recorded with its text, and a banner before the step under test is an environment BLOCK |
| The setup (financing + GAP quote) goes through the GAP / creditors add modal, which has three open bugs: AP-2526 (financing form folded behind Edit), AP-2527 (creditors Save draws the quote page in the modal), AP-2528 (Get Quote closes the modal and reloads the page) | High | Setup may use the old financing page `/quote/{id}/financing`; a case whose setup is stopped by one of these bugs is BLOCKED naming it |
| The Chubb creditor contract PDF `/quote/{id}/chubb/insurance/contract-pdf` returned HTTP 500 on Dev (quote 6480, 2026-11-02); the GAP PDF has never been opened on Dev | Medium | Q-009 — Answered 2026-11-15 by AP-2431 (the Gap insurance contracts list offers a "Download contract PDF" button); the HTTP 500 is bug AP-2539 (High, open), an objective fault |
| What counts as invalid form values, and what the page does with them, is not stated | Medium | Q-007 — Accepted 2026-11-15: the server refuses an emptied required field with "This value should not be blank." under it, and creates nothing |
| Each generated contract is a permanent record on the shared dealer account (no `cleanup` source) | Medium | Create a fresh quote per submitting case; never reuse another ticket's quote |

---

### REQ-005 — Creditor insurance follows the same process at `/quote/{quoteId}/insurance/create-contract`

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the creditor-insurance "Generate Contract" action to work like the GAP one, so that both Chubb products are contracted the same way. *(Inferred.)* |
| **Priority** | Medium — the note is short and says only "similar"; the creditor contract flow already works on Dev (contract AVP000169, AVP000170), so the main risk is a regression of the address or of creation. |
| **Source File** | AP-2504-generate-contract-for-a-quotes-gap.md |
| **Recommended Test Types** | Functional · Regression · UI |

**Acceptance Criteria:**

1. "For Creditor Insurance, the process is similar to GAP except the dealer will be redirected to `/quote/{quoteId}/insurance/create-contract` when clicking on “Generate contract”." (Note in the Acceptance Criteria field)
2. **Not superseded on the destination (re-checked 2026-11-19, review R1 F-2):** AP-2567 / AP-2551 add a separate quote-level check-out route (details-page "Generate Contract" → `/quote/{id}/checkout`) — record it, do not judge AP-2504 on it. Criterion 1 stays the judged expectation: the creditor action goes to `/quote/{quoteId}/insurance/create-contract`. AP-2544, AP-2545 and AP-2546 each list "Creditor Insurance" among the products whose contract sections are standardised, so the card changes of REQ-002 – REQ-003 apply to the creditor page too; "the process is similar to GAP" still stands.

**Out of Scope:**

- None stated.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| "Similar to GAP" does not say whether the creditor page must show the same two columns, sections, pre-fill and read-only financing | Medium | Q-011 — Answered 2026-11-15 by AP-2544, AP-2545, AP-2546 (same standard sections on every product, Creditor Insurance included); the two columns are the accepted current result |
| The description gives the address with `{type}` while the note gives the creditor address without it | Low | Q-013 (Info). Use the address the note names |
| The build may have withdrawn the creditor row's "Generate Contract" or its address in favour of the quote-level check-out | Medium | Q-014 (Judgement, record-only): recorded under D-3, not filed as a bug, and the affected case is not marked PASS |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — GAP action opens the dedicated page | ✓ | | ✓ | ✓ | ✓ | | | |
| REQ-002 — Two-column layout and conditional co-owner section | ✓ | | ✓ | | ✓ | | | |
| REQ-003 — Pre-fill and read-only financing | ✓ | ✓ | ✓ | | ✓ | | | |
| REQ-004 — Submit creates the GAP contract | ✓ | ✓ | | ✓ | | | | |
| REQ-005 — Creditor insurance at its own address | ✓ | | | ✓ | ✓ | | | |

**Legend:** ✓ = recommended based on requirement content

---

## Open Questions

Points the requirement leaves unsettled. **Impact** says what each one does to testing:
*Blocking* — an acceptance criterion cannot be judged until it is answered, so its test
cases stay BLOCKED and the story cannot be released; *Judgement* — the main result is
testable, and the test records what the build does on this point instead of guessing;
*Info* — no test result depends on it. Classification test: SKILL.md Step 3b.

| # | Question | Raised against | Impact | Status | Answer (quoted, with source) | Assigned to |
|---|---|---|---|---|---|---|
| Q-001 | AC 1 starts from "a quote with a GAP insurance quote" but has the dealer choose "Generate Contract" from "the Extended Warranty row actions", and expects the GAP address `/quote/{quoteId}/insurance/create-contract/gap`; the description is about "the “Generate Contract” action for GAP product". Which row's action should open this page — the GAP insurance row, the Extended Warranty row, or both? | REQ-001 | Blocking | Open | **2026-11-19:** AP-2567 / AP-2551 (QC) add a quote-level 'Generate Contract' on the details page leading to the check-out page; they do not name the product row actions or the per-product page, so they do not settle which row opens /create-contract/gap; still unanswered (comments 19460, 19533). Their sentences, for the record: AP-2567 "**Given** the dealer has a product selected in a quote **When** the dealer clicks on “Generate Contract” on the details page **Then** the dealer will be redirected to the checkout summary page **(Step 4)**"; AP-2551 "**GIVEN** a quote has at least 1 unfinalized quote **WHEN** the dealer the quote’s detail page **THEN** the “Generate Contract” button is avaible" and "**WHEN** the dealer clicks on the button **THEN** the dealer will be redirected to the checkout page". AP2504_002 (AC 1 as written) stays BLOCKED on Q-001. Nothing new is posted. *(The first 2026-11-19 draft marked this Answered by supersession; withdrawn on review R1 round 1, F-1.)* *Earlier record (2026-11-15):* Not product knowledge — the ticket's own text contradicts itself: AC 1's *when* clause ("from the Extended Warranty row actions") against its own *given* and *then* clauses (a GAP insurance quote, the GAP address) and against the description ("the “Generate Contract” action for GAP product"). Lookup run 2026-11-15, nothing settles it (searched: `generate contract extended warranty row`; `gap row generate contract`; `GAP generate contract` — read AP-2503, AP-2505, AP-2506: AP-2505's AC 1 also starts from "a quote with a GAP insurance quote" but names the Roadside row, and AP-2506's AC 1 names the Extended Warranty row for the Esthetic page, where the same question has been open since 2026-10-31). Asked on AP-2504 on 2026-11-02 (comment 19460) and 2026-11-08 (comment 19533), no answer. The actual result is not used to choose between the readings | Nicolas-Eric Tain |
| Q-002 | The description says the GAP action "should match Esthetic Protection". On which points beyond the named sections must the GAP page match the Esthetic protection contract page? | REQ-001, REQ-002 | Judgement | Accepted | **2026-11-19:** the model is now the standard check-out page shared by every product — AP-2544, AP-2545 and AP-2546 each say "The change affects all quote products:" (Extended Warranty, Esthetic Protection, GAP, Creditor Insurance, Roadside Protection) — so the GAP page matches the Esthetic one by sharing the same cards. Still no Story lists further matching points (heading, column arrangement of the summary page): the actual result on the check-out page is **recorded at execution** (the 2026-11-03 observation below predates the check-out Stories). *Earlier record:* No Story/Task defines the matching points (searched: `create contract page esthetic protection`; `program summary` — read AP-2506, which repeats the same "should match Esthetic Protection" sentence without a list, and AP-2550) — current actual result accepted (execution log 2026-11-03, AP2504_001 step 5 and AP2504_003 step 4): heading "GAP insurance" (Esthetic page: "Esthetic protection Contract"), no Financing-company picker, no embedded PDF preview, and a Program Summary holding the Chubb quote table with no start date, end date or total line | Nicolas-Eric Tain |
| Q-003 | Which lines must the GAP "Program Summary" show (for example the GAP term, coverage, premium, taxes, start date), and the creditor one? | REQ-002 | Judgement | Accepted | **2026-11-19:** the delivered AP-2550 places them — "For each program, all specific field for the contract are shown in the “Product summary”" — and AP-2567 adds a "Products" step (Step 3), but no Story lists the GAP or creditor lines. Accepted stays: the lines shown in the check-out "Product summary" are **recorded at execution** (the 2026-11-03 lists below predate the check-out Stories). *Earlier record:* No Story/Task lists them (searched: `program summary`; `co-owner information` — read AP-2506, which lists five lines for Esthetic protection only, and AP-2550, which says only "For each program, all specific field for the contract are shown in the “Product summary”") — current actual result accepted (execution log 2026-11-03): GAP (AP2504_003 step 4) — Form: AVPG · Rate table: TGGAP · Language: English · Tax exempt: No · table Coverage Type Gap / Coverage BORROWER / Term Months 60 / Total Premium 3,094.00$ / Tax 463.33$ / Total Premium 3,557.33$; creditor (AP2504_010 step 4) — Form GC6201MQ, Rate table PM30, English, Tax exempt No, Life Decreasing BORROWER 60 18.58$ + 1.67$ = 20.25$, Equivalent Single Premium 891.31$, Commission (30%) 267.39$ | Nicolas-Eric Tain |
| Q-004 | When the quote has no co-applicant, should the "Co-owner information" section be absent, or shown empty? | REQ-002 | Judgement | Accepted | No Story/Task defines it (searched: `co-owner information` — read AP-2550; `co-applicant` — read AP-2399, AP-2405) — current actual result accepted: the section is **absent**; Owner information is followed directly by Financing information (execution log 2026-11-03, AP2504_003 step 3) | Nicolas-Eric Tain |
| Q-005 | What does "Financing information" contain — the loan terms (amount financed, term, interest rate, payment), the financing company's name and address, or both — and does "read-only" cover every one of those fields? | REQ-003 | Judgement | Accepted | **2026-11-19:** AP-2546 is delivered (QC) and defines the **display**: "the “Financing information” show a resume of the financing contract and the detailed content is collapsed." and "**WHEN** the dealer click on “More” **THEN** the content is revealed". It still lists no fields, so the summary line and the revealed fields are **recorded at execution** (Dev on 2026-11-15 showed the warranty check-out's resume line and ten detail fields — `domain`, quote-creation.md, AP-2503 section). Read-only still comes from AC 3; the raw codes stay bug AP-2538. *Earlier record:* No Story/Task lists the fields for the GAP or creditor page (searched: `financing read-only`; `payment frequency financing` — read AP-2546, AP-2499) — current actual result accepted for the **field list** (execution log 2026-11-03, AP2504_006 step 3): Financing company, Creditor address, Net amount financed including RDPRM, Payment frequency, Due type, Financing type, Loan term, Residual value, Interest rate. **Read-only** is stated by AC 3 itself ("financing is read-only"), so the AC sets it for every field; it held on 2026-11-03 (step 4). The raw codes "FREQUENCY_MONTHLY" / "TYPE_FINANCING" are not accepted: they stay bug AP-2538 (AC 3 FAIL). Context, not a field list: the later Story AP-2546 (Deploy to staging) says "the “Financing information” show a resume of the financing contract and the detailed content is collapsed." and "WHEN the dealer click on “More” THEN the content is revealed"; AP-2499 lists financing fields for the add modal, a different screen | Nicolas-Eric Tain |
| Q-006 | Which vehicle, owner and co-owner fields may the dealer edit on this page, and does an edit change the quote's client and vehicle or only the contract? | REQ-003 | Judgement | Answered | **2026-11-19:** the Stories below are now delivered (QC), and three more refine *how* an edit is made: "**Given** the vehicle errors are shown **When** the dealer edit the vehicle **Then** the modal shows a limited fields." (AP-2559), the same for the client (AP-2560), and AP-2567's Step 1 – Vehicle and Step 2 – Client pages, where "the dealer fills the … form and click on “Save” … the system saves the validated information and redirect to the summary page **(Step 4)**". "The VIN is always required and can be updated when changed" (AP-2550). *Earlier record:* Vehicle: "the “Vehicule information” card is presented in a form view styled like the “Owner information” card. All inputs are read-only except for the VIN input." and "it generates the contract as usual and saves the vin and service date in `vehicle`." — Story **AP-2544** "Standardize the vehicule section when generating a contract" (names GAP and Creditor Insurance). Owner and co-owner: "The Owner and Co-owner information can always be updated." — Story **AP-2550** "Update the checkout ux". Effect of an owner edit: "WHEN a dealer generates a contract and is succesfull. THEN it update the quote’s client information" — Story **AP-2545** "Standardize the owner form when generating a contract" (names GAP and Creditor Insurance). Searched: `GAP generate contract`; `required owner information`; `co-owner information`. These are later Stories on the same page — see the note below the table | Nicolas-Eric Tain |
| Q-007 | What are "valid form values"? Which fields are required, and what does the page show when one is emptied before submit? | REQ-004 | Judgement | Answered | **2026-11-19 — answered by the delivered check-out Stories (QC):** what the page shows for an invalid value — "**When** a dealer submit with an invalid vehicle information in the checkout page **Then** the error message will be shown in the vehicle card" and "these errors only shown in the "Vehicle Information" card" (AP-2559); "**When** a dealer submit without a valid client information **Then** the error message will be shown in the client card" (AP-2560); "Add an error count on each card when form is invalid. if the input is hidden, the content will be not be collapsed to show the error." (AP-2550); on the check-out summary page (`/quote/{id}/checkout` only) an invalid vehicle, client or product value redirects to Step 1, 2 or 3 (AP-2567); "**Given** a dealer checks out a quote without a VIN and a client **When** the dealer clicks on “Generate contract” **Then** the checkout page shows the dealer what needs to be completed" (AP-2562). Required: the VIN ("The VIN is always required" — AP-2550; "the VIN (required)" — AP-2544). **For the points no check-out Story defines — the required fields other than the VIN, and the message wording — the 2026-11-03 result below stays the accepted expectation** (required (*) fields as listed; "This value should not be blank." under the emptied field; no contract created). *Earlier record (2026-11-15, Accepted):* No Story/Task defines the owner fields' validation or the message (searched: `required owner information`; `contract already created` — read AP-2544, AP-2550, AP-2559) — current actual result accepted (execution log 2026-11-03): the form has `novalidate`; the server re-renders the page with the emptied field outlined red and "This value should not be blank." under it, no redirect and no contract (AP2504_008 steps 3–4); required (*) fields — owner First name, Last name, Date of birth, Address, City, Province, Postal code, Email, Home phone, Work phone; vehicle Year, Make, Model (AP2504_005 steps 3–4); co-owner First name, Last name, Date of birth (AP2504_004 step 5). One part is defined by a later Story: "a dealer provide the VIN (required) and In service date (optional)" — AP-2544 — so the VIN is required once AP-2544 is on Dev | Nicolas-Eric Tain |
| Q-008 | What does "the current process" produce after a GAP submit — which page the dealer lands on, which message, whether an invoice is created, and where the contract number and PDF are shown? | REQ-004 | Judgement | Accepted | **2026-11-19:** the landing page is now defined — "**When** the dealer clicks on “Generate contract” **Then** it will create the contracts and redirects to the quote detail" (AP-2562, QC) — and a successful contract "update the quote’s client information" (AP-2545). The message, the invoice and where the contract number and PDF show are still defined by no Story: the 2026-11-03 result below stays the accepted expectation. *Earlier record:* No Story/Task defines it (searched: `chubb contract invoice`; `gap insurance invoice`; `insurance contract created successfully` — no hit beyond AP-2504 and AP-2505, read AP-2505) — current actual result accepted (execution log 2026-11-03, AP2504_007 steps 3–5): POST → 302 → `/quote/{id}/details`, flash "Chubb insurance contract created successfully" (the same as the creditor baseline), the Gap row shows the contract number (AVPG000064) and a PDF link instead of the "⋯" menu, the contract is listed on `/gap-insurance-contracts`, and **no invoice** is created (as for the creditor contract, AP2504_011 step 5) | Nicolas-Eric Tain |
| Q-009 | "PDF behaviour stay[s] unchanged": is the GAP contract PDF offered from the quote row (as the creditor one is, `/quote/{id}/chubb/insurance/contract-pdf`), and is the creditor PDF's HTTP 500 on Dev (2026-11-02, quote 6480) a known defect? | REQ-004 | Judgement | Answered | Under "GAP (Chubb)", "The datagrid has the following columns:" including the column "Download" — "Download contract PDF button with the PDF icon" — Story **AP-2431** "Dealer portal: List autoshield contracts, list Chubb and Gap contracts" (Done). The PDF link on the quote's Gap row (`/quote/{id}/gap/insurance/contract-pdf`, AP2504_007 step 4) is not defined by a Story and is accepted as current behaviour. The HTTP 500 half is not product knowledge: it is filed as bug **AP-2539** (High, open; relates to AP-2512, AP-2519), and an HTTP 500 stays a fault. Searched: `gap contract pdf`; `gap insurance contract` — read AP-2431, AP-2437, AP-2502, AP-2536 | Nicolas-Eric Tain |
| Q-010 | AC 1 starts from a quote with "no contract". On a quote whose GAP contract already exists, is "Generate Contract" still offered, and what does the address show if opened directly? | REQ-001 | Judgement | Accepted | No Story/Task defines it (searched: `contract already created`; `gap row generate contract` — read AP-2493, which says only that "Finalized products keep their existing download action and are out of scope for cancellation here.", and AP-2536, which makes the contract number a link to a future detail page) — current actual result accepted (execution log 2026-11-03, AP2504_009 steps 2–3): the Gap row's "⋯" menu and "Generate Contract" are withdrawn; the address typed directly redirects to `/quote/{id}/details` with a red flash, and no second contract is made. The flash's wording "Creditor insurance already created" on a GAP quote is not accepted: it stays bug AP-2540 (Low, open) | Nicolas-Eric Tain |
| Q-011 | "For Creditor Insurance, the process is similar to GAP": must the creditor page show the same two columns, sections, pre-fill and read-only financing as the GAP page? | REQ-005 | Judgement | Answered | **2026-11-19:** strengthened — the three Stories quoted below are delivered (QC), and AP-2567's single "Generate Contract" on the details page → checkout summary covers any "product selected in a quote", so the creditor product uses the same check-out flow as GAP. *Earlier record:* Each of the three standardisation Stories says "The change affects all quote products:" followed by the list Extended Warranty · Esthetic Protection · GAP · Creditor Insurance · Roadside Protection — **AP-2544** (Vehicle information), **AP-2545** (Owner information), **AP-2546** (Financing information); AP-2544 adds "THEN the form is prefilled with the quote’s vehicle information." So the creditor page has the same standard sections and pre-fill as the GAP page. The two-column card and the read-only financing on the creditor page are not stated by a Story and are accepted as current behaviour (execution log 2026-11-03, AP2504_010 step 4). Searched: `creditor insurance contract`; `gap insurance quote` | Nicolas-Eric Tain |
| Q-012 | How does a dealer add a co-applicant to a quote (the financing panel shows a "No applicant" notice on Dev)? | REQ-002, REQ-003 | Judgement | Accepted | **2026-11-19:** re-classed from Info to Judgement (review R1 F-4, carried from R2 2026-11-03 F-4): AP2504_004, the only coverage of the co-owner parts of AC 2 and AC 3, depends on it. No gate or result changes. No Story/Task defines the control (searched: `add co-applicant`; `co-applicant` — read AP-2399, which says only "The user is able to enter co-applicant address", and AP-2405) — current actual result accepted (execution log 2026-11-03, AP2504_004 step 2): the "Add co-applicant" link in the quote's Financing card opens a modal at `/quote/{id}/financing/co-applicant` (First name*, Last name*, Date of birth*, address fields, phone) | Nicolas-Eric Tain |
| Q-013 | The description gives the address as `/quote/{quoteId}/insurance/create-contract/{type}`, the note gives the creditor address without `{type}`. Does `/quote/{quoteId}/insurance/create-contract/creditors` (or another type) also exist? | REQ-005 | Info | Accepted | No Story/Task defines it (searched: `insurance create-contract` — read AP-2431, AP-2536) — current actual result accepted: recorded at execution (only `/gap` and the address without a type were opened on 2026-11-03). **2026-11-19:** unchanged — the creditor note's address `/quote/{quoteId}/insurance/create-contract` stays the judged destination (REQ-005 criterion 1); AP-2567 / AP-2551's quote-level check-out is a separate route and does not replace it (Q-014) | Nicolas-Eric Tain |
| Q-014 | Is the per-row "Generate Contract" still offered on the Gap and Creditors rows, and what do the two addresses — `/quote/{quoteId}/insurance/create-contract/gap` and `/quote/{quoteId}/insurance/create-contract` — open on the build under test, now that AP-2567 / AP-2551 add a quote-level "Generate Contract" → `/quote/{id}/checkout`? (Record-only.) | REQ-001, REQ-005 | Judgement | Accepted | **Reframed 2026-11-19 (review R1 F-2) as record-only:** the two addresses stay AP-2504's judged destinations (REQ-001 criteria 1 – 2, REQ-005 criterion 1); this question only records what the build offers. If the build has withdrawn the per-row action or an address in favour of the check-out, the conflict with the description is recorded under D-3, **not filed as a bug**, and the affected case is **not marked PASS**. The quote-level check-out route itself is recorded, not judged as AP-2504. No Story/Task defines it (searched 2026-11-19: `checkout summary page` (AP-2567, AP-2561, AP-1948); `insurance create-contract` (AP-2536, AP-2505, AP-2494, AP-2493, AP-2471, AP-2437, AP-2431, AP-1510, AP-265); `checkout generate contract` (AP-2567, AP-2562, AP-2561, AP-2560, AP-2559, AP-2551) — read AP-2567, AP-2562, AP-2551, AP-2561, AP-2550; none names the old addresses or the row menus) — current actual result accepted, **recorded at execution**. An error page or HTTP 5xx on either address is still an objective fault. Raised 2026-11-19 because the quote-level check-out now exists beside the per-row route (AC 1 and the creditor note are **not** superseded) | Nicolas-Eric Tain |

**Later Stories used as answers (Q-006, Q-011, and the VIN part of Q-007).** AP-2544,
AP-2545 and AP-2546 (created 2026-11-04, status *Deploy to staging*) and AP-2550 (created
2026-11-06, status *In Progress*) change the same contract "check out" page and name GAP and
Creditor Insurance, so their sentences define the page's expected behaviour. They
post-date the 2026-11-03 execution, which showed every vehicle field editable (AP2504_005
step 3), and whether they are on Dev today is not known. A vehicle field still editable on
a build without AP-2544 is therefore judged under AP-2544, not as an AP-2504 failure.
AP-2504's own acceptance criteria are unchanged and win wherever they state the result.
---

## Knowledge lookup — 2026-11-15

Step 3c of the analyst skill, run on every question that was `Open`. Every query is
`issuetype in (Story, Task) AND text ~ "<words>"`, any status (the adapter's *knowledge
lookup* query). Hits are in brackets; AP-2504 itself is in most hit lists and is left out.

| Q | Queries tried (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | `generate contract extended warranty row` (AP-2506, AP-2503, AP-2498, AP-2494, AP-2493, AP-2491, AP-80) · `gap row generate contract` (AP-2505, AP-2494, AP-2493) · `GAP generate contract` (AP-2559, AP-2546, AP-2545, AP-2544, AP-2505, AP-2494, AP-2493, AP-2437) | AP-2503, AP-2505, AP-2506 | None. AP-2505 and AP-2506 carry the same copied AC 1 wording, and AP-2506's identical question is unanswered. In any case the lookup cannot settle a contradiction in the ticket's own text | Open — Blocking; asked 2026-11-02 (19460) and 2026-11-08 (19533) |
| Q-002 | `create contract page esthetic protection` (AP-2506, AP-2505, AP-2503, AP-2496, AP-2493, AP-2428) · `program summary` (AP-2550, AP-2506, AP-2505, AP-2503, AP-2498, AP-2497, AP-2456, AP-2428, AP-1948, AP-214) | AP-2506, AP-2550 | None — AP-2506 repeats "should match Esthetic Protection" without a list | Accepted — actual: differences recorded 2026-11-03 |
| Q-003 | `program summary` (as Q-002) · `co-owner information` (AP-2550) | AP-2506, AP-2550 | None for GAP or creditor — AP-2506 lists Esthetic lines only; AP-2550 says only that each program's contract fields are in the "Product summary" | Accepted — actual: GAP and creditor lines recorded 2026-11-03 |
| Q-004 | `co-owner information` (AP-2550) · `co-applicant` (AP-2405, AP-2399, AP-2309, AP-2240) | AP-2550, AP-2399, AP-2405 | None | Accepted — actual: section absent |
| Q-005 | `financing read-only` (AP-2546, AP-2506, AP-2505, AP-2503, AP-2491, AP-2225) · `payment frequency financing` (AP-2499) | AP-2546, AP-2499 | None for the field list. AP-2546: a summary with the detail collapsed behind "More" (context); AP-2499: add-modal fields (another screen). Read-only comes from AC 3 itself | Accepted — actual: nine fields; read-only by AC 3; raw codes stay AP-2538 |
| Q-006 | `GAP generate contract` (as Q-001) · `required owner information` (AP-2550, AP-2544, AP-2505, AP-2503, AP-2379, AP-1960) · `co-owner information` (AP-2550) | AP-2544, AP-2545, AP-2550, AP-2559 | AP-2544 (vehicle read-only except the VIN; VIN saved to the vehicle), AP-2550 (owner and co-owner can always be updated), AP-2545 (a successful contract updates the quote's client) | Answered (later Stories, same page) |
| Q-007 | `required owner information` (as Q-006) · `contract already created` (AP-2536, AP-2455, AP-2446, AP-2443, AP-2431, AP-2428, AP-2423, AP-2372, AP-1185, AP-1166, AP-770) | AP-2544, AP-2550, AP-2559 | Only the VIN: "a dealer provide the VIN (required)" — AP-2544. AP-2559 covers vehicle-card errors only | Accepted — actual: server message "This value should not be blank."; VIN required per AP-2544 |
| Q-008 | `chubb contract invoice` (none besides AP-2504) · `gap insurance invoice` (AP-2505) · `insurance contract created successfully` (none besides AP-2504) | AP-2505 | None — AP-2505 says only that invoice behaviour stays unchanged | Accepted — actual: details page, flash, contract number + PDF link, no invoice |
| Q-009 | `gap contract pdf` (AP-2536, AP-2505, AP-2502, AP-2431, AP-2225) · `gap insurance contract` (AP-2559, AP-2546, AP-2545, AP-2544, AP-2536, AP-2505, AP-2502, AP-2494, AP-2493, AP-2437, AP-2431) | AP-2431, AP-2437, AP-2502, AP-2536 | AP-2431: the Gap insurance contracts datagrid's "Download contract PDF button with the PDF icon" | Answered; the HTTP 500 is bug AP-2539 |
| Q-010 | `contract already created` (as Q-007) · `gap row generate contract` (as Q-001) | AP-2493, AP-2536 | None — AP-2493: finalized products "keep their existing download action"; AP-2536 (PR opened): the contract number becomes a link | Accepted — actual: action withdrawn, redirect with a message; wording stays AP-2540 |
| Q-011 | `creditor insurance contract` (AP-2559, AP-2546, AP-2545, AP-2544, AP-2536, AP-2502, AP-2500, AP-2494, AP-2493, AP-2437, AP-2431) · `gap insurance quote` (AP-2559, AP-2546, AP-2545, AP-2544, AP-2536, AP-2505, AP-2502, AP-2499, AP-2494, AP-2493, AP-2437, AP-2436, AP-2431) | AP-2544, AP-2545, AP-2546 | "The change affects all quote products:" — the list includes GAP and Creditor Insurance (all three); AP-2544 pre-fill sentence | Answered (later Stories, same page) |
| Q-012 | `add co-applicant` (AP-2405) · `co-applicant` (as Q-004) | AP-2399, AP-2405 | None | Accepted — actual: "Add co-applicant" link → modal |
| Q-013 | `insurance create-contract` (AP-2536, AP-2505, AP-2494, AP-2493, AP-2471, AP-2437, AP-2431, AP-1510, AP-265) | AP-2431, AP-2536 | None | Accepted — recorded at execution |

**Effect on testing.** No test case becomes runnable: the only BLOCKED case,
AP2504_002, waits on Q-001, which stays Open. The accepted and answered questions turn
record-only steps into checked ones at the next execution. AP-2504's status and the open
bugs AP-2512, AP-2519, AP-2526, AP-2530, AP-2538, AP-2539, AP-2540 and AP-2541 are not
touched. Nothing was posted to Jira.

---

## Supersession by the delivered check-out Stories — 2026-11-19

**Why this section exists.** On 2026-11-18 the check-out Stories were moved to QC and
assigned to the QA account together with AP-2504. They redesign, for every quote product,
the page AP-2504 describes. The QA batch decision **D-3** of 2026-11-19 reads: *"Delivered
later Stories supersede older AC on the points they redesign"*, and *"AP-2503–2506 cases
that conflict with them are not re-raised as bugs."* A point of AP-2504 is superseded only
where a delivered Story's quoted sentence states the same point differently; everywhere
else AP-2504's own text still wins. AP-2561 ("Show the client form in the card") is **In
Progress**, not delivered, and supersedes nothing.

| AP-2504 point | Status 2026-11-19 | Superseding sentence (Story, status) | Expected result from now on |
|---|---|---|---|
| AC 1 — "from the Extended Warranty row actions" → `/quote/{quoteId}/insurance/create-contract/gap` in the same tab, no modal; description "route … stays the same" | **Not superseded** — AP-2567 / AP-2551 add a separate quote-level check-out route; record it, do not judge AP-2504 on it | (AP-2567, QC) "When the dealer clicks on “Generate Contract” on the details page Then the dealer will be redirected to the checkout summary page (Step 4)"; (AP-2551, QC) "the “Generate Contract” button is avaible … the dealer will be redirected to the checkout page" — neither names the row actions or the per-product address | The GAP action opens a dedicated page in the same tab, no modal, at `/quote/{quoteId}/insurance/create-contract/gap`. The row choice stays Blocked on Q-001 (Open). Check-out route and the current row menu → Q-014 (recorded) |
| Creditor note — redirect to `/quote/{quoteId}/insurance/create-contract` | **Not superseded** — AP-2567 / AP-2551 add a separate quote-level check-out route; record it, do not judge AP-2504 on it | AP-2567 / AP-2551 as above | The creditor action goes to `/quote/{quoteId}/insurance/create-contract`; "similar to GAP" stands |
| AC 2 — section names and places | **Partly superseded** | "the “Vehicle information” card is shown above the “Owner information”" (AP-2544); collapsed "Financing information" with "More" (AP-2546); "Product summary" (AP-2550) | Cards "Vehicle information", "Owner information", "Co-owner information" (with a co-applicant — AP-2504), "Financing information" (collapsed), "Product summary", and a "Generate Contract" button. Two columns: AP-2504's, recorded if different (Q-002) |
| AC 3 — pre-fill, financing read-only | **Stands**, refined | "the form is prefilled with the quote’s vehicle information." / "All inputs are read-only except for the VIN input." (AP-2544); "The Owner and Co-owner information can always be updated." (AP-2550) | Vehicle, owner, co-owner and financing values pre-filled; financing read-only; vehicle read-only except the VIN |
| AC 4 — "contract is created following the current process" | **Stands**, landing and validation defined | "it will create the contracts and redirects to the quote detail" (AP-2562); errors in the vehicle / client card (AP-2559, AP-2560); redirect to Step 1 – 3 only for a contract generated through `/quote/{id}/checkout` (AP-2567); VIN required (AP-2544, AP-2550); client updated (AP-2545) | Valid values → a GAP (or creditor) contract exists and the dealer lands on the quote details; invalid values → no contract, error in the right card |
| Description — "Contract creation, invoice, financing, and PDF behaviour stay unchanged" | **Stands** | — no check-out Story changes them | Invoice and PDF judged as on 2026-11-03 (Q-008, Q-009); the PDF HTTP 500 stays bug AP-2539 |

**Effect on the existing test cases (for the next design stage, not decided here).** The
eleven cases of 2026-11-03 open `/quote/{id}/insurance/create-contract/gap` or
`/quote/{id}/insurance/create-contract` from the row menus and check the two-column page.
The entry from the GAP and Creditors row actions and the two addresses are **not**
superseded, so AP2504_001 and AP2504_010 keep their entry and destination (with a record of
Q-014). Under D-3 the cases are re-designed only on the superseded points: AP2504_003 (card
names and order), AP2504_005 – 006 (vehicle read-only except the VIN; collapsed financing),
AP2504_008 (validation shown in the card) and AP2504_007, AP2504_009, AP2504_011 (landing on
the quote details). **AP2504_002** (AC 1 as written — Extended Warranty row) is **kept and
stays BLOCKED on Q-001**; it is not retired (review R1 round 1, F-1). The 2026-11-03 results stay in the execution log as history; they are not
re-judged here. The open bugs keep their status: AP-2538 (raw codes in Financing
information) is re-checked on the collapsed financing card; AP-2540 (wrong-product flash on
the old GAP address) depends on what the old address does now (Q-014); AP-2539 and AP-2541
are unaffected.

**Gate A evidence after this re-check (reworked on review R1 round 1):** 5 REQ;
Blocking + Open = **1** (Q-001, on REQ-001 only — not every requirement is blocked);
Judgement + Open = 0; Info + Open = 0. Of 14 questions, 1 is Open (Q-001), 4 Answered
(Q-006, Q-007, Q-009, Q-011) and 9 Accepted (Q-002, Q-003, Q-004, Q-005, Q-008, Q-010,
Q-012, Q-013 and the new Q-014). Impacts: 1 Blocking, 12 Judgement (Q-012 re-classed from
Info), 1 Info (Q-013). Rule **A2** applies, with **nothing to post**: Q-001 was already
asked in comments 19460 and 19533.

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-001 | AC 1 names the Extended Warranty row for the GAP action (Q-001, Blocking) | High | Open — still unanswered (19460, 19533); not settled by AP-2567 / AP-2551 (quote-level button, not the row actions); AP2504_002 stays BLOCKED |
| REQ-001, REQ-005 | The build may have withdrawn the per-row "Generate Contract" or an address in favour of the quote-level check-out (Q-014) | Medium | Open — recorded at execution; a conflict with the description is recorded under D-3, not filed as a bug, and the case is not marked PASS; an error page is a fault |
| All | The 2026-11-03 cases predate the check-out Stories' card names, collapsed financing, VIN-only vehicle edit, card errors and landing page | High | Open — re-design those points at the next `design` stage before any execution; entry and addresses unchanged |
| REQ-004 | No GAP contract ever created on Dev — "current process" has no observed baseline (Q-008) | High | Closed 2026-11-15 — Q-008 Accepted: the 2026-11-03 submit (AVPG000064) is the baseline |
| REQ-004 | External Chubb contract service; 10-day quote-age limit | High | Open |
| REQ-004 | Setup path carries open bugs AP-2526, AP-2527, AP-2528 (GAP / creditors add modal) | High | Open |
| REQ-004 | Creditor contract PDF returned HTTP 500 on Dev; GAP PDF never opened (Q-009) | Medium | Q-009 Answered 2026-11-15 (AP-2431); the HTTP 500 stays bug AP-2539 (High, open) |
| REQ-002 | Program Summary lines not listed (Q-003); no-co-applicant display not stated (Q-004); co-applicant entry not mapped (Q-012) | Medium | Closed 2026-11-15 — Q-003, Q-004, Q-012 Accepted |
| REQ-003 | "Financing information" content (Q-005) and editability of other fields (Q-006) not stated | Medium | Closed 2026-11-15 — Q-005 Accepted (read-only by AC 3; AP-2538 open), Q-006 Answered (AP-2544, AP-2545, AP-2550) |
| REQ-004 | Invalid values and their handling not stated (Q-007) | Medium | Closed — Q-007 Accepted 2026-11-15, Answered 2026-11-19 (error display: AP-2559, AP-2560, AP-2550, AP-2562; VIN required: AP-2544, AP-2550); other required fields and the message wording: the 2026-11-03 result stays the accepted expectation |
| REQ-001 | Behaviour on a quote that already has a GAP contract not stated (Q-010) | Medium | Closed 2026-11-15 — Q-010 Accepted; message wording stays bug AP-2540 |
| REQ-005 | "Similar to GAP" not defined for the creditor page (Q-011) | Medium | Closed 2026-11-15 — Q-011 Answered (AP-2544, AP-2545, AP-2546) |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [x] Ready to proceed to Test Plan Design — re-checked 2026-11-19 (reworked on review R1 round 1): one Blocking question is open (Q-001, REQ-001 only; not settled by AP-2567 / AP-2551), so Gate A rule A2 applies with nothing to post (already asked in comments 19460, 19533); AP2504_002 stays BLOCKED; the plan and cases are re-designed on the superseded card points only. (2026-11-15: one Blocking question open, rule A2)
