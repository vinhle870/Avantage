# AP-2535 — Cancelling a quote's Esthetic protection

**Spec ID:** AP-2535
**Source:** Jira [AP-2535](https://garantieavantageplus.atlassian.net/browse/AP-2535) — Project *Avantage Plus (AP)*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Vinh Le - QC
**Created:** 2026-11-02 · **Last updated:** 2026-11-18 (Jira 2026-11-18T21:05:11 −05:00)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria (customfield_10150, read with `--raw`), 3 comments and 4 attachments.
**Parent:** None
**Sprint / fix version:** None / None — run folder `no-sprint`

> Faithful transcription of AP-2535 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them. Related Stories:
> AP-2536 (cancelling a quote's Chubb protection — same AC shape), AP-2543 (voiding a
> quote's Roadside protection), AP-2493 (cancelling a product from a quote, before any
> contract exists), AP-2506 / AP-2428 (generating the Esthetic protection contract).

---

## User story

Not stated in the ticket.

## Original requirement text

> A dealer can cancel an existing Esthetic protection contract of a quote by following the same process as to cancel an Extended warranty.

## Acceptance criteria (verbatim)

Transcribed from the ticket's Acceptance Criteria field (customfield_10150). The field was
last changed on 2026-11-02 at 15:28 −05:00 by Nicolas-Eric Tain (changelog); it has not
changed since. Each image is embedded in the field where shown.

> *GIVEN* a quote with an Esthetic protected
> *WHEN* a the dealer clicks on the contract number (apply the same style from `CVE-180189` in the screenshot)
> *THEN* it will redirect the user to the contract’s detail page (`/quote/{quoteId}/permaplate-contract`)
>
> [image A1 — image-20261102-195824.png]
>
> ----
>
> *GIVEN* the dealer visits `/quote/{quoteId}/permaplate-contract`
> *WHEN* the page render
> *THEN* the dealer see the following view
>
> [image A4 — image-20261102-202728.png]
>
> ----
>
> *GIVEN* the contract is not cancelled and the “Cancel” button is available
> *WHEN* the dealer click on “Cancel”
> *THEN* a confirmation modal is show and ask the dealer to provide a reason of cancellation. (use the same option as the Extended warranty contract.
>
> [image A2 — image-20261102-201102.png]
>
> ----
>
> *GIVEN* the dealer select a reason of cancellation
> *WHEN* the dealer click on “Save”
> *THEN* saves the following information to the `permaplate_contract` table:
>
> `cancelled_at`: The current timestamp
>
> `cancel_reason`: The selected value from the model
>
> `cancelled_by_id`: The current user id
>
> *THEN* is shows a successful flash message.
>
> ----
>
> *GIVEN* an Esthetic contract is cancelled
> *WHEN* the dealer is on the quote’s detail page
> *THEN* it shows that the contract is cancelled (apply the same as the Extended Warranty)
>
> [image A3 — image-20261102-202310.png]

## Attachments

All four were downloaded at intake and viewed (scratch copy only; not stored in the repo).

| # | File | Read? |
|---|---|---|
| A1 | image-20261102-195824.png (Nicolas-Eric Tain, 2026-11-02; AC 1) | Yes — viewed. The quote page card **"Summary of products"**: TESLA Model 3 2020 (CA$75,000.00, Delivery date Oct 30, 2026); **Extended warranty** with the contract number **CVE-180188** in red with an external-link icon under it; Roadside Protection "Contract #2766"; Gap Insurance "AVPG000063"; Creditors insurance "AVP000168"; **Esthetic protection** with the grey lines "Test 2" and "Cost: CA$300.00$" and no contract number. A black arrow points at "Esthetic protection" with the note **"Add contract number and add link to contract detail"**. Each product row has a red download icon on the right. (The AC text says `CVE-180189`; the image shows `CVE-180188`.) |
| A4 | image-20261102-202728.png (Nicolas-Eric Tain, 2026-11-02; AC 2, "the following view") | Yes — viewed. Dealer portal page (Test Dealer 2) headed **"Esthetic protection contract"**, a red **"Cancel"** button at the top right, one tab **"Details"**, red buttons **"Quote"** and **"Open PDF in new tab"** (with an external-link icon), then an embedded PDF viewer titled "Contract - VEHICLE PROGRAM - en (7)", page 1 / 3, showing a **warranty** contract ("WARRANTY PROGRAM", "# CONTRAT: CVE-180188", Vehicle identification TESLA Model 3, owner block blurred) — i.e. the mock-up uses an extended-warranty PDF, not an Esthetic protection one |
| A2 | image-20261102-201102.png (Nicolas-Eric Tain, 2026-11-02; AC 3) | Yes — viewed. A modal over the same page, title **"Cancel contract"**, label **"Please provide a reason for cancellation\*"**, a select showing **"Vehicle not delivered"**, and a red **"Save"** button. No other field, no "×" and no second button are visible |
| A3 | image-20261102-202310.png (Nicolas-Eric Tain, 2026-11-02; AC 5) | Yes — viewed. The same "Summary of products" card. The **Extended warranty** row now shows, under CVE-180188, the grey lines "60m/0km", "CA$2,900.00", "CVE cat B BEV" and a grey circled-minus icon with **"Cancelled"**. A black arrow points under the **Esthetic protection** row ("Test 2", "Cost: CA$300.00$") with the note **"Add contract status if cancelled"**. A red "Download all documents" button sits under Subtotal CA$89,008.65 |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| 2026-11-02 (Jira 21:42 −05:00) | Ken Nguyen | Asks Minh Lưu to work on the ticket next |
| 2026-11-03 (Jira 22:09 −05:00) | Ken Nguyen | To Nicolas-Eric Tain and Minh Lưu: "When an esthetic contract is paid, it can no longer be cancelled", quoting a revised AC 3 *given* — "GIVEN the contract is not cancelled and the contract is not paid then the “Cancel” button is available" — and "I added it to the acceptance criteria and implement it so that users cannot cancel a paid contract" |
| 2026-11-04 (Jira 06:30 −05:00) | Minh Lưu | To Ken Nguyen: "I updated the PR" |

Verbatim text of the 2026-11-03 comment (the one comment that changes a requirement):

> When an esthetic contract is paid, it can no longer be cancelled
> GIVEN the contract is not cancelled and the contract is not paid then the “Cancel” button is available
> WHEN the dealer click on “Cancel”
> THEN a confirmation modal is show and ask the dealer to provide a reason of cancellation. (use the same option as the Extended warranty contract.
>
> I added it to the acceptance criteria and implement it so that users cannot cancel a paid contract

## Development links

The development field shows **1 pull request, MERGED** (Bitbucket Cloud, last updated
2026-11-04T09:02 −05:00), the same minute the ticket moved PR opened → Deploy to staging.

## Status history (changelog)

Backlog → Selected for Development (Ken Nguyen, 2026-11-02) → In Progress (Minh Lưu,
2026-11-03) → PR opened (Minh Lưu, 2026-11-03) → Deploy to staging (Ken Nguyen,
2026-11-04 09:02 −05:00) → **QC** (Ken Nguyen, 2026-11-18 21:04 −05:00); assignee → Vinh
Le - QC at 21:05. The summary and description were first written for "Roadside
protection" and switched back to "Esthetic protection" on 2026-11-02 (14:59 −05:00), before
the acceptance criteria were finished.

> **Note from capture (2026-11-19):** recorded as written; no reading is chosen here.
> (1) Ken Nguyen's comment of 2026-11-03 says the "not paid" condition was added to the
> acceptance criteria, but the Acceptance Criteria field's last change is 2026-11-02 15:28
> −05:00 and its AC 3 *given* still reads "the contract is not cancelled and the “Cancel”
> button is available" — the "not paid" wording exists only in the comment.
> (2) AC 1 cites `CVE-180189` while image A1 shows `CVE-180188`.
> (3) Image A4's embedded PDF is an extended-warranty contract, not an Esthetic protection
> one. No credential or token appears anywhere in the ticket.
