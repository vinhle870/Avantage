# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote details page → quote-level "Generate Contract" → check-out page `/quote/{id}/checkout` → every remaining contract generated in one submit (Jira AP-2551)
**Date:** 2026-11-19
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2551-generate-all-quote-contract.md` (description; Acceptance Criteria field `customfield_10150`; 3 embedded images, all read; 0 comments; change history); Stories AP-2493, AP-2496, AP-2504, AP-2544, AP-2550, AP-2559, AP-2560, AP-2561, AP-2562, AP-2567, AP-2568 read for the knowledge lookup on 2026-11-19; `qa-artifacts/qa-docs/quote-creation.md` (domain source, Dev notes of 2026-11-15)
**Total requirements found:** 5

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2551 lets a dealer turn every product on a quote into a contract **in one submit**,
instead of opening each product's own Generate Contract page one at a time. A *quote*
holds a vehicle, a client and up to five products: Extended Warranty, Esthetic Protection
(internally *Permaplate*), GAP, Creditor Insurance (the Chubb product) and Roadside
Protection (the AutoShield product). A product is *unfinalized* while it has no generated
contract (AP-2493's definition). The ticket's acceptance criteria describe one path: the
quote details page shows a "Generate Contract" button, the button opens the **check-out
page** (on Dev `/quote/{id}/checkout`), the page shows error messages when required fields
are empty, and once they are filled one submit generates every contract and returns the
dealer to the quote details page.

Five requirements were extracted, one per acceptance-criterion block, with the last block
split in two because it makes two separate promises:

- **REQ-001** — the quote details page offers a "Generate Contract" button when the quote has
  at least one product without a contract.
- **REQ-002** — that button takes the dealer to the check-out page.
- **REQ-003** — submitting the check-out page with required fields empty shows error messages.
- **REQ-004** — submitting with every required field filled generates all the quote's
  contracts and returns the dealer to the quote details page.
- **REQ-005** — after that, "the 'Checkout' button" is no longer visible.

**One question blocks one requirement.** The last sentence of the criteria says the
"Checkout" button will not be visible, but the criteria and the first image call the only
button that opens the check-out page "Generate Contract", and no Story names a "Checkout"
button. The sentence reads two ways, so REQ-005 cannot be judged until the author says
which button is meant (Q-002, Blocking, Open). REQ-001 to REQ-004 do not depend on it, so
Gate A rule **A2** would apply: post Q-002 on AP-2551 and continue.

Every other question is answered by another Story or accepted as "record what the build
does" because no Story defines it. Two points matter for the product owner. First, AP-2551
is the first of a family of check-out Stories — AP-2559 (vehicle card), AP-2560 (client
card), AP-2562 (process update) and AP-2567 (step wizard), all in QC — that redesign the
same page. Those Stories own the page's layout; AP-2551 is judged only on the path its own
criteria describe (Q-010, Q-011). Second, one submit creates several real contracts at
once, including an AutoShield roadside contract and a Chubb insurance contract with outside
providers. Execution may create them, but every contract id must be logged, and testing
stops if Dev turns out to call AutoShield's production server (the AP-2543 Q-001 question is
still open — Q-012).

Testability is rated **MEDIUM**: the main path is testable on its own words, but REQ-005 is
blocked, which fields are "required" is not written anywhere (Q-007), and a 2026-11-15 Dev
note showed the check-out page with only Vehicle and Client cards and no submit button.

---

## Requirements Detail

### REQ-001 — The quote details page offers "Generate Contract" when a product has no contract

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred from the description "A dealer can generate all the quotes contract in one submit": as a dealer, I want one button on the quote page that starts contract generation for the whole quote, so that I do not open each product separately |
| **Priority** | High — it is the only entry point to the feature; without it nothing else in the ticket can be reached |
| **Source File** | requirements/AP-2551-generate-all-quote-contract.md |
| **Recommended Test Types** | Functional · UI · Edge-case · Regression |

**Acceptance Criteria:**

1. "**GIVEN** a quote has at least 1 unfinalized quote **WHEN** the dealer the quote’s detail page **THEN** the “Generate Contract” button is avaible" (AC block 1, verbatim). Read with Q-001: a quote with at least one product that has no generated contract; when the dealer opens the quote details page, a "Generate Contract" button is shown and can be clicked. The first image shows it in the page header, between "Back" and "Send compliance documents".

**Out of Scope:**

- The "Generate Contract" item in each product row's ⋯ menu (the per-product pages). Those are judged by AP-2503, AP-2504, AP-2505, AP-2506, AP-2544, AP-2545 and AP-2546, not here.
- Whether the button is hidden when no product is left without a contract is not stated by this criterion; it is recorded only (Q-003), except after a one-submit generation, which REQ-005 covers.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The criterion says "1 unfinalized quote" and drops the verb ("the dealer the quote’s detail page"). The only workable reading is a quote with one product that has no contract, which AP-2493 defines as "not finalized" (Q-001). | Low | Test with a quote whose products have no contracts, and with a quote where only one of several products is left without a contract. |
| The converse — a quote with no product, or with every contract already made one by one — is not described. | Low | Record whether the button shows (Q-003); do not fail on it. |

---

### REQ-002 — "Generate Contract" takes the dealer to the check-out page

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the button to open one check-out page for the whole quote, so that I can review and complete everything the contracts need in one place |
| **Priority** | High — every later criterion happens on this page |
| **Source File** | requirements/AP-2551-generate-all-quote-contract.md |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. "**WHEN** the dealer clicks on the button **THEN** the dealer will be redirected to the checkout page" (AC block 2, verbatim). The second image shows the page titled "Finaliser la cotation #217740" with Vehicle, Client and Financing cards on the left and one card per product on the right. On Dev the address is `/quote/{id}/checkout` (domain notes, 2026-11-15).

**Out of Scope:**

- The detailed layout of the cards (which fields each shows, edit modals, error placement inside the vehicle and client cards, the step wizard). Those belong to AP-2559, AP-2560, AP-2561, AP-2562 and AP-2567 (Q-010). REQ-002 checks that the click lands on the quote's check-out page and that the page offers a way to complete and submit the quote's contracts.
- The French wording of the image's heading ("Finaliser la cotation"); the image is an illustration, and the page language follows the dealer's language setting.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| A Dev note of 2026-11-15 (quote 6709, seen after its Permaplate contract existed) showed the check-out page with only Vehicle and Client cards and no product card or submit button. The note does not say whether any product was left without a contract, so it neither proves nor disproves REQ-002; it is a Dev observation, not an expected result. | Medium | Test with quotes that still have products without a contract. |
| AP-2567 (QC, created 2026-11-17) sends the button to a "checkout summary page (Step 4)" of a step wizard. That page is still "the checkout page" in AP-2551's words, so landing there satisfies REQ-002 (Q-011). | Low | Accept any check-out page of this quote — `/quote/{id}/checkout` or its wizard steps. |

---

### REQ-003 — Submitting with required fields empty shows error messages

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want to be told what is missing before contracts are generated, so that no contract is made with incomplete data |
| **Priority** | High — contracts go to outside providers (AutoShield, Chubb); a contract generated with missing data is costly to undo |
| **Source File** | requirements/AP-2551-generate-all-quote-contract.md |
| **Recommended Test Types** | Negative · Functional · UI |

**Acceptance Criteria:**

1. "**GIVEN** the dealer reviews the contract and does not fill the required fields **WHEN** the delear submits the contract **THEN** the error messages will be shown." (AC block 3, verbatim). The third image shows a Roadside protection card with a red count badge ("10"), a red box listing each missing field ("NIV: Cette valeur ne doit pas être vide." …), and the same message under each empty field.

**Out of Scope:**

- The exact error wording and the exact list of required fields: the criterion does not name them (Q-007). Where vehicle and client errors are placed is AP-2559's and AP-2560's criterion (Q-006); REQ-003 checks that error messages are shown for the missing fields.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| No ticket lists which fields are required for each product (Q-007). | Medium | Empty fields the page marks as required, and fields the third image shows as required for Roadside (VIN, stock number, in-service date, owner name, address, city, postal code, email, home phone). Record the full list the build enforces. |
| A failed submit must create no contract (Q-008, answered by AP-2567 and AP-2562 with AC block 4: contracts are created only once no required field is empty). A contract created anyway would be a real record at an outside provider. | High | After each failed submit, check the quote details page for every product: a submit with any required field empty creates no contract for any product of the quote; a contract created by a failed submit is a FAIL (wrong saved data), logged by id. |
| AP-2567 may redirect the dealer to the vehicle, client or product step before a submit is possible (Q-011). | Medium | Judge REQ-003 on whether error messages for the missing fields are shown, whether on submit or on the step page AP-2567 redirects to. |

---

### REQ-004 — One submit generates all the quote's contracts and returns to the quote details page

| Field | Value |
|---|---|
| **User Story** | "A dealer can generate all the quotes contract in one submit." (description, verbatim) |
| **Priority** | High — this is the purpose of the ticket |
| **Source File** | requirements/AP-2551-generate-all-quote-contract.md |
| **Recommended Test Types** | Functional · Regression · Edge-case |

**Acceptance Criteria:**

1. "**WHEN** the dealer fills all the required fields **THEN** all the contract will be generated and the dealer will be redirected to the quote’s details page." (AC block 4, first sentence, verbatim). Read with Q-004: every product on the quote that had no contract now has one, created by one submit, and the browser lands on `/quote/{id}/details`.

**Out of Scope:**

- What each contract contains (its PDF, invoice, prices) — that is the per-product Stories' behaviour, which AP-2504 says stays "unchanged". A wrong value inside a contract is still an objective fault if it differs from what the dealer entered.
- The success message wording (Q-009, recorded only).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| One submit creates several real contracts at once, including an AutoShield roadside contract and a Chubb insurance contract with outside providers. Whether Dev calls AutoShield's test or production server is still open (AP-2543 Q-001; Q-012 here). | High | AutoShield creation is allowed; log every contract id created; stop execution at once if Dev is found to call AutoShield production. Each case creates its own vehicle, client and quote. |
| Whether a product that already had a contract is shown again or gets a second contract is not stated (Q-005). | Medium | Include one quote where one product already has a contract. Whether an already-contracted product is shown is recorded; a second contract created for a product that already had one is an objective fault (FAIL), logged by id. |
| A 2026-11-15 Dev note showed no submit button on the check-out page (see REQ-002). | Medium | If no submit control exists on a quote with unfinalized products, REQ-004 fails on its own words. |

---

### REQ-005 — After all contracts are generated, the "Checkout" button is not visible

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the quote page to stop offering check-out once nothing is left to generate, so that I do not start it again by mistake |
| **Priority** | Medium — a visible button would not create a wrong contract by itself, but it would mislead the dealer |
| **Source File** | requirements/AP-2551-generate-all-quote-contract.md |
| **Recommended Test Types** | UI · Functional |

**Acceptance Criteria:**

1. "The “Checkout” button will not be visible" (AC block 4, second sentence, verbatim). Which button this is reads two ways (Q-002, Blocking, Open): (a) the "Generate Contract" button of REQ-001, the one that leads to the check-out page; or (b) a control labelled "Checkout", which neither the criteria nor the images show.

**Out of Scope:**

- None stated.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The sentence names a "Checkout" button while the rest of the criteria and the first image name the button "Generate Contract". Under reading (a) the test expects the header "Generate Contract" button to be gone after one-submit generation; under reading (b) it expects no "Checkout" control, which could never fail. The two readings give different results, and the build may not be used to choose. | High | Post Q-002 to the author. Test cases for REQ-005 stay BLOCKED until it is answered; record what the details page shows after generation. |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — "Generate Contract" on the quote details page | ✓ | | ✓ | ✓ | ✓ | | | |
| REQ-002 — button opens the check-out page | ✓ | | | ✓ | ✓ | | | |
| REQ-003 — error messages for empty required fields | ✓ | ✓ | ✓ | | ✓ | | | |
| REQ-004 — all contracts generated in one submit | ✓ | | ✓ | ✓ | | | | |
| REQ-005 — "Checkout" button gone afterwards | ✓ | | | | ✓ | | | |

**Legend:** ✓ = recommended based on requirement content

**Data entities touched:** dealer account (Dev dealer 1380); inventory vehicle (VIN, delivery date, in-service date); client record (owner name, address, email, phones); quote; financing (lender, amount, term); the quote's products — Extended Warranty, Esthetic Protection, GAP, Creditor Insurance, Roadside Protection; the contracts generated for them (warranty `APOP01-…`, Permaplate `PNA-…`, GAP and Chubb insurance contracts, AutoShield contract id); the invoices generated with them; the outside providers AutoShield and Chubb.

---

## Open Questions

Points the requirement leaves unsettled. **Impact** says what each one does to testing:
*Blocking* — an acceptance criterion cannot be judged until it is answered, so its test
cases stay BLOCKED and the story cannot be released; *Judgement* — the main result is
testable, and the test records what the build does on this point instead of guessing;
*Info* — no test result depends on it. Classification test: SKILL.md Step 3b.

| # | Question | Raised against | Impact | Status | Answer (quoted, with source) | Assigned to |
|---|---|---|---|---|---|---|
| Q-001 | AC block 1 says "a quote has at least 1 unfinalized quote". What makes the quote qualify — a product on it without a contract? | REQ-001 | Judgement | Answered | "A product can only be cancelled while it is **not finalized** — that is, while it has no generated contract." (AP-2493 description). With the ticket's own description "generate all the quotes contract", a qualifying quote is one with at least one product that has no generated contract | Nicolas-Eric Tain |
| Q-002 | AC block 4 ends "The “Checkout” button will not be visible". Which button is that — the "Generate Contract" button of AC block 1 (the one that opens the check-out page), or a different control labelled "Checkout"? | REQ-005 | Blocking | Open | — The ticket's own text reads two ways: AC blocks 1–2 and the first image name the button "Generate Contract", while AC block 4 names a "Checkout" button. No Story names a "Checkout" button (searched `Checkout button` → AP-2551 only; AP-2562 and AP-2567 call it "Generate contract" / "Generate Contract"). The two readings give different expected results, so REQ-005 cannot be judged. Not settled by the knowledge lookup or the build | Nicolas-Eric Tain |
| Q-003 | When a quote has no product left without a contract (no products, or every contract made one by one from the product rows), is the header "Generate Contract" button hidden? | REQ-001 | Judgement | Accepted | No Story/Task defines it (searched: `checkout`, `unfinalized`, `generate contract button hidden`, `finalized product`; read AP-2493, AP-2496, AP-2562, AP-2567) — current actual result accepted, recorded at execution. The case after a one-submit generation is REQ-005 (Q-002) | Nicolas-Eric Tain |
| Q-004 | Which products does "all the contract" cover — all five product types, including GAP and Creditor Insurance? | REQ-002, REQ-004 | Judgement | Answered | "**WHEN** the dealer fills all the required fields **THEN** all the contract will be generated" (AP-2551 AC block 4): every product on the quote that has no contract must get one in the one submit. The five product types are listed in "The change affects all quote products: Extended Warranty, Esthetic Protection, GAP, Creditor Insurance, Roadside Protection" (AP-2544 description), which is used only as the source of that list | Nicolas-Eric Tain |
| Q-005 | Is a product that already has a contract shown on the check-out page, and could the one submit give it a second contract? | REQ-004 | Judgement | Accepted | No Story/Task defines it (searched: `checkout`, `finalized product`, `generate all contract`) — current actual result accepted, recorded at execution. Every contract created is logged by id. Whether an already-contracted product is shown is recorded; a second contract created for a product that already had one is an objective fault (FAIL), logged by id | Nicolas-Eric Tain |
| Q-006 | Where are the error messages shown — next to the field, in a summary, on the card? | REQ-003 | Judgement | Answered | "When a dealer submit with an invalid vehicle information in the checkout page Then the error message will be shown in the vehicle card" (AP-2559 AC); "When a dealer submit without a valid client information Then the error message will be shown in the client card" (AP-2560 AC); "Add an error count on each card when form is invalid." (AP-2550 description). Placement is those Stories' criterion; REQ-003 checks that messages are shown | Nicolas-Eric Tain |
| Q-007 | Which fields are required for each product's contract on the check-out page? | REQ-003, REQ-004 | Judgement | Accepted | No Story/Task defines the required list (searched: `checkout`, `error count card`, `generate all contract`; read AP-2544, AP-2550, AP-2559, AP-2560, AP-2562) — current actual result accepted, recorded at execution. The third image is an illustration for Roadside only | Nicolas-Eric Tain |
| Q-008 | When the submit fails because one product's fields are empty, are contracts still generated for the products whose fields were complete? | REQ-003 | Judgement | Answered | "When the system finds an invalid product information required for the contract generation Then the dealer will be redirected to the Products checkout page (Step 3)" and "When no error is found Then dealer sees the summary page and can “Generate Contract”" (AP-2567 AC); "Given the dealer validates all the fields When the dealer clicks on “Generate contract” Then it will create the contracts" (AP-2562 AC). With AP-2551 AC block 4 ("**WHEN** the dealer fills all the required fields **THEN** all the contract will be generated"), contracts are created only once no required field is empty. Expected result: a submit with any required field empty creates no contract for any product of the quote; a contract created by a failed submit is a FAIL (wrong saved data), logged by id | Nicolas-Eric Tain |
| Q-009 | What confirms success on the quote details page — one message per contract, invoices listed, nothing? | REQ-004 | Judgement | Accepted | No Story/Task defines it (searched: `contract generated successfully` → AP-2504, AP-2446, both per-product; AP-2562 says only "Then it will create the contracts and redirects to the quote detail") — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-010 | Which ticket judges the check-out page's layout — the cards, their fields and edit forms shown in the second image? | REQ-002 | Info | Answered | "Update the Vehicle information card in the quote checkout page to clarify the checkout process for the dealer" (AP-2559 description); "Update the Client information card in the quote checkout page …" (AP-2560 description); "Improve the dealer checkout experience by adding a step wizard components …" (AP-2567 description). The layout belongs to those Stories; AP-2551 judges that the page is reached and that it lets the dealer complete and submit the quote's contracts | Nicolas-Eric Tain |
| Q-011 | AP-2567 (created 2026-11-17) sends "Generate Contract" to "the checkout summary page (Step 4)" and redirects to the vehicle, client or product step when information is invalid. How are AC blocks 2 and 3 judged under it? | REQ-002, REQ-003 | Judgement | Answered | "When the dealer clicks on “Generate Contract” on the details page Then the dealer will be redirected to the checkout summary page (Step 4)" and "When the system finds an invalid product information required for the contract generation Then the dealer will be redirected to the Products checkout page (Step 3)" (AP-2567 AC). The summary page is a check-out page, so REQ-002 holds when the dealer lands on any check-out page of the quote; REQ-003 holds when error messages for the missing fields are shown, on submit or on the step page | Nicolas-Eric Tain |
| Q-012 | Testing must not create live contracts at AutoShield. Which AutoShield server does Dev call? | REQ-004 | Info | Open | — Not product knowledge: it is about a safe test environment; the same question is AP-2543 Q-001 (Blocking there because voiding is involved). For AP-2551 the QA batch rule applies: AutoShield creation is allowed, every contract id is logged, and execution stops if Dev is found to call AutoShield production | Ken Nguyen / Minh Lưu |
| Q-013 | After every product of a quote is contracted, /quote/{id}/checkout opened by address still shows the Summary with an enabled “Generate Contract”. Should it be hidden or blocked, and would a click create second contracts? | REQ-004, REQ-005 | Judgement | Open | Raised at R3 2026-11-24 from AP2551_006 step 5 (quote 7009, not clicked); no Story/Task defines it (AP-2567 'When no error is found Then dealer sees the summary page and can “Generate Contract”' has no all-contracted condition). Added 2026-11-24 by R4 round 1 F-2 (draft mode — asked in the s7 story comment draft) | Nicolas-Eric Tain |

---

## Knowledge lookup — 2026-11-19

Jira Story and Task tickets, any status, searched with the adapter's knowledge-lookup query
(`issuetype in (Story, Task) AND text ~ "<words>"`, `--columns key,type,status,summary`).
The acceptance-criteria field was read with `--raw` for every ticket read.

| Q | Queries (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | `unfinalized` (AP-2551) · `finalized product` (AP-2496, AP-2494, AP-2493) | AP-2493, AP-2496 | AP-2493 "not finalized — that is, while it has no generated contract" | Answered |
| Q-002 | `Checkout button` (AP-2551) · `checkout` (AP-2568, AP-2567, AP-2562, AP-2561, AP-2560, AP-2559, AP-2551, AP-2550, AP-1948) | AP-2562, AP-2567, AP-2568, AP-2559, AP-2560, AP-2561 | None — no ticket names a "Checkout" button; the ticket's own text reads two ways, which a lookup cannot settle | Open |
| Q-003 | `generate contract button hidden` (AP-2498, AP-2493, AP-2428) · `finalized product` | AP-2493, AP-2496 | None for the quote-level button (AP-2496 hides its own download action only) | Accepted |
| Q-004 | `generate all contract` (AP-2562, AP-2551, AP-2550, AP-2546, AP-2545, AP-2544, AP-2505, AP-2504, AP-2503, …) | AP-2544 | "The change affects all quote products: …" | Answered |
| Q-005 | `checkout`, `finalized product`, `generate all contract` | AP-2562, AP-2567, AP-2568 | None | Accepted |
| Q-006 | `error count card` (AP-2550, AP-2497) · `checkout` | AP-2550, AP-2559, AP-2560 | AP-2559 / AP-2560 AC, AP-2550 description | Answered |
| Q-007 | `checkout`, `error count card`, `generate all contract` | AP-2544, AP-2550, AP-2559, AP-2560, AP-2562 | None — no required-field list | Accepted |
| Q-008 | `checkout`, `generate all contract` | AP-2562, AP-2567, AP-2568 | AP-2567 AC "When the system finds an invalid product information required for the contract generation Then the dealer will be redirected to the Products checkout page (Step 3)" / "When no error is found Then dealer sees the summary page and can “Generate Contract”"; AP-2562 AC "… When the dealer clicks on “Generate contract” Then it will create the contracts" | Answered |
| Q-009 | `contract generated successfully` (AP-2504, AP-2446) | AP-2562 | None for the one-submit path | Accepted |
| Q-010 | `checkout` | AP-2559, AP-2560, AP-2567 | Their descriptions (quoted above) | Answered |
| Q-011 | `checkout` | AP-2567 | AP-2567 AC (quoted above) | Answered |
| Q-012 | Not run as a lookup — environment set-up is not product knowledge | — | — | Open |

Open bugs that may be met on the path (to link, not re-file, if seen): AP-2532 (a quote
without financing needs a financing company for the warranty contract), AP-2554 (roadside
page financing), AP-2564 (empty warranty start date → HTTP 500), AP-2512 (Permaplate PDF
HTTP 500). They are per-product bugs; whether they reproduce on the check-out page is
decided at Gate C.

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-005 | "The 'Checkout' button" reads two ways (Q-002); REQ-005 cannot be judged until the author answers | High | Open |
| REQ-004 | One submit creates real AutoShield and Chubb contracts; Dev's AutoShield server is unknown (Q-012) — log every id, stop if production | High | Open |
| REQ-003 | A failed submit must create no contract for any product (Q-008, AP-2567 / AP-2562) — a contract created by a failed submit is a FAIL, logged by id | High | Answered |
| REQ-003 | No ticket lists the required fields per product (Q-007) — recorded at execution | Medium | Accepted |
| REQ-002, REQ-004 | Dev note of 2026-11-15: check-out page with only Vehicle and Client cards and no submit button (quote 6709, after its Permaplate contract existed) | Medium | Open |
| REQ-002, REQ-003 | Newer Stories (AP-2562, AP-2567) reshape the same flow; AP-2551 judged on its own words (Q-010, Q-011) | Low | Answered |
| REQ-001 | Garbled precondition "1 unfinalized quote" (Q-001) | Low | Answered |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [ ] Ready to proceed to Test Plan Design — Gate A (R1) by the orchestrator's qa-reviewer; rule A2 would apply (Q-002 Blocking + Open on REQ-005 only)
