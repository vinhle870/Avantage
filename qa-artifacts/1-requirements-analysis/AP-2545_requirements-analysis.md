# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote → "Generate Contract" check-out views → the "Owner information" card, for the five quote products (Jira AP-2545)
**Date:** 2026-11-19
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2545-standardize-the-owner-form-when-generating.md` (description, Acceptance Criteria field `customfield_10150`, 0 comments, 1 attachment viewed); Stories AP-2503, AP-2504, AP-2505, AP-2506, AP-2550, AP-2560, AP-2561, AP-2562, AP-2567, AP-1922 and Task AP-900 read from Jira on 2026-11-19 for the knowledge lookup
**Total requirements found:** 4

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2545 is one of the "check-out" Stories that make every Generate Contract screen look and
behave the same. It changes only the **owner part** of those screens. A *check-out view*
here means each of the five quote products' own Generate Contract page, where the dealer
reviews a quote's data and presses "Generate contract": Extended Warranty, Esthetic
Protection — internally *Permaplate* —, GAP, Creditor Insurance — the Chubb product — and
Roadside Protection — the AutoShield product — (Q-001). The quote-level checkout page
`/quote/{id}/checkout` is **not judged** under AP-2545: it belongs to AP-2551, AP-2560,
AP-2561, AP-2562 and AP-2567, and anything seen there is recorded only.

Four requirements were extracted. On every one of the five pages the owner card is headed
**"Owner information"** (REQ-001). It holds **the same inputs as the quote's client form
`/quote/{quoteId}/client`** — pre-filled from the quote's client and editable (REQ-002) —
**except** "Indian status certificate", "Drivers license" and the form's two checkboxes
(the FORM-L25 confirmation and "Send a copy of the privacy policy to the client's email
address"), which are **not shown** (REQ-003). When the contract is generated
successfully, **the quote's client is updated** with the owner values from the card
(REQ-004).

**No question blocks testing.** Every acceptance criterion has an observable main result
written in the ticket's own words or answered by a Story. Ten questions were raised
(1 Blocking, 7 Judgement, 2 Info): **7 Answered** by the ticket, its attachment and other
Stories, **3 Accepted** (no Story defines the point, so the build's actual behaviour is
recorded as the expected result), **0 Open**. The one Blocking question (Q-002, which two
checkboxes) is Answered by the image embedded in the acceptance criterion. The most
important answers for test design are **Q-001** (the pages under test are the five
products' Generate Contract pages), **Q-002** (the two hidden checkboxes), **Q-003** and
**Q-004** (the card is pre-filled from the quote's client and every input is editable) and
**Q-005** (an input that the client form lacks — such as the GAP/Creditor owner "Date of
birth" or the Roadside "Tax exemption band" — does not belong in the owner card).

What Dev showed before this run (dated facts, not expectations): the extended-warranty page
on 2026-11-15 had an owner card headed **"Owner identification"** that still held "Indian
status certificate" and "Drivers license" (`domain`, quote-creation.md lines 677–680); the
Esthetic page on 2026-11-08 had "Owner identification" (lines 428–429, known bug AP-2555);
the GAP and creditor pages on 2026-11-03 had "Owner information" with a required **Date of
birth** and no Company (lines 797–800); the Roadside page on 2026-11-07 had "Owner
identification" with **no Work phone**, a Drivers license and a "Tax exemption band"
(lines 867–869), and on 2026-11-19 it was headed "Owner information" (line 913). Each of
those differences would be a failure of REQ-001, REQ-002 or REQ-003 if still seen. On
2026-11-15 the warranty page already updated the quote's client after a successful
generation (line 695), and on 2026-11-07 a Roadside contract saved the dashed Home phone
back to the client (line 896). Known bugs that will meet these tests: AP-2555 (Esthetic
owner heading), AP-2512 and AP-2539 (contract PDFs answer HTTP 500), AP-2563 (no warranty
contract preview), AP-2490 (province option "Nanavut"). Overall testability is **HIGH**:
every point can be seen on screen, including the client update, which the client form
itself shows.

The ticket is in **QC** (this project's ready-for-testing status) and its pull request is
**merged** (2026-11-06). Earlier Stories AP-2503–AP-2506 described the owner section
differently (names, fields); by batch decision D-3 the later Story AP-2545 supersedes them
on these points.

---

## Requirements Detail

### REQ-001 — The owner card is headed "Owner information" on all five Generate Contract pages

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the owner card to have the same name on every contract screen so that check-out reads the same for every product. *(Inferred — the ticket states no user story.)* |
| **Priority** | Medium — the heading is the visible mark of the "standardize" Story, but a wrong heading does not change contract data. |
| **Source File** | AP-2545-standardize-the-owner-form-when-generating.md — description, AC 1 |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. "Update the “Owner information” section when the dealer view when generating contract in order the standardize the “check out” process. The change affects all quote products: Extended Warranty · Esthetic Protection · GAP · Creditor Insurance · Roadside Protection" (description).
2. "**GIVEN** a dealer is generating contract **WHEN** a dealer see the “check out” page **THEN** the “Owner information” card …" (AC 1).

**Out of Scope:**

- The vehicle card (AP-2544), the financing card (AP-2546) and the product summary (AP-2550). Their headings are used only as landmarks.
- The "Co-owner information" card on the GAP and creditor pages — AP-2545 names only the "Owner information" card. Recorded only.
- The quote checkout page `/quote/{id}/checkout` and its "Client" card (AP-2551, AP-2560, AP-2561, AP-2562, AP-2567) — recorded only (Q-001).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Dev has shown "Owner identification" on the warranty, Esthetic and Roadside pages (2026-11-07 to 2026-11-16); the Esthetic heading is already filed as AP-2555 (Backlog). | Medium | Judge the heading as "Owner information" on each page; link an Esthetic failure to AP-2555 instead of filing it again. |
| A tester may reach `/quote/{id}/checkout` (the quote header's "Generate Contract") and take its "Client" card for this ticket's card. | Low | Open each product's page from its own ⋯ → Generate Contract link (warranty `/quote/{id}/warranty/generate-contract`, Esthetic `/quote/{id}/permaplate-create-contract`, GAP `/quote/{id}/insurance/create-contract/gap`, creditor `/quote/{id}/insurance/create-contract`, Roadside `/quote/{id}/road-side-protection-create-contract`). |

---

### REQ-002 — The card holds the same inputs as the quote's client form, pre-filled from the quote's client and editable

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want to check and correct the owner's details on the contract screen with the same fields I used when I created the client so that every contract carries complete, correct owner data. *(Inferred.)* |
| **Priority** | High — a missing input (for example Work phone) means a contract cannot carry that value, and the values on this card are written back to the client (REQ-004). |
| **Source File** | AC 1, image A1 (`image-20261104-210233.png`) |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. "the “Owner information” card show the same input from `/quote/{quoteId}/client`" (AC 1). The client form's inputs, from `domain` (quote-creation.md lines 255–269, the create form `/quote/new/client`): email\*, first name\*, last name\*, company, distributor name, address\*, address2, city\*, province\* (select), postal code\*, tel home\*, tel work\*, Indian status certificate, drivers license, and two checkboxes. **The reference is the `/quote/{id}/client` form of the same quote on the same build**, read at execution — not this list.
2. Pre-filled from the quote's client (Q-003, from AP-2503–AP-2506) and every input editable (Q-004, from AP-2550 and AP-2503).
3. An input that the client form lacks — e.g. the GAP/Creditor "Date of birth", the Roadside "Tax exemption band" — is not part of the card; program-specific fields belong in "Product summary" (Q-005). **Judged result:** a client-form input missing from the card fails; an input on the card that the client form lacks fails.
4. Each input has the same kind as on the client form — e.g. Province is a select, not free text (from "the same input").

**Out of Scope:**

- The labels' exact wording, the order of the inputs and the required marks — recorded, not judged (Q-006, Q-007).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The client form has differed between pages and dates: the create form lists "distributor name", and the edit form in image A1 shows only its lower part. | Medium | At execution, read the `/quote/{id}/client` inputs of the same quote first, then compare the owner card input by input on each of the five pages. |
| Dev has shown product-specific owner inputs (GAP/Creditor Date of birth, Roadside Tax exemption band) and missing ones (Roadside Work phone, GAP/Creditor Company) (2026-11-03, 2026-11-07). | Medium | Judge both directions per Q-005; record where a removed product-specific field now appears (e.g. "Product summary"). |
| Labels may differ between the two forms ("Tel home" / "Home phone") (Q-006). | Low | Match inputs by meaning and by the client value they show; record the label wording. |

---

### REQ-003 — "Indian status certificate", "Drivers license" and the two checkboxes are not shown in the card

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the contract screen to leave out the fields that do not belong on a contract so that check-out asks only for what the contract needs. *(Inferred.)* |
| **Priority** | Medium — showing these fields does not corrupt a contract, but it is the change the Story asks for. |
| **Source File** | AC 1, image A1 |
| **Recommended Test Types** | Functional · UI |

**Acceptance Criteria:**

1. "The `Indian status certificate`, `Drivers license`, and the 2 checkboxes are not shown." (AC 1)
2. The two checkboxes are the client form's FORM-L25 confirmation ("I confirm that I have provided a copy of FORM L25 …") and "Send a copy of the privacy policy to the client's email address" — both struck through in image A1 (Q-002).

**Out of Scope:**

- Whether the tax rule tied to the Indian status certificate (AP-900) still applies to the contract — it is entered in the client section, which keeps it (Q-010). Regression only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Dev's warranty page held "Indian status certificate" and "Drivers license" on 2026-11-15, and the Roadside page held "Drivers license" on 2026-11-07. | Medium | Check all four items are absent on each of the five pages, also inside any collapsed part of the card. |

---

### REQ-004 — A successful contract generation updates the quote's client with the owner values

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want a correction I make to the owner at check-out to be kept on the client so that later documents for the quote use the corrected data. *(Inferred.)* |
| **Priority** | High — it is the only data the card writes; a lost or wrong update leaves the quote's client out of step with the contract that was issued. |
| **Source File** | AC 2 |
| **Recommended Test Types** | Functional · Negative · Regression |

**Acceptance Criteria:**

1. "**WHEN** a dealer generates a contract and is succesfull. **THEN** it update the quote’s client information" (AC 2).
2. Proof: after generation, the quote's client form `/quote/{id}/client` (and the quote page's Client section) shows the values edited on the card.
3. The client's values for the inputs the card does not show (Indian status certificate, Drivers license, the two checkboxes) are **kept** — a value lost or changed by the update is an objective fault and fails REQ-004.

**Out of Scope:**

- Contract PDFs beyond "generated" — known bugs AP-2512 (Esthetic PDF 500) and AP-2539 (Chubb PDF 500) are not re-judged here.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Whether a **failed** generation (a field refused, or AutoShield/Chubb refusing the contract) also changes the client is not stated (Q-008). | Medium | Judge the update after a successful generation only; record the client after a refused submit. |
| Roadside contracts are refused by AutoShield when the Home phone is not `###-###-####` (Dev 2026-11-07); Dev pre-filled the dashed form on 2026-11-19 (Q-009). | Medium | Create clients with dashed phones for the Roadside cases so the generation can succeed; record what an undashed phone does. |
| Owner edits change the quote's client. | Medium | Each case creates its own client and quote; never edit another ticket's client. |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — "Owner information" heading (5 products' Generate Contract pages) | ✓ | | | ✓ | ✓ | | | |
| REQ-002 — Same inputs as `/quote/{id}/client`, pre-filled, editable | ✓ | | ✓ | ✓ | ✓ | | | |
| REQ-003 — Indian status certificate, Drivers license, 2 checkboxes hidden | ✓ | | | | ✓ | | | |
| REQ-004 — Successful generation updates the quote's client | ✓ | ✓ | ✓ | ✓ | | | | |

**Legend:** ✓ = recommended based on requirement content

**Data entities touched:** the quote's client (email, names, company, distributor name,
address, city, province, postal code, phones, Indian status certificate, drivers license,
FORM-L25 consent, privacy-policy choice) — read to pre-fill the card and written on a
successful generation; the quote and its vehicle; the quote financing and co-applicant
(GAP, Creditor, Roadside); one contract per product — extended-warranty contract and its
invoice, Esthetic protection (Permaplate) contract and its invoice, Chubb GAP and creditor
contracts, AutoShield roadside contract.

