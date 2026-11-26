# Requirements Analysis Report

**Project:** Avantage Plus v2 — Dealer portal, quote page → Roadside protection (AutoShield) contract → contract page `/quote/{quoteId}/auto-shield-contract/{contractId}` and its "Cancel" (void) action (Jira AP-2543)
**Date:** 2026-11-23 (re-run of the 2026-11-19 analysis with the answer to Q-001)
**Analyst:** QA Agent — Requirements Analyst Skill
**Source files:** `requirements/AP-2543-voiding-a-quotes-roadside-protection.md` (description, Acceptance Criteria field with its Tech approach — re-read raw on 2026-11-23, unchanged — 4 comments including the 2026-11-23 section "Ticket changes since capture", 5 attachments viewed — four images and the AutoShield API guide)
**Total requirements found:** 6

related_docs: qa-artifacts/qa-docs/quote-creation.md, qa-artifacts/qa-docs/chubb-insurance.md, qa-artifacts/base-test/navigation-map.md

---

## Executive Summary

AP-2543 lets a dealer **void a Roadside protection contract** that is still open.
Roadside protection is sold through **AutoShield**, an outside provider: the dealer portal
creates the contract in AutoShield's system and keeps a local copy. "Void" means asking
AutoShield to cancel the contract before it is paid; AutoShield then reports the status
`CANCELED_VOID` ("Contract has been cancelled and voided", API guide → Contract Statuses).
The refund of a *paid* contract is a different story, AP-2537 (Backlog), from which this
ticket was cloned.

Six requirements were extracted. The Roadside row of the quote page shows the contract
number as a link to the contract page (REQ-001). That page has the title "Roadside
protection contract" and asks AutoShield for the contract's current status each time it
opens (REQ-002). The "Cancel" button is offered only while the status starts with `OPEN_`
(REQ-003). "Cancel" opens a confirmation modal — a pop-up window over the page (REQ-004).
"Submit" in that modal asks AutoShield to void the contract, stores when and by whom it was
voided, shows a success message and the cancellation details, removes the "Cancel" button
and shows a red badge saying the contract is voided (REQ-005). The quote page then marks
the Roadside contract as cancelled, the same way it marks a cancelled extended warranty
(REQ-006).

**One question blocks part of testing, and it now has an answer that needs a ruling.**
Voiding changes a contract in AutoShield's own system, so QA asked which AutoShield
server Dev — the execution environment — talks to, and whether a void on Dev could cancel
real coverage (Q-001, Blocking, posted 2026-11-18 in comment 19595). The developer Minh
Lưu asked Ken Nguyen to answer (comment 19605) and re-assigned the ticket to him. Ken
Nguyen answered on 2026-11-19 (comment 19606): Dev calls **"the test API"**. That answers
the first half directly, and it agrees with what QA saw on Dev on 2026-11-19: AutoShield
documents for contracts 2803 and 2804 are served from the test storage container
`autoshieldcontarinertest` (AP-2494 review, R3). To the second half — can QA void without
cancelling real coverage — he answered **"No, if the void API call fails, an error should
be thrown and the contract is not cancelled."** That sentence reads two ways (see Q-001),
and Ken Nguyen is listed in the registry's `not_developers`, while the analyst's rule
accepts an answer only from someone outside that list. **Q-001 therefore stays Blocking
and Open** — R1 ruled on 2026-11-23 that the delegation does not make the answer count and
that part (a) alone does not settle the safety point. A one-line follow-up asking Ken
Nguyen and Minh Lưu to confirm "test server only" was drafted on 2026-11-23 (not posted:
the session denies Jira posts). Until a comment by someone outside `not_developers`
settles it, no "Submit" may be pressed on Dev. This blocks REQ-005, REQ-006 and REQ-003 item 2 ("Cancel" unavailable
after a void), whose results only exist after a void. REQ-001 to REQ-004 (except REQ-003
item 2) do not depend on it: a contract can be generated on Dev (AP-2518 re-test,
2026-11-19), its link, page, button and modal can be checked, and the modal can be closed
without submitting.

