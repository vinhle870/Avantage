# AP-2536 — Cancelling a quote's Chubb protection (gap/creditor insurance)

**Spec ID:** AP-2536
**Source:** Jira [AP-2536](https://garantieavantageplus.atlassian.net/browse/AP-2536) — Project *Avantage Plus (AP)*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Vinh Le - QC
**Created:** 2026-11-02 · **Last updated:** 2026-11-18 (2026-11-18T21:04:23-05:00)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria, 3 comments and 4 attachments.
**Parent:** None
**Sprint / fix version:** None / None — run folder `no-sprint`
**Links:** None (0 linked issues)

> Faithful transcription of AP-2536 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket.

## Original requirement text

> A dealer can cancel an existing GAP/Creditor insurance contract of a quote by following the same process as to cancel an Extended warranty.

## Acceptance criteria (verbatim)

Taken from the ticket's Acceptance Criteria field (customfield_10150). The ticket stores the
Unicode replacement character `�` where a curly quote or apostrophe was typed; it is kept
as stored. The blocks are separated by horizontal rules in the ticket; the numbers AC 1–5
are added here for reference only. Each `[image: …]` line marks where an image is embedded
in the field.

**AC 1**
**GIVEN** a quote with an GAP or a creditor insurance protection
**WHEN** a the dealer clicks on the contract number (apply the same style from `CVE-180189` in the screenshot)
**THEN** it will redirect the user to the contract�s detail page (`/quote/{quoteId}/{type}/insurance`)
[image: image-20261102-195824.png]

**AC 2**
**GIVEN** the dealer visits `/quote/{quoteId}/permaplate-contract`
**WHEN** the page render
**THEN** the dealer see the following view
[image: image-20261102-202728.png]

**AC 3**
**GIVEN** the contract is not cancelled and the �Cancel� button is available
**WHEN** the dealer click on �Cancel�
**THEN** a confirmation modal is shown and ask the dealer to provide:
[TO COMPLETE]
[image: image-20261102-201102.png]

**AC 4**
**GIVEN** the dealer select a reason of cancellation
**WHEN** the dealer click on �Save�
THEN email is sent to [TO COMPLETE] to provided answers.
**THEN** saves the following information to `quote_financing_insurance_chubb` or `quote_financing_insurance_gap` if type is `gap` :
`cancelled_at`: The current timestamp
`cancel_reason`: The selected value from the model
`cancelled_by_id`: The current user id
**THEN** is shows a successful flash message.

**AC 5**
**GIVEN** an Esthetic contract is cancelled
**WHEN** the dealer is on the quote�s detail page
**THEN** it shows that the contract is cancelled (apply the same as the Extended Warranty)
[image: image-20261102-202310.png]

## Attachments

All four are embedded in the Acceptance Criteria field, uploaded by Nicolas-Eric Tain on
2026-11-02. They were downloaded at intake to the worker's scratch folder (not to the
repository) so the analysis could read them. What each shows is described below, without
interpretation.

