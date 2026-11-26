# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote checkout page `/quote/{id}/checkout`: the Vehicle card's errors, its edit modal, the save-and-re-validate cycle, and hiding the financing card on a quote without GAP / Creditor insurance (Jira AP-2559)
**Date:** 2026-11-19
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2559-quote-checkout-update-vehicle-card-ux.md` (description; Acceptance Criteria field `customfield_10150` with 5 embedded images, all viewed; 0 comments; change history); Stories AP-2551, AP-2560, AP-2561, AP-2562, AP-2567, AP-2568, AP-2544, AP-2546, AP-2504, AP-2477 read from Jira on 2026-11-19 for the knowledge lookup
**Total requirements found:** 6

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2559 changes the **Vehicle card of the quote checkout page**. The *quote checkout page*
(`/quote/{id}/checkout`, heading "Checkout quote #{id}") is the single page, introduced by
AP-2551, from which a dealer generates all of a quote's contracts in one submit. It is not
the per-product "Generate Contract" pages, which AP-2544, AP-2545 and AP-2546 call the
"check out" page and which are judged under those tickets (Q-001). A *card* is one boxed
section of that page: Vehicle, Client, one card per product, and a financing card.

The ticket has a real acceptance-criteria field: five Given / When / Then statements about
the Vehicle card, plus one "Additional fix" about the financing card. Each one became a
requirement:

- **REQ-001** — when the quote is missing a vehicle value, its error is shown in the Vehicle
  card of the checkout page.
- **REQ-002** — when the dealer submits the checkout with invalid vehicle information, the
  error is shown in the Vehicle card.
- **REQ-003** — vehicle errors are shown only in the Vehicle card, nowhere else on the page.
- **REQ-004** — when vehicle errors are shown and the dealer edits the vehicle, a modal (a
  pop-up window over the page) opens with a limited set of fields.
- **REQ-005** — when the dealer saves the vehicle, the page flashes a success message,
  re-validates the checkout form and shows the remaining error messages.
- **REQ-006** — on a quote without GAP or Creditor insurance, the "Financing information"
  card is not shown.

**One question blocks testing of REQ-001 to REQ-005** (rule A2 applies at Gate A: the
question is posted on AP-2559 and testing continues). **Q-015** — the later Story **AP-2567**
("Quote checkout : Add a step wizard", created 2026-11-16, deployed to staging 2026-11-17, in
QC) says that an invalid vehicle sends the dealer to a separate "Vehicle checkout page
(Step 1)". AP-2559 says the error is shown in the Vehicle card and the edit opens a modal.
Both Stories are in QC and describe the same page. Neither the ticket nor the batch decision
D-3 says which one governs. Until the author answers, the test cases of REQ-001 to REQ-005
are BLOCKED. **REQ-006** (the financing card) does not depend on Q-015 and is tested now.

The other Blocking question, which page is in scope, is answered by the ticket's own title
and description (Q-001). Four Judgement questions stay **Open** because the ticket's own
text reads two ways: when the AC 1 error must appear (Q-002), the name of the vehicle card
(Q-006), which fields the "limited" modal holds (Q-008), and which card is the "Financing
information" card (Q-012). For each one the judged result holds under both readings, and the
rest is recorded.

Two things the product owner should know. First, until Q-015 is answered, nobody can say
whether AP-2559's Vehicle card behaviour is still wanted. If AP-2567 has replaced it,
AP-2559's text no longer describes the page and cannot pass as written. Second, the Dev notes of 2026-11-15 show the checkout page
with only Vehicle and Client cards, an inline edit form instead of a modal, and no generate
button — older than both AP-2559's and AP-2567's deployments, so they tell nothing about the
current build, but they show the page has changed several times. If these points are not
settled, the team could release a page whose expected behaviour two tickets describe
differently.

---

## Requirements Detail

### REQ-001 — A missing vehicle value is reported in the Vehicle card of the checkout page

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred from the description ("to clarify the checkout process for the dealer"): as a dealer checking out a quote, I want a missing vehicle value reported in the Vehicle card so that I know what to complete before generating the contracts. |
| **Priority** | High — the VIN (vehicle identification number) ties every contract to the insured vehicle; a dealer who cannot see that it is missing cannot complete the checkout. |
| **Source File** | `requirements/AP-2559-quote-checkout-update-vehicle-card-ux.md` |
| **Recommended Test Types** | Functional · Negative · UI |

**Acceptance Criteria:**

1. "**Given** a dealer generates contract of a quote **When** the current quote is missing a value from the Vehicle Information **Then** the error message is shown in the the Vehicle card in the checkout page" (AC 1). Read for this requirement: for a quote whose vehicle has no VIN (the value Q-003 answers), the checkout page `/quote/{id}/checkout` shows an error for the VIN inside the Vehicle card. Under both readings of Q-002 the error must be in the Vehicle card no later than after the first "Generate Contract" submit on the checkout page; whether it is already there when the page first opens is recorded (Q-002).

**Out of Scope:**

- The per-product Generate Contract pages (AP-2544 / AP-2545 / AP-2546 / AP-2550) — not judged here.
- Other missing vehicle values than the VIN — recorded only (Q-003).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| "Given a dealer generates contract of a quote" reads two ways: the error appears when the page opens, or after the dealer presses "Generate Contract" on it (Q-002). | Medium | Judge "in the Vehicle card by the first submit" (true under both readings); record whether it shows on arrival. |
| Which vehicle values count as "missing" is not listed; only the VIN is shown (AC image) and named by AP-2562 (Q-003). | Medium | Use an empty VIN; record what other empty vehicle values do. |
| A quote whose vehicle has no VIN must be created for each case; VIN changes are saved to the vehicle, so shared vehicles (915, 1370–1374, the AP-2544 VINs) must never be used. | High | Each case creates its own vehicle and quote. |

---

### REQ-002 — Submitting invalid vehicle information shows the error in the Vehicle card

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want a refused checkout to tell me in the Vehicle card what is wrong with the vehicle so that I can fix it without searching the page. |
| **Priority** | High — without it a refused submit gives the dealer no place to look, and no contract can be generated. |
| **Source File** | `requirements/AP-2559-quote-checkout-update-vehicle-card-ux.md` |
| **Recommended Test Types** | Functional · Negative · UI |

**Acceptance Criteria:**

1. "**When** a dealer submit with an invalid vehicle information in the checkout page **Then** the error message will be shown in the vehicle card" (AC 2). Read for this requirement: pressing "Generate Contract" on `/quote/{id}/checkout` while the VIN is empty returns the page with an error message for the VIN inside the Vehicle card. The error's wording is recorded (Q-005); whether contracts were created anyway is recorded (an objective fault such as an error page or HTTP 5xx still fails).

**Out of Scope:**

- Invalid values other than an empty VIN (a malformed VIN, a zero price) — recorded only (Q-004).
- Contract creation for a valid quote (AP-2551 scope).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| "Invalid vehicle information" is not defined beyond the empty VIN in the image (Q-004). | Medium | Judge the empty VIN; record a malformed VIN. |
| The submit also validates the client and product cards, so other errors appear at the same time. | Low | Check only that the VIN error sits in the Vehicle card; the other cards' errors belong to AP-2560 and the product tickets. |

---

### REQ-003 — Vehicle errors are shown only in the Vehicle card

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want each vehicle error shown once, in the Vehicle card, so that the product cards list only their own problems. |
| **Priority** | Medium — a repeated error confuses the dealer but does not stop the checkout. |
| **Source File** | `requirements/AP-2559-quote-checkout-update-vehicle-card-ux.md` |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. "**When** the vehicle errors are shown **Then** these errors only shown in the "Vehicle Information" card" (AC 3). Read for this requirement: while the VIN error is shown, its text (e.g. "VIN: This value should not be blank.") appears inside the vehicle card and nowhere else on the page — not in a product card (the AC image shows the "Extended warranty" error box without it), not in the Client card and not in a page-level alert. The card is the vehicle card whatever its heading reads (Q-006).

**Out of Scope:**

- Client errors shown inside product cards (the AC 3 image shows eight client-field errors in the "Extended warranty" card) — AP-2560's concern ("these errors only shown in the "Client" card"); recorded only (Q-014).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The AC names a "Vehicle Information" card while its own images show a card headed "Vehicle" (Q-006). | Low | Judge the vehicle card under both names; record the heading word for word. |
| "Only" covers the whole page, including product cards that list errors of several sections. | Low | Search the page text for the VIN error message and count where it appears. |

---

### REQ-004 — Editing the vehicle opens a modal with a limited set of fields

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want to fix the vehicle from the checkout page in a small form so that I correct only what the contract needs without leaving the checkout. |
| **Priority** | Medium — it is the way to clear the REQ-001 / REQ-002 errors without leaving the page. |
| **Source File** | `requirements/AP-2559-quote-checkout-update-vehicle-card-ux.md` |
| **Recommended Test Types** | Functional · UI |

**Acceptance Criteria:**

1. "**Given** the vehicle errors are shown **When** the dealer edit the vehicle **Then** the modal shows a limited fields." (AC 4). Read for this requirement: with the VIN error shown, the Vehicle card's "Edit" control opens a modal over the checkout page (the dealer stays on `/quote/{id}/checkout`), and the modal holds fewer fields than the full vehicle form (`/vehicle/{vehicleId}/edit`) and includes the VIN. The exact field list is compared with the AC image — "VIN*", "Price*", "Delivery date" and a "Save" button — and recorded (Q-008).

**Out of Scope:**

- The full vehicle form `/vehicle/{vehicleId}/edit` itself.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| "A limited fields" reads two ways: exactly the three fields of the image, or any reduced set (Q-008). | Medium | Judge "fewer fields than the full form, VIN included"; record the list against the image. |
| On Dev (2026-11-15) "Edit" revealed an inline form (VIN, delivery date) rather than a modal; AP-2561 (In Progress) moves the client form into its card, and the later Story AP-2567 sends the dealer to a separate vehicle step page instead (Q-015, Blocking). | High | REQ-004 cases are BLOCKED by Q-015 until the author says which Story governs the vehicle part of the checkout. s4 may record the layout it sees as an observation only. |
| A Price field in the modal can change the quote's vehicle price, the area of known bug AP-2556 (inventory price vs quote price). | Low | Do not change the price in REQ-004 cases; link AP-2556 if a price shows wrong. |

---

### REQ-005 — Saving the vehicle flashes success, re-validates the checkout and shows the remaining errors

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer, I want the checkout to tell me the vehicle was saved and what is still missing so that I know my next step without re-submitting. |
| **Priority** | High — it confirms the VIN fix was saved; a lost or changed VIN would go onto every contract of the quote. |
| **Source File** | `requirements/AP-2559-quote-checkout-update-vehicle-card-ux.md` |
| **Recommended Test Types** | Functional · Regression · UI |

**Acceptance Criteria:**

1. "**Given** the dealer submit the vehicle information **When** it saves the data **Then** it flashes a success message, re-validates the checkout form and show error messages." (AC 5). Read for this requirement: after the dealer fills the VIN in the edit modal and saves, the checkout page (a) shows a success flash message (wording recorded, Q-011; the AC image shows "Vehicle saved"), (b) shows the saved VIN in the Vehicle card with no VIN error left there, and (c) without another submit, still shows the errors of every other section that is still invalid (for example the Client and product cards). The saved VIN must equal what was typed (a lost or altered value fails).

**Out of Scope:**

- Where else the saved VIN appears (vehicle record, other quotes on the same vehicle) — recorded only (Q-010).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| "Re-validates the checkout form" is not defined further; the AC image shows the Vehicle card cleared and the product card still listing 8 errors. | Low | Judge (b) and (c) as above; record the badge counts. |
| Saving the VIN writes to the vehicle record, which other quotes may share (Q-010). | High | Each case creates its own vehicle; never use vehicle 915, 1370–1374 or the AP-2544 VINs. |
| The success wording is not stated (Q-011). | Low | Record it; any success flash passes. |

---

### REQ-006 — The financing card is hidden on a quote without GAP or Creditor insurance

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Inferred: as a dealer checking out a quote that has no GAP or Creditor insurance, I do not want a financing card that no contract of this quote needs, so that the checkout shows only what I must review. |
| **Priority** | Medium — an extra card adds confusion but does not stop the checkout. |
| **Source File** | `requirements/AP-2559-quote-checkout-update-vehicle-card-ux.md` |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. "**Given** the dealer is checking-out a quote without a GAP/Creditor insurance **When** the checkout page is shown **Then** the “Financing information” card is not visible." (Additional fixes). Read for this requirement: on `/quote/{id}/checkout` of a quote that has neither a GAP nor a Creditor insurance product — including a quote that has a financing — no card headed "Financing information" is shown. This is the judged result, and it holds under both readings of Q-012. A visible card headed "Financing" is record-only under Q-012: its heading and contents are recorded and reported in the s7 comment, and it is never a FAIL on its own. The financing company select inside a product card (for example "Financing company" in the Extended warranty card) is not that card and is not judged here.

**Out of Scope:**

- Whether the card is shown on a quote that has GAP or Creditor insurance — not stated; recorded only (Q-013).
- The Extended Warranty's own "Financing company" requirement — known bug AP-2532 (no-financing warranty needs a financing company, High); not judged here.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The AC names a "Financing information" card; the AC image of the checkout page shows a card headed "Financing" (Q-012). | Medium | Judge only that no card headed "Financing information" is shown. Record a visible card headed "Financing" with its heading and contents, and report it in the s7 comment. It is never a FAIL on its own. |
| The positive case (GAP or Creditor present) is not stated, so a page that never shows the card would pass REQ-006 (Q-013). | Medium | Record the GAP / Creditor case; report a missing card as an observation, not a failure. |
| The case needs a quote with a financing but no GAP / Creditor product, otherwise no card would appear anyway. | Medium | Each case creates a quote with a financing and an Extended Warranty only. |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Missing vehicle value reported in the Vehicle card | ✓ | ✓ | | | ✓ | | | |
| REQ-002 — Invalid vehicle submit shows error in the Vehicle card | ✓ | ✓ | ✓ | | ✓ | | | |
| REQ-003 — Vehicle errors only in the Vehicle card | ✓ | | | ✓ | ✓ | | | |
| REQ-004 — Edit modal with limited fields | ✓ | | | | ✓ | | | |
| REQ-005 — Save flashes success, re-validates, shows remaining errors | ✓ | | ✓ | ✓ | ✓ | | | |
| REQ-006 — Financing card hidden without GAP / Creditor | ✓ | | ✓ | ✓ | ✓ | | | |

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
| Q-001 | Which screen does AP-2559 change — the quote checkout page `/quote/{id}/checkout`, the per-product Generate Contract pages, or both? | REQ-001–REQ-006 | Blocking | Answered | The quote checkout page, from AP-2559's own text: summary "Quote checkout: Update vehicle card UX" and description "Update the Vehicle information card in the quote checkout page to clarify the checkout process for the dealer". AC 2 adds "in the checkout page". The creation order agrees: AP-2544/2545/2546 (created 2026-11-04) called the per-product pages "the “check out” page"; AP-2551 (created 2026-11-06 13:08) introduced the quote-level page ("THEN the dealer will be redirected to the checkout page"); AP-2559 was created on 2026-11-09 and its summary was given the "Quote checkout:" prefix on 2026-11-10, the prefix shared by AP-2560, AP-2561, AP-2562, AP-2567 and AP-2568. One reading only. Decided from the tickets' text and history, not from the build; the per-product pages are judged by AP-2544/2545/2546 | Nicolas-Eric Tain |
| Q-002 | AC 1 "Given a dealer generates contract of a quote … Then the error message is shown in the the Vehicle card": must the error be shown as soon as the checkout page opens, or after the dealer presses "Generate Contract" on it? | REQ-001 | Judgement | Open | Not product knowledge — AP-2559's own text reads two ways ("generates contract" is either the details page's "Generate Contract" link that opens the checkout, or the submit on the checkout; AC 2 covers the submit separately). Judged under both readings: the VIN error is in the Vehicle card no later than after the first submit; whether it is there on arrival is recorded | Nicolas-Eric Tain |
| Q-003 | Which vehicle values count as "missing a value from the Vehicle Information" — the VIN only, or also price, delivery date, mileage, designation? | REQ-001 | Judgement | Answered (VIN) / Accepted (other values) | VIN: "Given a dealer checks out a quote without a VIN and a client When the dealer clicks on “Generate contract” Then the checkout page shows the dealer what needs to be completed" (AP-2562 AC), and the AC 1 image shows "VIN: This value should not be blank." Other values: no Story/Task defines them for the quote checkout (searched: `checkout vehicle`; `VIN required`; `vehicle card` — read AP-2562, AP-2567, AP-2551) — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-004 | What makes vehicle information "invalid" beyond an empty VIN — a malformed VIN (not 17 characters), an empty price? | REQ-002 | Judgement | Accepted | No Story/Task defines it for the quote checkout (searched: `invalid VIN`; `VIN required` — read AP-2550, AP-2544, AP-2477; AP-2550 / AP-2544 cover the per-product pages only). Current actual result accepted; recorded at execution. An error page, HTTP 5xx or a VIN saved different from what was typed still fails | Nicolas-Eric Tain |
| Q-005 | What does the vehicle error say, and must the Vehicle card show an error count (the AC images show a red "1" badge, which the AC text does not mention)? | REQ-001, REQ-002 | Judgement | Accepted | No Story/Task defines it for the quote checkout (searched: `error count` — AP-2550, AP-2499, AP-2497, AP-2493, none about `/quote/{id}/checkout`; `vehicle card`). Current actual result accepted; recorded at execution. The AC images show "VIN: This value should not be blank." and a badge "1" | Nicolas-Eric Tain |
| Q-006 | Is the card "Vehicle Information" (AC 3, in quotation marks; description "Vehicle information card") or "Vehicle" (the heading in all three AC images)? | REQ-003 | Judgement | Open | Not product knowledge — AP-2559's own text and its own images disagree. Judged under both readings: the vehicle errors are inside the vehicle card, whatever its heading. The heading is recorded word for word and is never failed on its own | Nicolas-Eric Tain |
| Q-007 | Does "these errors only shown in the “Vehicle Information” card" also forbid a page-level alert or summary that lists every error? | REQ-003 | Judgement | Answered | AP-2559's own word "only" (AC 3) settles it: the vehicle error text must not appear anywhere on the page outside the vehicle card | Nicolas-Eric Tain |
| Q-008 | Which fields does "the modal shows a limited fields" mean — exactly the three in the AC image ("VIN*", "Price*", "Delivery date"), or any set smaller than the full vehicle form? | REQ-004 | Judgement | Open | Not product knowledge — the AC sentence and its image read two ways (the image may define the list or only illustrate it); searched `limited fields` (AP-2560 — the client modal; AP-2477, AP-2497, AP-2498 — other vehicle forms, not the checkout). Judged under both readings: a modal opens, holds fewer fields than `/vehicle/{vehicleId}/edit`, and includes the VIN. The list is recorded against the image; a difference is reported, not failed | Nicolas-Eric Tain |
| Q-009 | Does the edit open a modal, or may it be an inline form inside the card? | REQ-004 | Judgement | Answered | AP-2559's own text: "the modal shows a limited fields" (AC 4), and its image shows a modal "Edit vehicle". A modal is judged. AP-2562 (created 2026-11-12, later than AP-2559, in QC) says of the vehicle "a flash message confirms the update and the form will be hidden." That sentence does not name a modal. It fits a modal that closes on save, so it does not contradict AC 4. (AP-2561, In Progress, moves only the client form into its card. AP-2567's step pages are Q-015, Blocking, which can still make REQ-004 cases BLOCKED) | Nicolas-Eric Tain |
| Q-010 | When the VIN is saved from the checkout modal, is it saved on the vehicle record (shared by every quote of that vehicle) or only on this quote? | REQ-005 | Judgement | Accepted | No Story/Task defines it for the quote checkout (searched: `Vehicle saved`; `checkout vehicle` — read AP-2562 "Given the dealer adds a VIN the vehicle When the dealer saves the vehicle Then a flash message confirms the update and the form will be hidden.", which names the vehicle but not the record; AP-2544 covers the per-product pages). Current actual result accepted; recorded at execution. Test data: each case creates its own vehicle | Nicolas-Eric Tain |
| Q-011 | What does the success flash say? | REQ-005 | Judgement | Accepted | No Story/Task defines the wording (searched: `Vehicle saved` — read AP-2562, AP-2567). Current actual result accepted; recorded at execution. The AC 5 image shows "Vehicle saved" | Nicolas-Eric Tain |
| Q-012 | Which card is the “Financing information” card on the checkout page — a card with exactly that heading, or the checkout's financing card headed "Financing" (AC 5 image)? | REQ-006 | Judgement | Open | Not product knowledge — AP-2559's own AC and its own image name it differently ("Financing information" is also the per-product pages' section name, AP-2546). Judged only on what holds under both readings: no card headed "Financing information" is shown on the checkout of a quote without GAP / Creditor insurance. A visible card headed "Financing" is record-only: it is recorded with its heading and contents, reported in the s7 comment, and never a FAIL on its own | Nicolas-Eric Tain |
| Q-013 | Must the financing card be shown on the checkout of a quote that has GAP or Creditor insurance? | REQ-006 | Judgement | Accepted | No Story/Task defines it for the quote checkout (searched: `Financing information`; `financing card`; `GAP Creditor financing` — read AP-2546, AP-2504, which define the per-product GAP / Creditor pages only). Current actual result accepted; recorded at execution | Nicolas-Eric Tain |
| Q-014 | The AC 3 image shows eight client-field errors inside the "Extended warranty" card. Are client errors in a product card part of AP-2559? | REQ-003 | Info | Answered | No — they are client errors, owned by the clone AP-2560: "When the client errors are shown Then these errors only shown in the "Client" card" (AP-2560 AC). Recorded only under AP-2559 | Nicolas-Eric Tain |
| Q-015 | AP-2567 ("Quote checkout : Add a step wizard", created 2026-11-16, deployed to staging 2026-11-17, in QC) sends the dealer from the checkout summary to a separate "Vehicle checkout page (Step 1)" when the vehicle is invalid. Has it replaced AP-2559's Vehicle card, error box and edit modal, or do both apply? | REQ-001–REQ-005 | Blocking | Open | Blocking because AP-2559 and the later Story AP-2567 contradict each other on the same page. Both are in QC. AP-2559 says "the error message is shown in the the Vehicle card in the checkout page", "the modal shows a limited fields" and "flashes a success message, re-validates the checkout form and show error messages". AP-2567 says "When the system finds an invalid vehicle information required for the contract generation Then the dealer will be redirected to the Vehicle checkout page (Step 1)", and Step 1 saves and redirects to the summary page. Neither the capture nor batch decision D-3 settles it: D-3 names both Stories as tested directly and ranks neither above the other. The main expected result of AC 1–AC 5 depends on the answer. The REQ-001 to REQ-005 cases are BLOCKED by Q-015 until the author says which Story governs the vehicle part of the checkout. s4 may record the layout it sees as an observation only. The build is never used to choose a Story. REQ-006 is not affected | Nicolas-Eric Tain |
| Q-016 | The ticket has no comments and one merged pull request. Were decisions taken outside Jira that change the six criteria? | all | Info | Open | Not product knowledge — content outside Jira. Testing follows the acceptance criteria as written | Nicolas-Eric Tain |

**Later Stories and other tickets used as answers.** AP-2551, AP-2560, AP-2562 and AP-2567 are
in QC (delivered, not yet verified) on 2026-11-19; AP-2561 is In Progress and AP-2568 is
Selected for Development. Comments by Ken Nguyen (in `not_developers`) are context, never
answers; AP-2559 has none.

---

## Knowledge lookup — 2026-11-19

Jira Story and Task tickets, any status, searched with the adapter's knowledge-lookup query
(`issuetype in (Story, Task) AND text ~ "<words>"`, `--columns key,type,status,summary`).

| Q | Queries (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | `quote checkout` (AP-2568, AP-2567, AP-2562, AP-2561, AP-2560, AP-2559, AP-2551, AP-1948) · `checkout vehicle` (AP-2567, AP-2562, AP-2559, AP-1948) | AP-2551, AP-2560, AP-2561, AP-2562, AP-2567, AP-2568, AP-2546 | AP-2559's own summary and description (answer); AP-2551 owns `/quote/{id}/checkout`; creation order 2026-11-04 → 11-06 → 11-09 | Answered |
| Q-002 | Not run — the ticket's own text reads two ways | — | — | Open |
| Q-003 | `checkout vehicle` (as above) · `VIN required` (AP-2550, AP-2544, AP-2505, AP-2503, AP-2498, AP-2491, AP-2477, AP-2443, AP-2428, AP-2225, AP-1969, AP-211) · `vehicle card` (AP-2559, AP-2544, AP-2506, AP-2505, AP-2504, AP-2503, AP-2497, AP-2377, AP-2238, AP-1948) | AP-2562, AP-2567, AP-2551 | AP-2562 AC "a quote without a VIN … the checkout page shows the dealer what needs to be completed" | Answered (VIN); other values Accepted |
| Q-004 | `invalid VIN` (AP-2550, AP-2498, AP-2225) · `VIN required` (as above) | AP-2550, AP-2544, AP-2477 | None for the quote checkout | Accepted |
| Q-005 | `error count` (AP-2550, AP-2499, AP-2497, AP-2493) · `vehicle card` (as above) | AP-2550, AP-2499 | None for the quote checkout | Accepted |
| Q-006 | Not run — the ticket's own text and images disagree | — | — | Open |
| Q-007 | Not needed — the ticket's own word "only" | — | AP-2559 AC 3 | Answered |
| Q-008 | `limited fields` (AP-2560, AP-2559, AP-2498, AP-2497, AP-2494, AP-2471, AP-2377, AP-2100, AP-1960, AP-1430, AP-1344, AP-1099, AP-42) · `edit vehicle modal` (AP-2559, AP-2536, AP-2505, AP-2498, AP-2497, AP-2493, AP-2474, AP-2427, AP-2426, AP-2405) | AP-2560, AP-2477 | None defines the checkout vehicle modal's fields | Open (two-way reading) |
| Q-009 | Not needed — the ticket's own word "modal" | AP-2561 | AP-2559 AC 4 | Answered |
| Q-010 | `Vehicle saved` (AP-2567, AP-2562, AP-2559, AP-2544, AP-2537, AP-2536, AP-2533, AP-2505, AP-2503, AP-2502, AP-2498, AP-2497, AP-2494, AP-2477, AP-2474) · `checkout vehicle` | AP-2562, AP-2567 | None states where the checkout saves the VIN | Accepted |
| Q-011 | `Vehicle saved` (as above) | AP-2562, AP-2567 | None states the wording | Accepted |
| Q-012 | Not run — the ticket's own text and image disagree; `Financing information` read for context | AP-2546 | — | Open |
| Q-013 | `Financing information` (AP-2559, AP-2546, AP-2536, AP-2506, AP-2505, AP-2504, AP-2503, AP-2437, AP-2405, AP-2379, AP-2376, AP-2366, AP-2101, AP-22) · `financing card` (AP-2559, AP-2506, AP-2505, AP-2504, AP-2503, AP-1948) · `GAP Creditor financing` (AP-2559, AP-2546, AP-2536, AP-2504, AP-2503, AP-2499, AP-2493) | AP-2546, AP-2504 | None for the quote checkout | Accepted |
| Q-014 | `re-validates` (AP-2560, AP-2559, AP-2505, AP-2499, AP-2498, AP-2497, AP-2477, AP-2471, AP-2446, AP-2374) | AP-2560 | AP-2560 AC "these errors only shown in the "Client" card" | Answered (Info) |
| Q-015 | `quote checkout` (as above) | AP-2567, AP-2562, AP-2568; AP-2567 status history (Deploy to staging 2026-11-17 16:01, QC 2026-11-18 21:06 -0500) | The two Stories contradict | Open (Blocking) |
| Q-016 | Not run — content outside Jira | — | — | Open (Info) |

**Dev observations (not oracles).** `domain` → `quote-creation.md` (Dev, 2026-11-15, AP-2501
s4): `/quote/{id}/checkout` showed H1 "Checkout quote #{id}", a "Back" link, and only two
cards, "Vehicle" (its "Edit" revealed an inline form with `checkout_vehicle[vehicleVIN]`,
`checkout_vehicle[vehicleDeliveredAt]` and Save) and "Client"; no product card, no financing
card and no generate button, on a quote whose only product already had a contract. That
predates the AP-2559 build reaching QC and the AP-2567 deployment; it decides nothing here.

**Known bugs to link at Gate C, not re-file:** AP-2556 (inventory price shown instead of the
quote price, High) — relevant if the modal's Price field shows a wrong price; AP-2538 (raw
codes in the GAP / Creditor financing card, Medium) — relevant to the financing card of
REQ-006's recorded GAP / Creditor case; AP-2532 (no-financing warranty needs a financing
company, High) — the Extended warranty card's own "Financing company" error, not judged here.

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-001–REQ-005 | A later Story (AP-2567, step wizard, in QC) contradicts AP-2559 on the same page: redirect to a Vehicle step page vs error in the Vehicle card and an edit modal (Q-015) | High | Open — Blocking; REQ-001 to REQ-005 cases BLOCKED until the author answers; REQ-006 unaffected |
| REQ-001 | When the AC 1 error must appear — on arrival or after submit — reads two ways (Q-002) | Medium | Open — judged under both readings |
| REQ-001, REQ-002 | Only the empty VIN is defined as missing / invalid (Q-003, Q-004) | Medium | Answered (VIN) / Accepted |
| REQ-003 | Card heading "Vehicle Information" vs "Vehicle" (Q-006) | Low | Open — judged under both readings |
| REQ-004 | "Limited fields" not listed in text, only in an image (Q-008) | Medium | Open — judged under both readings |
| REQ-005 | Saving the VIN changes the vehicle record; shared vehicles must not be used (Q-010) | High | Accepted — each case creates its own vehicle |
| REQ-006 | Card name "Financing information" vs "Financing" (Q-012): only the absence of a "Financing information" card is judged, a "Financing" card is record-only; the GAP / Creditor case is not stated (Q-013) | Medium | Open / Accepted |
| All | Dev 2026-11-15 observations predate this build; the page has changed several times | Medium | Open — confirm at execution |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion (the six Given / When / Then statements of the AC field, word for word)
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [x] Ready to proceed to Test Plan Design — Gate A rule A2 by reviewer (R1 round 2, 2026-11-19); Q-015 posted on AP-2559 (comment 19597, 2026-11-19T05:33:55Z)