**The second sentence of the answer adds a failure rule the AC does not contain.** AC 4
describes only a successful void. Comment 19606 says that when the void call to
AutoShield fails, "an error should be thrown and the contract is not cancelled". This is
analysed as a clarification of AC 4's failure path, not a new requirement: it fills the
gap recorded as Q-009, it does not change AC 4 or AC 5, and AC 5 ("a Roadside protection
contract is cancelled") then simply never applies after a failed void. It is recorded
as a record-only note under REQ-005 (not an acceptance criterion) and on Q-009, which stays
Accepted: R1 ruled on 2026-11-23 that the sentence is context only. QA cannot make
AutoShield refuse a void on Dev, so it stays a record-only point.

Thirteen questions were raised (1 Blocking, 10 Judgement, 2 Info). **None is Answered**
(Q-001 has a reply that R1 ruled does not settle it); **six are Accepted** (no Story or Task defines them, so the build's
actual behaviour will be recorded as the expected result) and **seven stay Open** because
they are about the test environment, test data or access, or because the ticket's own
text reads two ways. The main ambiguity besides Q-001 is the page layout: AC 2 points at an
image of the **Esthetic** protection page (Q-002), and AC 5's image note "Add contract
status" reads wider than its text "shows that the contract is cancelled" (Q-010).

Overall testability is **MEDIUM**: the link, page, button and modal are clear and testable
now; the void itself and its visible effects wait on Q-001. The ticket is in **QC** (this
project's ready-for-testing status) since 2026-11-18, assigned to Ken Nguyen since
2026-11-19. Today's Dev build already shows
"Contract #N" as a link to `/quote/{id}/auto-shield-contract/{N}` (AP-2505 re-test,
2026-11-07), and AP-2237 (created 2025-04-29, Done 2026-05-21) already specified a cancel action on that page for
status `OPEN_SUBMITTED`, so part of this behaviour may pre-date the ticket.

---

## Requirements Detail

### REQ-001 — The Roadside row shows the contract number as a link to the contract page

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the Roadside protection contract number on the quote page to be a link so that I can open the contract and act on it. *(Inferred — the ticket states no user story.)* |
| **Priority** | High — it is the entry point to the void action; if the link is missing or points elsewhere, the dealer cannot reach the feature. |
| **Source File** | AP-2543-voiding-a-quotes-roadside-protection.md — AC 1, image A1 |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. Given a quote with a Roadside protection contract, when the dealer clicks the contract number, then the dealer is taken to the contract's detail page `/quote/{quoteId}/auto-shield-contract/{contractId}`.
2. The contract number is styled like the extended-warranty contract number — image A1 shows it as red text with an external-link icon ("apply the same style from `CVE-180189`"; the image shows `CVE-180188`).
3. Image A1's note on the Roadside row ("Contract #2766"): "Add link to contract details".

**Out of Scope:**

- Generating the Roadside contract (AP-2505, AP-2518). It is a set-up step and a regression point only.

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The AC names `CVE-180189` as the style model while image A1 shows `CVE-180188` (Q-013). Harmless for testing — the style is visible in the image — but it shows the AC was copied from a sibling ticket without proofreading. | Low | Judge the style against image A1. |
| Dev already linked "Contract #2782" to this address on 2026-11-07 (`domain`, quote-creation.md), before this ticket reached QC. A PASS proves the behaviour exists, not that this ticket added it. | Low | Judge the behaviour only; note the history in the report. |

---

### REQ-002 — The contract page has the title "Roadside protection contract" and reads the current status from AutoShield

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want a page for one Roadside protection contract that shows its up-to-date state so that I know whether it can still be voided. *(Inferred.)* |
| **Priority** | High — the "Cancel" button lives on this page, and the status read decides whether it is offered. |
| **Source File** | AP-2543 capture — AC 2 (first half), image A2, Tech approach "Retrieve contract status" |
| **Recommended Test Types** | Functional · UI · Negative |

**Acceptance Criteria:**

1. Given the dealer visits `/quote/{quoteId}/auto-shield-contract/{contractId}`, when the page renders, then the dealer sees "the following view" (image A2) **with the title "Roadside protection contract"**.
2. A request is made to the AutoShield service to get the contract's current status (`GET /api/Integration/Contract/{contractId}`, resolving `statusCode`).

**Out of Scope:**

- The content of the AutoShield contract PDF (AP-2225, AP-2505).
- The dealer contract list `/road-side-protection-contracts` (AP-2431) — a regression point only (Q-012).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Image A2 is the **Esthetic protection** mock-up shared with AP-2535 and AP-2536 (heading "Esthetic protection contract", a warranty PDF, no AutoShield field). The text fixes only the title. Whether the existing AutoShield fields (Contract ID, App Number, Status Code, dates, client and vehicle details, en/fr PDF links — seen on Dev 2026-11-01 and 2026-11-07) stay, or the page changes to the image's buttons-and-PDF layout, is not stated (Q-002). | Medium | Judge the title and the Cancel button from the text; record the rest of the layout. |
| The status request is a server-to-server call that QA cannot see in the browser. Its effect is only visible through the page (the Status Code shown, the Cancel button offered or not). | Low | Judge the request through its visible effect: the status shown matches the button rule of REQ-003. |
| No behaviour is described for a wrong address (another dealer's contract, a contract id that does not belong to the quote id). If it is not checked, a dealer might see — or void — another dealer's contract. | Low | One negative case that records what the page answers. |

---

### REQ-003 — "Cancel" is offered only while the AutoShield status starts with `OPEN_`

| Field | Value |
|---|---|
| **User Story** | As the business, I want only contracts that are still open to be voidable so that a paid or already cancelled contract is never voided by mistake. *(Inferred from the description "void that is still open".)* |
| **Priority** | High — offering "Cancel" on a paid contract would void a contract the customer has paid for; the paid case belongs to the refund flow (AP-2537). |
| **Source File** | AP-2543 capture — description, AC 2 (second half), AC 4 ("The cancel button is unavailable") |
| **Recommended Test Types** | Functional · Negative · Edge-case |

**Acceptance Criteria:**

1. When the `statusCode` from the request starts with `OPEN_` (`OPEN_*`), then the "Cancel" button is available. A newly generated contract is `OPEN_SUBMITTED` (contract 2782 on Dev, 2026-11-07).
2. After a void (status `CANCELED_VOID`), "The cancel button is unavailable" (AC 4).
3. For any other status (for example `PAID_ACTIVE`), the AC does not state what happens (Q-003).

**Out of Scope:**

- Cancelling or refunding a paid contract — AP-2537 (Backlog).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Whether "unavailable" means hidden or disabled, and what a non-`OPEN_` status other than `CANCELED_VOID` shows, is not stated (Q-003). | Low | Record the actual display. |
| A contract in a paid or other non-`OPEN_` status may not be obtainable on Dev: the status is set by AutoShield, not by the dealer portal (Q-004). The only non-`OPEN_` status QA can produce itself is `CANCELED_VOID`, which needs a void (Q-001). | Medium | Without such a contract the negative case is BLOCKED "test data not on Dev". |

---

### REQ-004 — "Cancel" opens a confirmation modal

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want to confirm before a contract is voided so that a single mis-click does not void it. *(Inferred.)* |
| **Priority** | Medium — it guards an action that cannot be undone from the dealer portal. |
| **Source File** | AP-2543 capture — AC 3, AC 4 ("Submit") |
| **Recommended Test Types** | Functional · UI · Negative |

**Acceptance Criteria:**

1. Given the contract is not cancelled and the "Cancel" button is available, when the dealer clicks "Cancel", then a confirmation modal is shown.
2. The modal has a "Submit" button (named in AC 4). Unlike AP-2535 and AP-2537, the AC asks for no reason and no other input.

**Out of Scope:**

- The refund inputs of AP-2537 (cancellation date, odometer, exclude flags, reason, "Get refund estimate").

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| The modal's title, message and the way to close it without voiding are not stated, and no image of it is attached (Q-005). | Low | Record the modal's content; check that closing it leaves the contract unchanged. |

---

### REQ-005 — "Submit" voids the contract in AutoShield and records it

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want to void an open Roadside contract so that a contract sold by mistake is withdrawn at AutoShield and shown as voided. *(Inferred from the description.)* |
| **Priority** | High — this is the purpose of the story; a void that is shown locally but not sent to AutoShield (or the reverse) leaves the two systems disagreeing about whether the customer is covered. |
| **Source File** | AP-2543 capture — AC 4, image A3, Tech approach "Void a contract", API guide |
| **Recommended Test Types** | Functional · Negative · Regression |

**Acceptance Criteria:**

1. When the dealer clicks "Submit", then a request is made to the AutoShield service to void the contract (Tech approach: `PUT /api/Integration/Contract/{contractId}/Status/CANCELED_VOID`).
2. The `roadside_protection_program` record stores `cancelled_at` (the current timestamp) and `cancelled_by_id` (the current user's id).
3. A success flash message (a short confirmation banner) is shown, and the cancellation info is shown on the page (image A3, a warranty page, shows "Cancelled at", "Reason" and "Cancelled by").
4. A request is made to AutoShield to get the contract's current status.
5. The "Cancel" button is unavailable, and a danger badge (a red label) shows that the contract is voided.

> **Clarification, record-only — not an acceptance criterion.** Comment 19606 (Ken
> Nguyen, author in `not_developers`, written at developer Minh Lưu's request in 19605)
> says: "if the void API call fails, an error should be thrown and the contract is not
> cancelled." AC 4 describes no failure path, so this sentence is context only (R1
> 2026-11-23, Ruling 4); Q-009 stays Accepted. No PASS or FAIL may rest on it, and s2/s3
> must never cite it as an acceptance criterion. When Q-001 is settled, s3 gives it a
> record-only expectation: if an error appears after "Submit", record the message and
> whether the contract is shown as cancelled. Only an objective fault (an error page,
> HTTP 5xx, or wrong saved data) is a FAIL.

**Out of Scope:**

- Any email or invoice side effect — none is stated in the AC (contrast AP-2536, which emails Chubb).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| **Submitting changes a contract in AutoShield's system.** Ken Nguyen answered on 2026-11-19 that Dev calls "the test API" (comment 19606), which agrees with the test storage container seen on Dev (AP-2494 R3). His "No" to "without cancelling real coverage" reads two ways, and he is listed in `not_developers`, so Q-001 stays Open (R1 2026-11-23); a follow-up was drafted. Voiding a live contract would cancel real coverage. | High | No "Submit" on Dev until a comment by someone outside `not_developers` settles Q-001; every step from "Submit" on stays BLOCKED by Q-001 until then. |
| QA has no database access on Dev, so `cancelled_at` and `cancelled_by_id` cannot be read directly (Q-008). | Medium | Prove the save through the screens: the cancellation info on the contract page after reload, and the quote page marker (REQ-006). |
| The flash message text, the content of the "cancellation info" (image A3 shows a "Reason" line, but a void has no reason) and the badge wording are not stated (Q-006, Q-007). | Low | Record them; judge only that a success message, the void date and author, and a red badge meaning "voided" appear. |
| The AC describes no failure path. Comment 19606 now states one for a refused void — an error, and the contract not cancelled — but not what the dealer sees, and nothing for a failed status request (Q-009). QA cannot provoke either failure on Dev. If the void failed at AutoShield but the dealer portal still showed the contract as cancelled (or the reverse), the two systems would disagree about the customer's coverage. | Low | Record any error that occurs; if one occurs, check that the contract is not shown as cancelled. An error page or HTTP 5xx is still a FAIL. |
| The Tech approach's `PUT …/Status/CANCELED_VOID` differs from the attached API guide's `POST …/Status/{status}` and from AP-2237's `PUT …/Contract/Void/{id}` (Q-011). QA cannot see this server-to-server call. | Low | Judge the void through its visible result (status `CANCELED_VOID` on the page after reload). |

---

### REQ-006 — The quote page shows the Roadside contract as cancelled

| Field | Value |
|---|---|
| **User Story** | As a dealer, I want the quote page to show that the Roadside contract is cancelled so that I do not treat it as active. *(Inferred.)* |
| **Priority** | Medium — it is the visible result of the void on the dealer's main screen. |
| **Source File** | AP-2543 capture — AC 5, image A4 |
| **Recommended Test Types** | Functional · UI · Regression |

**Acceptance Criteria:**

1. Given a Roadside protection contract is cancelled, when the dealer is on the quote's detail page, then it shows that the contract is cancelled, "the same as the Extended Warranty" — image A4: a grey circled-minus icon with "Cancelled" under the extended-warranty product, and the note "Add contract status" on the Roadside row.

**Out of Scope:**

- Whether "Download all documents" (AP-2496) and the dealer contract list still include a voided contract — not stated here (Q-012).

**⚠ Testability Risks:**

| Risk | Severity | Recommendation |
|---|:---:|---|
| Needs a voided contract, so it waits on Q-001. | High | BLOCKED by Q-001 until it is answered. |
| Image A4's note "Add contract status" can mean a status shown for every contract, while the AC text says only "shows that the contract is cancelled" (Q-010). | Low | Judge the cancelled marker; record what the row shows for an open contract. |

---

## Test Coverage Recommendations

_The kinds of testing each requirement needs. Functional checks the feature does its
job; negative checks it handles bad input safely; edge-case checks the extremes;
regression checks we did not break something that used to work._

| Requirement | Functional | Negative | Edge-case | Regression | UI | API | Accessibility | Performance |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Contract number links to the contract page | ✓ | | | ✓ | ✓ | | | |
| REQ-002 — Contract page title and status read | ✓ | ✓ | | | ✓ | | | |
| REQ-003 — Cancel offered only for `OPEN_` statuses | ✓ | ✓ | ✓ | | | | | |
| REQ-004 — Cancel opens the confirmation modal | ✓ | ✓ | | | ✓ | | | |
| REQ-005 — Submit voids and records the void | ✓ | ✓ | | ✓ | ✓ | | | |
| REQ-006 — Quote page shows "Cancelled" | ✓ | | | ✓ | ✓ | | | |

**Legend:** ✓ = recommended based on requirement content

**Data entities touched:** the Roadside protection contract — its local record in
`roadside_protection_program` (`cancelled_at`, `cancelled_by_id`) and its record in
AutoShield (contract id, App Number, `statusCode`); the quote that holds it; the vehicle
and client behind the quote (needed to generate a contract); the dealer user who voids it;
the contract PDF (en/fr). Contracts 2697, 2698, 2782, 2793 and 2794 on Dev belong to other
tickets and must not be voided.

---

## Open Questions

Points the requirement leaves unsettled. **Impact** says what each one does to testing:
*Blocking* — an acceptance criterion cannot be judged until it is answered, so its test
cases stay BLOCKED and the story cannot be released; *Judgement* — the main result is
testable, and the test records what the build does on this point instead of guessing;
*Info* — no test result depends on it. Classification test: SKILL.md Step 3b.

| # | Question | Raised against | Impact | Status | Answer (quoted, with source) | Assigned to |
|---|---|---|---|---|---|---|
| Q-001 | Testing must never void a live AutoShield contract. Which AutoShield server does Dev (v2dev) call — the test server named in the API guide ("Test Server V2: [https://autoshield-test.azurewebsites.net/api/]") or production ("[https://autoshieldweb.azurewebsites.net/api/]")? Can QA void a contract it generated on Dev without cancelling real coverage at AutoShield? | REQ-005, REQ-006, REQ-003 (item 2) | Blocking | Open | **Open — reply 19606 reads two ways and its author is in `not_developers`; follow-up drafted 2026-11-23.** Asked in comment 19595 (2026-11-18, to Minh Lưu). The developer Minh Lưu handed it on in comment 19605 (2026-11-19 09:26 −05:00): "@Ken Nguyen Can you help @Vinh Le - QC answer this question?", and re-assigned AP-2543 to Ken Nguyen. Ken Nguyen, comment 19606 (2026-11-19 11:36 −05:00): (a) server — "**it’s the test API**"; (b) real coverage — "**No, if the void API call fails, an error should be thrown and the contract is not cancelled.**" Why it stays Open (R1 ruling 2026-11-23): (1) Step 3b accepts an answer only from "someone not in the registry's `not_developers`"; Ken Nguyen is on that list and the rule has no exception for delegation — 19605 hands over the job of replying, it does not confirm what Ken wrote. (2) Part (b) reads two ways: read literally, "No" means QA *cannot* void on Dev without cancelling real coverage, which contradicts (a); its explanation answers a different question (the failure path). Choosing a reading would be an assumption. Supporting evidence (not an answer): AP-2494 R3 (qa-artifacts/7-reviews/AP-2494_review.md, 2026-11-19) saw Dev contracts 2803 and 2804 keep their documents in the AutoShield test storage container `autoshieldcontarinertest`; that shows where documents are stored, not which host receives the void call. Follow-up drafted 2026-11-23 (qa-artifacts/5-testing-report/comments/AP-2543_comment_2026-11-23.md, not posted — the session denies Jira posts): "does a void sent from Dev go only to the AutoShield test server (autoshield-test.azurewebsites.net), so that no real customer's coverage can be cancelled?", asking Minh Lưu to confirm. Q-001 becomes Answered only on a comment by someone outside `not_developers` (Minh Lưu or the reporter Nicolas-Eric Tain); until then REQ-005, REQ-006 and REQ-003 item 2 stay BLOCKED. Context kept from the first run: AP-2237 (created 2025-04-29, Done 2026-05-21) shows its void call against `https://autoshieldweb-test.azurewebsites.net/…`; the staging question is still Open in AP-2225 (Q-011). Impact stays Blocking under Step 3b's "when torn, choose the higher" | Ken Nguyen (answered 19606) / Minh Lưu |
| Q-002 | AC 2's image is the **Esthetic protection** page mock-up (heading "Esthetic protection contract", Details tab, "Quote", "Open PDF in new tab", a warranty PDF). For Roadside, does the page keep its existing AutoShield fields (Contract ID, App Number, Status Code, dates, client and vehicle details, en/fr PDF links) or change to the image's layout, and what do "Quote" and "Open PDF in new tab" open? | REQ-002 | Judgement | Open | Not product knowledge — what a mock-up attached to the ticket stands for (an attachment question). The text fixes the title "Roadside protection contract" and the Cancel rule, so the main result can be judged; the rest of the layout is recorded. Lookup (searched: `autoshield contract page`) found AP-2537, which uses the same image for the refund flow, and AP-2225 / AP-2431, which describe the existing page — none says which layout this ticket wants | Nicolas-Eric Tain |
| Q-003 | When the status does not start with `OPEN_`, is the "Cancel" button hidden or shown disabled, and does the page say why? | REQ-003 | Judgement | Accepted | No Story/Task defines it (searched: `void contract`; `autoshield cancel`; `autoshield status` — read AP-2237, whose AC says only "the contract status is OPEN_SUBMITTED … Then The user is able to cancel the contract", and AP-2537, which states no rule for other statuses) — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-004 | Can a Roadside contract in a paid or other non-`OPEN_` status (for example `PAID_ACTIVE`) be produced on Dev, or is there one for dealer 1380 that no other ticket reserves? | REQ-003 | Judgement | Open | Not product knowledge — missing test data. A contract generated on Dev starts as `OPEN_SUBMITTED` (contract 2782, 2026-11-07); payment status is set by AutoShield. Without such a contract the "not offered for other statuses" case is BLOCKED "test data not on Dev" | Vinh Le - QC / Ken Nguyen |
| Q-005 | What does the confirmation modal contain — title, message, buttons besides "Submit" — and how does the dealer close it without voiding? | REQ-004 | Judgement | Accepted | No Story/Task defines it (searched: `confirmation modal cancel` — read AP-2537 (refund inputs, not a void), AP-2535 and AP-2536 (reason modals); `void contract` — AP-2237 has no modal) — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-006 | What is the text of the success flash message after "Submit", and what does the "cancellation info" show? Image A3 (a warranty page) shows "Cancelled at", "Reason" and "Cancelled by", but a void asks for no reason. | REQ-005 | Judgement | Accepted | No Story/Task defines it for Roadside (searched: `cancelled successfully` (no hits); `contract cancelled` — read AP-2537, AP-2496; AP-2537 gives no message text either) — current actual result accepted, recorded at execution. The AC fixes the main result: a success message and the cancellation info appear | Nicolas-Eric Tain |
| Q-007 | What does the danger badge say for a voided contract? AC 4 says only "a danger badge shows that the contract is voided"; image A3 shows "Cancellation/refund pending" (a warranty label). | REQ-005 | Judgement | Accepted | No Story/Task defines the void label (searched: `voided`; `contract status badge` — read AP-2537, whose AC gives badge labels only for refunds: "PAID_PENDING_REFUND: Cancellation pending", "CANCELED_REFUND: Cancellation completed"; AP-2237 has no badge) — current actual result accepted, recorded at execution. The AC text wins on meaning: the badge must be red and must show that the contract is voided (AC 4); the exact label, "Cancelled" included, is recorded as the actual result (R1 round 1, F-3) | Nicolas-Eric Tain |
| Q-008 | QA has no access to the Dev database. Through which screen can `cancelled_at` and `cancelled_by_id` of `roadside_protection_program` be confirmed — the cancellation info on the contract page, or an admin page? | REQ-005 | Judgement | Open | Not product knowledge — a test-access question. The main AC 4 result can be written; only its observation is limited. Until answered, the two fields are judged through the cancellation info shown after reload, and a field shown nowhere is recorded as "not observable" | Nicolas-Eric Tain |
| Q-009 | What does the dealer see if AutoShield refuses the void or the status request fails (AutoShield unreachable)? | REQ-002, REQ-005 | Judgement | Accepted | No Story/Task defines it (searched: `autoshield cancel`; `autoshield status` — read AP-2237, AP-2537; neither describes an error path) — current actual result accepted, recorded only if it occurs (QA cannot provoke it on Dev). An error page or HTTP 5xx is still a FAIL. **Update 2026-11-23:** comment 19606 (Ken Nguyen, `not_developers`, written at developer Minh Lưu's request in 19605) states the refused-void half: "if the void API call fails, an error should be thrown and the contract is not cancelled." Analysed as a clarification of AC 4's failure path (record-only note under REQ-005), not a new requirement. R1 ruled on 2026-11-23 that the sentence is context only, not an expected result (author in `not_developers`; AC 4 describes no failure path), so Q-009 stays Accepted. When Q-001 is settled, s3 records any error after "Submit" and whether the contract is shown as cancelled; only an objective fault is a FAIL | Nicolas-Eric Tain |
| Q-010 | AC 5's image note on the Roadside row says "Add contract status", while the AC text says the quote page "shows that the contract is cancelled". Should the Roadside row show the contract's status for every contract (for example "OPEN_SUBMITTED"), or only a "Cancelled" marker once it is voided? | REQ-006 | Judgement | Open | Not product knowledge — the ticket's own text reads two ways (the AC text against its own image note). The cancelled marker can be judged under both readings; what the row shows for an open contract is recorded | Nicolas-Eric Tain |
| Q-011 | The Tech approach voids with `PUT /api/Integration/Contract/{contractId}/Status/CANCELED_VOID`, but the attached API guide documents `POST /api/Integration/Contract/{id}/Status/{status}`, and AP-2237 used `PUT …/api/Integration/Contract/Void/{id}`. Which call is correct? | REQ-005 | Info | Open | Not product knowledge for QA — the ticket's text disagrees with its own attachment, and the call is server-to-server, invisible to a UI test. It changes no result: the void is judged by the status shown after reload | Minh Lưu |
| Q-012 | After a void, does the dealer list `/road-side-protection-contracts` still list the contract (and with what status), and does "Download all documents" (AP-2496) and the Roadside row's download icon still offer its PDF? | REQ-006 | Judgement | Accepted | No Story/Task defines it for Roadside (searched: `contract cancelled` — read AP-2496, whose rule "Removed or cancelled items are never rendered" is written for a warranty contract "marked cancelled (WarrantyContract::isCancelled() true)"; `road side protection contracts` — read AP-2431, which lists the columns but no status rule) — current actual result accepted, recorded at execution | Nicolas-Eric Tain |
| Q-013 | AC 1 names `CVE-180189` as the style model, but image A1 shows `CVE-180188`. Is the style meant to be the one in the image (red link with an external-link icon)? | REQ-001 | Info | Open | Not product knowledge — a mismatch between the AC text and its own image (copied from AP-2535 / AP-2537). It changes no result: the style is visible in image A1 | Nicolas-Eric Tain |

---

## Knowledge lookup — 2026-11-19 (re-checked 2026-11-23)

Jira Story and Task tickets, any status, searched with the adapter's knowledge-lookup query
(`issuetype in (Story, Task) AND text ~ "<words>"`).

| Q | Queries (hits) | Read | Defining sentence | Result |
|---|---|---|---|---|
| Q-001 | Not run as a lookup — environment set-up is not product knowledge. Context from `void contract` / `autoshield cancel` hits. Re-run 2026-11-23: answered in a ticket comment, not by a lookup — AP-2543 comment 19606 (Ken Nguyen) | AP-2237, AP-2543 comments 19605 and 19606 | AP-2543 19606: "it’s the test API" — author in `not_developers`, part (b) reads two ways | Open — reply 19606 reads two ways and its author is in `not_developers`; follow-up drafted 2026-11-23 |
| Q-002 | `autoshield contract page` (AP-2543, AP-2537, AP-2505, AP-2498, AP-2493, AP-2431, AP-2424, AP-2314, AP-2237, AP-2225, AP-2188) | AP-2537, AP-2431 | None — AP-2431: "the user is taken to the already existing autoshield contract page" | Open — attachment content |
| Q-003 | `void contract` (AP-2543, AP-2494, AP-2238, AP-2237) · `autoshield cancel` (AP-2543, AP-2537, AP-2493, AP-2237) · `autoshield status` (AP-2543, AP-2537, AP-2498, AP-2237, AP-2225) · `CANCELED_VOID` (AP-2543, AP-2494, AP-2237) | AP-2237, AP-2537, AP-2494, AP-2238 | None for non-`OPEN_` statuses | Accepted |
| Q-004 | Not run — test data is not product knowledge | — | — | Open |
| Q-005 | `confirmation modal cancel` (AP-2543, AP-2537, AP-2536, AP-2535, AP-2493, AP-2472, AP-2455) | AP-2537, AP-2237 | None for a void | Accepted |
| Q-006 | `cancelled successfully` (none) · `contract cancelled` (AP-2543, AP-2537, AP-2536, AP-2535, AP-2496, AP-2494, AP-2493, AP-2455, AP-2433, AP-2374, AP-2312, AP-2300, AP-2237, AP-2033, AP-1960) | AP-2537, AP-2496 | None | Accepted |
| Q-007 | `voided` (AP-2543, AP-2494, AP-2238, AP-2237) · `contract status badge` (AP-2543, AP-2537, AP-2496) | AP-2537, AP-2237 | Refund labels only (AP-2537) | Accepted |
| Q-008 | Not run — test access is not product knowledge | — | — | Open |
| Q-009 | as Q-003. Re-run 2026-11-23: no new lookup; AP-2543 comment 19606 states the refused-void rule | AP-2237, AP-2537, AP-2543 comment 19606 | AP-2543 19606 (not a Story/Task; author in `not_developers`): "if the void API call fails, an error should be thrown and the contract is not cancelled" | Accepted — the 19606 sentence is context only (R1 2026-11-23) |
| Q-010 | Not run — the ticket's own text reads two ways | — | — | Open |
| Q-011 | Not run — the ticket's text disagrees with its own attachment; context from AP-2237 | AP-2237 | — | Open (Info) |
| Q-012 | `contract cancelled` (as above) · `road side protection contracts` (AP-2546, AP-2505, AP-2498, AP-2431, AP-2424, AP-2225, AP-2188) | AP-2496, AP-2431 | Warranty only (AP-2496) | Accepted |
| Q-013 | Not run — a typo in the ticket's own text | — | — | Open (Info) |

---

## Testability Risk Summary

_Places where a requirement is written in a way we cannot prove true or false as it
stands. Each one is a requirement we cannot honestly sign off until it is clarified._

| Requirement | Risk | Severity | Status |
|---|---|:---:|:---:|
| REQ-005, REQ-006, REQ-003 (item 2) | Voiding calls an outside provider. Ken Nguyen answered that Dev calls "the test API" (comment 19606), but he is listed in `not_developers` and his "No" on real coverage reads two ways (Q-001). Pressing Submit could cancel a real customer's coverage, so the void and its effects cannot be tested until a comment by someone outside `not_developers` confirms "test server only". | High | Open — follow-up drafted 2026-11-23 |
| REQ-003 | A paid or other non-`OPEN_` contract may not be obtainable on Dev (Q-004), so "Cancel is not offered for other statuses" may stay unproven; a paid contract wrongly offered "Cancel" would be voided instead of refunded. | Medium | Open |
| REQ-002 | The page view is defined by the Esthetic mock-up (Q-002); whether the AutoShield fields stay is not stated. | Medium | Open |
| REQ-005 | The two stored fields cannot be read without database access (Q-008); a void that misses `cancelled_by_id` would go unseen. | Medium | Open |
| REQ-005 | The message, cancellation info, badge wording and error path are not stated in the AC (Q-006, Q-007, Q-009). Comment 19606 states the refused-void outcome (error, contract not cancelled) but not the error's wording. | Low | Accepted — recorded at execution |
| REQ-006 | "Add contract status" (image) against "shows that the contract is cancelled" (text) (Q-010). | Low | Open |
| REQ-005 | The void call in the Tech approach differs from the attached API guide (Q-011). | Low | Open (Info) |
| REQ-001 | The AC's style model `CVE-180189` does not match its own image (`CVE-180188`) (Q-013). | Low | Open (Info) |

---

## Sign-off Checklist

- [x] All requirements have at least one acceptance criterion
- [x] All requirements have a priority assigned
- [x] Testability risks have been logged
- [x] Open questions have been assigned to stakeholders
- [ ] Recommended test types reviewed by QA Lead
- [ ] Ready to proceed to Test Plan Design — decided at Gate A by the orchestrator's qa-reviewer (R1)
