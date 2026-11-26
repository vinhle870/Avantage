# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote details page → GAP insurance / Creditors insurance contract → new contract detail page `/quote/{quoteId}/{type}/insurance` with a Cancel action (Jira AP-2536)
**Date:** 2026-11-19
**Analyst:** QA Agent — Requirements Analyst Skill (run by stlc-ticket-pipeline inside an stlc-worker, `--from intake --until analyze`, Wave 1, no browser)
**Source files:** `requirements/AP-2536-cancelling-a-quotes-chubb-protection-gap.md` (description, Acceptance Criteria field customfield_10150, 3 comments, 4 attachments read); Jira Stories/Tasks read for the knowledge lookup on 2026-11-19: AP-2535, AP-1875, AP-1755, AP-917, AP-2312, AP-2496 (local capture); domain knowledge `qa-artifacts/qa-docs/quote-creation.md`, `chubb-insurance.md`, `claims.md`
**Total requirements found:** 5

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/qa-docs/chubb-insurance.md, qa-artifacts/qa-docs/claims.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2536 lets a dealer **cancel a Chubb insurance contract** that was already generated on a
quote. Two products are concerned, both sold through the insurer Chubb: **GAP insurance**
(Guaranteed Asset Protection — it pays the difference between the loan balance and the
vehicle's value if the vehicle is written off) and **creditor insurance** (it pays the loan
if the borrower dies, falls ill or becomes disabled). The description says the dealer
follows "the same process as to cancel an Extended warranty": the contract number on the
quote page becomes a link to a new contract detail page, that page has a **Cancel** button,
the button opens a *modal* (a pop-up window over the page) asking for a reason, and saving
records who cancelled, when and why, sends an email, shows a success message, and marks the
contract as cancelled on the quote page.

Five requirements were extracted, one per acceptance-criteria block. The ticket's
acceptance criteria were visibly copied from the sister story AP-2535 (cancelling the
**Esthetic protection**, also called Permaplate) and only partly adapted: AC 2 still sends
the dealer to the Esthetic page `/quote/{quoteId}/permaplate-contract`, AC 5 still speaks of
"an Esthetic contract", and all four images show the Esthetic product. AC 3 (what the modal
asks for) and AC 4 (who receives the email) still read **"[TO COMPLETE]"**.

Thirteen open questions were raised. **Three are Blocking and stay Open:** Q-001 — AC 2 and
AC 5 contradict the title, description and AC 1 by naming the Esthetic product, so the
expected detail page and the expected "cancelled" display for a Chubb contract cannot be
written from the ticket; Q-006 — the email recipient reads two ways in the ticket's own
text: the description's "same process as to cancel an Extended warranty" leads to Task
AP-1755 ("Then a notification email is sent to eric@garantieavantageplus.ca"), while AC 4
leaves the recipient "[TO COMPLETE]" (Ken Nguyen's 2026-11-12 comment names a third address,
supportprotect@pitcheranddoyle.com, but he is in `not_developers`, so it is context only,
pending decision D1); and Q-007 — saving a cancellation emails an external mailbox, Dev is
known to deliver real email, and testing must never send a real email to a non-test
address, so nobody can save a cancellation until it is confirmed that the email cannot
leave Dev. The reason list (Q-003) is `Answered` by AP-1875. The remaining questions are
Judgement or Info and are `Accepted`.

Overall testability is rated **LOW to MEDIUM**: the link (REQ-001) and the modal up to
Save (REQ-003) can be tested now; the detail page (REQ-002) and the cancelled display
(REQ-005) wait on Q-001; the Save itself (REQ-004, and through it REQ-005) waits on Q-007.
On Dev the embedded contract PDF on the new page is also expected to fail because the Chubb
contract PDF answers HTTP 500 (bug AP-2539, High, Backlog).

---

## Requirements Detail