| File | Read? |
|---|---|
| image-20261102-195824.png (under AC 1) | Yes — a "Summary of products" card: TESLA Model 3 2020; Extended warranty with the contract number "CVE-180188" in red with an external-link icon; Roadside Protection "Contract #2766"; Gap Insurance "AVPG000063"; Creditors insurance "AVP000168" (plain text, not links) with the GAP notice; Esthetic protection "Test 2 / Cost: CA$300.00$". An arrow on the Esthetic protection row with the note "Add contract number and add link to contract detail". Each product row has a download icon |
| image-20261102-202728.png (under AC 2) | Yes — a page headed "Esthetic protection contract", a red "Cancel" button at top right, one tab "Details", red buttons "Quote" and "Open PDF in new tab", and an embedded PDF viewer showing a warranty contract ("Contract - VEHICLE PROGRAM - en (7)", "# CONTRAT: CVE-180188") |
| image-20261102-201102.png (under AC 3) | Yes — a modal "Cancel contract" over the Esthetic protection contract page: label "Please provide a reason for cancellation*", a dropdown showing "Vehicle not delivered", and a red "Save" button. No other field and no close (×) icon visible |
| image-20261102-202310.png (under AC 5) | Yes — the same "Summary of products" card; the Extended warranty row expanded ("60m/0km", "CA$2,900.00", "CVE cat B BEV") with a "⊖ Cancelled" marker; an arrow at the Esthetic protection row with the note "Add contract status if cancelled"; a "Download all documents" button under Subtotal (Subtotal CA$89,008.65 in both images) |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| 2026-11-11 (21:44 -05:00) | Ken Nguyen | Asks Minh Lưu to work on this ticket next. |
| 2026-11-12 (10:09 -05:00) | Minh Lưu | Asks Ken Nguyen to confirm five points, with his defaults in brackets: (1) email recipient and content [same as Extended Warranty: contract-cancelled email to eric@garantieavantageplus.ca with a link to the contract page]; (2) the reason dropdown is the only modal field, same list as Extended Warranty [yes]; (3) create `/quote/{quoteId}/{type}/insurance` as a new page showing the contract PDF with a Cancel button like the Esthetic page, with {type} = chubb or gap [yes]; (4) no Chubb cancel endpoint — cancelling is internal only (save cancelled_at, cancel_reason, cancelled_by_id) without notifying Chubb [internal only]; (5) a contract can always be cancelled until already cancelled (no "paid" rule like Esthetic), and a cancelled contract is excluded from "Download all documents" [yes to both]. |
| 2026-11-12 (16:29 -05:00) | Ken Nguyen | "yes for Chubb, since there's no endpoint, we only send email to the Chubb admins to request cancellation. email should be supportprotect@pitcheranddoyle.com"; "Internally, our system will mark que contract as cancelled."; recipient supportprotect@pitcheranddoyle.com, cc ken@garantieavantageplus.ca; one bilingual email (French then English) with subject "Cancellation Request - {{CONTRACT NUMBER}}" giving account number [AccountNumber], certificate number [contractNumber], client name [CLIENT FIRST & LAST NAME], contract effective date [apiRequest.load.loanBegins], signed [User First/Last Name] / [Dealer Name]; ends "I can also confirm your other questions". |

Full text of the 2026-11-12 (16:29) comment by Ken Nguyen, as returned by the tracker
(`mailto:` duplicates removed):

> @Minh Lưu yes for Chubb, since there's no endpoint, we only send email to the Chubb admins to request cancellation. email should be supportprotect@pitcheranddoyle.com
>
> Internally, our system will mark que contract as cancelled.
>
> Recipient: supportprotect@pitcheranddoyle.com
>
> cc: ken@garantieavantageplus.ca
>
> Email template - ONE EMAIL THAT CONTAINS BOTH LANGUAGE:
>
> Emails subject: Cancellation Request - {{CONTRACT NUMBER}}
>
> Bonjour,
>
> Veuillez procéder à l'annulation du contrat suivant :
>
> Numéro de compte : [AccountNumber]
>
> Numéro de certificat : [contractNumber]
>
> Nom du client : [CLIENT FIRST & LAST NAME]
>
> Date d'entrée en vigueur du contrat : [apiRequest.load.loanBegins]
>
> Merci de confirmer le traitement de cette demande.
>
> Bonne journée,
>
> [User First/Last Name]
>
> [Dealer Name]
>
> --------
>
> Hello,
>
> Please process the cancellation of the following contract:
>
> Account number: [AccountNumber]
>
> Certificate number: [contractNumber]
>
> Client name: [CLIENT FIRST & LAST NAME]
>
> Contract effective date:  [apiRequest.load.loanBegins]
>
> Please confirm once the request has been processed.
>
> Thank you,
>
> [User First/Last Name]
>
> [Dealer Name]
>
> I can also confirm your other questions

> **Scope note — 2026-11-19 (stlc-ticket-pipeline intake).** Ken Nguyen is listed in the
> registry's `not_developers`, so under the analyst's Step 3b his comment does not count
> as an answer to a question (pending harness decision D1 in
> `qa-artifacts/7-reviews/_harness-audit-2026-11-15.md`). It is recorded here word for
> word so the analysis can cite it as context.
>
> **Test-data constraint — 2026-11-19.** Per the 2026-11-12 comment, saving a cancellation
> sends an email to an external Chubb support mailbox (supportprotect@pitcheranddoyle.com,
> cc ken@garantieavantageplus.ca). Dev is known to deliver real email (claims and
> compliance emails reached Yopmail inboxes — `qa-docs/claims.md`). Testing must never
> send a real email to a non-test address, so no cancellation may be saved on Dev until
> it is confirmed that the email cannot reach that mailbox.
>
> **Related tickets — 2026-11-19.** AP-2535 (Story, QC) "Cancelling a quote's Esthetic
> protection" carries the same four images and the same AC wording for the Esthetic
> product; AP-2543 (Story, QC) voids Roadside protection. The Chubb contract PDF returns
> HTTP 500 on Dev — bug AP-2539 (High, Backlog).
