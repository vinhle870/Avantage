# AP-2545 — Standardize the owner form when generating a contract

**Spec ID:** AP-2545
**Source:** Jira Story [AP-2545](https://garantieavantageplus.atlassian.net/browse/AP-2545) — Project *AP*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Vinh Le - QC
**Created:** 2026-11-04 · **Last updated:** 2026-11-18 (21:05 -05:00)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria (field `customfield_10150`, read with `--raw`), 0 comments and 1 attachment.
**Parent:** None
**Sprint / fix version:** none / none — run folder `no-sprint` (gate_mode reviewer)
**Linked issues:** none · **Development:** one pull request, state MERGED (last updated 2026-11-06)

> Faithful transcription of AP-2545 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket.

## Original requirement text

> Update the “Owner information” section when the dealer view when generating contract in order the standardize the “check out” process. The change affects all quote products:
>
> - Extended Warranty
> - Esthetic Protection
> - GAP
> - Creditor Insurance
> - Roadside Protection

## Acceptance criteria (verbatim)

> **GIVEN** a dealer is generating contract
> **WHEN** a dealer see the “check out” page
> **THEN** the “Owner information” card show the same input from `/quote/{quoteId}/client`. The `Indian status certificate`, `Drivers license`, and the 2 checkboxes are not shown.
>
> [image: image-20261104-210233.png]
>
> **WHEN** a dealer generates a contract and is succesfull.
> **THEN** it update the quote’s client information

## Attachments

| File | Read? |
|---|---|
| image-20261104-210233.png | Yes — embedded in the AC after the first THEN (uploaded by Nicolas-Eric Tain, 2026-11-04). A screenshot of the quote client edit form (a modal over a quote page, Test Dealer 2) showing Address2, City\*, Province\* ("Québec"), Postal code\*, Tel home\*, Tel work\*, Indian status certificate, Drivers license, the checkbox "I confirm that I have provided a copy of FORM L25, at the request of Les Produits Avantage Plus Inc., all in accordance with the requirements of the Act respecting the protection of personal information in the private sector.\*", the checkbox "Send a copy of the privacy policy to the client's email address", and a red "Save" button. The labels "Indian status certificate" and "Drivers license" and both checkbox lines are struck through in red. Copy: `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP-2545_attachment_image-20261104-210233.png` |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| — | — | No comments on the ticket (0 comments, read 2026-11-19). |
