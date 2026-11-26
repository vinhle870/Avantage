# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote checkout page `/quote/{id}/checkout`: the end-to-end checkout process — missing VIN and client reported, vehicle and client saved with a confirmation, and all contracts generated in one click (Jira AP-2562)
**Date:** 2026-11-19
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2562-quote-checkout-process-update.md` (description; Acceptance Criteria field `customfield_10150` with 4 embedded images, all viewed; 0 comments; change history); Stories AP-2551, AP-2559, AP-2560, AP-2561, AP-2567, AP-2568 and AP-2550 read from Jira on 2026-11-19 for the knowledge lookup
**Total requirements found:** 4

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2562 describes the **whole dealer path through the quote checkout page**. The *quote
checkout page* (`/quote/{id}/checkout`, heading "Checkout quote #{id}") is the page,
introduced by AP-2551, from which a dealer completes a quote's missing information and
generates all of its contracts in one submit. It is not the per-product "Generate Contract"
pages, which AP-2544, AP-2545 and AP-2546 judge (Q-001). A *card* is one boxed section of that
page — Vehicle, Client, and one card per product. A *flash message* is the coloured banner the
portal shows at the top of the page after an action.

The ticket's description is one line ("Clarify the dealer checkout experience"). Its
acceptance-criteria field holds four Given / When / Then blocks, each with an image. Each
block became one requirement:

- **REQ-001** — on a quote with no VIN and no client, pressing "Generate contract" makes the
  checkout page show the dealer what still has to be completed.
- **REQ-002** — when the dealer adds the VIN and saves the vehicle, a flash message confirms
  the update and the vehicle form is hidden.
- **REQ-003** — when the dealer fills and saves the client information, a flash message
  confirms the update and the client form is hidden.
- **REQ-004** — when every field is valid, pressing "Generate contract" creates the contracts
  and takes the dealer to the quote details page.

**One question blocks testing of REQ-001** (rule A2 would apply at Gate A: one Blocking +
Open question, not on every requirement). **Q-003** — AP-2562 says that after "Generate
contract" *the checkout page* shows what needs to be completed, and its image shows one page
with both the VIN error and the eight client errors at once. The later Story **AP-2567**
("Quote checkout : Add a step wizard", created 2026-11-16, in QC) says that an invalid vehicle
sends the dealer to a separate "Vehicle checkout page (Step 1)", and an invalid client to a
"Client checkout page (Step 2)". Both Stories are in QC and describe the same page; batch
decision D-3 ranks neither above the other. This is the same underlying point already asked
on AP-2559 (Q-015) and AP-2560 (Q-001) on 2026-11-19. Gate A (R1, by reviewer): posted on AP-2562
(comment 19600, 2026-11-19), citing AP-2559 Q-015 and AP-2560 Q-001.
Until the author answers, the main result of REQ-001 is BLOCKED; its objective checks (no
contract is created by the refused click, no error page) are still judged.

REQ-002, REQ-003 and REQ-004 are tested now. Where AP-2562 and AP-2567 differ on them — where
the dealer lands after saving (Q-004) — the result that holds under both Stories is judged and
the rest is recorded. Fifteen questions in all: 2 Blocking (Q-001 Answered from the ticket's
own text; Q-003 Open), 10 Judgement, 3 Info; 4 Answered, 5 Accepted, 6 Open.

Two things the product owner should know. First, three QC Stories (AP-2559, AP-2560, AP-2562)
describe a single checkout page with cards and inline or modal forms, while AP-2567 describes
a step wizard; until one is named as governing, no one can say which checkout behaviour should
be released. Second, generating contracts on the checkout can call the outside contract systems
(AutoShield for roadside, Chubb for GAP / Creditor); the Extended warranty and the Esthetic
protection make in-house contracts and are not recorded as calling AutoShield. The batch rule
allows creation on Dev with every contract id logged, and stops execution if Dev is found to
call AutoShield production (Q-014).

---

## Requirements Detail

### REQ-001 — A quote without a VIN and a client: "Generate contract" shows what needs to be completed

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred from the description ("Clarify the dealer checkout experience"): as a dealer checking out a quote that is missing the VIN and the client, I want the checkout to show me everything I still need to complete so that I can finish it without guessing. |
| **Priority** | High — the VIN and the client go onto every contract of the quote; a dealer who cannot see that they are missing cannot generate any contract. |
| **Source File** | `requirements/AP-2562-quote-checkout-process-update.md` |
| **Recommended Test Types** | Functional · Negative · UI |

**Acceptance Criteria:**

1. "**Given** a dealer checks out a quote without a VIN and a client **When** the dealer clicks on “Generate contract” **Then** the checkout page shows the dealer what needs to be completed" (AC block 1). Read for this requirement: on a quote whose vehicle has no VIN and which has no client (Q-006), after the dealer's "Generate contract" click (which button is Q-002), the dealer is shown the missing VIN and the missing client fields as things to complete. **Main result BLOCKED by Q-003** — whether both are shown together on one checkout page (AP-2562 and its image) or the dealer is sent to the Vehicle step first (AP-2567) is the open conflict. The build is never used to choose a Story; s4 may record the layout it sees as an observation only.
2. Judged now, under both Stories (objective checks): the refused click creates **no contract** for any product of the quote (Q-010 — a refused submit that creates any contract is a FAIL, batch ruling AP-2551 Q-008); the dealer is not taken to the quote details page; no error page or HTTP 5xx appears.

**Out of Scope:**

- The per-product Generate Contract pages (AP-2544 / AP-2545 / AP-2546 / AP-2550) — not judged here (Q-001).
- The layout of each card's errors (error box, badge count, per-field messages) — AP-2559 / AP-2560's criteria; recorded only.
- Product-card errors shown in the image (Roadside "Stock number", Extended warranty "Financing company") — recorded only; the Given names only the VIN and the client.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| AP-2562 (one page showing both missing items) and the later AP-2567 (redirect to the Vehicle step, then the Client step) contradict each other on the main result; both are in QC and D-3 ranks neither (Q-003). | High | REQ-001's main-result cases are BLOCKED by Q-003; the objective checks in criterion 2 are judged. |
| "Clicks on “Generate contract”" reads two ways: the quote details page's "Generate Contract" (which opens the checkout) or a submit on the checkout itself (Q-002). | Medium | Judge criterion 2 after the first "Generate Contract" click, wherever it is; record which button was used and what it led to. |
| A quote with no VIN and no client must be made for each case. On Dev the vehicle-first quote form `/quote/new/edit-vehicle` made a quote with no client (quote 6505, AP-2497 run) and accepted an empty VIN, while the inventory form refuses an empty VIN (`domain`, quote-creation.md, Dev). | High | s3 creates the case's own vehicle and quote through the vehicle-first form; if Dev refuses it at s4, the case is BLOCKED "test data not on Dev", never FAIL. |

---

### REQ-002 — Saving the VIN confirms the update with a flash message and hides the vehicle form

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want to be told my vehicle change was saved and see the form go away so that I know the vehicle part is done. |
| **Priority** | High — it confirms that the VIN, which goes onto every contract, was saved; a lost or altered VIN would be printed on the contracts. |
| **Source File** | `requirements/AP-2562-quote-checkout-process-update.md` |
| **Recommended Test Types** | Functional · Regression · UI |

**Acceptance Criteria:**

1. "**Given** the dealer adds a VIN the vehicle **When** the dealer saves the vehicle **Then** a flash message confirms the update and the form will be hidden." (AC block 2). Read for this requirement, judged under both Stories (Q-004): after the dealer types a VIN into the checkout's vehicle form and saves, (a) a flash message confirming the update is shown (wording recorded, Q-008; the image shows "Vehicle saved"), (b) the vehicle form is no longer displayed — inline or in a modal, whichever it was (Q-005), (c) the saved VIN shown for the vehicle equals what was typed, and (d) no VIN error is reported for the vehicle any more. Where the dealer is after saving — the same checkout page (AP-2562 image) or the summary step / next invalid step (AP-2567) — is recorded, not judged.

**Out of Scope:**

- Whether the VIN is also saved on the shared vehicle record — recorded only (Q-015).
- Errors of other sections that remain after the save (client, products) — AP-2559 AC 5 / AP-2560's criteria; recorded only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| After saving, AP-2562 keeps the dealer on the checkout page with the form hidden, while AP-2567 redirects to the summary step (Q-004). | Medium | Judge (a)–(d), which hold under both; record the landing page and step indicator. |
| The form's container differs between Stories: inline in the card (AP-2562 image, AP-2561 In Progress) or a modal (AP-2559 / AP-2560 AC 4) (Q-005). | Low | Judge only that no vehicle form is displayed after the save; record the container. |
| Saving the VIN may write to the vehicle record, which other quotes can share (Q-015). | High | Each case creates its own vehicle; never use vehicle 915, vehicles 1370–1374 or the AP-2544 VINs. |
| The vehicle-first form's VIN decoder overwrites Make/Model/Year when a decodable VIN is typed (`domain`, quote-creation.md). | Low | Use a VIN the case defines; compare only the VIN value. |

---

### REQ-003 — Saving the client confirms the update with a flash message and hides the client form

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want to be told the client information was saved and see the form go away so that I know the client part is done. |
| **Priority** | High — the client's name, address and contact details go onto every contract and compliance document; a lost or changed value reaches the client. |
| **Source File** | `requirements/AP-2562-quote-checkout-process-update.md` |
| **Recommended Test Types** | Functional · Regression · UI |

**Acceptance Criteria:**

1. "**Given** the dealer fills the clients information **When** the dealer saves the client information **Then** a flash message confirms the update and the form will be hidden." (AC block 3). Read for this requirement, judged under both Stories (Q-004): after the dealer fills every required client field on the checkout (the list is recorded, Q-007; the AC block 1 image lists eight) and saves, (a) a flash message confirming the update is shown (wording recorded, Q-008; the image shows "Client saved"), (b) the client form is no longer displayed (Q-005), (c) the saved client values shown equal what was typed, and (d) no client error is reported any more. Where the dealer is after saving is recorded, not judged.

**Out of Scope:**

- Client field format validation (email, postal code, phone) — AP-2560's Q-008; recorded only.
- Whether the saved client is a new client record or only data on the quote — recorded only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Landing page after save differs between AP-2562 and AP-2567 (Q-004). | Medium | Judge (a)–(d); record the landing page. |
| The required client fields are shown only in an image (Q-007). | Low | Fill every field the form marks required; record the list against the image. |
| The client email receives compliance mail in other flows. | Low | Use a generated Yopmail address from `test-data`, unique per case. |

---

### REQ-004 — With every field valid, "Generate contract" creates the contracts and returns to the quote details

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer who has completed the checkout, I want one click to create all the quote's contracts and take me back to the quote so that I can hand the contracts to the client. |
| **Priority** | High — it is the purpose of the checkout; if it fails, no contract can be issued from this page. |
| **Source File** | `requirements/AP-2562-quote-checkout-process-update.md` |
| **Recommended Test Types** | Functional · Regression · UI |

**Acceptance Criteria:**

1. "**Given** the dealer validates all the fields **When** the dealer clicks on “Generate contract” **Then** it will create the contracts and redirects to the quote detail" (AC block 4). Read for this requirement: when the vehicle, client and product information on the checkout is complete and valid (product fields recorded, Q-013), the dealer's "Generate contract" click on the checkout (the checkout page under AP-2562, the summary step under AP-2567 — both are checkout pages) (a) creates a contract for every product of the quote that had none (Q-009), each contract id logged, and (b) lands the dealer on the quote details page `/quote/{id}/details`. The success message is recorded (Q-011; the image shows "The contracts have been generated successfully").

**Out of Scope:**

- Whether the quote details' "Generate Contract" button is still shown afterwards — AP-2551 Q-002 (Info here, Q-012).
- The contents of each contract PDF and the compliance documents.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Contract generation can call AutoShield (roadside) and Chubb (GAP / Creditor); the Extended warranty and the Esthetic protection make in-house contracts (`domain` notes: warranty contract numbers such as `APOP01-845`, `26df1-844`; no AutoShield call recorded for the warranty). Which AutoShield server Dev calls is open (AP-2543 Q-001) (Q-014). | High | Batch rule: creation allowed on Dev, every contract id logged; stop if Dev is found to call AutoShield production. Prefer the fewest outside-system products that still give "the contracts" (more than one product). |
| The required product fields are not listed (Q-013); a known bug makes the Extended Warranty demand a financing company even without financing (AP-2532, High). | Medium | Fill every field the cards mark required; a block from AP-2532 is BLOCKED naming AP-2532, not a FAIL. |
| A product that already has a contract could be given a second one (AP-2551 Q-005). | Medium | Record every product's contract list before and after; a second contract for one product is an objective fault. |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Missing VIN and client reported after "Generate contract" | ✓ | ✓ | | | ✓ | | | |
| REQ-002 — Save VIN: flash, form hidden | ✓ | | ✓ | ✓ | ✓ | | | |
| REQ-003 — Save client: flash, form hidden | ✓ | | ✓ | ✓ | ✓ | | | |
| REQ-004 — All valid: contracts created, back to quote details | ✓ | | | ✓ | ✓ | | | |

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
| Q-001 | Which screen does AP-2562 cover — the quote checkout page `/quote/{id}/checkout`, the per-product Generate Contract pages, or both? | REQ-001–REQ-004 | Blocking | Answered | The quote checkout page, from AP-2562's own text: summary "Quote checkout : Process update", AC block 1 "Then the checkout page shows the dealer what needs to be completed", and every image shows "Checkout quote #217747" / "#217746" with Vehicle, Client and product cards on one page. AC block 4 ends "redirects to the quote detail", the quote-level return of AP-2551 ("the dealer will be redirected to the quote’s details page"). The per-product pages are judged by AP-2544/2545/2546. One reading only; decided from the ticket's text, not from the build | Nicolas-Eric Tain |
| Q-002 | AC block 1 "When the dealer clicks on “Generate contract”": is that the quote details page's "Generate Contract" (which opens the checkout), or a "Generate contract" submit on the checkout page itself? | REQ-001 | Judgement | Open | Not product knowledge — AP-2562's own text reads two ways ("checks out a quote" then "clicks on “Generate contract”" then "the checkout page shows"). AP-2551: "WHEN the dealer clicks on the button THEN the dealer will be redirected to the checkout page" (details button). AP-2567: "When the dealer clicks on “Generate Contract” on the details page Then the dealer will be redirected to the checkout summary page (Step 4)" and "When no error is found Then dealer sees the summary page and can “Generate Contract”". D-3 ranks neither. Judged under both: after the dealer's first "Generate Contract" click, wherever it is, no contract is created and the dealer is not taken to the quote details page. Which button was used, and what it led to, is recorded | Nicolas-Eric Tain |
| Q-003 | AP-2562 AC block 1 says that after "Generate contract" *the checkout page* shows what needs to be completed (its image: one page with the VIN error and the eight client errors together). AP-2567 sends the dealer to a separate Vehicle step page, then a Client step page. Which one is the expected result for a quote missing both the VIN and the client? | REQ-001 | Blocking | Open | Two QC Stories contradict each other on the same page. AP-2562 AC block 1: "**Then** the checkout page shows the dealer what needs to be completed" with image `image-20261113-022346.png` (Vehicle and Client cards, both with error boxes and open forms, on "Checkout quote #217747"). AP-2567 AC, Step 4 - Summary: "When the system finds an invalid vehicle information required for the contract generation Then the dealer will be redirected to the Vehicle checkout page (Step 1)" and "When the system finds an invalid client information required for the contract generation Then the dealer will be redirected to the Client checkout page (Step 2)". Neither the capture nor batch decision D-3 settles it: D-3 ranks neither Story. The main expected result of AC block 1 depends on the answer, so REQ-001's main-result cases are BLOCKED by Q-003 (its objective checks — no contract, no details redirect, no error page — are judged). The build is never used to choose. **Same underlying point as AP-2559 Q-015 (vehicle card vs Step 1) and AP-2560 Q-001 (client modal vs Step 2), both posted 2026-11-19** — posted on AP-2562 (comment 19600, 2026-11-19, Gate A rule A2 by reviewer), citing AP-2559 Q-015 (comment 19597) and AP-2560 Q-001 (comment 19599); an answer on any of the three that names the governing Story settles Q-003 | Nicolas-Eric Tain |
| Q-004 | After the dealer saves the vehicle (AC block 2) or the client (AC block 3), does the dealer stay on the checkout page with the form hidden (AP-2562), or go to the summary step and from there to the next invalid step (AP-2567)? | REQ-002, REQ-003 | Judgement | Open | Two QC Stories describe it differently and D-3 ranks neither. AP-2562: "a flash message confirms the update and the form will be hidden." AP-2567 Step 1 / Step 2: "Then the system saves the validated information and redirect to the summary page (Step 4)". AP-2567 says nothing about a flash message, so AP-2562's own "a flash message confirms the update" is not contradicted and is judged. Judged under both: a confirming flash, no form displayed for the saved section, the saved value equals what was typed, and no error left for that section. The landing page is recorded, not judged | Nicolas-Eric Tain |
| Q-005 | Is the vehicle / client form expected open inside its card when the checkout shows what is missing (AP-2562 image 1), or behind an Edit control in a modal (AP-2559 / AP-2560 AC 4)? | REQ-002, REQ-003 | Judgement | Open | Not settled — AP-2562's text does not name the container; only its image shows the forms open inline ("VIN*" and "Save" inside the Vehicle card; Email*, First name*, Last name* inside the Client card). AP-2559 AC 4 and AP-2560 AC 4: "the modal shows a limited fields."; AP-2561 (In Progress): "the client form in shown instead of the summary". The container is AP-2559 Q-015 / AP-2560 Q-001's point. Judged under both: after the save, no form is displayed for that section. Container and whether the form is open on arrival are recorded | Nicolas-Eric Tain |
| Q-006 | "A quote without a VIN and a client" — a quote with no client attached at all, or a client whose details are empty? | REQ-001 | Judgement | Answered | AP-2562's own text "a quote without a VIN and a client" and its image (Client card listing First name, Last name, Address, City, Postal code, Email, Home phone, Work phone as "This value should not be blank.") give the same test under either wording: the quote has no usable client information. Test data: on Dev the vehicle-first quote form makes a quote with no client (quote 6505, `domain`, quote-creation.md, AP-2497 run) | Nicolas-Eric Tain |
| Q-007 | Which client fields must be filled for "the dealer fills the clients information"? | REQ-003 | Judgement | Accepted | No Story/Task defines the list for the quote checkout (searched: `checkout client`; `quote without client`; `checkout required fields` — read AP-2560, AP-2567, AP-2551) — current actual result accepted, recorded at execution. The AC block 1 image lists eight; AP-2560's image lists nine | Nicolas-Eric Tain |
| Q-008 | What does the confirming flash message say? | REQ-002, REQ-003 | Judgement | Accepted | No Story/Task defines the wording (searched: `flash message confirms` — AP-2543, AP-2537, AP-2536, AP-2535, AP-2493, all other features; `Vehicle saved` — read AP-2559, AP-2560, AP-2567) — current actual result accepted, recorded at execution. AP-2562's images show "Vehicle saved" and "Client saved"; any flash that confirms the save passes | Nicolas-Eric Tain |
| Q-009 | Which contracts does "it will create the contracts" mean — one for every product on the quote that has none? | REQ-004 | Judgement | Answered | "**WHEN** the dealer fills all the required fields **THEN** all the contract will be generated and the dealer will be redirected to the quote’s details page." (AP-2551 AC). Every product of the quote without a contract must get one in the one click | Nicolas-Eric Tain |
| Q-010 | When the dealer presses "Generate contract" while the VIN or client is still missing (AC block 1), may any contract be created? | REQ-001 | Judgement | Answered | No. AP-2562 AC block 4: "**Given** the dealer validates all the fields **When** the dealer clicks on “Generate contract” **Then** it will create the contracts" — contracts follow only from all fields valid; AP-2567 agrees: "When no error is found Then dealer sees the summary page and can “Generate Contract”". Batch ruling (AP-2551 Q-008): a failed submit that creates any contract is a FAIL | Nicolas-Eric Tain |
| Q-011 | What confirms success on the quote details page after the contracts are generated? | REQ-004 | Judgement | Accepted | No Story/Task defines it (searched: `contracts generated successfully` — AP-2504, AP-2446, both per-product; AP-2551 Q-009 Accepted for the same point) — current actual result accepted, recorded at execution. AP-2562's image shows "The contracts have been generated successfully" and the warranty's contract link "AVLXM-180204" | Nicolas-Eric Tain |
| Q-012 | After the redirect to the quote details page, is the details page's "Generate Contract" button still shown? | REQ-004 | Info | Open | Not judged under AP-2562 — AP-2562 does not mention the button. It is AP-2551's AC block 4 ("The “Checkout” button will not be visible"), already asked as **AP-2551 Q-002** (posted 2026-11-19); not re-asked. Recorded at execution | Nicolas-Eric Tain |
| Q-013 | Which product fields must be complete for "the dealer validates all the fields"? | REQ-004 | Judgement | Accepted | No Story/Task defines the required list for the quote checkout (searched: `checkout required fields` — AP-2551, AP-2559, AP-2560; AP-2551 Q-007 Accepted for the same point) — current actual result accepted, recorded at execution. AP-2562's images show "Stock number" (Roadside) and "Financing company" (Extended warranty) as required | Nicolas-Eric Tain |
| Q-014 | Testing REQ-004 creates live contracts at AutoShield / Chubb. Which AutoShield server does Dev call? | REQ-004 | Info | Open | Not product knowledge — environment set-up; the same question is AP-2543 Q-001. Batch rule for this run: creation allowed on Dev, every contract id logged, execution stops if Dev is found to call AutoShield production | Ken Nguyen / Minh Lưu |
| Q-015 | When the VIN is saved from the checkout, is it written to the vehicle record (shared by every quote of that vehicle) or only to this quote? | REQ-002 | Info | Accepted | No Story/Task defines it for the quote checkout (searched: `Vehicle saved`; `checkout vehicle` — read AP-2559, AP-2567) — current actual result accepted, recorded at execution. Test-data rule: each case creates its own vehicle | Nicolas-Eric Tain |

Counts: Blocking 2 (Q-001 Answered, Q-003 Open) · Judgement 10 · Info 3. Answered 4 (Q-001, Q-006, Q-009, Q-010) · Accepted 5 (Q-007, Q-008, Q-011, Q-013, Q-015) · Open 6 (Q-002, Q-003, Q-004, Q-005, Q-012, Q-014).

**Later Stories and other tickets used as answers.** AP-2551, AP-2559, AP-2560 and AP-2567 are
in QC (delivered, not yet verified) on 2026-11-19; AP-2561 is In Progress and AP-2568 is
Selected for Development. AP-2551 is used only where it defines a point AP-2562 leaves open
(Q-009) and does not contradict AP-2562. Where AP-2567 differs from AP-2562, nothing is
answered by it (D-3). AP-2562 has no comments; comments by Ken Nguyen (in `not_developers`)
would be context, never answers.

---

## Knowledge lookup — 2026-11-19

Jira Story and Task tickets, any status, searched with the adapter's knowledge-lookup query
(`issuetype in (Story, Task) AND text ~ "<words>"`, `--columns key,type,status,summary`).
Nine queries.

| Q | Queries (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | `quote checkout` (AP-2568, AP-2567, AP-2562, AP-2561, AP-2560, AP-2559, AP-2551, AP-1948) | AP-2551, AP-2567 | AP-2562's own summary, AC block 1 and images; AP-2551 owns `/quote/{id}/checkout` | Answered |
| Q-002 | Not settled by lookup — the ticket's own text reads two ways; `quote checkout` read for context | AP-2551, AP-2567 | AP-2551 / AP-2567 (quoted above) differ on what a checkout "Generate Contract" does while errors remain | Open |
| Q-003 | `quote checkout` · `checkout vehicle` (AP-2567, AP-2562, AP-2560, AP-2559, AP-1948) · `checkout client` (AP-2567, AP-2562, AP-2561, AP-2560, AP-1948) | AP-2567, AP-2559, AP-2560, AP-2561, AP-2568 | The two Stories contradict | Open (Blocking) |
| Q-004 | `form will be hidden` (AP-2562, AP-2550, AP-2533, AP-2498, AP-2497, AP-2477, AP-2428, AP-2377, AP-2308, AP-1510) · `quote checkout` | AP-2567, AP-2550 (per-product pages — out of scope) | AP-2567 Step 1/2 differ from AP-2562 AC blocks 2–3 | Open (two-way) |
| Q-005 | `checkout client` · `checkout vehicle` | AP-2559, AP-2560, AP-2561 | Stories differ (modal vs in-card form); AP-2562 text silent | Open |
| Q-006 | `quote without client` (AP-2562, AP-2560, AP-2505, AP-2503, AP-2498, AP-2496, AP-2494, AP-2493, AP-2477, AP-2456, AP-2443, AP-2437, AP-2377, AP-2374, AP-2225, AP-1685) | — | Not needed — AP-2562's own text and image | Answered |
| Q-007 | `checkout client` · `quote without client` · `checkout required fields` (AP-2560, AP-2559, AP-2551) | AP-2560, AP-2567, AP-2551 | None — images only | Accepted |
| Q-008 | `flash message confirms` (AP-2562, AP-2543, AP-2537, AP-2536, AP-2535, AP-2493) · `Vehicle saved` (AP-2567, AP-2562, AP-2560, AP-2559, AP-2544, AP-2537, AP-2536, AP-2533, AP-2505, AP-2503, AP-2502, AP-2498, AP-2497, AP-2494, AP-2477, AP-2474, AP-2428, AP-2427, AP-2426, AP-2424) | AP-2559, AP-2560, AP-2567 | None states the wording | Accepted |
| Q-009 | `quote checkout` | AP-2551 | AP-2551 AC "all the contract will be generated and the dealer will be redirected to the quote’s details page" | Answered |
| Q-010 | `quote checkout` | AP-2567, AP-2551 | AP-2562 AC block 4; AP-2567 "When no error is found …"; batch ruling AP-2551 Q-008 | Answered |
| Q-011 | `contracts generated successfully` (AP-2504, AP-2446) | AP-2551 | None for the one-click path | Accepted |
| Q-012 | Not run — AP-2551's own question (Q-002) | — | — | Open (Info) |
| Q-013 | `checkout required fields` | AP-2551, AP-2559, AP-2560 | None — no required list | Accepted |
| Q-014 | Not run — environment set-up is not product knowledge | — | — | Open (Info) |
| Q-015 | `Vehicle saved` · `checkout vehicle` | AP-2559, AP-2567 | None states where the checkout saves the VIN | Accepted |

**Dev observations (not oracles).** `domain` → `quote-creation.md` (Dev, 2026-11-15, AP-2501
s4): `/quote/{id}/checkout` showed H1 "Checkout quote #{id}", a "Back" link and only two cards,
"Vehicle" ("Edit" revealed an inline form with `checkout_vehicle[vehicleVIN]`,
`checkout_vehicle[vehicleDeliveredAt]`, Save) and "Client" ("Edit" revealed
`checkout_client_save[client][…]`, Save), on a quote whose only product already had a
contract. That predates AP-2562 reaching QC and AP-2567's deployment; it decides nothing here.
The vehicle-first quote form made a no-client quote (6505) and accepted an empty VIN on Dev; the
inventory add form refuses an empty VIN.

**Known bugs to link at Gate C, not re-file:** AP-2532 (no-financing Extended Warranty needs a
financing company, High) — relevant to REQ-004's product fields; AP-2556 (inventory price
shown instead of the quote price, High) — relevant if a vehicle price shows wrong.

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-001 | AP-2562 (one checkout page showing both missing items) and AP-2567 (redirect to the Vehicle step, then the Client step) contradict each other; both in QC, D-3 ranks neither (Q-003; same point as AP-2559 Q-015 / AP-2560 Q-001) | High | Open — Blocking; REQ-001 main-result cases BLOCKED; objective checks judged |
| REQ-001 | Which "Generate contract" is meant reads two ways (Q-002) | Medium | Open — judged under both readings |
| REQ-001 | A no-VIN, no-client quote must be built per case through the vehicle-first form (Dev) | High | Open — confirm at execution; BLOCKED "test data not on Dev" if refused |
| REQ-002, REQ-003 | Landing page after save differs between AP-2562 and AP-2567 (Q-004); form container differs between Stories (Q-005) | Medium | Open — judged under both readings, landing page and container recorded |
| REQ-002 | Saving the VIN may change a shared vehicle record (Q-015) | High | Accepted — each case creates its own vehicle |
| REQ-003 | Required client fields shown only in an image (Q-007) | Low | Accepted — recorded at execution |
| REQ-004 | Contract creation can call AutoShield (roadside) / Chubb (GAP / Creditor) — not the Extended warranty or the Esthetic protection; Dev's AutoShield server is open (Q-014) | High | Open — batch rule: creation allowed, ids logged, stop on production |
| REQ-004 | Required product fields not listed (Q-013); AP-2532 may block the Extended Warranty | Medium | Accepted — recorded; AP-2532 blocks are BLOCKED, not FAIL |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion (the four Given / When / Then blocks of the AC field, word for word)
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [x] Ready to proceed to Test Plan Design — Gate A decided by reviewer (R1 round 1, APPROVE): rule A2, Q-003 posted on AP-2562 on 2026-11-19 (comment 19600)

---

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Executive Summary, REQ-004 Testability Risks row 1 and the risk summary row: the Extended warranty is no longer said to call AutoShield; AutoShield is named for roadside and Chubb for GAP / Creditor, and the warranty and Esthetic protection are recorded as in-house contracts | R2 round 1 F-1 (analysis disagreed with the test plan §8.1 and the test cases' *Generation safety* row) | qa-reviewer (R2 round 1) |
