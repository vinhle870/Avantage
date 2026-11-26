# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote page → Esthetic protection contract → new contract page `/quote/{quoteId}/permaplate-contract` and its "Cancel" action (Jira AP-2535)
**Date:** 2026-11-19
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2535-cancelling-a-quotes-esthetic-protection.md` (description, Acceptance Criteria field, 3 comments, 4 attachments viewed)
**Total requirements found:** 5

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/qa-docs/billing-invoices.md, qa-artifacts/qa-docs/admin-portal.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2535 lets a dealer **cancel an Esthetic protection contract** that was already generated
on a quote. Esthetic protection is the product the system still calls *Permaplate* in its
addresses (`domain`, quote-creation.md: "The Permaplate program is now labelled 'Esthetic
protection' in the EN UI … routes … still say `permaplate`"). The description asks that the
dealer follow "the same process as to cancel an Extended warranty". This is a different
action from AP-2493, which removes a product from a quote *before* any contract exists
(the row's "⋯ → Delete"); AP-2535 starts where a contract number already exists.

Five requirements were extracted. On the quote page, the Esthetic protection row shows its
contract number as a link styled like the extended-warranty contract number, and the link
opens the contract's own page `/quote/{quoteId}/permaplate-contract` (REQ-001). That page
shows a fixed view — heading, a "Cancel" button, a Details tab, "Quote" and "Open PDF in new
tab" buttons and an embedded PDF (REQ-002). "Cancel" on a contract that is not cancelled
opens a modal (a pop-up window over the page) asking for a cancellation reason, using the
extended-warranty reasons (REQ-003). "Save" records when, why and by whom the contract was
cancelled and shows a success message (REQ-004). Afterwards the quote page marks the
Esthetic protection contract as cancelled, the same way it marks a cancelled extended
warranty (REQ-005).

**No question blocks testing.** Every acceptance criterion has an observable main result
that can be written from the capture and its four images. Eleven questions were raised
(10 Judgement, 1 Info, 0 Blocking): **one is Answered** by a delivered Story found in the
knowledge lookup (the reason list comes from AP-1875), **four are Accepted** (no Story
defines them, so the build's actual behaviour will be recorded as the expected result), and
**six stay Open** because they are not product knowledge (test access, test data, what an
image stands for) or the ticket's own text reads two ways. The most important Open one is **Q-001 — the "paid" rule**.
Ken Nguyen's comment of 2026-11-03 says "When an esthetic contract is paid, it can no longer
be cancelled" and that he "added it to the acceptance criteria", but the Acceptance
Criteria field was last changed on 2026-11-02 and still does not mention payment. Ken is
listed in the registry's `not_developers`, so his comment cannot answer the question by
the analyst's rule. The question is *Judgement*, not *Blocking*: a newly generated contract
is unpaid under either reading, so the main cancel flow can be judged, and only the
"paid contract" case is recorded rather than judged.

Three practical limits shape testing on Dev, the execution environment. QA has no access
to the database, so the three saved fields of AC 4 (`cancelled_at`, `cancel_reason`,
`cancelled_by_id`) can only be checked through what the screens show (Q-005). The
Esthetic protection contract PDF answers **HTTP 500 on Dev** (bug AP-2512, High,
Backlog), so the embedded PDF and "Open PDF in new tab" of AC 2 will be BLOCKED by that
known bug. And a *paid* Esthetic protection contract may not be obtainable on Dev (Q-011).
Overall testability is **MEDIUM**: the main flow is clear and testable; its side effects
and the paid rule are not stated in the acceptance criteria.

The ticket is in **QC** (this project's ready-for-testing status), its one pull request is
**merged**, and Dev already showed the contract number linking to
`/quote/{id}/permaplate-contract` on 2026-11-08 (`domain`, quote-creation.md, AP-2506 s4).

---

## Requirements Detail

### REQ-001 — The Esthetic protection row shows the contract number as a link to the contract page

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the Esthetic protection contract number on the quote page to be a link so that I can open the contract and act on it. *(Inferred — the ticket states no user story.)* |
| **Priority** | High — it is the only entry point to the cancel action; if the link is missing or wrong, the dealer cannot reach the feature at all. |
| **Source File** | AP-2535-cancelling-a-quotes-esthetic-protection.md — AC 1, image A1 |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. Given a quote with an Esthetic protection contract, when the dealer clicks the contract number, then the dealer is taken to the contract's detail page `/quote/{quoteId}/permaplate-contract`.
2. The contract number is styled like the extended-warranty contract number in image A1 — red text with an external-link icon ("apply the same style from CVE-180189"; the image shows `CVE-180188`).
3. Image A1's note: "Add contract number and add link to contract detail" on the Esthetic protection row.

**Out of Scope:**

- The product row before a contract exists ("⋯" menu Edit · Generate Contract · Delete — AP-2493, AP-2506). It is a regression point only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The AC names `CVE-180189` as the style model while the image shows `CVE-180188`. Harmless for testing — the style is visible in the image — but it shows the AC was not proofread (Q-009). | Low | Judge the style against image A1, not against a contract number. |

---

### REQ-002 — The contract page `/quote/{quoteId}/permaplate-contract` shows the agreed view

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want a page for one Esthetic protection contract so that I can see it, open its PDF, go back to the quote and cancel it. *(Inferred.)* |
| **Priority** | High — the "Cancel" button lives on this page. |
| **Source File** | AP-2535 capture — AC 2, image A4 |
| **Recommended Test Types** | Functional · UI · Negative |

**Acceptance Criteria:**

1. Given the dealer visits `/quote/{quoteId}/permaplate-contract`, when the page renders, then the dealer sees "the following view" — image A4: heading **"Esthetic protection contract"**, a red **"Cancel"** button at the top right, a **"Details"** tab, red buttons **"Quote"** and **"Open PDF in new tab"**, and an embedded PDF viewer below them.

**Out of Scope:**

- The content of the contract PDF itself (AP-2428, AP-2506); its HTTP 500 on Dev is known bug AP-2512.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The view is defined only by a picture, and the picture's embedded PDF is an **extended-warranty** contract (CVE-180188), so it does not say which PDF the Esthetic page must show or where the two buttons lead (Q-008). | Medium | Judge the visible elements listed above; record what the PDF and the buttons open. |
| The Esthetic protection contract PDF answers HTTP 500 on Dev (AP-2512, High, Backlog). The embedded PDF and "Open PDF in new tab" cannot pass until it is fixed. | Medium | Mark those steps BLOCKED naming AP-2512 — not FAIL. |
| No behaviour is described for a wrong address (another dealer's quote, a quote with no Esthetic contract). If it is not checked, a dealer might see or cancel another dealer's contract. | Low | One negative case that records what the page answers. |

---

### REQ-003 — "Cancel" opens a modal asking for the cancellation reason

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want to cancel an Esthetic protection contract and give the reason so that a contract sold by mistake or not delivered is withdrawn. *(Inferred from the description.)* |
| **Priority** | High — this is the purpose of the story. |
| **Source File** | AP-2535 capture — AC 3, image A2, comment of 2026-11-03 |
| **Recommended Test Types** | Functional · Negative · Edge-case · UI |

**Acceptance Criteria:**

1. Given the contract is not cancelled and the "Cancel" button is available, when the dealer clicks "Cancel", then a confirmation modal opens and asks the dealer for a reason for cancellation (image A2: title "Cancel contract", label "Please provide a reason for cancellation*", a select, a "Save" button).
2. The reasons are "the same option as the Extended warranty contract" — per AP-1875 (Done): Vehicle not delivered · Warranty refused by the vehicle owner · Warranty refused by the creditor or financial institution · Warranty created in error · Warranty is a test and not valid for sale (Q-002).
3. *(Only in Ken Nguyen's comment of 2026-11-03, not in the AC field)* "When an esthetic contract is paid, it can no longer be cancelled" — "GIVEN the contract is not cancelled and the contract is not paid then the “Cancel” button is available" (Q-001).

**Out of Scope:**

- The admin-only reasons of AP-2312 (Duplicate, Maximum claims reached, Vehicle resold, Contract reimbursed) — that story says "Additional reasons are only visible on the admin site".

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The "not paid" condition is in a comment by someone in `not_developers` and is missing from the AC field, although the comment says it was added (Q-001). What "paid" means (its invoice paid?) and what the page shows then are not stated. | Medium | Judge the cancel flow on an unpaid contract; record the paid case only. |
| A paid Esthetic contract may not be obtainable on Dev (Q-011). | Medium | If none can be made, the paid case is BLOCKED "test data not on Dev". |
| Whether a reason is required and what happens on closing the modal are not stated (Q-003). | Low | Record the actual behaviour. |

---

### REQ-004 — "Save" records the cancellation and confirms it

| Field | Value |
|---|---|
| **User Story** | As the business, I want each cancellation to keep its time, reason and author so that cancelled contracts can be traced. *(Inferred.)* |
| **Priority** | High — a cancellation that is not stored, or stored without its author, leaves the contract active and unaccountable. |
| **Source File** | AP-2535 capture — AC 4 |
| **Recommended Test Types** | Functional · Negative · Regression |

**Acceptance Criteria:**

1. Given the dealer selected a reason, when the dealer clicks "Save", then the `permaplate_contract` record stores `cancelled_at` (the current timestamp), `cancel_reason` (the selected value) and `cancelled_by_id` (the current user's id).
2. Then a success flash message (a short confirmation banner) is shown.

**Out of Scope:**

- Notifying any third party — not stated in the AC; the extended-warranty notification email (AP-1755) is recorded only, under Q-007 (contrast AP-2536, which emails Chubb).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| QA has no database access on Dev, so the three stored fields cannot be read directly (Q-005). | Medium | Prove the save through the screens: the cancelled marker on the quote page (REQ-005), the contract page after reload, and any "cancelled by / reason" display; record which fields are visible. |
| The flash message text is not stated (Q-004). | Low | Record the text. |
| The description's "same process as to cancel an Extended warranty" may include the extended-warranty side effects — unpaid invoices cancelled (AP-898) and a notification email (AP-1755) — but the AC does not list them (Q-007). If they are expected and missing, the dealer could still be billed for a cancelled contract. | Medium | Record the invoice's state after a cancel; do not judge it. |
| No failure path is described (cancelling twice, a stale page after another user cancelled). | Low | One edge case: reload after cancel and check that a second cancel is not offered. |

---

### REQ-005 — The quote page shows the Esthetic protection contract as cancelled

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the quote page to show that the Esthetic protection contract is cancelled so that I do not treat it as active. *(Inferred.)* |
| **Priority** | Medium — it is the visible result of the cancel; without it the dealer cannot tell the state of the contract. |
| **Source File** | AP-2535 capture — AC 5, image A3 |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. Given an Esthetic protection contract is cancelled, when the dealer is on the quote's detail page, then it shows that the contract is cancelled, "the same as the Extended Warranty" — image A3: a grey circled-minus icon with "Cancelled" under the product (note "Add contract status if cancelled").

**Out of Scope:**

- Whether "Download all documents" (AP-2496) still includes a cancelled contract — not stated here (Q-010).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Whether the contract-number link and PDF icon remain after cancellation is not stated (Q-010). | Low | Record what the row shows. |
| The extended-warranty "Cancelled" display used as the model has not been mapped on Dev (`.pipeline/AP-2496.md`: "the dealer cancel button of AP-917 is not mapped on Dev"). | Low | Judge against image A3. |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Contract number links to the contract page | ✓ | | | ✓ | ✓ | | | |
| REQ-002 — Contract page view | ✓ | ✓ | | | ✓ | | | |
| REQ-003 — Cancel opens the reason modal | ✓ | ✓ | ✓ | | ✓ | | | |
| REQ-004 — Save records the cancellation | ✓ | ✓ | ✓ | ✓ | | | | |
| REQ-005 — Quote page shows "Cancelled" | ✓ | | | ✓ | ✓ | | | |

**Legend:** ✓ = recommended based on requirement content

**Data entities touched:** the Esthetic protection contract (`permaplate_contract`:
`cancelled_at`, `cancel_reason`, `cancelled_by_id`); the quote that holds it; the dealer
user who cancels; the Permaplate invoice raised when the contract was generated (possible
side effect, Q-007); the payment state of that invoice (the paid rule, Q-001); a
notification email (possible side effect, Q-007).

---

## Open Questions

Points the requirement leaves unsettled. **Impact** says what each one does to testing:
*Blocking* — an acceptance criterion cannot be judged until it is answered, so its test
cases stay BLOCKED and the story cannot be released; *Judgement* — the main result is
testable, and the test records what the build does on this point instead of guessing;
*Info* — no test result depends on it. Classification test: SKILL.md Step 3b.

| # | Question | Raised against | Impact | Status | Answer (quoted, with source) | Assigned to |
|---|---|---|---|---|---|---|
| Q-001 | Does the "paid" rule apply — is the "Cancel" button withheld once the Esthetic protection contract is paid? Ken Nguyen's comment says the rule was added to the acceptance criteria, but the AC field does not contain it. If it applies, what counts as "paid" (the contract's Permaplate invoice paid in full?), and what does the contract page show for a paid contract (no button, a disabled button, a message)? | REQ-003 | Judgement | Open | Not product knowledge — the ticket's own text reads two ways. AC 3 (field, last changed 2026-11-02 15:28 −05:00): "GIVEN the contract is not cancelled and the “Cancel” button is available". Comment by Ken Nguyen, 2026-11-03: "When an esthetic contract is paid, it can no longer be cancelled … GIVEN the contract is not cancelled and the contract is not paid then the “Cancel” button is available … I added it to the acceptance criteria and implement it so that users cannot cancel a paid contract". Ken Nguyen is in the registry's `not_developers`, so the comment cannot answer it. Lookup (searched: `contract paid cancel`; `permaplate invoice paid`; `invoice paid status`) found no Story defining "paid" for Esthetic protection; AP-2536 (QC) holds a developer question by Minh Lưu, 2026-11-12, "(no “paid” rule like Esthetic)", which suggests the rule was built but is a question, not a definition. Impact is Judgement: a newly generated contract is unpaid under both readings, so the main AC 3 result can be judged; only the paid case is recorded | Nicolas-Eric Tain |
| Q-002 | Which reasons must the modal offer — what is "the same option as the Extended warranty contract"? | REQ-003 | Judgement | Answered | AP-1875 (Task, Done) "replace reason for cancellation of a contract", *Change to*: "Vehicle not delivered / Véhicule non livré · Warranty refused by the vehicle owner / Garantie refusée par le propriétaire du véhicule · Warranty refused by the creditor or financial institution / Garantie refusée par le compagnie créancier ou institution financier. · Warranty created in error / Garantie créé par erreur · Warranty is a test and not valid for sale / Garantie est un test et n’est pas valable pour la vente". AP-2312 (Done) adds four reasons that "are only visible on the admin site", so they are not expected here. Image A2 shows "Vehicle not delivered" selected, consistent with the first option | Nicolas-Eric Tain |
| Q-003 | Is a reason required before "Save" (the label carries "*", and image A2 shows a value already selected), and how does the dealer leave the modal without cancelling? | REQ-003 | Judgement | Accepted | No Story/Task defines it (searched: `cancel contract reason`; `cancellation reason` — read AP-917, which says only that a modal asks "Please provide a reason for cancellation", and AP-1875, which changes the labels) — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-004 | What is the text of the "successful flash message" after Save, and on which page does the dealer land? | REQ-004 | Judgement | Accepted | No Story/Task defines it (searched: `cancelled successfully`; `contract has been cancelled` — read AP-2493, whose message "The product has been cancelled" belongs to removing a product with no contract, and AP-2536, which also leaves the message unstated) — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-005 | QA has no access to the Dev database. Through which screen can `cancelled_at`, `cancel_reason` and `cancelled_by_id` be confirmed — for example a "cancelled by … / reason" line on the contract page, or the admin page `/admin/permaplate-contract/{id}`? | REQ-004 | Judgement | Open | Not product knowledge — a test-access question. The main AC 4 result can be written; only its observation is limited. Until answered, AC 4 is judged through the screens (REQ-005 marker, page after reload) and each field that is not visible anywhere is recorded as "not observable" | Nicolas-Eric Tain |
| Q-006 | After a cancellation, what does the contract page show — is the "Cancel" button gone, and are the cancellation date, reason and the user who cancelled displayed? | REQ-002, REQ-004 | Judgement | Accepted | No Story/Task defines it for Esthetic protection (searched: `cancelled by`; `cancel warranty dealer` — read AP-917, whose "When the dealer cancels the warranty, it should display the user who cancelled it" and comment "it should say “cancelled by {USER}”" (Ken Nguyen, 2021-07-14) apply to the warranty page; AP-2543 (QC) says "The cancel button is unavailable and a danger badge shows that the contract is voided" for Roadside only) — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-007 | The description says the dealer follows "the same process as to cancel an Extended warranty". Does that include the extended-warranty side effects — its unpaid invoice cancelled (AP-898: "When a unpaid contract is canceled, the unpaid invoice should cancel automatically") and the notification email of AP-1755 ("a notification email is sent to eric@garantieavantageplus.ca") — or only the dealer's on-screen steps? | REQ-004 | Judgement | Open | Not product knowledge — the ticket's own description reads two ways (the on-screen process only, or the whole extended-warranty cancel process). Lookup run (searched: `cancel contract reason`; `contract cancelled`; `cancel warranty dealer` — read AP-898, AP-1755, AP-917): the side effects are defined for the warranty only, and the AC lists neither. The actual result is not used to choose between the readings; the invoice state after a cancel is recorded only | Nicolas-Eric Tain |
| Q-008 | Image A4 embeds an **extended-warranty** PDF (CVE-180188). Should the Esthetic protection page embed the Esthetic protection contract PDF, and do "Open PDF in new tab" and "Quote" open that PDF and the quote's details page? | REQ-002 | Judgement | Open | Not product knowledge — what the mock-up's embedded document stands for (an attachment question). Lookup (searched: `esthetic protection contract`; `permaplate contract`) found AP-2536, where the developer Minh Lưu asks to build the Chubb page "showing the contract PDF with a Cancel button, like the Esthetic page" (2026-11-12) — a description in a question, not a definition. The Esthetic PDF answers HTTP 500 on Dev (AP-2512), so these steps are BLOCKED by that bug whatever the answer | Nicolas-Eric Tain |
| Q-009 | AC 1 names `CVE-180189` as the style model, but image A1 shows `CVE-180188`. Is the style meant to be the one in the image (red link with an external-link icon)? | REQ-001 | Info | Open | Not product knowledge — a mismatch between the AC text and its own image. It changes no result: the style is visible in image A1 | Nicolas-Eric Tain |
| Q-010 | After cancellation, does the quote page keep the contract-number link and the PDF icon on the Esthetic protection row, and does "Download all documents" still include the cancelled contract? | REQ-005 | Judgement | Accepted | No Story/Task defines it for Esthetic protection (searched: `contract cancelled` — read AP-2496 and AP-2536 from its hits; in AP-2536 Ken Nguyen's 2026-11-12 "yes for Chubb" answers the exclusion question for Chubb only) — current actual result accepted, recorded at execution. The "Cancelled" marker itself is fixed by image A3 | Nicolas-Eric Tain |
| Q-011 | Can a *paid* Esthetic protection contract be produced on Dev (paying its Permaplate invoice through the dealer's "Make a payment" at `/invoice/select-payment`), or is there an existing paid one for dealer 1380 that no other ticket reserves? | REQ-003 | Judgement | Open | Not product knowledge — missing test data or access. `domain` (billing-invoices.md) maps the "Make a payment" link but not a completed payment on Dev. Without such a contract the paid case of Q-001 is BLOCKED "test data not on Dev" | Vinh Le - QC |

---

## Knowledge lookup — 2026-11-19

Jira Story and Task tickets, any status, searched with the adapter's knowledge-lookup query
(`issuetype in (Story, Task) AND text ~ "<words>"`).

| Q | Queries (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | `contract paid cancel` (AP-2537, AP-2536, AP-2535, AP-2374, AP-2033, AP-1960) · `permaplate invoice paid` (none) · `invoice paid status` (AP-2374, AP-2366, AP-2176, AP-2125, AP-2042, AP-2034, AP-1969, AP-1960, AP-899) | AP-2536, AP-898, AP-2446 | None for Esthetic protection. AP-898 speaks of an "unpaid contract" for the warranty; AP-2536 has only a developer question | Open — the ticket's own text reads two ways |
| Q-002 | `cancel contract reason` and `cancellation reason` (both: AP-2537, AP-2536, AP-2535, AP-2312, AP-1875, AP-1755, AP-917) | AP-917, AP-1875, AP-2312 | AP-1875 *Change to* list (quoted in the table) | Answered |
| Q-003 | as Q-002 | AP-917, AP-1875 | None — validation not stated | Accepted |
| Q-004 | `cancelled successfully` (none) · `contract has been cancelled` (AP-2536, AP-2493, AP-2455, AP-2374, AP-1960) | AP-2493, AP-2536 | None for this action | Accepted |
| Q-005 | Not run — test access is not product knowledge | — | — | Open |
| Q-006 | `cancelled by` (AP-2543, AP-2537, AP-2536, AP-2535, AP-2496, AP-2494, AP-2493, AP-2475, AP-2473, AP-2472, AP-2455, AP-2433, AP-2413, AP-2391, AP-2374 …) · `cancel warranty dealer` (AP-2543, AP-2537, AP-2536, AP-2535, AP-2496, AP-2494, AP-2493, AP-2374, AP-2072, AP-2033, AP-1960, AP-1875, AP-1755, AP-917, AP-265) | AP-917, AP-2543 | Warranty only (AP-917) and Roadside only (AP-2543) | Accepted |
| Q-007 | `contract cancelled` (AP-2543 … AP-898, AP-708, AP-265) · `cancel warranty dealer` (as above) | AP-898, AP-1755, AP-917 | Warranty only | Open — the description reads two ways |
| Q-008 | `esthetic protection contract` (AP-2546, AP-2545, AP-2544, AP-2536, AP-2535, AP-2506, AP-2505, AP-2504, AP-2503, AP-2501, AP-2496, AP-2493, AP-2491, AP-2428) · `permaplate contract` (AP-2536 … AP-2427) | AP-2536, AP-2543 | None — only a developer question in AP-2536 | Open — attachment content |
| Q-009 | Not run — a typo in the ticket's own text | — | — | Open (Info) |
| Q-010 | `contract cancelled` (as above) | AP-2496, AP-2536 | Chubb only (AP-2536) | Accepted |
| Q-011 | Not run — test data is not product knowledge | — | — | Open |

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-003 | The "not paid" condition exists only in a comment and is missing from the AC field; "paid" is not defined (Q-001), and a paid contract may not be obtainable on Dev (Q-011). The business could let a dealer cancel a contract that has already been paid for. | Medium | Open |
| REQ-004 | The three stored fields cannot be read without database access (Q-005); a save that misses `cancelled_by_id` would go unseen. | Medium | Open |
| REQ-004 | "Same process as an Extended warranty" may imply invoice cancellation and a notification email that the AC does not list (Q-007); a dealer could keep being billed for a cancelled contract. | Medium | Open |
| REQ-002 | The view is defined by a picture whose embedded PDF is a warranty contract (Q-008); the Esthetic PDF answers HTTP 500 on Dev (AP-2512). | Medium | Open |
| REQ-004 | The flash message text and the landing page are not stated (Q-004). | Low | Accepted — recorded at execution |
| REQ-001 | The AC's style model `CVE-180189` does not match its own image (`CVE-180188`) (Q-009). | Low | Open (Info) |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [ ] Ready to proceed to Test Plan Design — decided at Gate A by the orchestrator's qa-reviewer (R1)
