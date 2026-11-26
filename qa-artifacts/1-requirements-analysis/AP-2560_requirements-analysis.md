# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote "check out" page `/quote/{id}/checkout` → the **Client** card (Jira AP-2560)
**Date:** 2026-11-19
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2560-quote-checkout-update-client-card-ux.md` (description, Acceptance Criteria field `customfield_10150`, 0 comments, 5 attachments viewed); Stories AP-2559, AP-2561, AP-2562, AP-2567, AP-2551, AP-2550, AP-2568 read from Jira on 2026-11-19 for the knowledge lookup (AP-2562 and AP-2567 images viewed)
**Total requirements found:** 4

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2560 changes how the **Client card** of the quote "check out" page behaves. The check-out
page is the quote-level page `/quote/{id}/checkout` that the quote's header button
"Generate Contract" opens; there the dealer reviews the vehicle, the client and the products
before the contracts are generated. When the quote's client is missing information, the
dealer must see what is wrong **inside the Client card**, fix it through a short client
form, and see the page checked again after saving.

Four requirements were extracted, one or two per acceptance-criteria block. REQ-001: when a
quote's client information is missing or invalid, generating the contract shows the error
messages in the Client card. REQ-002: those client errors appear only in the Client card.
REQ-003: editing the client from the card shows a form with a limited set of fields.
REQ-004: saving the client shows a success message, checks the check-out again and shows any
errors that remain.

AP-2560 is a clone of AP-2559 (the vehicle card). The clone was checked: no sentence and no
image still names the vehicle card, so there is no copied self-contradiction.

The main risk is that **a sibling Story describes the same page differently**. AP-2567
(created 2026-11-16, also in QC) turns the check-out into a four-step wizard with a separate
**Client** step page, and AP-2562 (in QC) shows the client form inside the card. Batch
decision D-3 names AP-2560 and AP-2567 side by side as QC Stories each tested directly and
gives neither priority over the other, so where they disagree the conflict is two-way and is
not settled here. It matters for one main result only: AC block 4 says "the modal shows a
limited fields", while AP-2567 opens the client form on "the checkout client page". That
container check (REQ-003 criterion 2) is **BLOCKED by Q-001** until the author answers.
The other contested points — which button starts contract generation (Q-003), where the
dealer is taken after saving (Q-010) and the error count (Q-005) — are judged only on what
holds under both readings and otherwise recorded. What AP-2560 decides under both readings
is that client errors are shown in, and only in, the Client card, that the client form is a
reduced one, and that a successful save is confirmed and the remaining errors are shown.
AP-2567's step indicator and redirects are never asserted as AP-2560 results.

Thirteen open questions were raised. **One is Blocking** (Q-001, REQ-003's container only),
ten are Judgement and two Info. One is Answered (Q-009, the clone check), six are Accepted
(no Story defines the point, so the build's actual result is recorded as the expected
result), and six stay Open: Q-001 (two-way conflict with AP-2567), Q-003, Q-005 and Q-010
(two readings, judged on what holds under both) and Q-002 and Q-004 (what the images show).
Overall testability is **MEDIUM**: every main result except the form's container can be
written from the ticket's own words, but the exact field list, the error layout and the
button label rest on images.

A Dev observation (not an oracle) from 2026-11-15 recorded `/quote/{id}/checkout` with only
the Vehicle and Client cards and no Generate Contract button (`domain`,
quote-creation.md lines 489–494). If the build is still like that, the cases that press
"Generate contract" on the check-out page are affected at execution.

---

## Requirements Detail

### REQ-001 — Client errors are shown in the Client card when the contract is generated

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the missing or invalid client information to be pointed out inside the Client card of the check-out page so that I know exactly what to complete before the contracts can be generated. (Inferred from the description "Update the Client information card in the quote checkout page to clarify the checkout process for the dealer"; the ticket has no user story.) |
| **Priority** | High — without it the dealer cannot tell why the contract is refused, so the sale is stuck at the last step. |
| **Source File** | AP-2560-quote-checkout-update-client-card-ux.md (AC blocks 1 and 2) |
| **Recommended Test Types** | Functional · Negative · Edge-case · UI |

**Acceptance Criteria:**

1. Given a dealer generates contract of a quote, when the current quote is missing a value from the Client Information, then the error message is shown in the Client card in the checkout page (AC block 1).
2. Given a dealer presses "Generate contract" on the quote's checkout page, when the dealer submits without a valid client information, then the error message is shown in the client card (AC block 2). Judged on what holds under both readings (Q-003): once the dealer starts contract generation with invalid client information — from whichever Generate Contract the build offers, on the quote details page or on the check-out — the client errors appear in the Client card.
3. Which button starts contract generation (details page or check-out), and whether the check-out offers Generate Contract while client errors remain, is **recorded, not judged** (Q-003 Open: AC block 2 against AP-2567). A Generate Contract missing on **both** the details page and the check-out is a FAIL, because then no route under either reading reaches the errors.
4. An error count on the Client card is **record-only** (Q-005 Open: AP-2560's images show a badge, AP-2567's Step 2 image shows none). One objective check: when a count is shown, it equals the number of client error messages listed; a mismatch is recorded with both numbers.

**Out of Scope:**

- The Vehicle card (AP-2559) and the product cards (AP-2546, AP-2550, AP-2551).
- The per-product Generate Contract pages and their "Owner information" card (AP-2544, AP-2545, AP-2546).
- Generating the contracts themselves (AP-2551, AP-2562).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The required client fields are not listed in the ticket; the first image shows nine ("First name" … "Work phone") (Q-007). | Medium | Record the fields that raise an error and compare them with the nine in the image and the nine required on the client form (`domain`, quote-creation.md lines 257–267). |
| Only "missing a value" and "without a valid client information" are stated; format validation (email, postal code, phone) is not (Q-008). | Medium | Test one invalid format per field family; record what the build does. |
| A quote whose client misses only **one** value may be impossible to create through the UI, because the client form refuses blanks. A quote with **no** client can be made from the vehicle-first form (`domain`, quote-creation.md lines 615–616, Dev). | Medium | Use a quote with no client for the main case; if a single missing value cannot be produced, mark that case BLOCKED "test data not on Dev", never FAIL. |
| Error layout differs between the images: a red list at the top of the card (AP-2560) versus a message under each field (AP-2562, AP-2567) (Q-004). | Low | Judge only that the messages are inside the Client card; record the layout. |
| The Dev build seen on 2026-11-15 had no Generate Contract button on `/quote/{id}/checkout` (Dev note, not an oracle). | Medium | At execution, record which Generate Contract starts validation (details page or check-out) and whether the check-out shows one; this is record-only (Q-003). Only a Generate Contract missing on both the details page and the check-out is a FAIL. |

---

### REQ-002 — Client errors appear only in the Client card

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the client's errors kept in the Client card so that the other cards show only their own problems and the page stays easy to read. |
| **Priority** | Medium — a misplaced error confuses the dealer but does not stop the sale. |
| **Source File** | AP-2560-quote-checkout-update-client-card-ux.md (AC block 3) |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. When the client errors are shown, then these errors are only shown in the "Client" card (AC block 3). Judged one way: no client error message appears in the Vehicle card, any product card, or a page-level message outside the Client card.

**Out of Scope:**

- Whether the other cards show their own errors (AP-2559, AP-2550, AP-2551).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The image attached to AC block 3 shows the Extended warranty card, not the Client card. It reads as the counter-example (that card carries only its own "Financing company" error); it does not contradict the sentence. | Low | Judge "only" on every page where the client errors appear: no client message in any other card or block on that page (e.g. "Vehicle", "Summary of products"). The dealer may be taken through several pages (AP-2567 may send a vehicle error to the Vehicle step first), so record the order of the pages the dealer is taken through. |

---

### REQ-003 — Editing the client shows a form with a limited set of fields

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want editing the client from the check-out to show only the fields that matter for the contract so that I can complete the client quickly. |
| **Priority** | Medium — a longer form slows the dealer but the client can still be completed. |
| **Source File** | AP-2560-quote-checkout-update-client-card-ux.md (AC block 4) |
| **Recommended Test Types** | Functional · UI |

**Acceptance Criteria:**

1. Given the client errors are shown, when the dealer edits the client, then the form shows a limited set of fields (AC block 4: "the modal shows a limited fields").
2. Whether the form opens as a modal (AP-2560 AC block 4) or on the Client step page (AP-2567 "the checkout client page") — **BLOCKED by Q-001**. The container seen is recorded.
3. "Limited" is judged as: the form holds fewer inputs than the full client form `/quote/{id}/client` and no input that the client form lacks; the exact list is recorded against the image (Q-002).

**Out of Scope:**

- AP-2561 ("Show the client form in the card", In Progress — not delivered).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| "A limited fields" is not defined in words; only the image lists them (14 inputs: Email, First name, Last name, Company, Distributor name, Address, Address 2, City, Province, Postal code, Home phone, Work phone, Indian status certificate, Drivers license; no checkbox) (Q-002). | Medium | Record the actual list and compare it with the image; judge only "reduced and nothing extra". |
| Two QC Stories contradict each other on the form's container: AP-2560 "the modal shows a limited fields" against AP-2567 "the checkout client page" (AP-2562 shows a third, inside the card). D-3 gives neither Story priority (Q-001, Blocking, posted 2026-11-19 comment 19599). | High | Criterion 2 is BLOCKED by Q-001 until the author answers; record the container seen. Criteria 1 and 3 (a reduced field list) hold under both readings and are judged. |

---

### REQ-004 — Saving the client confirms the save and checks the check-out again

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want a confirmation when the client is saved and an updated list of what is still missing so that I know whether I can generate the contracts. |
| **Priority** | High — a lost save or a stale error list would make the dealer re-enter data or give up. |
| **Source File** | AP-2560-quote-checkout-update-client-card-ux.md (AC block 5) |
| **Recommended Test Types** | Functional · Negative · Regression · UI |

**Acceptance Criteria:**

1. Given the dealer submits the client information, when it saves the data, then it flashes a success message (AC block 5; AP-2562: "a flash message confirms the update").
2. The check-out is validated again: the Client card no longer shows the errors that were fixed (AC block 5 "re-validates the checkout form"). Any error count is record-only (Q-005); when a count is shown it equals the number of client error messages listed.
3. Errors that remain are shown after the save (AC block 5 "show error messages"); where the dealer is taken after saving is recorded, not judged (Q-010 Open).
4. The values saved are the values entered and appear on the Client card afterwards.

**Out of Scope:**

- Generating the contracts after a clean check-out (AP-2551, AP-2562).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The flash wording is not stated; the images show "Client saved" (Q-011). | Low | Record the text; judge only that a success message is shown. |
| What happens when the client form is saved with a blank or invalid required field is not stated (Q-013). | Medium | Test it; record the behaviour. A saved value different from what was entered, or a lost value, is a FAIL. |
| Saving changes the quote's client record (Q-012). Each case therefore needs its own client and quote. | Low | Create a new quote and client in each case's pre-condition; never edit another ticket's client. |

---

## Data entities touched

- **Quote** on dealer 1380 (Dev) — its check-out page, Generate Contract action and validation state.
- **Quote client** — created per case (or absent, for the "no client" case) and changed by the client form on the check-out.
- **Vehicle** attached to the quote — needed to reach the check-out; a vehicle error (blank VIN) helps prove REQ-002 and REQ-004.
- **Quote product** (at least one, e.g. Extended warranty) — needed for "Generate Contract" to be offered and for a second card to compare against.
- **Flash message** after saving.
- **Contracts** — not meant to be created; any created by mistake are logged by id.

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Client errors in the Client card | ✓ | ✓ | ✓ | | ✓ | | | |
| REQ-002 — Client errors only in the Client card | ✓ | | | ✓ | ✓ | | | |
| REQ-003 — Limited client form | ✓ | | | | ✓ | | | |
| REQ-004 — Save confirms and re-validates | ✓ | ✓ | | ✓ | ✓ | | | |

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
| Q-001 | AC block 4 says "the modal shows a limited fields". AP-2567 (also in QC) opens the client form on a separate Client step page, and AP-2562 shows it inside the card. Which container is the expected result: a modal, or the Client step page? | REQ-003 (criterion 2, the container only) | **Blocking** | **Open** | Two QC Stories contradict each other. AP-2560 AC block 4: "Then the modal shows a limited fields." AP-2567 AC, Step 2 - Client: "Given the system renders the checkout client page When the dealer fills the client form and click on “Save” Then the system saves the validated information and redirect to the summary page (Step 4)". Neither the capture nor batch decision D-3 decides between them: D-3 names AP-2560 and AP-2567 side by side as Stories each tested directly and gives neither priority. REQ-003 criterion 2 is BLOCKED until the author answers; the field list (criterion 3) holds under both readings and is judged. AP-2561 ("without opening the modal") is In Progress and not used | Nicolas-Eric Tain |
| Q-002 | Which fields make up "a limited fields"? | REQ-003 | Judgement | Open | — Not product knowledge: only the image `image-20261112-155957.png` lists them (14 inputs, no checkbox), and no Story defines the list in words (searched `edit client limited fields` → AP-2560 only; `checkout client` → AP-2561, AP-2562, AP-2567). The AP-2567 Step 2 image shows the same 14 inputs. Judged: fewer inputs than `/quote/{id}/client` and none it lacks; the exact list is recorded against the image | Nicolas-Eric Tain |
| Q-003 | Which Generate Contract starts the client check — the one on the quote details page (AP-2567) or one on the check-out page (AP-2560 AC block 2) — and does the check-out offer Generate Contract while client errors remain? | REQ-001 | Judgement | Open | Two readings, not settled by lookup. AP-2560 AC block 2: "Given a dealer "Generate contract" in the quote’s checkout page … submits without a valid client information" (the button is on the check-out). AP-2567 AC: "When the dealer clicks on “Generate Contract” on the details page Then the dealer will be redirected to the checkout summary page (Step 4)", "When the system finds an invalid client information required for the contract generation Then the dealer will be redirected to the Client checkout page (Step 2)" and "When no error is found Then dealer sees the summary page and can “Generate Contract”" (no check-out button while errors remain). D-3 gives neither Story priority. Judged under both: once contract generation is started with invalid client information, from whichever Generate Contract the build offers, the errors appear in the Client card. Which button starts it is recorded; a Generate Contract missing on both pages is a FAIL | Nicolas-Eric Tain |
| Q-004 | How are the errors laid out in the card — a red list at the top (AP-2560 images) or a message under each field (AP-2562 and AP-2567 images)? | REQ-001, REQ-002 | Judgement | Open | — Not product knowledge: the question is what the attached images show, and the images of the three Stories differ; no sentence states the layout. Judged: the messages are inside the Client card; the layout is recorded | Nicolas-Eric Tain |
| Q-005 | Must the Client card show an error count (the red badge "9" in the images)? | REQ-001, REQ-004 | Judgement | Open | Not settled. AP-2550 ("Add an error count on each card when form is invalid.") describes the per-product contract pages, which are out of scope here, so it does not define this card. For the quote check-out's Client card the images disagree: AP-2560's images show a red badge "9", AP-2567's later Step 2 image of the same card shows no count. Record-only: whether a count is shown and its number. One objective check: a count, when shown, equals the number of client error messages listed | Nicolas-Eric Tain |
| Q-006 | The card's header action reads "Add" when the quote has no client and "Edit" once a client exists (images 1 and 5); AP-2562/AP-2567 images show a pencil icon. Is the label part of the requirement? | REQ-003 | Judgement | Accepted | No Story/Task defines it (searched: `checkout client`, `client card error`, `edit client limited fields`) — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-007 | Which client fields are required for the contract, i.e. what counts as "missing a value from the Client Information"? | REQ-001 | Judgement | Accepted | No Story/Task defines the list (searched: `client information validation`, `checkout client`; read AP-2562, AP-2567, AP-2550, AP-2551) — current actual result accepted, recorded at execution. The AP-2560 image shows nine; the client form requires the same nine (`domain`, quote-creation.md) | Nicolas-Eric Tain |
| Q-008 | Does "without a valid client information" include wrong formats (email, postal code, phone), and with which messages? | REQ-001 | Judgement | Accepted | No Story/Task defines client format validation for the check-out (searched: `client phone format` → AP-2505, Roadside contract page only; `client information validation`) — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-009 | Was any vehicle-card text copied from AP-2559 left in AP-2560? | REQ-001–REQ-004 | Info | Answered | No. Every AC sentence names the client ("Client Information", "Client card", "client information", "client errors", "edit the client") and the five images were replaced on 2026-11-12 (capture, clone check) | Nicolas-Eric Tain |
| Q-010 | AC block 5 says the save "re-validates the checkout form and show error messages". Under AP-2567 does the dealer stay on the card, or go to the summary and then to the next invalid step? | REQ-004 | Judgement | Open | Two readings, not settled by lookup. AP-2560 AC block 5: "Then it flashes a success message, re-validates the checkout form and show error messages." (re-validated on the check-out). AP-2567 AC: "Then the system saves the validated information and redirect to the summary page (Step 4)" and "When the system finds an invalid vehicle information required for the contract generation Then the dealer will be redirected to the Vehicle checkout page (Step 1)". D-3 gives neither Story priority. Judged under both: after saving, the fixed client errors are gone and the remaining errors are shown. Where the dealer is taken is recorded; AP-2567's step indicator and redirects are not asserted here | Nicolas-Eric Tain |
| Q-011 | What is the success message's wording? | REQ-004 | Judgement | Accepted | No Story/Task defines the wording (searched: `client saved`, `flash message client`; AP-2562 says only "a flash message confirms the update") — current actual result accepted; the images show "Client saved", recorded at execution | Nicolas-Eric Tain |
| Q-012 | Does saving the client on the check-out change the client record itself (seen on the quote details page) or only a copy for the contract? | REQ-004 | Info | Accepted | No Story/Task defines it for the quote check-out (searched: `checkout client`, `client saved`) — current actual result accepted, recorded at execution. Test-data rule: each case creates its own client and quote | Nicolas-Eric Tain |
| Q-013 | What happens when the dealer saves the client form with a required field blank or invalid — errors inside the form and nothing saved? | REQ-004 | Judgement | Accepted | No Story/Task defines it (searched: `client information validation`, `checkout client`; AP-2567 says only "saves the validated information") — current actual result accepted, recorded at execution. A lost value or a stored value different from what was entered is still a FAIL | Nicolas-Eric Tain |

Counts: Blocking 1 · Judgement 10 · Info 2. Status: Answered 1 (Q-009) · Accepted 6 (Q-006, 007, 008, 011, 012, 013) · Open 6 (Q-001 Blocking; Q-002, 003, 004, 005, 010 Judgement).

---

## Knowledge lookup — 2026-11-19

Jira Story and Task tickets, any status, searched with the adapter's knowledge-lookup query
(`issuetype in (Story, Task) AND text ~ "<words>"`, `--columns key,type,status,summary`).
The acceptance-criteria field was read with `--raw` for every ticket read.

| Q | Queries (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | `checkout client` (AP-2567, AP-2562, AP-2561, AP-2560, AP-1948) · `checkout quote` (AP-2568, AP-2567, AP-2562, AP-2561, AP-2560, AP-2559, AP-2551, AP-1948) | AP-2561, AP-2562, AP-2567 | AP-2567 Step 2 - Client contradicts AP-2560 AC block 4 (both quoted above) | Open — two-way conflict, not settled by lookup |
| Q-002 | `edit client limited fields` (AP-2560) · `checkout client` | AP-2562, AP-2567 | None in words — images only | Open |
| Q-003 | `checkout quote` | AP-2567, AP-2551 | AP-2567 AC differs from AP-2560 AC block 2 (both quoted above) | Open — two readings, not settled by lookup |
| Q-004 | `client card error` (AP-2560, AP-2377, AP-1948) | AP-2562, AP-2567 | None — images differ | Open |
| Q-005 | `error count` (AP-2550, AP-2499, AP-2497, AP-2493) | AP-2550, AP-2567 | AP-2550 "Add an error count on each card when form is invalid." — about the per-product contract pages, not this card; AP-2567 Step 2 image shows no count | Open — images disagree |
| Q-006 | `checkout client`, `client card error`, `edit client limited fields` | AP-2562, AP-2567 | None | Accepted |
| Q-007 | `client information validation` (AP-2567, AP-2562, AP-2560, AP-2506, AP-2505, AP-2504, AP-2503, AP-1554) · `checkout client` | AP-2550, AP-2551, AP-2562, AP-2567 | None | Accepted |
| Q-008 | `client phone format` (AP-2505) · `client information validation` | AP-2505 (Roadside page only) | None for the check-out | Accepted |
| Q-009 | Not a lookup — comparison of AP-2560 with AP-2559 | AP-2559 | — | Answered |
| Q-010 | `checkout quote` | AP-2567 | AP-2567 AC differs from AP-2560 AC block 5 (both quoted above) | Open — two readings, not settled by lookup |
| Q-011 | `client saved` (AP-2567, AP-2562, AP-2560, AP-2505, AP-2503, …) · `flash message client` (AP-2562, AP-2560, AP-28) | AP-2562 | "a flash message confirms the update" — not the wording | Accepted |
| Q-012 | `checkout client`, `client saved` | AP-2562, AP-2567 | None | Accepted |
| Q-013 | `client information validation`, `checkout client` | AP-2567 | None ("saves the validated information" only) | Accepted |

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-003 | AP-2560 ("the modal") and AP-2567 ("the checkout client page") contradict each other on the client form's container, and D-3 gives neither priority; REQ-003 criterion 2 is BLOCKED by Q-001 (Blocking, posted to the author on 2026-11-19, comment 19599) | High | Open |
| REQ-001, REQ-004 | AP-2560 and AP-2567 read differently on which Generate Contract starts validation and where the dealer is taken after saving (Q-003, Q-010); judged on what holds under both, the rest recorded | Medium | Open |
| REQ-001, REQ-004 | Error count: AP-2560 images show one, AP-2567's Step 2 image does not (Q-005); record-only, a shown count must match the messages | Low | Open |
| REQ-003 | "A limited fields" is defined only by an image (Q-002) | Medium | Open |
| REQ-001 | Required fields and format rules not stated (Q-007, Q-008) | Medium | Open |
| REQ-001 | A quote missing one client value may not be creatable through the UI | Medium | Open |
| REQ-001 | The Dev build of 2026-11-15 showed no Generate Contract button on the check-out page (Dev note). Which button starts validation is record-only (Q-003); only a Generate Contract missing on both the details page and the check-out is a FAIL | Medium | Open |
| REQ-001, REQ-002 | Error layout differs between the Stories' images (Q-004) | Low | Open |
| REQ-004 | Success wording and invalid-save behaviour not stated (Q-011, Q-013) | Low | Open |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [x] Ready to proceed to Test Plan Design — Gate A approved by the reviewer (R1 round 2, rule A2). Q-001 (Blocking, REQ-003 criterion 2 only) posted on AP-2560 on 2026-11-19 (comment 19599); REQ-001, REQ-002, REQ-004 and REQ-003 criteria 1 and 3 continue.

Revisions: 2026-11-19 — s1 rework after R1 round 1 (F-1 to F-5): Q-001 Blocking + Open (REQ-003 only); Q-003, Q-005, Q-010 Judgement + Open; record-only rules for the starting button, the error count and the post-save destination; REQ-002 "only" judged per page; counts corrected.
2026-11-19 — R1 round 2 F-6: Q-003 question reworded to ask which Generate Contract starts the client check; Q-001 posted on AP-2560 (comment 19599, attachment 14514) at Gate A rule A2.
