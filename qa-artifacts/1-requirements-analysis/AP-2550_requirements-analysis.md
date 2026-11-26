# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote → each product's "Generate Contract" check-out page: VIN, error counts on the cards, the "Product summary" and the owner / co-owner fields (Jira AP-2550)
**Date:** 2026-11-19
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2550-update-the-checkout-ux.md` (description; Acceptance Criteria field `customfield_10150` empty; 0 comments; 0 attachments; change history); Stories AP-2544, AP-2545, AP-2546, AP-2551, AP-2559, AP-2560, AP-2562, AP-2567, AP-2568, AP-2503, AP-2504, AP-2505, AP-2506, AP-2497, AP-2499, AP-2493, AP-2537 and bugs AP-2512, AP-2532, AP-2538, AP-2539, AP-2554, AP-2555, AP-2556, AP-2563 read from Jira on 2026-11-19 for the knowledge lookup
**Total requirements found:** 6

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2550 is one of the "check-out" Stories that make every Generate Contract screen look and
behave the same. A *check-out page* here means each quote product's own Generate Contract
page, where the dealer reviews the quote's vehicle, owner and product data and presses
"Generate contract". There are five products: Extended Warranty, Esthetic Protection
(internally *Permaplate*), GAP, Creditor Insurance (the Chubb product) and Roadside
Protection (the AutoShield product). The ticket was first called "Generate all quote's
contract" and was renamed "Update the checkout ux" on 2026-11-06; its description now says
the changes are made "In preparation to Generate all quote's contract". Generating all of a
quote's contracts at once is AP-2551, whose own page is the quote checkout page
`/quote/{id}/checkout`. AP-2550 therefore changes the existing per-product pages, not that
quote-level page (Q-001). Anything seen on `/quote/{id}/checkout` is recorded only.

The ticket has **no acceptance-criteria field**. Its four description bullets are the only
testable statements, and each one is used word for word as the criterion of a requirement.
Six requirements were extracted:

- **REQ-001** — the VIN (vehicle identification number) is required on every product's page:
  a contract cannot be generated with an empty VIN.
- **REQ-002** — the VIN can be changed on the page, and the changed VIN is saved on the vehicle
  when the contract is generated.
- **REQ-003** — when the form is invalid, each card (page section) shows how many errors it
  holds.
- **REQ-004** — an input that is hidden (for example the VIN behind the "Vehicle details"
  toggle) is shown, not left collapsed, when it has an error.
- **REQ-005** — every field specific to the product's contract is shown in the "Product
  summary" section.
- **REQ-006** — the owner fields, and the co-owner fields where a co-owner exists, can always
  be changed on the page.

**No question blocks testing** (rule A3 would apply at Gate A). Every question whose main
result was in doubt is answered by the ticket's own text or by another Story: the scope
(Q-001), the product list (Q-002), where a changed VIN is saved (Q-003) and which fields
belong in the Product summary (Q-007). Five questions stay **Open** because AP-2550's own
words read two ways — the name of the "Product summary" section (Q-008), how far "always"
reaches for the owner (Q-010) — because other Stories contradict each other (Q-013, Q-015),
or because the information is outside Jira (Q-014). Each of them is judged under both
readings or recorded only, so no test result depends on a guess.

Three things the product owner should know. First, AP-2550 calls the right-hand section
"Product summary", while the earlier Stories AP-2503 – AP-2506 call it "Program Summary"
and bug AP-2555 was filed because a page shows "Product Summary"; the two sets of tickets
cannot both be right (Q-013). Second, AP-2503 says "vehicle identifiers … are read-only",
while AP-2550 and AP-2544 say the VIN can be changed; AP-2550's own text is followed here
(Q-012). Third, AP-2503 puts the Extended Warranty "Vehicle delivery date" in the summary,
while AP-2544 puts every vehicle-form field in the vehicle card, where Dev shows it; its
place is recorded, not judged (Q-015). If these are not settled, a page could pass one ticket and fail the other, and the
team would ship screens whose expected look nobody can confirm.

---

## Requirements Detail

### REQ-001 — The VIN is always required on every product's Generate Contract page

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer generating a contract, I want the page to refuse a contract without a VIN so that no contract is issued for an unidentified vehicle. |
| **Priority** | High — a contract issued without a VIN cannot be tied to the insured vehicle, which is a claims and compliance risk. |
| **Source File** | `requirements/AP-2550-update-the-checkout-ux.md` |
| **Recommended Test Types** | Functional · Negative · Regression · UI |

**Acceptance Criteria:**

1. "The VIN is always required and can be updated when changed" (description bullet 1). Read for this requirement: on each of the five products' Generate Contract pages, submitting with an empty VIN is refused — an error is shown for the VIN and no contract and no invoice are created (Q-001, Q-002).

**Out of Scope:**

- The quote checkout page `/quote/{id}/checkout` (AP-2551 / AP-2559 / AP-2562 / AP-2567 scope) — recorded only.
- VIN format rules (length, characters) — not stated; recorded only (Q-004).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The ticket has no acceptance-criteria field; the requirement rests on one description bullet. | Medium | Use the bullet word for word; judge only "required" (empty VIN refused). |
| The wording of the error and whether a required marker ("*") is shown are not stated. | Low | Record both (Q-005); a refused submit with any error at the VIN is a pass. |
| The VIN on several pages sits behind a "Vehicle details" toggle, so an empty-VIN test also exercises REQ-004. | Low | Design the empty-VIN case to check REQ-001 and REQ-004 in separate steps. |

---

### REQ-002 — The VIN can be changed, and the changed VIN is saved

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want to correct a wrong VIN on the contract page so that I do not have to leave the check-out to fix the vehicle. |
| **Priority** | High — a VIN typed wrong on the quote would otherwise go onto the contract. |
| **Source File** | `requirements/AP-2550-update-the-checkout-ux.md` |
| **Recommended Test Types** | Functional · Edge-case · Regression · UI |

**Acceptance Criteria:**

1. "The VIN is always required and can be updated when changed" (description bullet 1). Read for this requirement: on each product's page the VIN is an editable input; after the dealer changes it and the contract is generated, the new VIN is saved on the vehicle (Q-003) and shown wherever the vehicle's VIN is shown afterwards (quote page, vehicle record).

**Out of Scope:**

- The VIN printed in the contract PDF — the PDFs answer HTTP 500 on Dev (AP-2512, AP-2539); recorded only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| AP-2503 says "vehicle identifiers … are read-only", which conflicts with an editable VIN (Q-012). | Medium | Judge AP-2550's own text (editable); report the conflict to the product owner. |
| Changing the VIN of a shared vehicle (vehicle 915, used by many tickets) would break other runs. | High | Each case creates its own vehicle; never change vehicle 915's VIN. |
| Whether a changed VIN is re-decoded (make / model refreshed) is not stated. | Low | Record only (Q-004). |

---

### REQ-003 — Each card shows an error count when the form is invalid

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want each section to tell me how many errors it holds so that I find what to fix without scrolling the whole page. |
| **Priority** | Medium — a usability aid; the errors themselves are still shown under the fields. |
| **Source File** | `requirements/AP-2550-update-the-checkout-ux.md` |
| **Recommended Test Types** | Functional · Negative · UI |

**Acceptance Criteria:**

1. "Add an error count on each card when form is invalid." (description bullet 2, first sentence). Read for this requirement: after a refused submit, every card that holds at least one invalid field shows a count, and the number equals the number of errors shown inside that card. Cards here are the page's sections — Vehicle, Owner, Co-owner (GAP / Creditor with a co-applicant), Financing, Product summary.

**Out of Scope:**

- Error counts on `/quote/{id}/checkout` (AP-2559 / AP-2560 scope) — recorded only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| What a card with no error shows (nothing, or "0") is not stated. | Low | Recorded (Q-006); only the cards with errors are judged. |
| The form, placement and colour of the count are not stated. | Low | Recorded (Q-006); the number is judged. |
| The financing section on four products is read-only, so it may never hold an error. | Low | Judge only cards that can hold an invalid field; record the rest. |

---

### REQ-004 — A hidden input with an error is shown, not left collapsed

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want a hidden field with an error to open by itself so that I can see and fix the error. |
| **Priority** | Medium — without it the dealer sees a refused submit and no visible error. |
| **Source File** | `requirements/AP-2550-update-the-checkout-ux.md` |
| **Recommended Test Types** | Functional · Negative · UI |

**Acceptance Criteria:**

1. "if the input is hidden, the content will be not be collapsed to show the error." (description bullet 2, second sentence). Read for this requirement: when an invalid input sits in a part of a card that is collapsed when the page opens (for example the VIN behind "Vehicle details"), the page that comes back after the refused submit shows that part expanded, with the input and its error visible without any click.

**Out of Scope:**

- Whether the expanded part stays open after the error is corrected — not stated; recorded only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Which inputs are hidden depends on the page; on Dev (2026-11-15) the VIN was the only hidden input on the Extended Warranty, Esthetic and Roadside pages, and the GAP / Creditor VIN was always shown. | Medium | Use the empty VIN where it is hidden; record the products where no input is hidden. |
| The financing details collapsed behind "More" hold no inputs on four products (AP-2546), so they cannot carry an error. | Low | Not tested under REQ-004. |

---

### REQ-005 — For each program, all contract-specific fields are shown in the "Product summary"

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want every field that belongs to the product's contract in one summary section so that I review the contract terms in one place. |
| **Priority** | Medium — a layout rule; a misplaced field is still usable but makes the pages differ. |
| **Source File** | `requirements/AP-2550-update-the-checkout-ux.md` |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. "For each program, all specific field for the contract are shown in the “Product summary”" (description bullet 3). Read for this requirement (Q-007): on each product's page, every field that belongs to that product's contract — any field that is not part of the vehicle card (AP-2544), the owner / co-owner cards (AP-2545, AP-2504) or the financing card (AP-2546) — sits inside the right-hand summary section and not in another card. The fields the Stories list are present there: Extended Warranty — warranty start date (editable), warranty sale price (AP-2503); Esthetic Protection — Program Term, Start Date, End date, Selected protection products, Total (AP-2506); Roadside — Purchase date and Delivery date (AP-2544). The Extended Warranty vehicle delivery date is **not judged**: AP-2503 puts it in the summary, AP-2544 puts every vehicle-form field in the vehicle card, and AP-2550's words do not settle a vehicle field — the section it sits in is recorded only (Q-015). The GAP / Creditor fields are not listed by any Story; what the section holds is recorded.

**Out of Scope:**

- The product forms of the quote checkout page (AP-2567 step 3, AP-2568) — recorded only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| "All specific field for the contract" is not listed in AP-2550; the lists come from other Stories. | Medium | Use the lists of Q-007; record extra fields and their section. |
| The section's heading is "Product summary" in AP-2550 but "Program Summary" in AP-2503 – AP-2506 (Q-008, Q-013). | Medium | Judge the section's content under both readings; record the heading word for word. |
| The roadside "In service date" is placed in the vehicle card by AP-2544 AC 4 (AP-2544 R1 ruling), not in the Product summary. | Low | Do not fail REQ-005 for an In service date in the vehicle card. |
| The Extended Warranty vehicle delivery date is placed in the summary by AP-2503 and in the vehicle card by AP-2544 (vehicle-form fields); on Dev 2026-11-15 it sat in "Vehicle details" (Q-015). | Medium | Record its section only; never fail REQ-005 on it. |

---

### REQ-006 — The owner and co-owner information can always be changed

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want to correct the owner's (and co-owner's) details on the contract page so that the contract carries the right people. |
| **Priority** | High — a wrong owner on a contract affects who is covered and who is contacted. |
| **Source File** | `requirements/AP-2550-update-the-checkout-ux.md` |
| **Recommended Test Types** | Functional · Regression · UI |

**Acceptance Criteria:**

1. "The Owner and Co-owner information can always be updated." (description bullet 4). Read for this requirement: on each product's page the owner values can be changed, and on a GAP or Creditor page of a quote with a co-applicant the co-owner values can be changed too — through inline inputs or through a card control that opens an editable form (AP-2504 R2 F-2). A changed owner value is saved to the quote's client when the contract is generated (AP-2545: "WHEN a dealer generates a contract and is succesfull. THEN it update the quote’s client information").

**Out of Scope:**

- Changing owner data after the contract exists (Q-010) — recorded only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Whether a changed co-owner value is saved to the co-applicant is not stated (Q-009). | Medium | Record only; a lost or altered value on the page itself is still a failure. |
| "Always" reads two ways (Q-010). | Low | Judge every product page before generation; record the rest. |
| Editing a shared client would disturb other runs. | High | Each case creates its own client and quote. |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — VIN required | ✓ | ✓ | | ✓ | ✓ | | | |
| REQ-002 — VIN can be changed and is saved | ✓ | | ✓ | ✓ | ✓ | | | |
| REQ-003 — Error count on each card | ✓ | ✓ | | | ✓ | | | |
| REQ-004 — Hidden input with an error is shown | ✓ | ✓ | | | ✓ | | | |
| REQ-005 — Contract fields in the Product summary | ✓ | | | ✓ | ✓ | | | |
| REQ-006 — Owner / co-owner can be changed | ✓ | | ✓ | ✓ | ✓ | | | |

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
| Q-001 | Which screen does AP-2550 change — each product's Generate Contract page, the quote checkout page `/quote/{id}/checkout`, or both? | REQ-001–REQ-006 | Blocking | Answered | Each product's Generate Contract page, from AP-2550's own text: "In preparation to Generate all quote's contract. Few changes has been made to improve the user experience:" (AP-2550 description). The changes come before, and prepare for, "Generate all quote's contract" — the ticket's own former title (changed 2026-11-06), which is AP-2551 ("A dealer can generate all the quotes contract in one submit"), whose AC sends the dealer to "the checkout page" (`/quote/{id}/checkout`). The bullets use the per-product pages' vocabulary — "Owner and Co-owner", "Product summary" — the words AP-2544/AP-2545/AP-2546 use for "the “check out” page" when "generating contract" for "all quote products", while AP-2559/AP-2560 call the quote-checkout sections "Vehicle card" and "Client card". The creation order agrees: AP-2544, AP-2545 and AP-2546 — which already call the per-product pages "the “check out” page" — were created on 2026-11-04; AP-2550's description was written on 2026-11-06 at 13:03; AP-2551, the first Story about the quote-level checkout page, was created at 13:08 the same day; AP-2550's pull request merged at 13:34. When AP-2550 was written, "checkout" could only mean the per-product pages. Decided from the tickets' text and history, not from the build. `/quote/{id}/checkout` is not judged; what it shows is recorded only | Nicolas-Eric Tain |
| Q-002 | Which programs does "For each program" / "always" cover? AP-2550 lists none. | REQ-001–REQ-006 | Judgement | Answered | "The change affects all quote products: Extended Warranty, Esthetic Protection, GAP, Creditor Insurance, Roadside Protection" (AP-2544, AP-2545, AP-2546 descriptions — the same check-out standardisation). All five products' pages are judged | Nicolas-Eric Tain |
| Q-003 | Where is a changed VIN saved — on the vehicle record, the quote's vehicle, or only on the contract? | REQ-002 | Judgement | Answered | "WHEN the dealer clicks on “Generate contract” THEN it generates the contract as usual and saves the vin and service date in vehicle." (AP-2544 AC). The changed VIN is judged on the vehicle (vehicle page and quote page) after generation | Nicolas-Eric Tain |
| Q-004 | Is a changed VIN validated (17 characters, allowed letters) or re-decoded (make / model refreshed)? | REQ-001, REQ-002 | Judgement | Accepted | No Story/Task defines it for the contract page (searched: `VIN required`; `update VIN` — read AP-2544, AP-2503, AP-2505, AP-2562). Current actual result accepted; recorded at execution. An error page, HTTP 5xx or a VIN saved different from what was typed still fails | Nicolas-Eric Tain |
| Q-005 | What error wording and required marker does an empty VIN get? | REQ-001 | Judgement | Accepted | No Story/Task defines it (searched: `VIN required` — read AP-2544, AP-2503, AP-2505). Current actual result accepted: Dev 2026-11-15 pages answered "This value should not be blank." for empty required fields; recorded at execution | Nicolas-Eric Tain |
| Q-006 | How is the error count shown (badge, number, placement), and what does a card without errors show — nothing or "0"? | REQ-003 | Judgement | Accepted | No Story/Task defines it (searched: `error count`; `count badge`; `invalid card` — read AP-2499, AP-2497, AP-2493, AP-2537, AP-2559; none states a card count). Current actual result accepted: Dev 2026-11-15 showed a red count badge on the card holding the error; recorded at execution. The number must equal the errors inside the card (judged) | Nicolas-Eric Tain |
| Q-007 | Which fields are "all specific field for the contract" for each program? | REQ-005 | Blocking | Answered | By elimination from the other check-out Stories, which define the rest of the page: vehicle card = "the input from the form in /vehicle/{vehicleId}/edit" + In service date (AP-2544 AC), owner card = "the same input from /quote/{quoteId}/client" (AP-2545 AC), financing card (AP-2546 AC), co-owner (AP-2504 AC). Listed contract fields: "The “Program Summary” shows: Vehicle delivery date, Warranty start date (editable), Warranty sale price" (AP-2503 AC) — Warranty start date and Warranty sale price judged; Vehicle delivery date not judged, its section recorded only, because it is a vehicle-form field that AP-2544's vehicle card ("Display the input from the form in /vehicle/{vehicleId}/edit") also claims (Q-015); "Program Term, Start Date, End date, Selected protection products, Total" (AP-2506 AC); "The Purchase date and Delivery date inputs are move to the “Product Summary”" (AP-2544, Roadside exception). GAP / Creditor fields: no Story lists them (searched `product summary`) — current content accepted and recorded | Nicolas-Eric Tain |
| Q-008 | Must the section be headed "Product summary", or does the quote name the right-hand summary section whatever its heading? | REQ-005 | Judgement | Open | Not product knowledge — AP-2550's own text reads two ways: “Product summary” is either the required heading or the name of the existing section. Judged under both readings: the contract fields sit in the right-hand summary section. The heading is recorded word for word; it fails only if no such section exists. See Q-013 for the conflict with AP-2503 – AP-2506 | Nicolas-Eric Tain |
| Q-009 | When the co-owner values are changed on a GAP / Creditor page, are they saved to the quote's co-applicant? | REQ-006 | Judgement | Accepted | No Story/Task defines it (searched: `co-owner information` — AP-2550, AP-2504; read AP-2504). AP-2545 covers only the owner ("it update the quote’s client information"). Current actual result accepted; recorded at execution | Nicolas-Eric Tain |
| Q-010 | Does "always" mean on every product's page before the contract is generated, or also after a contract exists? | REQ-006 | Judgement | Open | Not product knowledge — AP-2550's own text ("can always be updated") reads two ways. Judged: owner (and co-owner) values can be changed on every product's Generate Contract page. After a contract exists the Esthetic page's address redirects to the quote details (Dev 2026-11-08, `domain`) — what each product offers then is recorded only | Nicolas-Eric Tain |
| Q-011 | Do the four changes also apply to the quote checkout page `/quote/{id}/checkout`? | all | Info | Answered | Out of AP-2550's judged scope (Q-001). The quote checkout page is defined by AP-2551, AP-2559, AP-2560, AP-2562, AP-2567 and AP-2568; anything seen there is recorded only | Nicolas-Eric Tain |
| Q-012 | AP-2503 says "vehicle identifiers and delivery date are read-only", AP-2550 says the VIN "can be updated when changed". Which holds for the Extended Warranty page? | REQ-002 | Info | Answered | AP-2550's own text wins for AP-2550: "The VIN is always required and can be updated when changed" (AP-2550 description), and AP-2544 agrees ("All inputs are read-only except for the VIN input."). Reported so the product owner can retire the AP-2503 sentence; no AP-2550 result depends on it | Nicolas-Eric Tain |
| Q-013 | AP-2550 names the section "Product summary"; AP-2503, AP-2504, AP-2505 and AP-2506 name it "Program Summary", and bug AP-2555 was filed because the Esthetic page shows "Product Summary". Which name is intended? | REQ-005 | Info | Open | Not product knowledge — two sets of tickets contradict. No AP-2550 result depends on it (Q-008 judges under both readings); the answer decides whether AP-2555 stays valid | Nicolas-Eric Tain |
| Q-014 | The ticket has no comments, no acceptance-criteria field and one merged pull request. Were decisions taken outside Jira that change the four bullets? | all | Info | Open | Not product knowledge — content outside Jira. Testing follows the description as written | Nicolas-Eric Tain |
| Q-015 | AP-2503 lists "Vehicle delivery date" in the Extended Warranty "Program Summary"; AP-2544 puts the inputs of the vehicle form (`/vehicle/{vehicleId}/edit`) in the vehicle card, and on Dev 2026-11-15 the delivery date sat in "Vehicle details". Which section should hold it? | REQ-005 | Info | Open | Not product knowledge — two other Stories contradict, and AP-2550's own words ("all specific field for the contract") do not settle where a vehicle field belongs. No AP-2550 result depends on it: the delivery date's section is recorded only (REQ-005 AC 1, Q-007) | Nicolas-Eric Tain |

**Later Stories and other tickets used as answers.** AP-2544, AP-2545, AP-2546, AP-2551,
AP-2559 and AP-2560 are in QC (delivered, not yet verified) on 2026-11-19; AP-2503 – AP-2506
are in QC / QA. Comments by Ken Nguyen (in `not_developers`) are context, never answers;
AP-2550 has none.

---

## Knowledge lookup — 2026-11-19

Jira Story and Task tickets, any status, searched with the adapter's knowledge-lookup query
(`issuetype in (Story, Task) AND text ~ "<words>"`, `--columns key,type,status,summary`).

| Q | Queries (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | `product summary` (AP-2568, AP-2567, AP-2550, AP-2544, AP-2506, AP-2505, AP-2504, AP-2503, AP-2502, AP-2499, AP-2498, AP-2497, AP-2496, AP-2491, AP-2456, AP-2436, AP-2428) · `invalid card` (AP-2559, AP-2550) | AP-2551, AP-2559, AP-2560, AP-2562, AP-2567, AP-2568, AP-2544, AP-2545, AP-2546 | AP-2550 description "In preparation to Generate all quote's contract" (answer, the ticket's own text); AP-2551 owns `/quote/{id}/checkout`. Creation order: AP-2544/2545/2546 created 2026-11-04; AP-2550 description 2026-11-06 13:03; AP-2551 created 13:08; AP-2550 PR merged 13:34 | Answered |
| Q-002 | Read directly (sibling check-out Stories) | AP-2544, AP-2545, AP-2546 | "The change affects all quote products:" + the five products | Answered |
| Q-003 | `update VIN` (AP-2562, AP-2550, AP-2533, AP-2505, AP-2503, AP-2498, AP-211) · `VIN required` (AP-2550, AP-2544, AP-2505, AP-2503, AP-2498, AP-2491, AP-2477, AP-2443, AP-2428, AP-2225, AP-1969, AP-211) | AP-2544, AP-2562 | AP-2544 AC "saves the vin and service date in vehicle" | Answered |
| Q-004 | `VIN required`; `update VIN` (as above) | AP-2544, AP-2503, AP-2505, AP-2562 | None for VIN format or re-decoding on the contract page | Accepted |
| Q-005 | `VIN required` (as above) | AP-2544, AP-2503, AP-2505 | None for the error wording or marker | Accepted |
| Q-006 | `error count` (AP-2550, AP-2499, AP-2497, AP-2493) · `count badge` (AP-2537) · `invalid card` (AP-2559, AP-2550) · `collapsed error` (AP-2550, AP-2497) | AP-2499, AP-2497, AP-2493, AP-2537, AP-2559 | None states a count on a card | Accepted |
| Q-007 | `product summary` (as above) · `program specific fields` (AP-2550) | AP-2503, AP-2504, AP-2505, AP-2506, AP-2544, AP-2545, AP-2546 | AP-2503 AC and AP-2506 AC field lists; AP-2544 Roadside exception | Answered (GAP / Creditor content Accepted) |
| Q-008 | Not run — the ticket's own text reads two ways | — | — | Open |
| Q-009 | `co-owner information` (AP-2550, AP-2504) | AP-2504 | None for saving co-owner changes | Accepted |
| Q-010 | Not run — the ticket's own text reads two ways | — | — | Open |
| Q-011 | As Q-001 | as Q-001 | — | Answered (Info) |
| Q-012 | Read directly | AP-2503, AP-2544 | AP-2550 description (own text wins) | Answered (Info) |
| Q-013 | `product summary` (as above); bug AP-2555 read | AP-2503 – AP-2506, AP-2555 | The tickets contradict | Open (Info) |
| Q-014 | Not run — content outside Jira | — | — | Open (Info) |
| Q-015 | Read directly (raised by R1 round 1, F-1) | AP-2503, AP-2544; `domain` (quote-creation.md, Dev 2026-11-15) | The two Stories contradict on a vehicle field's section | Open (Info) |

**Known bugs to link at Gate C, not re-file:** AP-2555 (Esthetic page headings, Medium),
AP-2556 (Esthetic page shows the inventory price, High), AP-2563 (warranty page has no
contract preview, Medium), AP-2538 (raw codes in the GAP / Creditor financing card, Medium),
AP-2554 (roadside financing not pre-filled, High, In Progress), AP-2532 (no-financing
warranty needs a financing company, High), AP-2512 and AP-2539 (contract PDFs answer HTTP
500, High).

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| All | The ticket has no acceptance-criteria field; the four description bullets are the only criteria | Medium | Open |
| All | The screen in scope is decided from the ticket's text ("In preparation to Generate all quote's contract"), not stated outright (Q-001) | Medium | Answered |
| REQ-002 | AP-2503 "vehicle identifiers … are read-only" conflicts with an editable VIN (Q-012) | Medium | Answered (AP-2550 followed) |
| REQ-002, REQ-006 | Changing the VIN or owner of a shared vehicle or client would break other tickets' data | High | Open — each case creates its own data |
| REQ-003 | Count form and the no-error state are not stated (Q-006) | Low | Accepted |
| REQ-005 | "All specific field" is not listed in AP-2550; the lists come from other Stories (Q-007) | Medium | Answered |
| REQ-005 | "Product summary" vs "Program Summary" across tickets (Q-008, Q-013) | Medium | Open |
| REQ-005 | Extended Warranty vehicle delivery date: summary (AP-2503) vs vehicle card (AP-2544) (Q-015) | Medium | Open — recorded only |
| REQ-006 | Saving a changed co-owner is not stated (Q-009); "always" reads two ways (Q-010) | Medium | Accepted / Open |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion (the description bullets, word for word — the AC field is empty)
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [ ] Ready to proceed to Test Plan Design (after Gate A — R1 by the orchestrator's qa-reviewer)