### REQ-001 — Contract number links to the Chubb contract detail page

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Derived from the description: as a dealer, I want the GAP or creditor contract number on the quote page to open the contract's own page, so that I can reach the contract I want to cancel. |
| **Priority** | Medium — it is the entry point to the cancellation, but a dealer who cannot use it loses navigation only, not data. |
| **Source File** | requirements/AP-2536-cancelling-a-quotes-chubb-protection-gap.md (AC 1, image-20261102-195824.png) |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. Given a quote with a GAP or a creditor insurance protection (a generated contract), when the dealer clicks the contract number, then the dealer is redirected to the contract's detail page `/quote/{quoteId}/{type}/insurance`.
2. The contract number uses "the same style from CVE-180189 in the screenshot" — the image shows the extended-warranty contract number in red with an external-link icon (the image shows CVE-180188; the ticket text says CVE-180189).
3. Regression: today on Dev the GAP and creditor rows show the contract number as plain text plus a PDF link (`qa-docs/quote-creation.md`, AP-2493 and AP-2504 runs). Each GAP / creditor row keeps its download icon (image-20261102-195824.png); opening the PDF is BLOCKED by known bug AP-2539, never a new FAIL.

**Out of Scope:**

- None stated.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| `{type}` in `/quote/{quoteId}/{type}/insurance` is never given a value; Minh Lưu's comment proposes `chubb` or `gap` but only as a question (Q-002) | Low | Record the address actually reached for each product; judge only that it is a detail page of the clicked contract |
| The contract number named as the style model (CVE-180189) differs from the one in the image (CVE-180188) | Low | Judge the style against the image, which is unambiguous (red link with external-link icon) |

---

### REQ-002 — Chubb contract detail page

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Derived: as a dealer, I want a page for one GAP or creditor contract that shows the contract and a Cancel button, so that I can review and cancel it. |
| **Priority** | Medium — it hosts the Cancel button; without it REQ-003 to REQ-005 cannot be reached, but no data is changed by the page itself. |
| **Source File** | requirements/AP-2536-cancelling-a-quotes-chubb-protection-gap.md (AC 2, image-20261102-202728.png) |
| **Recommended Test Types** | Functional · UI · Negative |

**Acceptance Criteria:**

1. As written: given the dealer visits `/quote/{quoteId}/permaplate-contract`, when the page renders, then the dealer sees "the following view" — an image of the **Esthetic protection contract** page (heading, red Cancel button, Details tab, Quote and "Open PDF in new tab" buttons, embedded contract PDF).
2. The route and the image belong to the Esthetic product (AP-2535), not to GAP or creditor insurance, which contradicts AC 1's route `/quote/{quoteId}/{type}/insurance` and the ticket title — see **Q-001 (Blocking, Open)**.

**Out of Scope:**

- None stated.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The AC names the wrong product's route and shows the wrong product's page (Q-001), so the expected Chubb page cannot be written from the ticket | High | Post Q-001 to the reporter; keep the detail-page layout cases BLOCKED until answered |
| The page is expected to embed the contract PDF, and the Chubb GAP and creditor PDFs answer HTTP 500 on Dev (AP-2539, High, Backlog) | High | When a case reaches the embedded PDF, mark that step BLOCKED naming AP-2539 (a known defect), never a new FAIL |
| No negative behaviour stated: another dealer's quote id, a quote without a Chubb contract, or an unknown id typed in the address | Medium | Record the actual result (Q-011); an HTTP 5xx or a page exposing another dealer's contract stays a fault |

---

### REQ-003 — Cancel button and the cancellation modal

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Derived: as a dealer, I want to be asked for a reason before a contract is cancelled, so that every cancellation is explained. |
| **Priority** | High — it is the first step of an action that cannot be undone from the dealer side. |
| **Source File** | requirements/AP-2536-cancelling-a-quotes-chubb-protection-gap.md (AC 3, image-20261102-201102.png; description) |
| **Recommended Test Types** | Functional · Negative · UI · Edge-case |

**Acceptance Criteria:**

1. Given the contract is not cancelled and the "Cancel" button is available, when the dealer clicks "Cancel", then a confirmation modal is shown and asks the dealer to provide "[TO COMPLETE]".
2. The embedded image shows the modal "Cancel contract" with "Please provide a reason for cancellation*", a reason dropdown ("Vehicle not delivered" shown) and a Save button; AC 4 begins "GIVEN the dealer select a reason of cancellation", so the modal asks for a reason.
3. The reason options follow the extended-warranty cancellation ("the same process as to cancel an Extended warranty", description) — the list is defined by AP-1875 (Q-003, Answered).

**Out of Scope:**