---

## Open Questions

Points the requirement leaves unsettled. **Impact** says what each one does to testing:
*Blocking* — an acceptance criterion cannot be judged until it is answered, so its test
cases stay BLOCKED and the story cannot be released; *Judgement* — the main result is
testable, and the test records what the build does on this point instead of guessing;
*Info* — no test result depends on it. Classification test: SKILL.md Step 3b.

| # | Question | Raised against | Impact | Status | Answer (quoted, with source) | Assigned to |
|---|---|---|---|---|---|---|
| Q-001 | Which screen is the “check out” page — each product's Generate Contract page, the quote checkout page `/quote/{id}/checkout`, or both? | REQ-001–REQ-004 | Judgement | Answered | Each of the five products' Generate Contract page: "Update the “Owner information” section when the dealer view when generating contract in order the standardize the “check out” process. The change affects all quote products:" (AP-2545 description) — Extended Warranty, Esthetic Protection, GAP, Creditor Insurance, Roadside Protection. The quote checkout page `/quote/{id}/checkout` is **not judged** under AP-2545: it is AP-2551/AP-2560/AP-2561/AP-2562/AP-2567 scope, and what it shows is recorded only | Nicolas-Eric Tain |
| Q-002 | Which are "the 2 checkboxes" that must not be shown? | REQ-003 | Blocking | Answered | The client form's two checkboxes. AC 1: "the same input from `/quote/{quoteId}/client`. The `Indian status certificate`, `Drivers license`, and the 2 checkboxes are not shown." The image embedded in AC 1 (`image-20261104-210233.png`, by Nicolas-Eric Tain) strikes through exactly two checkbox lines: "I confirm that I have provided a copy of FORM L25 …" and "Send a copy of the privacy policy to the client's email address" (label also defined by AP-1922: "Send a copy of the privacy policy to the client’s email address"). The client form has no other checkbox (`isAgreePolicy`, `isSendPolicy` — `domain`, quote-creation.md lines 268–269) | Nicolas-Eric Tain |
| Q-003 | Is the card pre-filled, and from what — the quote's client? | REQ-002 | Judgement | Answered | Yes, from the quote's client. AP-2503 AC: "then the form is pre-filled with the quote’s client and vehicle data"; AP-2504 AC: "then vehicle and owner, co-owner and financing values are pre-filled"; AP-2505 AC: "then vehicle client and financing values are pre-filled"; AP-2506 AC: "then vehicle and owner values are pre-filled" | Nicolas-Eric Tain |
| Q-004 | Are all owner inputs editable on the card? | REQ-002, REQ-004 | Judgement | Answered | Yes. AP-2550 description: "The Owner and Co-owner information can always be updated."; AP-2503 AC: "the warranty start date, and owner fields are editable" | Nicolas-Eric Tain |
| Q-005 | Some pages have owner inputs that the client form lacks (GAP/Creditor "Date of birth", required by Chubb; Roadside "Tax exemption band"). May the card keep them? | REQ-002 | Judgement | Answered | No. AC 1: "the “Owner information” card show the same input from `/quote/{quoteId}/client`" — an input the client form lacks is not "the same input"; AP-2550 description: "For each program, all specific field for the contract are shown in the “Product summary”". Judged: an input on the owner card that the client form lacks fails REQ-002; where the field now appears (e.g. "Product summary") is recorded | Nicolas-Eric Tain |
| Q-006 | Must the card use the client form's labels and input order ("Tel home" vs "Home phone"), or only the same inputs? | REQ-002 | Judgement | Accepted | No Story/Task defines labels or order for the owner card (searched: `owner information`; `owner form`; `owner information card` — read AP-2503, AP-2504, AP-2505, AP-2506, AP-2550). Current actual result accepted — recorded at execution; inputs are matched by meaning and by the client value they show | Nicolas-Eric Tain |
| Q-007 | Which owner inputs are required on the card (the client form requires email, tel home and tel work; Dev's Esthetic owner card did not), and where does an error show? | REQ-002 | Judgement | Answered | Where: AP-2550 description "Add an error count on each card when form is invalid. if the input is hidden, the content will be not be collapsed to show the error." — the error shows in the owner card with a count. Which inputs are required: no Story/Task defines it for the contract pages (searched: `client form required` — read AP-2567, AP-2505, AP-2503); recorded at execution | Nicolas-Eric Tain |
| Q-008 | When generation fails (a field refused by the page, or AutoShield/Chubb refusing the contract), is the quote's client still updated? | REQ-004 | Judgement | Accepted | No Story/Task defines it (searched: `update client information` — read AP-2560, AP-2561, AP-2562, which cover the quote checkout page's own client save; `client information checkout` — AP-2567). AC 2 states only the successful case. Current actual result accepted — recorded at execution (Dev 2026-11-07: a refused Roadside submit still saved Stock number and In service date to the quote) | Nicolas-Eric Tain |
| Q-009 | Roadside: must the owner phones be in the `###-###-####` form AutoShield requires, and does the card format a client phone saved without dashes? | REQ-002, REQ-004 | Info | Accepted | No Story/Task defines it (searched: `phone format contract` — AP-2505 only, where the point is a QA question, not a definition). Current actual result accepted: Dev 2026-11-19 pre-filled Home phone as `514-555-0518` (`domain`, quote-creation.md line 917). Test data uses dashed phones so no AP-2545 result depends on it | Nicolas-Eric Tain |
| Q-010 | With "Indian status certificate" removed from the card, does the contract still follow the client's certificate for tax (AP-900)? | REQ-003 | Info | Answered | AP-900: "In the client section, enter a value for “Indian status certificate” … Expected behavior Both TPS and TVQ amounts should be zero on the PDF" — the certificate is entered in the client section, which keeps it. No AP-2545 result depends on it; regression only | Nicolas-Eric Tain |

