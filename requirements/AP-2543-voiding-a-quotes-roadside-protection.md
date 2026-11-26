# AP-2543 — Voiding a quote's Roadside protection

**Spec ID:** AP-2543
**Source:** Jira [AP-2543](https://garantieavantageplus.atlassian.net/browse/AP-2543) — Project *Avantage Plus (AP)*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Vinh Le - QC
**Created:** 2026-11-03 · **Last updated:** 2026-11-18 (2026-11-18T21:04:38-05:00)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria, 1 comment and 5 attachments.
**Parent:** None
**Sprint / fix version:** None / None — run folder `no-sprint`
**Links:** clones AP-2537 (Story, Medium, Backlog — "Refunding a quote's Roadside protection")
**History (tracker changelog):** created 2026-11-03 as a clone of AP-2537 under the title "Cancelling a quote's Roadside protection"; the same day Nicolas-Eric Tain renamed it "Voiding a quote's Roadside protection", replaced the description (was "Implement AutoShield contract cancellation as a refund estimate → co…", the refund text of AP-2537), edited the Acceptance Criteria field six times (last 2026-11-03 16:25 −05:00) and attached the API guide. Minh Lưu: Selected for Development → In Progress (2026-11-04) → PR opened (2026-11-04), assigned to Ken Nguyen. Ken Nguyen: PR opened → Deploy to staging (2026-11-05), Deploy to staging → QC and assigned to Vinh Le - QC (2026-11-18).

> Faithful transcription of AP-2543 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket.

## Original requirement text

> Implement AutoShield contract to void that is still open

## Acceptance criteria (verbatim)

Taken from the ticket's Acceptance Criteria field (customfield_10150). The blocks are
separated by horizontal rules in the ticket; the numbers AC 1–5 are added here for
reference only. Each `[image: …]` line marks where an image is embedded in the field.
Bold and code marks are kept as in the field.

**AC 1**
**GIVEN** a quote with an Roadside protection
**WHEN** a the dealer clicks on the contract number (apply the same style from `CVE-180189` in the screenshot)
**THEN** it will redirect the user to the contract’s detail page (`/quote/{quoteId}/auto-shield-contract/{contractId}`)
[image: image-20261103-174633.png]

**AC 2**
**GIVEN** the dealer visits `/quote/{quoteId}/auto-shield-contract/{contractId}`
**WHEN** the page render
**THEN** the dealer see the following view with the title “Roadside protection contract” and a request is made to the AutoShield service to get the current status (see Tech Approach → Backend → Retrieve contract status).
**WHEN** the `statusCode` from the request starts with `OPEN_*`
**THEN** the “Cancel” button is available
[image: image-20261102-202728.png]

**AC 3**
**GIVEN** the contract is not cancelled and the “Cancel” button is available
**WHEN** the dealer click on “Cancel”
**THEN** a confirmation modal is shown.

**AC 4**
**WHEN** the dealer click on “Submit”
**THEN** a request is made to the AutoShield service (see Tech Approach → Backend → Void a contract) and saves the following information to the `roadside_protection_program` table:
`cancelled_at`: The current timestamp
`cancelled_by_id`: The current user id
**THEN** it shows a successful flash message and show the cancellation info. A request is made to the AutoShield service to get the current status of the cancellation (see Tech Approach → Backend → Retrieve contract status). The cancel button is unavailable and a danger badge shows that the contract is voided.
[image: image-20261103-190301.png]

**AC 5**
**GIVEN** an Roadside protection contract is cancelled
**WHEN** the dealer is on the quote’s detail page
**THEN** it shows that the contract is cancelled (apply the same as the Extended Warranty)
[image: image-20261103-192110.png]

**Tech approach** (same field)

*Backend* — Extend the AutoShield integration service with methods to:

1. Retrieve contract status
   - `GET /api/Integration/Contract/{contractId}`
   - Resolve the current contract `statusCode`.
2. Void a contract
   - `PUT /api/Integration/Contract/{contractId}/Status/CANCELED_VOID`

*Documentation* — [embedded file: API GUIDE - General.docx.pdf]

## Attachments

All five were uploaded by Nicolas-Eric Tain on 2026-11-03. They were downloaded at intake
to the worker's scratch folder (not to the repository) so the analysis could read them.
What each shows is described below, without interpretation. The image letters A1–A4 are
added here for reference only.

| File | Read? |
|---|---|
| image-20261103-174633.png (A1, under AC 1) | Yes — a "Summary of products" card: TESLA Model 3 2020 (Delivery date Oct 30, 2026); Extended warranty with the contract number "CVE-180188" in red with an external-link icon; Roadside Protection "Contract #2766" in plain black text, with an arrow and the note "Add link to contract details"; Gap Insurance "AVPG000063"; Creditors insurance "AVP000168" with the GAP notice; Esthetic protection "Test 2 / Cost: CA$300.00$"; Subtotal CA$89,008.65 and a "Download all documents" button. Each product row has a download icon |
| image-20261102-202728.png (A2, under AC 2) | Yes — the same image as AP-2535 and AP-2536 AC 2: a page headed **"Esthetic protection contract"**, a red "Cancel" button at top right, one tab "Details", red buttons "Quote" and "Open PDF in new tab", and an embedded PDF viewer showing a warranty contract ("Contract - VEHICLE PROGRAM - en (7)", "# CONTRAT: CVE-180188"). It shows no AutoShield field (no Contract ID, App Number or Status Code) and no badge |
| image-20261103-190301.png (A3, under AC 4) | Yes — a page headed **"Warranty contract"**, tabs "Details" and "Invoices"; a red badge "Cancellation/refund pending", then "Cancelled at : 2026-06-12 15:00:00", "Reason : Refund", "Cancelled by : John Doe"; red buttons "Quote" and "Open PDF in new tab"; an embedded warranty contract PDF ("# CONTRAT: AVLXM-180190"). No "Cancel" button is visible |
| image-20261103-192110.png (A4, under AC 5) | Yes — the "Summary of products" card; the Extended warranty row expanded ("CVE-180188" link, "60m/0km", "CA$2,900.00", "CVE cat B BEV") with a grey "⊖ Cancelled" marker; Roadside Protection "Contract #2766" with an arrow and the note "Add contract status"; Gap Insurance and Creditors insurance rows as in A1 |
| API GUIDE - General.docx.pdf (Documentation) | Yes — AutoShield "ASC Portal V2 – API Implementation Guide - General", revision 21 April 2025, 75 pages. Relevant passages: base URLs "Production Server V2: [https://autoshieldweb.azurewebsites.net/api/]" and "Test Server V2: [https://autoshield-test.azurewebsites.net/api/]"; "Test Credentials — Ask your ASC representative." (no credential in the file); *Get Contract Details* `GET /api/Integration/Contract/{{id}}` returning `statusCode` (sample "OPEN_SUBMITTED"); *Void or Change Contract Status* "URL: [/api/Integration/Contract/{id}/Status/{status}] Method: [POST]"; *Legend → Contract Statuses*: OPEN_SUBMITTED, OPEN_WAITING CONSENT, CANCELED_VOID ("Contract has been cancelled and voided."), OPEN_UNPAID, OPEN_DEFERRED, OPEN_UNDER REVIEW, PAID_ACTIVE, PAID_EXPIRED, PAID_PENDING_REFUND, CANCELED_REFUND, "/ PR REFUND"; a *Refunds* section that belongs to AP-2537 |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| 2026-11-03 (21:51 −05:00) | Ken Nguyen | Asks Minh Lưu to work on this ticket ("@Minh Lưu please work on this ticket thanks!"). |

> **Scope note — 2026-11-19 (stlc-ticket-pipeline intake).** The ticket carries no
> developer comment and no answer to any question. Its only comment is an assignment
> request.
>
> **Test-environment constraint — 2026-11-19.** Voiding a contract sends a request to the
> external AutoShield service and changes the contract's status there (AC 4, Tech
> approach). Execution runs on Dev (`execution_env`). Which AutoShield server Dev calls —
> the test server named in the API guide, or production — is not recorded anywhere in the
> project's knowledge. Testing must not void a live AutoShield contract, so no "Submit"
> may be pressed on Dev until it is confirmed that Dev calls the AutoShield test server.
>
> **Test-data constraint — 2026-11-19.** Roadside contracts 2697, 2698, 2782, 2793 and 2794
> on Dev were created by other tickets (AP-2225, AP-2505, AP-2518 and earlier runs). They
> must never be voided by this ticket's tests; each case that voids creates its own
> contract.
>
> **Related tickets — 2026-11-19.** AP-2537 (Backlog) is the cloned source and covers the
> refund flow for paid contracts; AP-2237 (Story, Done, 2025-04-29) "Cancel Autoshield
> contract" already specified a cancel action on the AutoShield contract page for status
> OPEN_SUBMITTED; AP-2535 (Esthetic) and AP-2536 (Chubb) are the sibling cancel stories in
> QC; AP-2518 (Bug, QC) re-test confirmed on 2026-11-19 that roadside contracts can be
> generated on Dev (contracts 2793, 2794).

