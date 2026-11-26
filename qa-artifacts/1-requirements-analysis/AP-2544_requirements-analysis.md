# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote → "Generate Contract" check-out views → the "Vehicle information" card, for the five quote products (Jira AP-2544)
**Date:** 2026-11-19
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2544-standardize-the-vehicule-section-when-generating.md` (description, Acceptance Criteria field `customfield_10150`, 1 comment, 2 attachments viewed); Stories AP-2545, AP-2546, AP-2550, AP-2551, AP-2559, AP-2560, AP-2562, AP-2567, AP-2503, AP-2504, AP-2505, AP-2506, AP-2225, AP-2423 read from Jira on 2026-11-19 for the knowledge lookup
**Total requirements found:** 6

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/qa-docs/vehicle-details.md, qa-artifacts/qa-docs/chubb-insurance.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2544 is one of the "check-out" Stories that make every Generate Contract screen look and
behave the same. It changes only the **vehicle part** of those screens. A *check-out view*
here means each of the five quote products' own Generate Contract page, where the dealer
reviews a quote's data and presses "Generate contract": Extended Warranty, Esthetic
Protection — internally *Permaplate* —, GAP, Creditor Insurance — the Chubb product — and
Roadside Protection — the AutoShield product — (Q-001). The quote-level checkout page
`/quote/{id}/checkout` is **not judged** under AP-2544: it belongs to AP-2551, AP-2559,
AP-2560 and AP-2567, and anything seen there is recorded only.

Six requirements were extracted. The vehicle card is named "Vehicle information" and sits
**above** the "Owner information" card (REQ-001). It is a form, styled like the owner card,
holding the inputs of the vehicle edit form `/vehicle/{vehicleId}/edit` without its
"Manufacturer warranty" section, all **read-only except the VIN** (REQ-002). The form is
**pre-filled from the quote's vehicle** (REQ-003). It has a date input **"In service date"**
(REQ-004). Generating a contract needs the VIN, accepts an empty In service date, works "as
usual" and **saves the VIN and the In service date on the vehicle record** (REQ-005). The
Roadside product is the exception: there the In service date is **required**, and the
Purchase date and Delivery date inputs live in the "Product Summary" and are saved on the
quote's vehicle (REQ-006).

**No question blocks testing.** Every acceptance criterion has an observable main result
written in the ticket's own words. Thirteen questions were raised (12 Judgement, 1 Info,
0 Blocking): **3 Answered** by the ticket and later Stories, **7 Accepted** (no Story
defines the point, so the build's actual behaviour is recorded as the expected result), and
**3 Open** because they are not product knowledge or the ticket's own text reads two ways.
The most important ones for test design are **Q-001** (the "check out" page is each of the
five products' Generate Contract page — answered from the AP-2544 description; the quote
checkout page is outside this ticket), **Q-002** (the separate vehicle *edit* form on the
quote checkout page, defined by AP-2559 and AP-2567, is outside the judged scope — recorded
only), **Q-003** (the AC spells the card name two ways), **Q-009** (QA has no database
access, so "saved in `vehicle`" must be proved through screens) and **Q-013** (on Roadside
the In service date input belongs in the "Vehicle information" card, by AC 4).

What Dev showed before this run (dated facts, not expectations): between 2026-11-08 and
2026-11-16 the warranty and Esthetic protection contract pages had a card headed **"Vehicle
identification"** with the vehicle as one read-only line and a collapsed "Vehicle details"
panel whose only input is the VIN (`domain`, quote-creation.md lines 447–453 for Esthetic
on 2026-11-08, lines 674–680 for the warranty page on 2026-11-15; the batch's Dev note of
2026-11-16 saw the same on both pages); on
2026-11-19 the Roadside page had "Vehicle identification" in the **right** column and
"Owner information" in the left (lines 913–917), with the In service date in "Product
Summary" (2026-11-07 and 2026-11-19). Each of these would be a failure of REQ-001 (or, for
the In service date, of REQ-004) if still seen. The quote checkout page on 2026-11-15
showed only cards "Vehicle" and "Client" (lines 489–494) — outside AP-2544's scope,
recorded only. Known bugs that will meet these tests: AP-2556 (High — the
Esthetic page shows the inventory price, not the quote's), AP-2512 and AP-2539 (contract
PDFs answer HTTP 500), AP-2555 (Esthetic owner heading), AP-2563 (no warranty contract
preview). Overall testability is **MEDIUM**: the card's position, editability and pre-fill
are clear; what is saved and where it can be seen is not.

The ticket is in **QC** (this project's ready-for-testing status) and its pull request is
**merged** (2026-11-06). Earlier Stories AP-2503–AP-2506 named the card "Vehicle
identification" and placed it differently; by batch decision D-3 the later Story AP-2544
supersedes them on these points.

---

## Requirements Detail

### REQ-001 — The "Vehicle information" card is shown above the "Owner information" card

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the vehicle card first and in the same place on every contract screen so that check-out reads the same for every product. *(Inferred — the ticket states no user story.)* |
| **Priority** | High — it is the first acceptance criterion and the visible point of the "standardize" Story; the Generate Contract pages of all five products depend on it. |
| **Source File** | AP-2544-standardize-the-vehicule-section-when-generating.md — description, AC 1, image A1 (`image-20261104-194442.png`) |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. "**GIVEN** a dealer is generating contract **WHEN** a dealer see the “check out” page **THEN** the “Vehicle information” card is shown above the “Owner information”".
2. "The change affects all quote products: Extended Warranty · Esthetic Protection · GAP · Creditor Insurance · Roadside Protection" (description).
3. Image A1 shows the vehicle block moved from the right column to the top of the left column, directly above "Owner information".

**Out of Scope:**

- The owner card's content (AP-2545), the financing card (AP-2546) and the product summary (AP-2550). Their headings are used only as landmarks.
- The quote checkout page `/quote/{id}/checkout` (AP-2551, AP-2559, AP-2560, AP-2567) — recorded only (Q-001).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The AC spells the card "Vehicle information" and, one line later, "Vehicule information" (Q-003). Dev showed a third name, "Vehicle identification". | Medium | Treat a heading other than these two spellings as a failure under both readings; record which of the two spellings appears. |
| A tester may reach the quote checkout page `/quote/{id}/checkout` (AP-2551) and take its "Vehicle"/"Client" cards for this ticket's card. | Low | Judge REQ-001 only on the five products' Generate Contract pages (Q-001). The checkout page is AP-2551/AP-2559/AP-2560/AP-2567 scope — record what it shows, never judge it here. |

---

### REQ-002 — The card is a read-only form with the vehicle edit form's inputs; only the VIN is editable

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want to see every vehicle detail the contract will carry, and correct only the VIN, so that the contract is right without me changing the inventory vehicle by accident. *(Inferred.)* |
| **Priority** | High — an editable field other than the VIN would let a dealer change contract data the Story wants locked; a missing field hides data the contract prints. |
| **Source File** | AC 2, image A2 (`image-20261104-202105.png`) |
| **Recommended Test Types** | Functional · UI · Negative |

**Acceptance Criteria:**

1. "the “Vehicule information” card is presented in a form view styled like the “Owner information” card."
2. "All inputs are read-only except for the VIN input."
3. "Display the input from the form in `/vehicle/{vehicleId}/edit` (**do not include** “Manufacturer warranty” section)." The edit form's inputs, from `domain` (vehicle-details.md, 2026-11-04): VIN, Brand (Make), Model, Year, Vehicle Price, Kilometers, Condition, Fuel type, Transmission, Cylinders, Engine size, Engine size unit, Designation, Turbo engine, 4x4, All Wheel Drive. Image A2 crosses out "Manufacturer warranty" (Full coverage / Powertrain coverage End date and Max mileage).

**Out of Scope:**

- The vehicle *edit* form opened from the quote checkout page (AP-2559 modal "with a limited fields", AP-2567 "Step 1 - Vehicle") — Q-002.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Dev opens the card collapsed to one summary line (Q-004) and has shown the read-only values as plain text, not inputs (Q-005). Neither is defined beyond "styled like the Owner information card". | Medium | Judge objectively: every edit-form field present (after expanding), none typeable except the VIN, no "Manufacturer warranty". Record collapse and rendering. |
| The page may show fields the edit form lacks (Delivery date, Diesel, Injection) (Q-006). | Low | A missing edit-form field fails; an extra field is recorded. |
| Earlier Stories made the GAP/Creditor vehicle fields editable selects (AP-2504) and the warranty fields editable (AP-2503 run 2026-11-02). | Low | AP-2544 supersedes them (D-3): an editable non-VIN field is a failure here. |

---

### REQ-003 — The form is pre-filled with the quote's vehicle information

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the vehicle form already filled from the quote so that I do not retype it. *(Inferred.)* |
| **Priority** | High — a wrong pre-filled value goes onto a legal contract and cannot be corrected on this card, because the fields are read-only. |
| **Source File** | AC 3 |
| **Recommended Test Types** | Functional · Regression |

**Acceptance Criteria:**

1. "the form is prefilled with the quote’s vehicle information."

**Out of Scope:**

- None stated.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The quote's vehicle step stores its own price and delivery date, which can differ from the inventory vehicle's. Dev's Esthetic page shows the inventory price (known bug AP-2556, High, Backlog). | Medium | Build the quote with a price different from the inventory price, so the source of each value is visible; link a price failure to AP-2556. |

---

### REQ-004 — An "In service date" date input is available in the Vehicle information card

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want to enter the vehicle's in-service date at check-out so that the contract carries it. *(Inferred.)* |
| **Priority** | Medium — optional for four products; required for Roadside (REQ-006). |
| **Source File** | AC 4 |
| **Recommended Test Types** | Functional · UI · Edge-case |

**Acceptance Criteria:**

1. "**GIVEN** a dealer wants to add the vehicule “In service date” **WHEN** the page load **THEN** an date input is available in the Vehicle information card."
2. It is the one editable input besides the VIN (combining AC 2 with AC 4).
3. AC 4 has no product restriction, and the Roadside exception moves only "The `Purchase date` and `Delivery date` inputs" to "Product Summary" (Q-013). **Judged result on all five products, Roadside included:** the In service date input is in the "Vehicle information" card. An In service date input found only in "Product Summary" (or any card other than "Vehicle information") **fails REQ-004**.

**Out of Scope:**

- None stated.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Format, validation, and the starting value are not stated (Q-008). On Dev's Roadside page the field carried the hint "The date must be the same year as the vehicle's year." (2026-11-07). | Medium | Judge presence in the vehicle card and that it accepts a date; record the format, the starting value and any validation message. |
| Dev showed the Roadside In service date in "Product Summary", not in the vehicle card (2026-11-07, 2026-11-19). | Medium | Judge it against AC 4 (Q-013): an input only in "Product Summary" is a REQ-004 failure on the Roadside page, not a recorded variant. |

---

### REQ-005 — Generating with a VIN (required) and an optional In service date creates the contract and saves both on the vehicle

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the VIN and in-service date I confirm at check-out to be kept on the vehicle so that the next contract for that vehicle already has them. *(Inferred.)* |
| **Priority** | High — it is the only data the card writes; a lost VIN or date would put wrong data on every later contract for that vehicle. |
| **Source File** | AC 5 |
| **Recommended Test Types** | Functional · Negative · Regression |

**Acceptance Criteria:**

1. "**GIVEN** a dealer provide the VIN (required) and In service date (optional) **WHEN** the dealer clicks on “Generate contract” **THEN** it generates the contract as usual and saves the vin and service date in `vehicle`."
2. A blank VIN is refused (the "(required)" mark); a blank In service date is accepted for the four non-Roadside products.

**Out of Scope:**

- Contract PDFs and invoices beyond "as usual" — known bugs AP-2512 (Esthetic PDF 500) and AP-2539 (Chubb PDF 500) are not re-judged here.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| QA has no database access; the inventory vehicle pages (`/vehicle/{id}/details`, edit modal) show the VIN but have no In service date field (`domain`, vehicle-details.md) (Q-009). | High | Prove the VIN on the vehicle details heading; prove the date through a new quote on the same inventory vehicle (created by this ticket), opened at its Generate Contract page. A second product on the same quote is **not** proof — it shares the quote's vehicle (`quote_vehicle`). If no screen shows it, record it as not observable. |
| Changing the VIN rewrites a shared inventory vehicle; a VIN that already belongs to another inventory vehicle is a negative case (Q-010). | Medium | Use only vehicles created by this ticket; never change the VIN of vehicle 915 or another ticket's vehicle. |
| The blank-VIN message wording is not stated (Q-012). | Low | Judge the refusal and that the message sits in the vehicle card; record the wording. |

---

### REQ-006 — Roadside exception: VIN and In service date required; Purchase date and Delivery date in "Product Summary", saved on the quote's vehicle

| Field | Value |
|---|---|
| **User Story** | As a dealer selling roadside protection, I want the dates AutoShield needs asked where the product's data is so that the contract is accepted first time. *(Inferred.)* |
| **Priority** | High — AutoShield refuses a contract without these values, and wrong dates are hard to correct once the contract is submitted. |
| **Source File** | AC section "Exceptions for Roadside protection product" |
| **Recommended Test Types** | Functional · Negative · UI |

**Acceptance Criteria:**

1. "The roadside protection **requires** the VIN and the “In service date” when generating the contract."
2. "The `Purchase date` and `Delivery date` inputs are move to the “Product Summary”."
3. "When the contract is generated, save the `Purchase date` and `Delivery date` in `quote_vehicle`."
4. **Judged result (Q-013):** on the Roadside page the In service date input is in the "Vehicle information" card (AC 4) and is required. An In service date input found only in "Product Summary" fails REQ-004.

**Out of Scope:**

- The roadside financing form (AP-2546 exception) and the duplicate-VIN warning (AP-2423) — regression only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Dev showed the Roadside In service date in "Product Summary" on 2026-11-07 and 2026-11-19, while AC 4 puts it in the "Vehicle information" card and the exception moves only Purchase date and Delivery date (Q-013, Answered). | Medium | Judge that the input is in the "Vehicle information" card and is required; an input only in "Product Summary" fails REQ-004. |
| The saved Purchase date has no known screen (Q-011); the Delivery date shows on the quote page's vehicle row. | Medium | Prove the Delivery date on the quote page; prove the Purchase date by reopening the page if possible; else record. |
| A roadside contract takes 20–30 s and needs a dashed Home phone, Stock number and a same-year In service date on Dev (`domain`, quote-creation.md lines 882–891, 913–920). | Low | Put these values in the test data, not in the steps under test. |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Card above Owner information (5 products' Generate Contract pages) | ✓ | | | ✓ | ✓ | | | |
| REQ-002 — Read-only form, edit-form fields, VIN editable | ✓ | ✓ | | | ✓ | | | |
| REQ-003 — Pre-filled from the quote's vehicle | ✓ | | ✓ | ✓ | | | | |
| REQ-004 — In service date input | ✓ | | ✓ | | ✓ | | | |
| REQ-005 — Generate; VIN required; VIN and date saved on vehicle | ✓ | ✓ | ✓ | ✓ | | | | |
| REQ-006 — Roadside exception | ✓ | ✓ | | ✓ | ✓ | | | |

**Legend:** ✓ = recommended based on requirement content

**Data entities touched:** the inventory vehicle (`vehicle` — VIN, In service date); the
quote's vehicle (`quote_vehicle` — price, delivery date, purchase date); the quote and its
client (owner card); the quote financing (Roadside, GAP, Creditor); one contract per
product — extended-warranty contract and its invoice, Esthetic protection (Permaplate)
contract and its invoice, Chubb GAP and creditor contracts, AutoShield roadside contract.

---

## Open Questions

Points the requirement leaves unsettled. **Impact** says what each one does to testing:
*Blocking* — an acceptance criterion cannot be judged until it is answered, so its test
cases stay BLOCKED and the story cannot be released; *Judgement* — the main result is
testable, and the test records what the build does on this point instead of guessing;
*Info* — no test result depends on it. Classification test: SKILL.md Step 3b.

| # | Question | Raised against | Impact | Status | Answer (quoted, with source) | Assigned to |
|---|---|---|---|---|---|---|
| Q-001 | Which screen is the “check out” page — each product's Generate Contract page, the quote checkout page `/quote/{id}/checkout`, or both? | REQ-001–REQ-006 | Judgement | Answered | Each of the five products' Generate Contract page: "Update the “Vehicle information” section when the dealer view when generating contract in order the standardize the “check out” process. The change affects all quote products:" (AP-2544 description) — Extended Warranty, Esthetic Protection, GAP, Creditor Insurance, Roadside Protection. The quote checkout page `/quote/{id}/checkout` is **not judged** under AP-2544: it is AP-2551/AP-2559/AP-2560/AP-2567 scope, and what it shows is recorded only | Nicolas-Eric Tain |
| Q-002 | On the quote checkout page the vehicle can be edited in a separate form (AP-2559 "the modal shows a limited fields"; AP-2567 "Step 1 - Vehicle … the dealer fills the vehicle form and click on “Save”"). Does AP-2544's "All inputs are read-only except for the VIN input" apply to that edit form, or only to the card? | REQ-002 | Judgement | Accepted | No Story/Task defines which fields that edit form may change (searched: `checkout vehicle`; `vehicle information card`; `vehicle read-only` — read AP-2559, AP-2562, AP-2567). AP-2562 only says "Given the dealer adds a VIN the vehicle When the dealer saves the vehicle Then a flash message confirms the update". Current actual result accepted for the edit form — recorded at execution (Dev 2026-11-15: VIN and Delivered at inputs). The checkout page is outside AP-2544's judged scope (Q-001), so this stays record-only; the card on the product Generate Contract pages is judged by REQ-002 | Nicolas-Eric Tain |
| Q-003 | The AC names the card “Vehicle information” (AC 1, AC 4, description) and “Vehicule information” (AC 2). Which spelling is the heading? | REQ-001, REQ-002 | Judgement | Open | Not product knowledge — the ticket's own text reads two ways. Either spelling passes the main result; any other heading ("Vehicle identification", "Vehicle") fails under both readings; the spelling shown is recorded | Nicolas-Eric Tain |
| Q-004 | May the card open collapsed (one summary line and a "Vehicle details" toggle, as on Dev 2026-11-15/16), or must the form be open on load like the owner card? | REQ-002 | Judgement | Accepted | No Story/Task defines it for the vehicle card (searched: `vehicle details collapsed`; `vehicle information card` — read AP-2546, whose collapse rule is for the financing card only, and AP-2550, "if the input is hidden, the content will be not be collapsed to show the error"). Current actual result accepted: Dev 2026-11-16 — collapsed line + "Vehicle details" toggle | Nicolas-Eric Tain |
| Q-005 | Must the read-only values be rendered as (disabled) input boxes "styled like the “Owner information” card", or is read-only text acceptable? | REQ-002 | Judgement | Accepted | No Story/Task defines the visual style beyond AC 2 (searched: `vehicle read-only` — read AP-2503, AP-2504, AP-2505, AP-2506). Current actual result accepted: Dev 2026-11-15 warranty page showed read-only text; recorded at execution. Editability (cannot be typed into) is judged, not the rendering | Nicolas-Eric Tain |
| Q-006 | Must the card show only the `/vehicle/{vehicleId}/edit` inputs, or may it add fields that form lacks (Delivery date, Diesel, Injection — seen on Dev)? | REQ-002 | Judgement | Accepted | No Story/Task restricts extra fields (searched: `manufacturer warranty vehicle form` — read AP-2477, AP-31; `vehicle read-only` — AP-2503 AC: "vehicle identifiers and delivery date are read-only", so a delivery date on the warranty page is expected there). A missing edit-form field fails (AC 2); extra fields are recorded | Nicolas-Eric Tain |
| Q-007 | The Story says the PR has review comments ("please review my comments in the pr" — Ken Nguyen, 2026-11-05). Did they change the behaviour described in the AC? | all | Info | Open | Not product knowledge — the content of comments kept outside Jira. Testing follows the AC as written | Ken Nguyen |
| Q-008 | What format, validation and starting value does the In service date have (empty, the delivery date, or a value already on the vehicle)? | REQ-004, REQ-006 | Judgement | Accepted | No Story/Task defines it for the check-out page (searched: `in service date` — read AP-2505, AP-2225, AP-2423; AP-2225 holds only a 2025 AutoShield API mapping comment, "In Service Date **Delivery date or today if empty**", by Ken Nguyen, who is in `not_developers`). Current actual result accepted: Dev 2026-11-07 Roadside — empty, `yyyy-mm-dd` datepicker, hint "The date must be the same year as the vehicle's year."; recorded at execution for the other products | Nicolas-Eric Tain |
| Q-009 | QA has no database access. Through which screen can "saves the vin and service date in `vehicle`" be confirmed — the vehicle details page shows the VIN, but no inventory screen shows an In service date? | REQ-005 | Judgement | Open | Not product knowledge — a test-access question. Plan: VIN on `/vehicle/{id}/details` ("Vehicle VIN:{VIN}"); In service date through a new quote on the same inventory vehicle (created by this ticket), opened at its Generate Contract page. A second product on the same quote is not proof, because it shares the quote's vehicle (`quote_vehicle`). If no screen shows it, that step is recorded as not observable | Nicolas-Eric Tain |
| Q-010 | Saving the VIN on `vehicle` changes the inventory vehicle, which other quotes share. Is that intended, and what happens when the VIN typed already belongs to another inventory vehicle? | REQ-005 | Judgement | Accepted | No Story/Task defines it (searched: `VIN required contract` — read AP-2550, "The VIN is always required and can be updated when changed"; AP-2423 covers only the roadside duplicate-VIN warning). A VIN that already belongs to another inventory vehicle is a negative result: current actual result accepted and recorded at execution | Nicolas-Eric Tain |
| Q-011 | Roadside: are the Purchase date and Delivery date in "Product Summary" editable, what pre-fills them, and where can the saved Purchase date be seen afterwards? | REQ-006 | Judgement | Accepted | "inputs" (AC) makes them editable. Pre-fill not defined by a Story (searched: `purchase date delivery date` — read AP-2505, AP-2225, AP-2423). Current actual result accepted: Dev 2026-11-07/19 — both pre-filled with the quote delivery date. Where the saved Purchase date shows: recorded at execution | Nicolas-Eric Tain |
| Q-012 | What message does a blank VIN (and, on Roadside, a blank In service date) produce, and where? | REQ-005, REQ-006 | Judgement | Answered | Where: "When a dealer submit with an invalid vehicle information in the checkout page Then the error message will be shown in the vehicle card" and "these errors only shown in the “Vehicle Information” card" (AP-2559 AC); "The VIN is always required" (AP-2550). Wording not defined — Dev shows "This value should not be blank." (2026-11-07, 2026-11-15); recorded | Nicolas-Eric Tain |
| Q-013 | Roadside: does the required In service date sit in the "Vehicle information" card (AC 4) or in "Product Summary" (where Dev has shown it)? | REQ-004, REQ-006 | Judgement | Answered | In the "Vehicle information" card. AC 4: "THEN an date input is available in the Vehicle information card" — no product restriction. The Roadside exception moves only "The `Purchase date` and `Delivery date` inputs are move to the “Product Summary”" (AP-2544 AC). AP-2550 ("For each program, all specific field for the contract are shown in the “Product summary”") names no In service date, so D-3 does not supersede AC 4 on this point. Judged: on Roadside the input is in the "Vehicle information" card and is required; an input only in "Product Summary" fails REQ-004 | Nicolas-Eric Tain |

---

## Knowledge lookup — 2026-11-19

Jira Story and Task tickets, any status, searched with the adapter's knowledge-lookup query
(`issuetype in (Story, Task) AND text ~ "<words>"`).

| Q | Queries (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | `vehicle information card` (AP-2559, AP-2544, AP-2506, AP-2505, AP-2504, AP-2503, AP-2497) · `checkout vehicle` (AP-2567, AP-2562, AP-2559, AP-1948) | AP-2551, AP-2559, AP-2567 | AP-2544 description "when generating contract … The change affects all quote products" (answer). AP-2559/AP-2551 define the quote checkout page as their own scope — not used to widen AP-2544 | Answered (five products' Generate Contract pages; checkout page recorded only) |
| Q-002 | `checkout vehicle` (as above) · `vehicle read-only` (AP-2544, AP-2506, AP-2505, AP-2504, AP-2503, AP-2502, AP-2491, AP-2477, AP-2456, AP-2448, AP-2428, AP-2377, AP-2225, AP-1960) | AP-2559, AP-2562, AP-2567 | None for the edit form's editable fields | Accepted |
| Q-003 | Not run — the ticket's own text reads two ways | — | — | Open |
| Q-004 | `vehicle details collapsed` (AP-2537) · `vehicle information card` (as above) | AP-2546, AP-2550 | None for the vehicle card | Accepted |
| Q-005 | `vehicle read-only` (as above) | AP-2503, AP-2504, AP-2505, AP-2506 | None for the rendering | Accepted |
| Q-006 | `manufacturer warranty vehicle form` (AP-2544, AP-2477, AP-2377, AP-31) · `vehicle read-only` (as above) | AP-2503, AP-2477 | AP-2503 AC "vehicle identifiers and delivery date are read-only" (delivery date shown on the warranty page) — no rule on extra fields | Accepted |
| Q-007 | Not run — comments outside Jira | — | — | Open (Info) |
| Q-008 | `in service date` (AP-2544, AP-2537, AP-2505, AP-2423, AP-2372, AP-2357, AP-2225, AP-2167, AP-1850, AP-1685, AP-454, AP-31) | AP-2505, AP-2225, AP-2423 | None for the check-out page (AP-2225 has a 2025 API-mapping comment by Ken Nguyen only) | Accepted |
| Q-009 | Not run — test access is not product knowledge | — | — | Open |
| Q-010 | `VIN required contract` (AP-2550, AP-2544, AP-2505, AP-2503, AP-2498, AP-2491, AP-2443, AP-2428, AP-2225, AP-1969) | AP-2550, AP-2423 | None for a VIN shared by other quotes or owned by another vehicle | Accepted (Judgement) |
| Q-011 | `purchase date delivery date` (AP-2544, AP-2505, AP-2423, AP-2225) | AP-2505, AP-2225, AP-2423 | None for the pre-fill | Accepted |
| Q-012 | `VIN required contract` (as above) · `vehicle information card` (as above) | AP-2550, AP-2559 | AP-2559 (location), AP-2550 (VIN required) — quoted in the table | Answered |
| Q-013 | Not run — answered by the ticket's own text (AC 4 and the Roadside exception sentence); AP-2550 read for D-3 | AP-2550 | AP-2544 AC 4 "THEN an date input is available in the Vehicle information card"; exception moves only Purchase date and Delivery date. AP-2550 names no In service date | Answered |

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-005 | "Saved in `vehicle`" cannot be read without database access, and no inventory screen shows an In service date (Q-009). A date that is never saved would go unseen, and the next contract for the vehicle would lack it. | High | Open |
| REQ-001 | The card name is spelled two ways in the AC (Q-003); Dev has shown "Vehicle identification", "Vehicle" and a right-column placement. | Medium | Open |
| REQ-006 | Dev has shown the Roadside In service date in "Product Summary"; AC 4 puts it in the "Vehicle information" card, where it must be and be required (Q-013). An input only in "Product Summary" fails REQ-004. | Medium | Answered — judged at execution |
| REQ-002 | Collapse on load, rendering of read-only values, and extra fields are not defined (Q-004, Q-005, Q-006). | Medium | Accepted — recorded at execution |
| REQ-003 | The quote's price can differ from the inventory price; known bug AP-2556 shows the inventory price on the Esthetic page. A contract could carry the wrong price. | Medium | Open — known bug |
| REQ-004 | In service date format, validation and starting value not stated (Q-008). | Low | Accepted — recorded at execution |
| REQ-005 | Changing the VIN rewrites a shared inventory vehicle; a VIN already owned by another vehicle is a negative case (Q-010). | Low | Accepted — recorded at execution |
| All | The PR's review comments are not in Jira (Q-007). | Low | Open (Info) |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [ ] Ready to proceed to Test Plan Design — after Gate A (review R1 by the orchestrator's qa-reviewer)