---

## Knowledge lookup — 2026-11-19

Jira Story and Task tickets, any status, searched with the adapter's knowledge-lookup query
(`issuetype in (Story, Task) AND text ~ "<words>"`).

| Q | Queries (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | `owner information` (AP-2550, AP-2545, AP-2544, AP-2506, AP-2505, AP-2504, AP-2503, AP-2428, AP-2379, AP-1960, AP-1685) · `checkout client` (AP-2567, AP-2562, AP-2561, AP-2560, AP-1948) | AP-2560, AP-2561, AP-2562, AP-2567 | AP-2545 description "when generating contract … The change affects all quote products" (answer). AP-2560–AP-2567 define the quote checkout page as their own scope — not used to widen AP-2545 | Answered (five products' Generate Contract pages; checkout page recorded only) |
| Q-002 | `privacy policy` (AP-1922) · `FORM-L25` (AP-2377, AP-1924) · `Indian status certificate` (AP-2545, AP-900) · `drivers license` (AP-2545) | AP-1922 | AC 1 + its embedded image; AP-1922 checkbox label | Answered |
| Q-003 | `owner information card` (AP-2550, AP-2545, AP-2544, AP-2506, AP-2505, AP-2504, AP-2503) | AP-2503, AP-2504, AP-2505, AP-2506 | Each Story's "pre-filled" sentence, quoted in the table | Answered |
| Q-004 | `owner form` (AP-2550, AP-2545, AP-2544, AP-2506, AP-2505, AP-2504, AP-2503, AP-2428, AP-2108, AP-1960, AP-1874, AP-1685) · `co-owner information` (AP-2550, AP-2504) | AP-2550, AP-2503 | AP-2550 "The Owner and Co-owner information can always be updated." | Answered |
| Q-005 | `owner date of birth` (AP-2504) · `tax exemption` (AP-2504, AP-2405) · `owner information` (as above) | AP-2504, AP-2550 | AC 1 "the same input"; AP-2550 "all specific field for the contract are shown in the “Product summary”" | Answered |
| Q-006 | `owner information`; `owner form`; `owner information card` (as above) | AP-2503, AP-2504, AP-2505, AP-2506, AP-2550 | None for labels or order | Accepted |
| Q-007 | `client form required` (AP-2567, AP-2505, AP-2503, AP-2498, AP-2477, AP-2436, AP-2428, AP-2377, AP-2225, AP-2108, AP-2083, AP-1685, AP-1554, AP-31) · `owner information` (as above) | AP-2567, AP-2550 | AP-2550 (error count on the card); none for which inputs are required | Answered (location); required inputs recorded |
| Q-008 | `update client information` (AP-2562, AP-2561, AP-2560, AP-2545, AP-2505, AP-2503, AP-31) · `client information checkout` (AP-2567, AP-2562, AP-2560) | AP-2560, AP-2561, AP-2562, AP-2567 | None for a failed generation on the contract pages | Accepted |
| Q-009 | `phone format contract` (AP-2505) | AP-2505 | None (only a QA question in a comment) | Accepted (Info) |
| Q-010 | `Indian status certificate` (AP-2545, AP-900) | AP-900 | AP-900 description, quoted in the table | Answered (Info) |

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-002 | The reference input list is "the same input from `/quote/{quoteId}/client`", which can change with the build; Dev has shown missing (Work phone, Company) and extra (Date of birth, Tax exemption band) owner inputs. A contract could miss owner data the client holds. | Medium | Answered — judged against the same build's client form (Q-005) |
| REQ-001 | Dev has shown "Owner identification" on three of the five pages; the Esthetic one is filed as AP-2555. | Medium | Open — known bug |
| REQ-003 | Dev's warranty and Roadside pages held "Indian status certificate" and/or "Drivers license". | Medium | Open — judged at execution |
| REQ-004 | Whether a failed generation also updates the client is not stated (Q-008). A dealer could change a client without getting a contract. | Medium | Accepted — recorded at execution |
| REQ-002 | Labels, order and required marks are not defined (Q-006, Q-007). | Low | Accepted — recorded at execution |
| REQ-004 | Roadside generation depends on dashed phones for AutoShield (Q-009). | Low | Accepted — handled in test data |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [ ] Ready to proceed to Test Plan Design — after Gate A (review R1 by the orchestrator's qa-reviewer)