---

## Ticket changes since capture — 2026-11-23

**Ticket last updated:** 2026-11-19T11:36:19-05:00 · **Previous capture:** 2026-11-19 (ticket last updated 2026-11-18T21:04:38-05:00)

The description and the Acceptance Criteria field (customfield_10150, read raw on
2026-11-23) are unchanged, word for word, from the AC 1–5 and Tech approach text above.
Status is still QC. The assignee changed from Vinh Le - QC to **Ken Nguyen** on
2026-11-19 (by Minh Lưu, per the orchestrator's batch record; Jira shows Ken Nguyen as
assignee). Three comments were added after the 2026-11-03 comment:

| Date | Author | Summary (one line) |
|---|---|---|
| 2026-11-18 (23:46 −05:00) | Vinh Le - QC | Comment 19595 — QA questions before testing: Q-001 only (which AutoShield server Dev calls; can QA void a Dev-generated contract without cancelling real coverage), addressed to Minh Lưu. |
| 2026-11-19 (09:26 −05:00) | Minh Lưu | Comment 19605 — "@Ken Nguyen Can you help @Vinh Le - QC answer this question?" — the developer hands Q-001 to Ken Nguyen. |
| 2026-11-19 (11:36 −05:00) | Ken Nguyen | Comment 19606 — answers Q-001 inline. Server: "**it’s the test API**". Real coverage: "**No, if the void API call fails, an error should be thrown and the contract is not cancelled.**" |

Comment 19606 is quoted here word for word (bold as in the comment; the question text
before each answer is QA's own wording, repeated by Ken Nguyen):

> the test server in the attached API guide ( autoshield-test.azurewebsites.net ) or production ( autoshieldweb.azurewebsites.net )? **it’s the test API**
>
> Can QA void a Roadside contract it generated on Dev without cancelling real coverage at AutoShield? **No, if the void API call fails, an error should be thrown and the contract is not cancelled.**

> **Note — 2026-11-23.** Ken Nguyen is listed in the registry's `not_developers` (people
> who triage or release but never fix). Comment 19606 was written at the explicit request
> of the developer Minh Lưu (comment 19605), who also re-assigned the ticket to him. No
> earlier statement in this capture is replaced: comment 19606 answers a question, it
> does not change the description or an acceptance criterion. Its second sentence states
> a failure-path behaviour that the AC does not contain (see the analysis, Q-001 and
> Q-009).
>
> **Related tickets — correction 2026-11-23.** AP-2237 was created 2025-04-29 and
> resolved Done on 2026-05-21 (R1 round 1, F-1); the "Done, 2025-04-29" in the note above
> is its creation date.
