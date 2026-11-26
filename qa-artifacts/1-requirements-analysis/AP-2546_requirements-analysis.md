# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote → "Generate Contract" check-out views → the "Financing information" section, for the five quote products (Jira AP-2546)
**Date:** 2026-11-19
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2546-standardize-the-financing-section-when-generating.md` (description, Acceptance Criteria field `customfield_10150`, 0 comments, 2 attachments viewed); Stories AP-2559, AP-2505, AP-2504, AP-2503, AP-2506, AP-2550, AP-2551, AP-2545 and bugs AP-2554, AP-2538 read from Jira on 2026-11-19 for the knowledge lookup
**Total requirements found:** 4

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2546 is one of the "check-out" Stories that make every Generate Contract screen look and
behave the same. It changes only the **financing part** of those screens. A *check-out view*
here means each of the five quote products' own Generate Contract page, where the dealer
reviews a quote's data and presses "Generate contract": Extended Warranty, Esthetic
Protection — internally *Permaplate* —, GAP, Creditor Insurance — the Chubb product — and
Roadside Protection — the AutoShield product — (Q-001). The quote-level checkout page
`/quote/{id}/checkout` is **not judged** under AP-2546: it belongs to AP-2551, AP-2559,
AP-2560 and AP-2567, and anything seen there is recorded only.

Four requirements were extracted. On the Extended Warranty, Esthetic Protection, GAP and
Creditor Insurance pages the "Financing information" section shows a **resume** (a summary)
of the quote's financing, and the detailed content is **collapsed** when the page opens
(REQ-001). Clicking **"More"** reveals the detailed content (REQ-002). The Roadside
Protection page is the exception: it keeps **the current financing form**, pre-filled, with
every field read-only **except "Financing company"**, which stays editable (REQ-003), and
generating the contract **saves only the financing company** in the roadside programme
record (`road_side_protection_program`) (REQ-004).

**No question blocks testing.** AP-2559's rule that "the “Financing information” card is
not visible" on a quote without GAP or Creditor insurance belongs to the quote checkout page
`/quote/{id}/checkout` — AP-2559 is "Quote checkout: Update vehicle card UX" and its
description says "Update the Vehicle information card in the quote checkout page" — so it
does not apply to the five products' Generate Contract pages (Q-002, Answered). On those
pages AP-2546 applies to every quote, with or without GAP or Creditor insurance, including
Extended Warranty, Esthetic Protection and roadside-only quotes. A roadside quote with **no
financing at all** (its read-only fields would have nothing to pre-fill) is a record-only
edge. Eleven questions were raised in all (0 Blocking, 9 Judgement, 2 Info): **4 Answered**,
**3 Accepted** (no Story defines the point, so the build's actual behaviour is recorded as
the expected result), and **4 Open**.

What Dev showed before this run (dated facts, not expectations): on 2026-11-15 the Extended
Warranty page had "Financing information" in the right column, only when the quote has a
financing, as a resume line ("AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% ·
CA$494.91 Monthly") with the details behind a chevron labelled **"Financing details"**, not
"More" (`domain`, quote-creation.md lines 681–684) — that would fail REQ-002 if still seen
(Q-004). On 2026-11-03 the GAP and Creditor pages showed the section as a fully open
read-only list with raw codes `FREQUENCY_MONTHLY` / `TYPE_FINANCING` (lines 803–806, known
bug AP-2538). On 2026-11-07 and 2026-11-19 the Roadside page showed Purchase type, Financed
amount, Interest rate and Financing company as **editable** fields, not pre-filled from the
quote (lines 870–876, 913–916; known bug AP-2554, High, In Progress). A comment by Ken
Nguyen on AP-2554 (2026-11-17, in `not_developers`) says the roadside lender cannot be
mapped to the quote's financing company; it is context only, not an answer — the AC's
"prefill the fields" is judged, so a roadside Financing company that is not pre-filled is
expected to FAIL and is checked against AP-2554 as the candidate bug (Q-006).
Known bugs that will meet these tests: AP-2538 (raw codes in the financing card), AP-2554
(roadside financing), AP-2512 and AP-2539 (contract PDFs answer HTTP 500); the Permaplate
form's "Financing company" select in "Product Summary" is required (AP-2459).

Overall testability is **MEDIUM**: the resume, collapse and "More" behaviour are clear; the
Roadside form's exact fields, whether its "Financing company" is required, and what is saved
are not.
The ticket is in **QC** (this project's ready-for-testing status).

---

## Requirements Detail

### REQ-001 — "Financing information" shows a resume of the financing with the detailed content collapsed (Extended Warranty, Esthetic Protection, GAP, Creditor Insurance)

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the financing shown as a short summary I can expand so that the check-out page reads the same for every product and is not cluttered. *(Inferred — the ticket states no user story.)* |
| **Priority** | High — it is the first acceptance criterion and the visible point of the "standardize" Story; four of the five product pages depend on it. |
| **Source File** | AP-2546-standardize-the-financing-section-when-generating.md — description, AC 1, images A1 and A2 |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. "**GIVEN** a dealer is generating contract **WHEN** a dealer see the “check out” page **THEN** the “Financing information” show a resume of the financing contract and the detailed content is collapsed."
2. "The change affects all quote products: Extended Warranty · Esthetic Protection · GAP · Creditor Insurance · Roadside Protection" (description) — Roadside follows the exception instead (REQ-003).
3. Image A1 shows the resume as "60 months · 30,000.00$ · AC Auto Capital · 121.27$ Weekly" with a "More" link; image A2 marks the detail rows (Financing company, Creditor address, Net amount financed including RDPRM, Payment frequency, Due type, Financing type, Loan term, Residual value, Interest rate) as "Content is collapsed".
4. The resume must be made of the quote's own financing values (term, amount, company, payment) — a value that differs from the quote's financing is an objective fault.

**Out of Scope:**

- The vehicle card (AP-2544), owner card (AP-2545) and product summary (AP-2550). The "Financing company" select inside "Product Summary" on the Extended Warranty and Esthetic pages (AP-2374, AP-2459) is not the "Financing information" section — regression only.
- The quote checkout page `/quote/{id}/checkout` (AP-2551, AP-2559, AP-2560, AP-2567) — recorded only (Q-001).
- Wording of the values inside the detailed content: raw codes `FREQUENCY_*` / `TYPE_*` are known bug AP-2538 (image A2 itself shows them); not re-filed.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| AP-2559's "Financing information card is not visible" on a quote without GAP or Creditor insurance could be mistaken for a rule on these pages; it is scoped to `/quote/{id}/checkout` (Q-002, Answered). | Low | Judge REQ-001 on every product page, on quotes with or without GAP or Creditor insurance (an Extended Warranty or Esthetic quote with a financing and no GAP/Creditor is judged). What `/quote/{id}/checkout` shows is recorded only. |
| The resume's exact values, order and format are only shown by example (image A1) (Q-003). Dev's resume (2026-11-15) had five parts, including the interest rate. | Medium | Judge "a summary is shown and the details are hidden"; judge each value shown against the quote's financing; record the parts and order. Do not require a one-line layout — the AC says "a resume", not "one line" (AP-2504 R2 F-2). |
| A quote with no financing has nothing to summarise (Q-005). GAP and Creditor require a financing; Extended Warranty and Esthetic do not. | Low | Record what the section shows on a no-financing quote; fail only on an error page or HTTP 5xx. |

---

### REQ-002 — Clicking "More" reveals the detailed financing content

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want to open the full financing details when I need them so that I can check every value before generating the contract. *(Inferred.)* |
| **Priority** | High — without it the collapsed details cannot be read at all before a legal contract is generated. |
| **Source File** | AC 2, image A1 |
| **Recommended Test Types** | Functional · UI |

**Acceptance Criteria:**

1. "**WHEN** the dealer click on “More” **THEN** the content is revealed".
2. The revealed content is the detailed content of AC 1 (image A2's rows), with the quote's financing values.
3. **Judged:** the control that reveals the content is labelled "More" (Q-004). A control with another label ("Financing details", a bare chevron) fails REQ-002.

**Out of Scope:**

- None stated.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Dev's toggle on 2026-11-15 was labelled "Financing details", not "More" (Q-004). | Medium | Judge the label against the AC; if the content opens from a differently labelled control, the reveal itself still passes and the label is the failure. |
| Whether a second click hides the content again, and whether the state is remembered, is not stated (Q-007). | Low | Record only. |

---

### REQ-003 — Roadside exception: the current financing form, pre-filled, every field read-only except "Financing company"

| Field | Value |
|---|---|
| **User Story** | As a dealer selling roadside protection, I want the quote's financing already filled in and locked, choosing only the lender AutoShield knows, so that the roadside contract carries the right financing. *(Inferred.)* |
| **Priority** | High — the roadside contract is sent to AutoShield; an editable or empty financing puts wrong data on a contract that is hard to correct once submitted (AP-2554 saved one as "Cash" with no lender). |
| **Source File** | AC section "Exceptions for Roadside protection product" |
| **Recommended Test Types** | Functional · Negative · UI · Regression |

**Acceptance Criteria:**

1. "The roadside protection, use the current financing form and prefill the fields."
2. "All fields are required and read-only except the “Financing company”." — every other financing field is pre-filled, required and cannot be typed into; "Financing company" can be changed (judged under both readings). Whether "Financing company" is also required reads two ways (Q-011) — recorded only; it fails only on an error page or HTTP 5xx.
3. "Prefill the fields" includes "Financing company": when the quote has a financing, the roadside "Financing company" shows a pre-filled value, not "Choose" or empty (Q-006).
4. Roadside does **not** use the resume and collapse of REQ-001 (it is listed as an exception).

**Out of Scope:**

- How the quote's financing company is mapped to the AutoShield lender list internally — only the visible pre-fill is judged (Q-006). Context, not an answer: Ken Nguyen (in `not_developers`) commented on AP-2554, 2026-11-17: "for the roadside contract, we cannot map the lender with financing company. for now, it is acceptable to let the dealer enter the information twice and different."
- The vehicle card, In service date, Purchase and Delivery dates (AP-2544) — regression only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| "The current financing form" reads two ways: the quote's financing form (Date of birth, Province, Type, Net amount financed, Residual, Payment frequency, Term, Interest rate, Financing company) or the financing fields the roadside page already had (Purchase type, Financed amount, Interest rate, Financing company) (Q-008). | Medium | Judge the rule that holds under both readings: every financing field shown other than "Financing company" is pre-filled from the quote's financing, is required, and cannot be typed into; "Financing company" is pre-filled and can be changed. Record which field set is shown. |
| "Required and read-only except the “Financing company”" reads two ways for "Financing company": editable and required, or editable and optional (Q-011). Dev's roadside Financing company had no required marker (quote-creation.md lines 873–874). | Medium | Judge only that "Financing company" is editable; record whether it is required (fail only on an error page or HTTP 5xx). |
| A roadside quote with **no financing at all** has nothing to pre-fill, and its read-only required fields would be empty. AP-2559's "card is not visible" rule is for `/quote/{id}/checkout`, not this page (Q-002, Answered). | Low | Judge REQ-003 on roadside quotes with a financing, with or without GAP or Creditor insurance. Record what the roadside page shows on a no-financing quote (record-only edge; fail only on an error page or HTTP 5xx). |
| The roadside "Financing company" list is AutoShield's lender list, not the quote's (AP-2554). Ken Nguyen's AP-2554 comment (2026-11-17, `not_developers`) says the lender cannot be mapped — context only, not an answer (Q-006). | Medium | Judge the AC's "prefill the fields": a roadside "Financing company" that is not pre-filled ("Choose" or empty) on a quote with a financing is expected to FAIL; at Gate C check AP-2554 as the candidate bug before filing a new one. Link other financing-value failures to AP-2554. |

---

### REQ-004 — Roadside: generating the contract saves only the financing company in the roadside programme record

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the lender I pick for AutoShield kept with the roadside contract without changing the quote's financing so that the two never drift apart by accident. *(Inferred.)* |
| **Priority** | Medium — a wrong lender on the AutoShield contract is a real error, but the visible check depends on screens outside this ticket. |
| **Source File** | AC section "Exceptions for Roadside protection product" |
| **Recommended Test Types** | Functional · Regression |

**Acceptance Criteria:**

1. "Only save the financing company in road_side_protection_program".
2. The roadside contract is generated (as in AP-2505 "contract is created following the current process").
3. "Only" — no other financing value is written from this page: the quote's own financing (shown in the quote page's Financing card) keeps its values after the contract is generated.

**Out of Scope:**

- The AutoShield contract PDF (AP-2512 is the Esthetic PDF; roadside PDFs answered 200 on 2026-11-07) — regression only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| QA has no database access; `road_side_protection_program` cannot be read directly (Q-009). | High | Prove it through screens: the roadside contract details page `/quote/{id}/auto-shield-contract/{contractId}` (lender, as read in AP-2554) and the quote page's Financing card unchanged. If no screen shows the saved company, record it as not observable. |
| A roadside contract takes 20–30 s and needs a dashed Home phone, a Stock number and a same-year In service date on Dev (`domain`, quote-creation.md lines 882–891, 913–920). | Low | Put these values in the test data, not in the steps under test. |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Resume + collapsed details (EW, Esthetic, GAP, Creditor) | ✓ | | ✓ | ✓ | ✓ | | | |
| REQ-002 — "More" reveals the details | ✓ | | | | ✓ | | | |
| REQ-003 — Roadside pre-filled read-only form, Financing company editable | ✓ | ✓ | | ✓ | ✓ | | | |
| REQ-004 — Roadside saves only the financing company | ✓ | | | ✓ | | | | |

**Legend:** ✓ = recommended based on requirement content

**Data entities touched:** the quote financing (`quote_financing` — company, amount,
residual, frequency, term, rate, type); the financing company list and the AutoShield lender
list; the roadside programme record (`road_side_protection_program` — financing company);
the quote, its client and vehicle; one contract per product — extended-warranty contract
and its invoice, Esthetic protection (Permaplate) contract and its invoice, Chubb GAP and
creditor contracts, AutoShield roadside contract.

---

## Open Questions

Points the requirement leaves unsettled. **Impact** says what each one does to testing:
*Blocking* — an acceptance criterion cannot be judged until it is answered, so its test
cases stay BLOCKED and the story cannot be released; *Judgement* — the main result is
testable, and the test records what the build does on this point instead of guessing;
*Info* — no test result depends on it. Classification test: SKILL.md Step 3b.

| # | Question | Raised against | Impact | Status | Answer (quoted, with source) | Assigned to |
|---|---|---|---|---|---|---|
| Q-001 | Which screen is the “check out” page — each product's Generate Contract page, the quote checkout page `/quote/{id}/checkout`, or both? | REQ-001–REQ-004 | Judgement | Answered | Each of the five products' Generate Contract page: "Update the “Financing information” section when the dealer view when generating contract in order the standardize the “check out” process. The change affects all quote products:" (AP-2546 description) — Extended Warranty, Esthetic Protection, GAP, Creditor Insurance, Roadside Protection. Same reading as AP-2544 Q-001 (R1). The quote checkout page `/quote/{id}/checkout` is **not judged** under AP-2546 (AP-2551/AP-2559/AP-2560/AP-2567 scope); what it shows is recorded only | Nicolas-Eric Tain |
| Q-002 | On a quote **without GAP or Creditor insurance**, is the financing section shown on the product Generate Contract pages? AP-2559 (Story, QC, created 2026-11-09) says: "**Given** the dealer is checking-out a quote without a GAP/Creditor insurance **When** the checkout page is shown **Then** the “Financing information” card is not visible." | REQ-001, REQ-003, REQ-004 | Judgement | Answered | AP-2559's own scope is the quote checkout page: summary "Quote checkout: Update vehicle card UX", description "Update the Vehicle information card in the quote checkout page to clarify the checkout process for the dealer" (AP-2559). Its "Financing information card is not visible" rule therefore applies to `/quote/{id}/checkout`, which Q-001 keeps outside AP-2546's judged scope (same ruling as AP-2544 R1 F-1). On the five products' Generate Contract pages AP-2546 AC 1 and the Roadside exception apply to every quote, with or without GAP or Creditor insurance. Whether the card shows on `/quote/{id}/checkout` is recorded only. A roadside quote with no financing at all is a record-only edge | Nicolas-Eric Tain |
| Q-003 | What exactly is in the resume — which values, in which order and format (image A1: term · amount · company · payment and frequency)? | REQ-001 | Judgement | Accepted | No Story/Task defines the resume content (searched: `financing resume`; `financing collapsed`; `financing information` — read AP-2503, AP-2504, AP-2505, AP-2506, AP-2559). Current actual result accepted: Dev 2026-11-15 warranty page "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly"; recorded at execution. Each value shown must match the quote's financing (objective). "A resume", not "one line", is judged (AP-2504 R2 F-2) | Nicolas-Eric Tain |
| Q-004 | Must the control that reveals the details be labelled "More"? Dev showed a "Financing details" chevron (2026-11-15). | REQ-002 | Judgement | Answered | AC 2: "**WHEN** the dealer click on “More” **THEN** the content is revealed" (AP-2546 AC). One-way reading of the ticket's own text: the control is labelled "More"; another label fails REQ-002 | Nicolas-Eric Tain |
| Q-005 | On an Extended Warranty or Esthetic Protection quote with **no financing at all**, what does "Financing information" show — nothing, an empty resume, or a message? | REQ-001 | Judgement | Accepted | No Story/Task defines it for the product pages (searched: `without financing` — read AP-2503, AP-2504, AP-2505, AP-2559; AP-2559's sentence is scoped to `/quote/{id}/checkout`, see Q-002). What the page shows is recorded. Current actual result accepted: Dev 2026-11-15 warranty page — section absent. An error page or HTTP 5xx still fails | Nicolas-Eric Tain |
| Q-006 | Roadside: is the "Financing company" pre-filled from the quote's financing, given the roadside list is AutoShield's lender list, not the quote's? | REQ-003 | Judgement | Answered | AP-2546 AC: "The roadside protection, use the current financing form and prefill the fields." — the sentence makes no exception for "Financing company", so on a quote with a financing the roadside "Financing company" is judged as pre-filled (not "Choose" or empty); that it is editable is judged too (Q-008, Q-011). Context only, not an answer: Ken Nguyen (in `not_developers`) commented on bug AP-2554, 2026-11-17, that the roadside lender cannot be mapped to the financing company. A Financing company that is not pre-filled is expected to FAIL; Gate C checks AP-2554 as the candidate bug | Nicolas-Eric Tain |
| Q-007 | Does a second click hide the details again, and is the open/closed state kept after a refused submit? | REQ-002 | Info | Accepted | No Story/Task defines it (searched: `financing collapsed` — AP-2546 only). AP-2550 says "if the input is hidden, the content will be not be collapsed to show the error" — the financing details hold no inputs, so it does not apply. Current actual result accepted; recorded at execution | Nicolas-Eric Tain |
| Q-008 | Roadside: which is "the current financing form" — the quote's financing form (Date of birth, Province, Type, Net amount financed, Residual, Payment frequency, Term, Interest rate, Financing company) or the financing fields the roadside page already had (Purchase type, Financed amount, Interest rate, Financing company)? | REQ-003 | Judgement | Open | Not product knowledge — the ticket's own text reads two ways. Judged under both readings: every financing field shown other than "Financing company" is pre-filled from the quote's financing, required and not typeable; "Financing company" is pre-filled (Q-006) and editable. Whether "Financing company" is required is Q-011. Which field set appears is recorded | Nicolas-Eric Tain |
| Q-009 | QA has no database access. Through which screen can "Only save the financing company in road_side_protection_program" be confirmed? | REQ-004 | Judgement | Open | Not product knowledge — a test-access question. Plan: the roadside contract details page `/quote/{id}/auto-shield-contract/{contractId}` (its lender field, read in AP-2554) and the quote page's Financing card, which must keep its values. If no screen shows the saved company, that step is recorded as not observable | Nicolas-Eric Tain |
| Q-010 | The ticket has no comments and no linked pull request. Were review decisions taken outside Jira that change the AC? | all | Info | Open | Not product knowledge — content outside Jira. Testing follows the AC as written | Ken Nguyen |
| Q-011 | Roadside: is "Financing company" required? "All fields are required and read-only except the “Financing company”" reads two ways — the exception covers only "read-only" (Financing company is editable and required) or covers "required and read-only" together (Financing company is editable and optional). Dev's roadside Financing company had no required marker (quote-creation.md lines 873–874). | REQ-003 | Judgement | Open | Not product knowledge — the ticket's own text reads two ways. Only "editable" holds under both readings and is judged; whether it is required (marker, refused empty submit) is recorded only and fails only on an error page or HTTP 5xx | Nicolas-Eric Tain |

---

## Knowledge lookup — 2026-11-19

Jira Story and Task tickets, any status, searched with the adapter's knowledge-lookup query
(`issuetype in (Story, Task) AND text ~ "<words>"`).

| Q | Queries (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | `financing information` (AP-2559, AP-2546, AP-2536, AP-2506, AP-2505, AP-2504, AP-2503, AP-2437, AP-2405, AP-2379, AP-2376, AP-2366, AP-2101, AP-22) | AP-2551, AP-2545, AP-2559 | AP-2546 description "when generating contract … The change affects all quote products" (answer). AP-2551/AP-2559 define the quote checkout page as their own scope — not used to widen AP-2546 | Answered |
| Q-002 | `financing card` (AP-2559, AP-2506, AP-2505, AP-2504, AP-2503, AP-1948) · `without financing` (AP-2559, AP-2505, AP-2504, AP-2503, AP-2499, AP-2493, AP-2437, AP-2225, AP-1486, AP-22) | AP-2559, AP-2505 | AP-2559 description "Update the Vehicle information card in the quote checkout page" — scopes its "Additional fixes" sentence ("the “Financing information” card is not visible") to `/quote/{id}/checkout`, outside AP-2546's judged scope (Q-001); no contradiction on the product Generate Contract pages | Answered |
| Q-003 | `financing resume` (AP-2546) · `financing collapsed` (AP-2546) · `financing information` (as above) | AP-2503, AP-2504, AP-2505, AP-2506, AP-2559 | None for the resume content | Accepted |
| Q-004 | Not run — answered by the ticket's own text (AC 2) | — | AP-2546 AC "click on “More”" | Answered |
| Q-005 | `without financing` (as above) | AP-2503, AP-2504, AP-2505, AP-2559 | None for a no-financing quote on the product pages | Accepted |
| Q-006 | `financing company roadside` (AP-2546, AP-2505, AP-2499, AP-2491) · `roadside financing prefill` (AP-2546, AP-2499) · `road_side_protection_program` (AP-2546, AP-2505, AP-2498, AP-2431, AP-2188) | AP-2505, AP-2499; bug AP-2554 (comments) | AP-2546 AC "use the current financing form and prefill the fields" (answer, ticket's own text). Ken Nguyen's AP-2554 comment (2026-11-17, `not_developers`) is context only | Answered |
| Q-007 | `financing collapsed` (AP-2546) | AP-2550 | None (AP-2550's collapse rule is for hidden inputs with errors) | Accepted (Info) |
| Q-008 | Not run — the ticket's own text reads two ways; `financing read-only` (AP-2546, AP-2506, AP-2505, AP-2504, AP-2503, AP-2491, AP-2225) read for context | AP-2505 | AP-2505 AC 3 "financing values are pre-filled and financing is read-only" — does not name the fields | Open |
| Q-009 | Not run — test access is not product knowledge | — | — | Open |
| Q-010 | Not run — content outside Jira | — | — | Open (Info) |
| Q-011 | Not run — the ticket's own text reads two ways | — | — | Open |

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-003 | A roadside quote with no financing at all has nothing to pre-fill; its read-only required fields would be empty (Q-002 scoped AP-2559's "not visible" rule to `/quote/{id}/checkout`, so it does not settle this page). | Low | Record-only edge — fails only on an error page or HTTP 5xx |
| REQ-004 | "Saved in `road_side_protection_program`" cannot be read without database access (Q-009). A lender that is never saved would put a contract with no lender at AutoShield, as AP-2554 already did. | High | Open |
| REQ-003 | "The current financing form" reads two ways (Q-008); whether "Financing company" is required reads two ways (Q-011). | Medium | Open — judged under both readings; "required" recorded only |
| REQ-003 | The roadside "Financing company" must be pre-filled (Q-006, AC), but Dev did not pre-fill it (AP-2554). | Medium | Answered — judged; AP-2554 is the candidate bug at Gate C |
| REQ-002 | Dev labelled the toggle "Financing details", while the AC says "More" (Q-004). | Medium | Answered — judged at execution |
| REQ-001 | The resume's content and a no-financing quote are not defined (Q-003, Q-005); detail values print raw codes (AP-2538). | Medium | Accepted — recorded at execution |
| REQ-002 | Re-collapse behaviour not stated (Q-007). | Low | Accepted — recorded at execution |
| All | No comments or pull-request notes on the ticket (Q-010). | Low | Open (Info) |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [ ] Ready to proceed to Test Plan Design — after Gate A (review R1 by the orchestrator's qa-reviewer)
