# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote checkout `/quote/{id}/checkout`: a four-step wizard (1 Vehicle · 2 Client · 3 Products · 4 Summary) that opens at the Summary, sends the dealer to the step that holds invalid information, and returns to the Summary after each save (Jira AP-2567)
**Date:** 2026-11-19
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2567-quote-checkout-add-a-step-wizard.md` (description; Acceptance Criteria field `customfield_10150` with 4 embedded images, all viewed; 0 comments; change history); Stories AP-2551, AP-2559, AP-2560, AP-2561, AP-2562 and AP-2568 read from Jira on 2026-11-19 for the knowledge lookup
**Total requirements found:** 9

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2567 turns the **quote checkout** into a **step wizard**. The *quote checkout* is the
page, introduced by AP-2551, from which a dealer completes a quote's missing information
and generates all of its contracts in one click (`/quote/{id}/checkout`, heading
"Checkout quote #{id}"). A *step wizard* is a row of numbered steps across the top of the
page that shows the dealer where they are in a fixed sequence; here the steps are
**1 Vehicle, 2 Client, 3 Products, 4 Summary**. A *card* is one boxed section of a page.

The description is one sentence ("adding a step wizard components in order to clarify and
simplify the checkout process"). The acceptance-criteria field holds one opening
Given / When / Then block, one block per step page and four outcomes of the Summary step,
with four images. Each became one requirement:

- **REQ-001** — "Generate Contract" on the quote details page opens the checkout at the Summary (Step 4).
- **REQ-002 / REQ-003 / REQ-004** — on the Vehicle, Client and Products step pages, filling the form and pressing "Save" saves the validated information and returns the dealer to the Summary.
- **REQ-005 / REQ-006 / REQ-007** — when the Summary finds invalid vehicle, client or product information, it sends the dealer to Step 1, Step 2 or Step 3.
- **REQ-008** — when nothing is invalid, the dealer sees the Summary and can press "Generate Contract".
- **REQ-009** — the wizard itself: the four numbered steps shown on the checkout pages.

**Three Blocking questions are Open, all of them conflicts with sibling Stories on the same
page** (rule A2 would apply at Gate A: Blocking + Open questions exist, but not on every
requirement). Four checkout Stories are in QC at once and batch decision D-3 ranks none of
them above another, so where AP-2567's own words contradict a sibling Story nothing is
chosen — and the build is never used to choose:

- **Q-001** — AP-2567 edits the vehicle on a separate "Vehicle checkout page (Step 1)"; AP-2559 shows the vehicle errors in a Vehicle card on the checkout page and edits the vehicle in a modal. Already asked on AP-2559 as Q-015 (comment 19597). Blocks the main result of REQ-002 and REQ-005.
- **Q-002** — the same conflict for the client: AP-2567's "Client checkout page (Step 2)" against AP-2560's Client card and edit modal. Already asked on AP-2560 as Q-001 (comment 19599). Blocks the main result of REQ-003 and REQ-006.
- **Q-003** — for a quote missing both the VIN and the client, AP-2562 shows everything that needs completing on one checkout page, while AP-2567 sends the dealer to Step 1 and then Step 2. Asked on AP-2562 as its Q-003 (comment 19600). Blocks that one data combination in REQ-001, REQ-005 and REQ-006.

These questions are not re-asked on the sibling tickets. Because AP-2567 has no comments, they
are posted on AP-2567 at Gate A, citing AP-2559 comment 19597, AP-2560 comment 19599 and AP-2562
comment 19600. While they are open, the objective checks under those
requirements are still judged: the typed value is saved unchanged, no error page appears,
the error for the invalid section is shown, and a refused or incomplete checkout creates no
contract.

REQ-001 for a fully valid quote, REQ-004 (Products step), REQ-007 (invalid product → Step 3),
REQ-008 (Generate Contract from the Summary) and REQ-009 (the step wizard) are testable now.
Seventeen questions in all: 3 Blocking (all Open), 10 Judgement, 4 Info; 5 Answered,
6 Accepted, 6 Open.

Two things the product owner should know. First, three QC Stories (AP-2559, AP-2560,
AP-2562) describe one checkout page with cards and inline or modal forms, while AP-2567 —
the latest, deployed 2026-11-17 — describes separate step pages; until one is named as
governing, nobody can say which checkout should be released. Second, REQ-008 generates real
contracts with the outside contract systems (AutoShield, Chubb); the batch rule allows this on
Dev with every contract id logged, and execution stops if Dev is found to call AutoShield
production (Q-016).

---

## Requirements Detail

### REQ-001 — "Generate Contract" on the quote details page opens the checkout at the Summary (Step 4)

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred from the description ("clarify and simplify the checkout process"): as a dealer with a product selected on a quote, I want "Generate Contract" to take me straight to a checkout summary so that I see at once whether the quote is ready for its contracts. |
| **Priority** | High — it is the only entry into the checkout; if it fails, no contract can be generated from the quote. |
| **Source File** | `requirements/AP-2567-quote-checkout-add-a-step-wizard.md` |
| **Recommended Test Types** | Functional · Regression · UI |

**Acceptance Criteria:**

1. "**Given** the dealer has a product selected in a quote **When** the dealer clicks on “Generate Contract” on the details page **Then** the dealer will be redirected to the checkout summary page **(Step 4)**". Judged on a quote whose vehicle, client and products are all valid: the click on the details page's "Generate Contract" lands on the checkout with the Summary as the current step (step 4 of the wizard).
2. Read together with the Step 4 blocks (Q-004 explains the reading): on a quote with one invalid section, the Summary passes the dealer on to that section's step, so the dealer ends on Step 1, 2 or 3 — judged under REQ-005 to REQ-007, not twice here. A quote missing **both** the VIN and the client is **BLOCKED by Q-003**.
3. Objective checks, judged in every case: no error page or HTTP 5xx, and the click creates no contract (contracts follow only from the Summary's "Generate Contract", REQ-008).

**Out of Scope:**

- Whether the details page shows "Generate Contract" on a quote with no product, or after all contracts exist — AP-2551's criteria (AP-2551 Q-002); recorded only (Q-012).
- The per-product "Generate Contract" pages reached from a product row's ⋯ menu (AP-2544 / AP-2545 / AP-2546 / AP-2550).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| For a quote missing both the VIN and the client, AP-2562 and AP-2567 describe different landing pages (Q-003). | High | Only that data combination is BLOCKED; the valid-quote case and the single-invalid-section cases are judged. |
| The redirect chain (details → Summary → invalid step) may pass through the Summary too quickly to see. | Low | Judge the page the dealer ends on and the current step of the wizard; record the URL sequence from the network log if it is visible. |

---

### REQ-002 — Step 1 Vehicle: "Save" stores the validated vehicle information and returns to the Summary

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer sent to the Vehicle step, I want to fix the vehicle and save so that the checkout takes me back to the Summary. |
| **Priority** | High — the VIN and delivery date are printed on every contract of the quote; a lost or altered VIN goes onto the contracts. |
| **Source File** | `requirements/AP-2567-quote-checkout-add-a-step-wizard.md` |
| **Recommended Test Types** | Functional · Negative · Regression · UI |

**Acceptance Criteria:**

1. "**Given** the system renders the checkout vehicle page **When** the dealer fills the vehicle form and click on “Save” **Then** the system saves the validated information and redirect to the summary page **(Step 4)**". **Main result BLOCKED by Q-001** — whether the vehicle form is on a separate Step 1 page (AP-2567) or in a modal opened from the Vehicle card of the checkout page (AP-2559 AC 4) is the open conflict. This includes where the dealer lands after "Save": AP-2567 "redirect to the summary page (Step 4)" against AP-2559 AC block 5, which keeps the dealer on the checkout page (Q-004). The landing page after the save is recorded, not judged.
2. Judged now, under both Stories: after a valid VIN is saved, (a) the saved VIN shown for the vehicle equals what was typed, (b) no vehicle error remains, (c) no vehicle form is displayed any more, and (d) a confirmation flash is shown (Q-005; wording recorded).
3. Negative, recorded: saving with the VIN left blank keeps the dealer on the vehicle form with an error and saves nothing (the image shows "This value should not be blank." for VIN*). What counts as invalid beyond a blank VIN is Q-006.

**Out of Scope:**

- Whether the VIN is written to the vehicle record that other quotes share — recorded only (Q-014).
- The vehicle-card error layout of AP-2559 (error box, error count badge) — AP-2559's criteria.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| AP-2559 (Vehicle card + edit modal on the checkout page) and AP-2567 (separate Vehicle step page) contradict each other on where the vehicle is edited (Q-001). | High | Main-result cases BLOCKED by Q-001; the objective checks of criterion 2 are judged. |
| The VIN may be saved on the vehicle record shared by every quote of that vehicle (Q-014). | High | Each case creates its own vehicle and quote; never edit vehicle 915, vehicles 1370–1374 or another ticket's vehicles. |
| The image of Step 1 shows the "should not be blank" error while the input holds a VIN (Q-015). | Low | Judge the blank-VIN error only with an empty VIN; do not use the image's typed value as an expected result. |

---

### REQ-003 — Step 2 Client: "Save" stores the validated client information and returns to the Summary

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer sent to the Client step, I want to complete the client and save so that the checkout takes me back to the Summary. |
| **Priority** | High — the client's name, address and contact details are printed on every contract and used for the compliance documents. |
| **Source File** | `requirements/AP-2567-quote-checkout-add-a-step-wizard.md` |
| **Recommended Test Types** | Functional · Negative · Regression · UI |

**Acceptance Criteria:**

1. "**Given** the system renders the checkout client page **When** the dealer fills the client form and click on “Save” **Then** the system saves the validated information and redirect to the summary page **(Step 4)**". **Main result BLOCKED by Q-002** — whether the client form is on a separate Step 2 page (AP-2567) or in a modal opened from the Client card (AP-2560 AC 4) is the open conflict. This includes where the dealer lands after "Save": AP-2567 "redirect to the summary page (Step 4)" against AP-2560 AC block 5 and AP-2562 "the form will be hidden", which keep the dealer on the checkout page (Q-004). The landing page after the save is recorded, not judged.
2. Judged now, under both Stories: after the client form is completed and saved, (a) every saved value shown for the client equals what was typed, (b) no client error remains, (c) no client form is displayed any more, and (d) a confirmation flash is shown (Q-005).
3. Negative, recorded: saving with a required client field blank keeps the dealer on the client form with that field's error and saves nothing. Which fields are required is Q-007.

**Out of Scope:**

- Whether saving changes the client record seen on the quote details page or only a copy for the contract — recorded only (same point as AP-2560 Q-012).
- AP-2561 (In Progress, "the client form in shown instead of the summary") — not delivered; context only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| AP-2560 (Client card + edit modal) and AP-2567 (separate Client step page) contradict each other on where the client is edited (Q-002). | High | Main-result cases BLOCKED by Q-002; the objective checks of criterion 2 are judged. |
| Client data is shared by the quote's compliance documents. | Medium | Each case creates its own client with a Yopmail address from the `test-data` source; never reuse another ticket's client. |

---

### REQ-004 — Step 3 Products: "Save" stores the validated product information and returns to the Summary

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer sent to the Products step, I want to complete the products' missing contract fields and save so that the checkout takes me back to the Summary. |
| **Priority** | High — the product fields (for example the Roadside stock number and in-service date) are sent to the outside contract systems; a wrong or lost value produces a wrong contract. |
| **Source File** | `requirements/AP-2567-quote-checkout-add-a-step-wizard.md` |
| **Recommended Test Types** | Functional · Negative · Regression · UI |

**Acceptance Criteria:**

1. "**Given** the system renders the checkout products page **When** the dealer fills the products form and click on “Save” **Then** the system saves the validated information and redirect to the summary page **(Step 4)**". Judged: on the Products step of a quote whose vehicle and client are valid, completing the products form and pressing "Save" saves the values unchanged and lands the dealer on the Summary (Step 4) with no product error.
2. One form and one "Save" for the products of the quote, not one save per product — from AP-2567's own "the dealer fills the products form and click on “Save”" (Q-013). AP-2568 (per-product saving) is context only — not delivered.
3. Negative, recorded: saving with a required product field blank keeps the dealer on the Products step with that field's error and saves nothing. Which product fields are required is Q-008.

**Out of Scope:**

- Saving a single product on its own — AP-2568 (Selected for Development).
- The error-count badge on a product card (the image shows a red "2" on Roadside Protection) — not in AP-2567's text; recorded only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The required product fields are known only from the image (Roadside "Stock number", "In service date") (Q-008). | Medium | Build the case on a Roadside product with those fields empty; record any other product error the step shows. |
| Roadside products come from AutoShield; creating one on Dev calls the outside system (Q-016). | Medium | Create only what the case needs and log every quote and product id. |

---

### REQ-005 — Summary: invalid vehicle information sends the dealer to the Vehicle step (Step 1)

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want the checkout to take me straight to the vehicle when it is missing something the contracts need, so that I do not have to search for the problem. |
| **Priority** | High — without it, a dealer with an incomplete vehicle cannot see why no contract can be generated. |
| **Source File** | `requirements/AP-2567-quote-checkout-add-a-step-wizard.md` |
| **Recommended Test Types** | Functional · Negative · UI |

**Acceptance Criteria:**

1. "**Given** the system renders the summary page **When** the system finds an invalid vehicle information required for the contract generation **Then** the dealer will be redirected to the Vehicle checkout page **(Step 1)**". **Main result BLOCKED by Q-001** (separate Vehicle step page against AP-2559's Vehicle card on the checkout page) and, for a quote also missing the client, by **Q-003**.
2. Judged now, under both Stories, on a quote whose only invalid section is the vehicle (blank VIN — Q-006): (a) the vehicle error is shown to the dealer inside a vehicle card or section ("This value should not be blank." for VIN in the image), (b) "Generate Contract" cannot complete — no contract is created for any product of the quote, and (c) no error page or HTTP 5xx.

**Out of Scope:**

- Vehicle values other than the VIN — recorded only (Q-006).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Sibling Stories describe a different page for the same situation (Q-001, Q-003). | High | Main result BLOCKED; criterion 2 judged. |
| A quote with a blank VIN must be made per case. On Dev (vehicle-first form `/quote/new/edit-vehicle`) quote 6505 was made with no client; whether a quote can be saved with an empty VIN is not recorded (an empty VIN only posts the decoder with no message; the inventory add form refuses an empty VIN — `domain`, quote-creation.md, Dev). | High | s3 creates the case's own vehicle and quote; if Dev refuses the data at s4, the case is BLOCKED "test data not on Dev", never FAIL. |

---

### REQ-006 — Summary: invalid client information sends the dealer to the Client step (Step 2)

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want the checkout to take me straight to the client when the contracts need client details I have not given. |
| **Priority** | High — the same reason as REQ-005, for the client. |
| **Source File** | `requirements/AP-2567-quote-checkout-add-a-step-wizard.md` |
| **Recommended Test Types** | Functional · Negative · UI |

**Acceptance Criteria:**

1. "**When** the system finds an invalid client information required for the contract generation **Then** the dealer will be redirected to the Client checkout page **(Step 2)**". **Main result BLOCKED by Q-002** (separate Client step page against AP-2560's Client card) and, for a quote also missing the VIN, by **Q-003**.
2. Judged now, under both Stories, on a quote whose vehicle is valid and whose client is incomplete: (a) each missing required client field is reported to the dealer inside a client card or section (the image shows "This value should not be blank." under Email, First name, Last name, Address, City, Postal code, Home phone and Work phone — Q-007), (b) no contract is created, and (c) no error page or HTTP 5xx.

**Out of Scope:**

- Format validation of client fields (email, postal code, phone) — recorded only; the same point is AP-2560 Q-008 (Accepted).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Sibling Stories describe a different page for the same situation (Q-002, Q-003). | High | Main result BLOCKED; criterion 2 judged. |
| A quote with an incomplete client must be made per case; the quote form normally requires the client. | Medium | Use the vehicle-first form (quote without a client) or a client with optional-looking fields left empty, as the `domain` source allows on Dev; else BLOCKED "test data not on Dev". |

---

### REQ-007 — Summary: invalid product information sends the dealer to the Products step (Step 3)

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want the checkout to take me to the products when a product is missing a field the contract needs. |
| **Priority** | High — a product with a missing contract field cannot be sent to the contract system. |
| **Source File** | `requirements/AP-2567-quote-checkout-add-a-step-wizard.md` |
| **Recommended Test Types** | Functional · Negative · UI |

**Acceptance Criteria:**

1. "**When** the system finds an invalid product information required for the contract generation **Then** the dealer will be redirected to the Products checkout page **(Step 3)**". Judged on a quote whose vehicle and client are valid and whose Roadside product lacks the stock number and in-service date (Q-008): the dealer ends on the Products step (step 3 current in the wizard), the missing product fields are reported on arrival or after one Next — which one is recorded (Q-019), and no contract is created. _(Reworded 2026-11-24 — R3 round 1 F-2, by reviewer.)_
2. Objective checks: no error page or HTTP 5xx; no product value is changed by the redirect.

**Out of Scope:**

- The order of the steps when several sections are invalid at once — recorded only (Q-009), except the VIN + client case (Q-003).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| No sibling Story contradicts the Products step, but AP-2562's image shows product errors on one page with the vehicle and client (its text does not say so). | Low | Judge AP-2567's text; record the layout. |

---

### REQ-008 — Summary with no error: the dealer sees the Summary and can generate the contracts

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer with a complete quote, I want to see a summary of the vehicle, client, financing and products and generate every contract from it in one click. |
| **Priority** | High — this is the step that creates the contracts and their invoices. |
| **Source File** | `requirements/AP-2567-quote-checkout-add-a-step-wizard.md` |
| **Recommended Test Types** | Functional · Regression · UI |

**Acceptance Criteria:**

1. "**When** no error is found **Then** dealer sees the summary page and can “Generate Contract”". Judged on a fully valid quote: the Summary (step 4 current) is shown — the image shows Vehicle, Client and Financing cards on the left, "Summary of products" with the Subtotal on the right — and a "Generate Contract" button is present and enabled.
2. Pressing it generates the contracts: "all the contract will be generated and the dealer will be redirected to the quote’s details page" (AP-2551 AC; Q-010). Every contract id and invoice is logged.
3. Objective checks: no error page or HTTP 5xx; if the dealer can reach the Summary while a section is still invalid (Q-011) and "Generate Contract" then creates any contract, that is a FAIL (batch ruling AP-2551 Q-008).

**Out of Scope:**

- The Financing card's rule (shown only with GAP / Creditor insurance) — AP-2559 "Additional fixes"; recorded only.
- The success message on the details page — AP-2551 / AP-2562 Q-011 (Accepted); recorded only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Generating contracts calls AutoShield and Chubb from Dev (Q-016). | High | Allowed by the batch rule; log every contract id; stop execution if Dev is found to call AutoShield production. |
| Known High bugs may stop the contract submit: AP-2532 (a no-financing Extended warranty asks for a financing company) and AP-2556 (inventory price shown instead of the quote price). | Medium | A case whose set-up hits them is BLOCKED naming the bug; a fault at the step under test is a FAIL. |

---

### REQ-009 — The step wizard: four numbered steps across the checkout pages

| Field | Value |
|---|---|
| **User Story** | "Improve the dealer checkout experience by adding a step wizard components in order to clarify and simplify the checkout process." (description). |
| **Priority** | Medium — it guides the dealer but carries no contract data; a wrong indicator misleads without corrupting anything. |
| **Source File** | `requirements/AP-2567-quote-checkout-add-a-step-wizard.md` |
| **Recommended Test Types** | UI · Regression |

**Acceptance Criteria:**

1. From the description and the AC headings "Step 1 - Vehicle", "Step 2 - Client", "Step 3 - Products", "Step 4 - Summary": every checkout page shows a step wizard with four steps, numbered 1–4 and named Vehicle, Client, Products and Summary in that order, and the step of the page the dealer is on is the current one.
2. Recorded only (Q-011): how completed and current steps are marked (the images show a green tick for completed steps and a green number for the current one), and whether a step can be clicked to jump to it.

**Out of Scope:**

- Visual styling beyond the four steps and their order.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The wizard's marking of steps is shown only in images (Q-011). | Low | Judge the four steps, names, order and current step; record the rest. |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Details "Generate Contract" → Summary (Step 4) | ✓ | | ✓ | ✓ | ✓ | | | |
| REQ-002 — Step 1 Vehicle save → Summary | ✓ | ✓ | | ✓ | ✓ | | | |
| REQ-003 — Step 2 Client save → Summary | ✓ | ✓ | | ✓ | ✓ | | | |
| REQ-004 — Step 3 Products save → Summary | ✓ | ✓ | | ✓ | ✓ | | | |
| REQ-005 — Invalid vehicle → Step 1 | ✓ | ✓ | ✓ | | ✓ | | | |
| REQ-006 — Invalid client → Step 2 | ✓ | ✓ | ✓ | | ✓ | | | |
| REQ-007 — Invalid product → Step 3 | ✓ | ✓ | | | ✓ | | | |
| REQ-008 — No error: Summary + Generate Contract | ✓ | ✓ | | ✓ | ✓ | | | |
| REQ-009 — Four-step wizard | | | | ✓ | ✓ | | | |

**Legend:** ✓ = recommended based on requirement content

**Data entities touched:** quote (dealer 1380 on Dev); vehicle (VIN, delivery date — possibly
the shared vehicle record, Q-014); client (name, address, email, phones); quote products
(Extended warranty, Esthetic protection / Permaplate, Roadside Protection, GAP insurance,
Creditors insurance) and their contract fields; financing details on the quote; the contracts
and invoices generated in REQ-008 (AutoShield, Chubb, Permaplate).

---

## Open Questions

Points the requirement leaves unsettled. **Impact** says what each one does to testing:
*Blocking* — an acceptance criterion cannot be judged until it is answered, so its test
cases stay BLOCKED and the story cannot be released; *Judgement* — the main result is
testable, and the test records what the build does on this point instead of guessing;
*Info* — no test result depends on it. Classification test: SKILL.md Step 3b.

| # | Question | Raised against | Impact | Status | Answer (quoted, with source) | Assigned to |
|---|---|---|---|---|---|---|
| Q-001 | AP-2567 edits the vehicle on a separate "Vehicle checkout page (Step 1)" and sends the dealer there when the vehicle is invalid. AP-2559 shows the vehicle errors in the Vehicle card of the checkout page and edits the vehicle in a modal. Which one is the expected result? | REQ-002, REQ-005 | Blocking | Open | Two QC Stories contradict each other on the same page, and D-3 ranks neither. AP-2567: "**Then** the dealer will be redirected to the Vehicle checkout page **(Step 1)**" and "**Given** the system renders the checkout vehicle page **When** the dealer fills the vehicle form and click on “Save”". AP-2559 AC: "**Then** the error message is shown in the the Vehicle card in the checkout page" and "**Given** the vehicle errors are shown **When** the dealer edit the vehicle **Then** the modal shows a limited fields." Already asked on AP-2559 as **Q-015** (comment 19597, 2026-11-19); not re-asked there. Posted on AP-2567 at Gate A with Q-002 and Q-003. Judged meanwhile under both: VIN saved unchanged, vehicle error shown in a vehicle card or section, no contract created, no error page | Nicolas-Eric Tain |
| Q-002 | AP-2567 edits the client on a separate "Client checkout page (Step 2)". AP-2560 shows the client errors in the Client card and edits the client in a modal. Which one is the expected result? | REQ-003, REQ-006 | Blocking | Open | Two QC Stories contradict each other, D-3 ranks neither. AP-2567: "**Then** the dealer will be redirected to the Client checkout page **(Step 2)**" and "**Given** the system renders the checkout client page **When** the dealer fills the client form and click on “Save”". AP-2560 AC: "**Then** the error message is shown in the the Client card in the checkout page" and "**Given** the client errors are shown **When** the dealer edit the client **Then** the modal shows a limited fields." Already asked on AP-2560 as **Q-001** (comment 19599, 2026-11-19); not re-asked there. Posted on AP-2567 at Gate A with Q-001 and Q-003. AP-2561 (In Progress, not delivered) is context only. Judged meanwhile under both: values saved unchanged, client errors shown in a client card or section, no contract created | Nicolas-Eric Tain |
| Q-003 | For a quote missing both the VIN and the client, AP-2562 says the checkout page shows the dealer everything that needs completing (its image: one page with both errors). AP-2567 sends the dealer to Step 1 and, after the save, on to Step 2. Which is the expected result? | REQ-001, REQ-005, REQ-006 (the VIN + client combination only) | Blocking | Open | Two QC Stories contradict each other, D-3 ranks neither. AP-2562 AC block 1: "**Given** a dealer checks out a quote without a VIN and a client **When** the dealer clicks on “Generate contract” **Then** the checkout page shows the dealer what needs to be completed". AP-2567: "**When** the system finds an invalid vehicle information required for the contract generation **Then** the dealer will be redirected to the Vehicle checkout page **(Step 1)**". Asked on AP-2562 as its **Q-003** (comment 19600); not re-asked there. Posted on AP-2567 at Gate A, citing AP-2559 comment 19597, AP-2560 comment 19599 and AP-2562 comment 19600. Judged meanwhile: no contract created, no error page | Nicolas-Eric Tain |
| Q-004 | After a step is saved, where does the dealer end — on the Summary, or on the next step that is still invalid? | REQ-001, REQ-004 (REQ-002 and REQ-003 via Q-001 / Q-002) | Judgement | Answered | Answered from AP-2567's own Step 1–4 sentences, for REQ-001 (the redirect chain) and REQ-004 (the Products save) only: each step "**Then** the system saves the validated information and redirect to the summary page **(Step 4)**", and the Summary "**When** the system finds an invalid … information … **Then** the dealer will be redirected to the … checkout page". So the dealer passes through the Summary and ends on the Summary when nothing is invalid, or on the next invalid step; no sibling Story describes a products save on the quote checkout. For the vehicle and client saves (REQ-002, REQ-003) the landing page is part of the Q-001 / Q-002 conflict — AP-2559 / AP-2560 AC block 5 and AP-2562 'the form will be hidden' keep the dealer on the checkout page (AP-2560 Q-010, AP-2562 Q-004 Open) — so it is not judged there. Case data keeps one invalid section, so the end page for REQ-004 is the Summary | Nicolas-Eric Tain |
| Q-005 | Does saving a step show a confirmation message, and what does it say? | REQ-002, REQ-003, REQ-004 | Judgement | Answered (vehicle, client) / Accepted (products; wording) | AP-2567 is silent. Vehicle and client: "a flash message confirms the update" (AP-2562 AC blocks 2 and 3) and "it flashes a success message" (AP-2559 / AP-2560 AC 5) — not contradicted by AP-2567. Products: no Story/Task defines it (searched: `checkout products`; `Vehicle saved`) — current actual result accepted. Wording: no Story/Task defines it — current actual result accepted, recorded at execution (sibling images show "Vehicle saved", "Client saved") | Nicolas-Eric Tain |
| Q-006 | Which vehicle values count as "invalid vehicle information required for the contract generation" — the VIN only, or also the delivery date, price, mileage? | REQ-002, REQ-005 | Judgement | Answered (blank VIN) / Accepted (other values) | Blank VIN: "**Given** a dealer checks out a quote without a VIN and a client … **Then** the checkout page shows the dealer what needs to be completed" (AP-2562 AC) — a missing VIN is something to complete; AP-2567's own image of Step 1 shows "VIN*" with "This value should not be blank." Other values and a malformed VIN: no Story/Task defines them for the quote checkout (searched: `checkout vehicle`; `checkout required fields` — read AP-2559, AP-2562, AP-2551) — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-007 | Which client fields are required for the contract generation? | REQ-003, REQ-006 | Judgement | Accepted | No Story/Task defines the list for the quote checkout (searched: `checkout client`; `checkout required fields` — read AP-2560, AP-2562, AP-2551) — current actual result accepted, recorded at execution. AP-2567's Step 2 image marks Email, First name, Last name, Address, City, Province, Postal code, Home phone and Work phone with "*" and shows the blank error under eight of them | Nicolas-Eric Tain |
| Q-008 | Which product fields are required for the contract generation? | REQ-004, REQ-007 | Judgement | Accepted | No Story/Task defines the list for the quote checkout (searched: `checkout products`; `checkout required fields` — read AP-2568, AP-2551, AP-2562; AP-2551 Q-007 and AP-2562 Q-013 Accepted for the same point) — current actual result accepted, recorded at execution. AP-2567's Step 3 image shows Roadside "Stock number" and "In service date" as "This value should not be blank.", and "Policy Sale price*", "Purchase type*" as required | Nicolas-Eric Tain |
| Q-009 | When more than one section is invalid (other than the VIN + client case of Q-003), which step does the Summary send the dealer to first? | REQ-005, REQ-006, REQ-007 | Judgement | Accepted | AP-2567's text names each redirect but no order. No Story/Task defines the order (searched: `step wizard`; `checkout summary` — read AP-2559, AP-2560, AP-2562, AP-2568) — current actual result accepted, recorded at execution. Cases keep one invalid section so the main results do not depend on it | Nicolas-Eric Tain |
| Q-010 | What does "Generate Contract" on the Summary do? | REQ-008 | Judgement | Answered | "**WHEN** the dealer fills all the required fields **THEN** all the contract will be generated and the dealer will be redirected to the quote’s details page." (AP-2551 AC) and "**Given** the dealer validates all the fields **When** the dealer clicks on “Generate contract” **Then** it will create the contracts and redirects to the quote detail" (AP-2562 AC block 4). AP-2567 does not contradict them | Nicolas-Eric Tain |
| Q-011 | How does the wizard mark completed and current steps, can the dealer click a step to jump to it, and can the Summary be reached while a section is still invalid? | REQ-008, REQ-009 | Judgement | Accepted | No Story/Task defines the wizard's behaviour (searched: `step wizard` → AP-2559, AP-2560, AP-2562, AP-2567, none define it) — current actual result accepted, recorded at execution. AP-2567's images show completed steps with a green tick and the current step's number in green. Objective limit stays: a contract created while a section is invalid is a FAIL (batch ruling AP-2551 Q-008) | Nicolas-Eric Tain |
| Q-012 | "Given the dealer has a product selected in a quote" — does the details page offer "Generate Contract" on a quote with no product? | REQ-001 | Judgement | Accepted | "**GIVEN** a quote has at least 1 unfinalized quote **WHEN** the dealer the quote’s detail page **THEN** the “Generate Contract” button is avaible" (AP-2551 AC) defines availability with a product; no Story/Task defines the no-product case (searched: `product selected quote`; `Generate Contract details page`) — current actual result accepted, recorded at execution. Visibility after every contract exists is AP-2551's own **Q-002** (posted 2026-11-19); not re-asked | Nicolas-Eric Tain |
| Q-013 | On the Products step, is there one form and one "Save" for every product of the quote, or a save per product? Which products are shown? | REQ-004 | Judgement | Answered (one save) / Accepted (products shown) | One save — defining sentence, AP-2567's own: "the dealer fills the products form and click on “Save”" (one form, one Save). AP-2568 (Selected for Development) is context only — not delivered; it answers nothing ("A dealer can update a single product in Step 3 instead of validate all at once." describes a later change). Which products the step lists: no Story/Task defines it (searched: `checkout products`) — current actual result accepted, recorded at execution; the image lists Extended warranty, Esthetic protection and Roadside Protection cards | Nicolas-Eric Tain |
| Q-014 | When the VIN is saved on Step 1, is it written to the vehicle record (shared by every quote of that vehicle) or only to this quote? | REQ-002 | Info | Accepted | No Story/Task defines it for the quote checkout (searched: `Vehicle saved`; `checkout vehicle` — read AP-2559, AP-2562) — current actual result accepted, recorded at execution. Test-data rule: each case creates its own vehicle | Nicolas-Eric Tain |
| Q-015 | The Step 1 image shows "VIN* — This value should not be blank." while the VIN input holds "5YJ3E1EA0LF734293". What state does the image show? | REQ-002, REQ-005 | Info | Open | Not product knowledge — what an attachment shows (probably a VIN typed after the page loaded, before Save, but that is not stated). No test result depends on it: the blank-VIN error is judged only with an empty VIN | Nicolas-Eric Tain |
| Q-016 | Testing REQ-008 creates live contracts at AutoShield / Chubb. Which AutoShield server does Dev call? | REQ-008 | Info | Open | Not product knowledge — environment set-up; the same question is AP-2543 Q-001. Batch rule for this run: creation allowed on Dev, every contract id logged, execution stops if Dev is found to call AutoShield production | Ken Nguyen / Minh Lưu |
| Q-017 | The ticket has no comments and one merged pull request. Were decisions taken outside Jira that change these criteria, or that say which checkout Story governs? | all | Info | Open | Not product knowledge — content outside Jira. Testing follows the acceptance criteria as written | Nicolas-Eric Tain |
| Q-018 | A vehicle created with 'Create a quote' has no kilometers or price. At check-out, Step 1 shows `vehicle.vehicle.kilometersThis value should not be blank.` (with an Esthetic product) or `vehicle.vehicle.priceThis value should not be blank.` (with a warranty, AP-2560). Step 1 offers only VIN and Delivery date, and its 'Next' saves and returns to Step 1, so the dealer cannot finish the check-out without leaving it. Should Step 1 offer the fields it requires, and should the message show the field name instead of the text key? | REQ-002, REQ-005 | Judgement | Open | Added 2026-11-24 from the AP-2567 s4 run (R3 round 1, answer 1). Not posted at Gate A (Judgement); carried by s7 with AP2567_005-step4-VehicleFormStillShownKilometersKey_Nov23_fail.png. Cases build a complete vehicle meanwhile (F-1); a remaining `vehicle.vehicle.<field>` alert is BLOCKED, never FAIL | Nicolas-Eric Tain |
| Q-019 | When the Summary sends the dealer to Step 1, 2 or 3, should the step show the missing-field errors as soon as it opens, or only after the dealer presses its Next/Save? AP-2567's images show the errors but not in which state. Dev shows them on Step 3 and Step 2 only after Next, and on Step 1 as a page alert on arrival. | REQ-005, REQ-006, REQ-007 | Judgement | Open | Added 2026-11-24 (R3 round 1 F-2). Where the errors first appear is recorded; no FAIL rests on the arrival state | Nicolas-Eric Tain |

Counts (updated 2026-11-24): Blocking 3 (Q-001, Q-002, Q-003 — all Open) · Judgement 12 · Info 4. Answered 5 (Q-004, Q-005 in part, Q-006 in part, Q-010, Q-013 in part) · Accepted 6 (Q-007, Q-008, Q-009, Q-011, Q-012, Q-014; plus the Accepted parts of Q-005, Q-006, Q-013) · Open 8 (Q-001, Q-002, Q-003, Q-015, Q-016, Q-017, Q-018, Q-019).

**Requirements with a Blocking + Open question:** REQ-001 (VIN + client combination only),
REQ-002, REQ-003, REQ-005, REQ-006. **Without:** REQ-004, REQ-007, REQ-008, REQ-009 — so not
every requirement is blocked.

**Later Stories and other tickets used as answers.** AP-2551, AP-2559, AP-2560 and AP-2562
are in QC (delivered, not yet verified) on 2026-11-19; AP-2561 is In Progress and AP-2568 is
Selected for Development (neither delivered), so both are context only — not delivered — and
answer nothing. The QC Stories are used only where they define a point AP-2567 leaves open and
do not contradict it (Q-005, Q-006, Q-010, Q-012). Q-013's answered part rests on AP-2567's own
Step 3 sentence, not on a later Story. Where a
sibling contradicts AP-2567 (Q-001, Q-002, Q-003), nothing is answered by either side (D-3),
and the current build is never used to choose. AP-2567 has no comments; comments by Ken Nguyen
(in `not_developers`) would be context, never answers.

---

## Knowledge lookup — 2026-11-19

Jira Story and Task tickets, any status, searched with the adapter's knowledge-lookup query
(`issuetype in (Story, Task) AND text ~ "<words>"`, `--columns key,type,status,summary`).
Ten queries. The acceptance-criteria field of each ticket read was taken from `--raw`.

| Q | Queries (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | `checkout vehicle` (AP-2567, AP-2562, AP-2560, AP-2559, AP-1948) · `quote checkout` (AP-2568, AP-2567, AP-2562, AP-2561, AP-2560, AP-2559, AP-2551, AP-1948) | AP-2559 | AP-2559 AC 1 and AC 4 contradict AP-2567 Step 1 / Step 4 | Open (Blocking, two-way) |
| Q-002 | `checkout client` (AP-2567, AP-2562, AP-2561, AP-2560, AP-1948) · `quote checkout` | AP-2560, AP-2561 | AP-2560 AC 1 and AC 4 contradict AP-2567 Step 2 / Step 4 | Open (Blocking, two-way) |
| Q-003 | `quote checkout` · `checkout vehicle` · `checkout client` | AP-2562 | AP-2562 AC block 1 contradicts AP-2567 Step 4 | Open (Blocking, two-way) |
| Q-004 | Not needed — AP-2567's own text; `quote checkout` read to check the siblings | AP-2559, AP-2560, AP-2562 | AP-2567 Step 1–4 blocks, used for REQ-001 and REQ-004 only; for the vehicle and client saves AP-2559 / AP-2560 AC block 5 and AP-2562 "the form will be hidden" keep the dealer on the checkout page — part of Q-001 / Q-002 | Answered (REQ-001, REQ-004); REQ-002 / REQ-003 BLOCKED via Q-001 / Q-002 |
| Q-005 | `Vehicle saved` (AP-2567, AP-2562, AP-2560, AP-2559, AP-2544, AP-2537, AP-2536, AP-2533, AP-2505, AP-2503, AP-2502, AP-2498, AP-2497, AP-2494, AP-2477, AP-2474, AP-2428, AP-2427, AP-2426, AP-2424, …) · `checkout products` (AP-2568, AP-2567) | AP-2559, AP-2560, AP-2562, AP-2568 | AP-2562 "a flash message confirms the update"; AP-2559 / AP-2560 "it flashes a success message"; nothing for products or wording | Answered / Accepted |
| Q-006 | `checkout vehicle` · `checkout required fields` (AP-2562, AP-2560, AP-2559, AP-2551) | AP-2559, AP-2562, AP-2551 | AP-2562 AC block 1 (VIN); nothing else | Answered / Accepted |
| Q-007 | `checkout client` · `checkout required fields` | AP-2560, AP-2562, AP-2551 | None — images only | Accepted |
| Q-008 | `checkout products` · `checkout required fields` | AP-2568, AP-2551, AP-2562 | None — images only | Accepted |
| Q-009 | `step wizard` (AP-2567, AP-2562, AP-2560, AP-2559) · `checkout summary` (AP-2568, AP-2567, AP-2561, AP-2560, AP-2559, AP-1948) | AP-2559, AP-2560, AP-2562, AP-2568 | None states an order | Accepted |
| Q-010 | `quote checkout` · `Generate Contract details page` (AP-2567, AP-2562, AP-2551, AP-2546, AP-2537, AP-2506, AP-2505, AP-2503, AP-2501, AP-2493, AP-2446, AP-2428, AP-2387, AP-2379, AP-2225, AP-2101, AP-2057, AP-1960) | AP-2551, AP-2562 | AP-2551 AC "all the contract will be generated …"; AP-2562 AC block 4 | Answered |
| Q-011 | `step wizard` | AP-2559, AP-2560, AP-2562 | None defines the wizard | Accepted |
| Q-012 | `product selected quote` (AP-2567, AP-2506, AP-2505, AP-2502, AP-2499, AP-2498, AP-2491, AP-2456, AP-2447, AP-2446, AP-2444, AP-2428, AP-2424, AP-2238, AP-2225, AP-2188) · `Generate Contract details page` | AP-2551 | AP-2551 AC 1 (with a product only) | Accepted |
| Q-013 | `checkout products` | AP-2568 (context only — not delivered) | AP-2567 Step 3 block "the dealer fills the products form and click on “Save”"; nothing defines which products are listed | Answered / Accepted |
| Q-014 | `Vehicle saved` · `checkout vehicle` | AP-2559, AP-2562 | None states where the VIN is saved | Accepted |
| Q-015 | Not run — what an attachment shows is not product knowledge | — | — | Open (Info) |
| Q-016 | Not run — environment set-up is not product knowledge (AP-2543 Q-001) | — | — | Open (Info) |
| Q-017 | Not run — content outside Jira | — | — | Open (Info) |

**Dev observations (not oracles).** `domain` → `quote-creation.md` (Dev, 2026-11-15, AP-2501
s4): `/quote/{id}/checkout` showed H1 "Checkout quote #{id}", a "Back" link and two cards,
"Vehicle" and "Client", each with an "Edit" that revealed an inline form, on a quote whose
only product already had a contract. That was seen before AP-2567 was deployed (2026-11-17)
and decides nothing here. On Dev quote 6505 was made with no client (vehicle-first quote form,
AP-2497 run); whether a quote can be saved with an empty VIN is not recorded. The inventory add
form refuses an empty VIN. If Dev refuses a case's data at s4, the case is BLOCKED "test data
not on Dev", never FAIL; s3 keeps that fallback in the precondition step.

**Known bugs to link at Gate C, not re-file:** AP-2532 (a no-financing Extended warranty asks
for a financing company, High) — relevant to REQ-004 / REQ-008 product fields; AP-2556
(inventory price shown instead of the quote price, High) — relevant if the vehicle price on
the Summary shows wrong.

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-002, REQ-005 | AP-2567's separate Vehicle step page contradicts AP-2559's Vehicle card and edit modal (Q-001). | High | Open |
| REQ-003, REQ-006 | AP-2567's separate Client step page contradicts AP-2560's Client card and edit modal (Q-002). | High | Open |
| REQ-001, REQ-005, REQ-006 | For a quote missing both the VIN and the client, AP-2567's Step 1 → Step 2 contradicts AP-2562's single page (Q-003). | High | Open |
| REQ-008 | Generating contracts on Dev calls AutoShield and Chubb; which AutoShield server is unknown (Q-016). | High | Open |
| REQ-004, REQ-006, REQ-007 | Required client and product fields are known only from images (Q-007, Q-008). | Medium | Accepted — recorded at execution |
| REQ-005, REQ-006 | Quotes with a blank VIN or an incomplete client must be built per case; Dev may refuse the data. | Medium | Open — BLOCKED "test data not on Dev" if refused |
| REQ-009 | The wizard's step marking and navigation are shown only in images (Q-011). | Low | Accepted — recorded at execution |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion (REQ-009's comes from the description and the AC step headings)
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [ ] Ready to proceed to Test Plan Design

## Revisions

| Date | Change | Reason |
|---|---|---|
| 2026-11-24T03:18Z | Added Q-018 and Q-019 (Judgement, Open); REQ-007 criterion 1 reworded to "reported on arrival or after one Next — which one is recorded (Q-019)"; counts updated. No Gate A action (Judgement questions are not posted) | R3 round 1 F-1 / F-2 and answer 1 — by reviewer |