- None stated.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The modal contents are literally "[TO COMPLETE]" in the AC | Medium | Use the image plus AP-1875's reason list (Q-003); anything else in the modal is recorded, not judged |
| No error path stated: Save with no reason, closing the modal, a second Cancel on an already cancelled contract (Q-004, Q-005) | Medium | Record the actual behaviour; a contract cancelled without a reason, or cancelled twice, stays a fault |

---

### REQ-004 — Saving the cancellation: email, stored cancellation data, success message

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Derived: as a dealer, I want saving the reason to cancel the contract and notify the insurer's administrators, so that the contract stops and Chubb processes the cancellation. |
| **Priority** | High — it changes contract data, sends an email to an outside company, and a wrong or missing email means Chubb keeps insuring (and billing) a contract the dealer believes is cancelled. |
| **Source File** | requirements/AP-2536-cancelling-a-quotes-chubb-protection-gap.md (AC 4; comments 2026-11-12) |
| **Recommended Test Types** | Functional · Negative · Edge-case · Regression |

**Acceptance Criteria:**

1. Given the dealer selected a reason, when the dealer clicks "Save", then an email "is sent to [TO COMPLETE] to provided answers" (recipient and content not given in the ticket's own text — Q-006).
2. Then the following is saved to `quote_financing_insurance_chubb` (creditor) or `quote_financing_insurance_gap` (GAP): `cancelled_at` = the current timestamp; `cancel_reason` = the selected value from the modal; `cancelled_by_id` = the current user's id.
3. Then a successful flash message (a one-time banner at the top of the page) is shown.

**Out of Scope:**

- None stated. (Ken Nguyen's comment says there is no Chubb cancel endpoint, so no call to Chubb is expected — Q-010, Info.)

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Saving sends an email to an external Chubb mailbox (per the 2026-11-12 comment) and Dev delivers real email; testing must never email a non-test address (Q-007) | High | Do not click Save on Dev until Q-007 is answered; every Save step stays BLOCKED "would send a real email to an external mailbox" |
| Email recipient and content read two ways: description + AP-1755 (eric@garantieavantageplus.ca) against AC 4 "[TO COMPLETE]" (Q-006, Blocking, Open) | High | Post Q-006 to the reporter; the email-recipient and email-content checks stay BLOCKED until answered — never judge them against what the build sends |
| The three stored fields are database columns; this project tests through the UI only (`api-baseline` missing) | Medium | Verify them indirectly: the cancelled marker on the quote (REQ-005) and any displayed reason / cancelled-by / date (Q-009); record what is visible |
| The success message wording is not given (Q-008) | Low | Accepted — record the text; judge only that a success banner (not an error) appears |

---

### REQ-005 — Cancelled status shown on the quote details page

| Field | Value |
|---|---|
| **User Story** | Not stated in the ticket. Derived: as a dealer, I want the quote page to show that a Chubb contract is cancelled, so that I do not treat it as active. |
| **Priority** | Medium — a missing marker misleads the dealer but does not change data. |
| **Source File** | requirements/AP-2536-cancelling-a-quotes-chubb-protection-gap.md (AC 5, image-20261102-202310.png) |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. As written: given **an Esthetic contract** is cancelled, when the dealer is on the quote's detail page, then it shows that the contract is cancelled (apply the same as the Extended Warranty).
2. The image shows the extended-warranty row expanded with a "⊖ Cancelled" marker and an arrow on the **Esthetic protection** row "Add contract status if cancelled". For GAP or creditor the ticket's own text does not say — see **Q-001 (Blocking, Open)**.

**Out of Scope:**

- None stated. Whether a cancelled contract leaves "Download all documents" or the Subtotal is not stated (Q-012, Info).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The AC names the Esthetic contract, not GAP or creditor (Q-001) | High | Post Q-001; keep the case BLOCKED until answered |
| Reaching this state needs a saved cancellation, which Q-007 blocks | High | Same as REQ-004 |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Contract number link | ✓ | | | ✓ | ✓ | | | |
| REQ-002 — Contract detail page | ✓ | ✓ | | | ✓ | | | |
| REQ-003 — Cancel button and modal | ✓ | ✓ | ✓ | | ✓ | | | |
| REQ-004 — Save: email, data, message | ✓ | ✓ | ✓ | ✓ | | | | |
| REQ-005 — Cancelled status on the quote | ✓ | | | ✓ | ✓ | | | |

**Legend:** ✓ = recommended based on requirement content

**Data entities touched:** the quote (`/quote/{id}/details`) and its client and vehicle; the
financing record (needed before GAP or creditor can be added); the **Chubb creditor
contract** (`quote_financing_insurance_chubb`) and the **GAP contract**
(`quote_financing_insurance_gap`) with their contract numbers (AVP…, AVPG…) and new
cancellation fields `cancelled_at`, `cancel_reason`, `cancelled_by_id`; the dealer user
who cancels (dealer 1380); the cancel-reason list (shared with extended-warranty
cancellation, AP-1875); the cancellation **email** to Chubb's administrators; the contract
PDF embedded in the detail page; dealer 1380's Chubb configuration (account AP0001,
GC6201MQ:PM30/PM50, AVPG:TGGAP — `test-centralized.md`). Test-data notes for the designer:
each case creates its own quote and contract (never cancel a contract another ticket made,
e.g. AVP000169, AVP000171, AVPG000064); a cancellation cannot be undone, so one fresh
contract is consumed per cancelling case; no Save until Q-007 is answered.

---

## Open Questions

Points the requirement leaves unsettled. **Impact** says what each one does to testing:
*Blocking* — an acceptance criterion cannot be judged until it is answered, so its test
cases stay BLOCKED and the story cannot be released; *Judgement* — the main result is
testable, and the test records what the build does on this point instead of guessing;
*Info* — no test result depends on it. Classification test: SKILL.md Step 3b.

| # | Question | Raised against | Impact | Status | Answer (quoted, with source) | Assigned to |
|---|---|---|---|---|---|---|
| Q-001 | AC 2 sends the dealer to `/quote/{quoteId}/permaplate-contract` and shows the "Esthetic protection contract" page, and AC 5 starts "GIVEN an Esthetic contract is cancelled", while the title, the description and AC 1 are about GAP / creditor insurance and route to `/quote/{quoteId}/{type}/insurance`. For a GAP or creditor contract: what must the detail page show (heading, buttons, embedded PDF), and how must the quote page show that it is cancelled? | REQ-002, REQ-005 | Blocking | Open | — The ticket's own text contradicts itself (AC 2 and AC 5 against the title, description and AC 1), so the Step 3c lookup and the actual result cannot choose between the readings. Context only: Minh Lưu's question 3 proposes "a new page showing the contract PDF with a Cancel button, like the Esthetic page" and Ken Nguyen replied "I can also confirm your other questions" (2026-11-12) — Ken is in `not_developers`, so it does not count as an answer (pending D1) | Nicolas-Eric Tain |
| Q-002 | What is `{type}` in `/quote/{quoteId}/{type}/insurance` for a creditor contract and for a GAP contract? | REQ-001 | Judgement | Accepted | No Story/Task defines it (searched: `insurance contract detail page`; `gap insurance contract page` — read AP-2535, AP-2504 analysis) — current actual result accepted, recorded at execution. Context: Minh Lưu proposed "{type} = chubb or gap" as a question (2026-11-12) | Nicolas-Eric Tain |
| Q-003 | Which fields and reason options must the cancellation modal offer? AC 3 reads "[TO COMPLETE]". | REQ-003 | Judgement | Answered | The description says "following the same process as to cancel an Extended warranty". Task **AP-1875** (Done) defines the extended-warranty dealer cancel reasons: "Vehicle not delivered / Véhicule non livré", "Warranty refused by the vehicle owner / Garantie refusée par le propriétaire du véhicule", "Warranty refused by the creditor or financial institution / Garantie refusée par le compagnie créancier ou institution financier.", "Warranty created in error / Garantie créé par erreur", "Warranty is a test and not valid for sale / Garantie est un test et n'est pas valable pour la vente". Story **AP-917** (Done) gives the label: "a modal window appears asking them \"Please provide a reason for cancellation\"" — matching the AC 3 image. Searched: `cancel contract reason`; `Vehicle not delivered`; `cancel_reason` | Nicolas-Eric Tain |
| Q-004 | Is a reason required — what happens on Save with no reason, and does closing the modal leave the contract active? | REQ-003 | Judgement | Accepted | No Story/Task defines it for this modal (searched: `cancel contract reason` — read AP-917, AP-1875, AP-2312, AP-2535) — current actual result accepted, recorded at execution. The AC 3 image marks the label with "*"; a contract cancelled without a reason stays a fault (AC 4 stores `cancel_reason`) | Nicolas-Eric Tain |
| Q-005 | Once a contract is cancelled, is the Cancel button hidden (or refused) on its detail page? Is there any other condition (such as AP-2535's "paid" rule for Esthetic) that withdraws the button for a Chubb contract? | REQ-003 | Judgement | Accepted | No Story/Task defines it for Chubb (searched: `cancel contract reason`; `cancel extended warranty` — AP-2535's paid rule, Ken Nguyen 2026-11-03, is for Esthetic only) — current actual result accepted, recorded at execution. AC 3's given "the contract is not cancelled and the Cancel button is available" is the only stated condition. Context: Minh Lưu's question 5 proposes "always be cancelled until it is already cancelled" | Nicolas-Eric Tain |
| Q-006 | Who receives the cancellation email and what does it contain? AC 4 reads "email is sent to [TO COMPLETE] to provided answers". | REQ-004 | Blocking | Open | — The ticket's own text reads two ways: the description ("same process as to cancel an Extended warranty") together with Task AP-1755 ("Then a notification email is sent to eric@garantieavantageplus.ca") against AC 4 ("email is sent to [TO COMPLETE]"). The Step 3c lookup and the actual result cannot choose between them (searched: `cancel_reason` — read AP-1755; `supportprotect`; `chubb cancel email`; `cancellation email chubb admin`; `cancellation request chubb`). Context only, not counted (not_developers, pending D1): Ken Nguyen 2026-11-12 names supportprotect@pitcheranddoyle.com, cc ken@garantieavantageplus.ca (subject "Cancellation Request - {{CONTRACT NUMBER}}", one bilingual body) | Nicolas-Eric Tain |
| Q-007 | Testing must never send a real email to a non-test address. On Dev, where does the cancellation email actually go — is outgoing mail redirected to a test inbox, or can the recipient be set to a test address — so that QA can save a cancellation without emailing Chubb's support mailbox? | REQ-004, REQ-005 | Blocking | Open | — Not product knowledge: it is about access to a safe test environment. Dev is known to deliver real email (claims notifications and compliance emails reached Yopmail inboxes — `qa-docs/claims.md`, `qa-docs/compliance-documents.md`), and every candidate recipient is a real, non-test address (supportprotect@pitcheranddoyle.com per the 2026-11-12 comment; eric@garantieavantageplus.ca per AP-1755 — see Q-006). Without the answer no Save may be executed, so AC 4 and AC 5 cannot be judged. Impact Blocking under Step 3b's 'when torn, choose the higher' — a Judgement answer would let execution click Save and email an external mailbox | Ken Nguyen / Minh Lưu |
| Q-008 | What is the wording of the success flash message after Save? | REQ-004 | Judgement | Accepted | No Story/Task defines it (searched: `contract cancelled successfully` — no result) — current actual result accepted, recorded at execution. Only a success (not an error) banner is judged | Nicolas-Eric Tain |
| Q-009 | Is the cancel reason, the cancelling user or the cancellation date shown anywhere for a Chubb contract (detail page, quote page, admin side), as AP-917 requires for warranties? | REQ-004 | Judgement | Accepted | No Story/Task defines it for Chubb (searched: `cancel_reason` — AP-917 "it should display the user who cancelled it" is for warranty contracts) — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-010 | Is Chubb's system notified other than by the email (an API call)? | REQ-004 | Info | Accepted | No Story/Task defines it (searched: `chubb cancel email`) — current actual result accepted; nothing on Chubb's side is observable by QA. Context: Ken Nguyen, 2026-11-12, "since there's no endpoint, we only send email to the Chubb admins" | Nicolas-Eric Tain |
| Q-011 | What happens when the detail page address is opened for a quote without a Chubb contract, for an unknown id, or for another dealer's quote? | REQ-002 | Judgement | Accepted | No Story/Task defines it (searched: `insurance contract detail page`) — current actual result accepted, recorded at execution. An HTTP 5xx, or a page showing another dealer's contract, stays a fault | Nicolas-Eric Tain |
| Q-012 | Does a cancelled Chubb contract still appear in "Download all documents" and still count in the quote Subtotal? | REQ-005 | Info | Accepted | No Story/Task defines it for Chubb (searched: `download all documents cancelled` — AP-2496 excludes only "a warranty contract is marked cancelled (`WarrantyContract::isCancelled()` true)") — current actual result accepted; "Download all documents" answers HTTP 500 on Dev (AP-2496 run). Context: Minh Lưu's question 5 proposes exclusion | Nicolas-Eric Tain |
| Q-013 | On a quote with both a GAP and a creditor contract, does cancelling one leave the other active? | REQ-004, REQ-005 | Judgement | Accepted | No Story/Task defines it (searched: `quote_financing_insurance_gap`) — current actual result accepted, recorded at execution. AC 4 stores the cancellation in the table of the cancelled type only ("`quote_financing_insurance_chubb` or `quote_financing_insurance_gap` if type is `gap`"), so the other contract turning cancelled would contradict the AC and stays a fault | Nicolas-Eric Tain |

### Knowledge lookup — 2026-11-19

All searches used the adapter's knowledge-lookup query (`issuetype in (Story, Task) AND text ~ "<words>"`, any status).

| Query | Hits | Read | Defines |
|---|---|---|---|
| `cancellation request chubb` | AP-2536 | — | Nothing new |
| `supportprotect` | none | — | — |
| `cancel_reason` | AP-2537, AP-2536, AP-2535, AP-2312, AP-1875, AP-1755, AP-917 | AP-2535, AP-2312, AP-1875, AP-1755, AP-917 | Reason list (AP-1875), modal label (AP-917), admin-only extra reasons (AP-2312); extended-warranty cancellation email recipient (AP-1755, Task, Done: "Then a notification email is sent to eric@garantieavantageplus.ca") |
| `cancel contract reason` | same as above | same | same |
| `Vehicle not delivered` | AP-2536, AP-2503, AP-2225, AP-1875, AP-917 | AP-1875, AP-917 | Reason list |
| `cancel extended warranty` | AP-2543, AP-2537, AP-2536, AP-2535, AP-2494, AP-2493, AP-1960 | AP-2535 | Esthetic paid rule only |
| `insurance contract detail page` | AP-2536, AP-2505, AP-2502, AP-2493, AP-2431, AP-1510 | — (titles show other scopes) | Nothing for the Chubb detail page |
| `chubb cancel email` · `cancellation email chubb admin` | AP-2536 | — | Nothing |
| `download all documents cancelled` | AP-2536, AP-2496, AP-2455 | AP-2496 (local capture) | Warranty contracts only |
| `contract cancelled successfully` | none | — | — |
| `quote_financing_insurance_gap` · `gap insurance contract page` | AP-2559, AP-2546, AP-2536, AP-2505, AP-2504, AP-2499, AP-2493, AP-2502, AP-2494, AP-2431 | AP-2504 analysis (local) | Nothing on cancellation |

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-002 | AC 2 names the Esthetic route and page instead of the Chubb contract page (Q-001) | High | Open |
| REQ-005 | AC 5 names an Esthetic contract instead of a GAP / creditor contract (Q-001) | High | Open |
| REQ-004 | Saving a cancellation emails an external Chubb mailbox from a Dev that delivers real email (Q-007) — no Save can be executed safely | High | Open |
| REQ-004 | Email recipient and content read two ways — description + AP-1755 against AC 4 "[TO COMPLETE]" (Q-006) | High | Open |
| REQ-002 | The embedded contract PDF answers HTTP 500 on Dev (AP-2539, High, Backlog) | High | Known defect — PDF steps BLOCKED naming AP-2539 |
| REQ-004 | Stored fields `cancelled_at`, `cancel_reason`, `cancelled_by_id` are not visible through the UI | Medium | Accepted — verified indirectly (Q-009) |
| REQ-003 | Modal contents "[TO COMPLETE]" in the AC | Medium | Answered by AP-1875 / AP-917 (Q-003) |
| REQ-003 | No error path for Save without a reason or for a second cancellation (Q-004, Q-005) | Medium | Accepted |
| REQ-001 | `{type}` value not given (Q-002); style model CVE-180189 vs CVE-180188 in the image | Low | Accepted |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [ ] Ready to proceed to Test Plan Design — pending Gate A (R1) by the orchestrator's qa-reviewer; three Blocking questions are Open (Q-001, Q-006, Q-007); rework of R1 round 1 (F-1 to F-3) applied 2026-11-19T04:26Z
