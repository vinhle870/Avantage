# AP-2559 — Quote checkout: Update vehicle card UX

**Spec ID:** AP-2559
**Source:** Jira Story [AP-2559](https://garantieavantageplus.atlassian.net/browse/AP-2559) — Project *AP*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Vinh Le - QC
**Created:** 2026-11-09 (13:55 -0500) · **Last updated:** 2026-11-18 (21:06 -0500 — moved Deploy to staging → QC and assigned to Vinh Le - QC by Ken Nguyen)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria (field `customfield_10150`, read with `--raw`), 0 comments and 5 attachments.
**Parent:** None · **Links:** is cloned by AP-2560 (Quote checkout: Update client card UX, Story, QC) · **Sprint / fix version:** None

> Faithful transcription of AP-2559 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket.

## Original requirement text

> Update the Vehicle information card in the quote checkout page to clarify the checkout process for the dealer

## Acceptance criteria (verbatim)

Transcribed from `customfield_10150` (Jira rich text). Bold Given / When / Then keywords are
shown in bold; each embedded image is named where it sits.

> **Given** a dealer generates contract of a quote
> **When** the current quote is missing a value from the Vehicle Information
> **Then** the error message is shown in the the Vehicle card in the checkout page
>
> *[image: image-20261110-214916.png]*
>
> **When** a dealer submit with an invalid vehicle information in the checkout page
> **Then** the error message will be shown in the vehicle card
>
> *[image: image-20261110-153621.png]*
>
> **When** the vehicle errors are shown
> **Then** these errors only shown in the "Vehicle Information" card
>
> *[image: image-20261110-154437.png]*
>
> **Given** the vehicle errors are shown
> **When** the dealer edit the vehicle
> **Then** the modal shows a limited fields.
>
> *[image: image-20261110-161720.png]*
>
> **Given** the dealer submit the vehicle information
> **When** it saves the data
> **Then** it flashes a success message, re-validates the checkout form and show error messages.
>
> *[image: image-20261110-165802.png]*
>
> ### Additional fixes
>
> **Given** the dealer is checking-out a quote without a GAP/Creditor insurance
> **When** the checkout page is shown
> **Then** the “Financing information” card is not visible.

## Attachments

All five are the images embedded in the acceptance criteria, uploaded by Nicolas-Eric Tain
on 2026-11-10. Downloaded and viewed at intake (2026-11-19); kept in the worker's scratch
folder only. What each shows, described without interpretation:

| File | Read? | What it shows |
|---|---|---|
| image-20261110-214916.png | Yes | Full page "Checkout quote #217743" (dealer "Test Dealer 2"), "Back" top right. Left: card **"Vehicle"** with a red badge "1" and an "Edit" link, a pink box "• VIN: This value should not be blank.", then "TESLA Model 3 2020", "VIN:" (empty), "Mileage: 100km", "Designation:"; below it card **"Client"** with an "Add" link. Right: card **"Extended warranty"** with a red badge "10" and a pink box of 10 errors (Financing company, First name, Last name, Address, City, Province, Postal code, Email, Home phone, Work phone — "This value should not be blank."), then Program Term "CVE — CVE cat B", Program "CVE", Term "12m/0km", Start Date input 2026-11-10, End date 2027-11-10, Financing company select "Choose" with the inline error "This value should not be blank.", Sale Price CA$2,700.00, Cost CA$2,500.00, Commission CA$200.00. Under it a full-width red button "Generate Contract". No Financing card is shown |
| image-20261110-153621.png | Yes | Close-up of the "Vehicle" card: badge "1", "Edit", pink box "• VIN: This value should not be blank.", TESLA Model 3 2020, empty VIN, Mileage 100km, Designation empty |
| image-20261110-154437.png | Yes | Close-up of the "Extended warranty" card: badge "8", pink box of 8 errors (First name, Last name, Address, City, Postal code, Email, Home phone, Work phone), CVE cat B, Term 48m/0km, Start Date 2026-11-09, End date 2030-11-09, Financing company "AutoCapital Canada", Sale Price CA$2,900.00, Cost CA$2,800.00, Commission CA$100.00. No VIN error in this card |
| image-20261110-161720.png | Yes | Modal **"Edit vehicle"** with three inputs: "VIN*" (empty), "Price*" (25000.00), "Delivery date" (2026-11-09), and a red "Save" button; × close icon. Behind it a page ending "…7741" |
| image-20261110-165802.png | Yes | Page "Checkout quote #217741" with a green flash "Vehicle saved" (× close). "Vehicle" card now has no badge and no error box: TESLA Model 3 2020, "VIN: 5YJ3E1EA0LF734293", Mileage 100km. "Client" card with "Edit", text "Québec". A card **"Financing"** with "Edit" and "DYR Rates" buttons: "Financing 24 months", "AutoCapital Canada", Type Financing, Financed amount 20,000.00$, Residual 0.00$, Term 24, Interest rate 2.0000%, Payment amount 850.81$ Monthly. Right: "Extended warranty" card, badge "8", same 8 client-field errors |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| — | — | No comments on the ticket. |

## Ticket history (from the changelog, for context)

| Date (-0500) | Author | Change |
|---|---|---|
| 2026-11-09 13:55 | Nicolas-Eric Tain | Created as "Update Checkout UX"; Backlog → Selected for Development |
| 2026-11-09 13:56 | Nicolas-Eric Tain | Description set to "Update the checkout form to clarify the checkout process for the dealer" |
| 2026-11-09 15:24 | Nicolas-Eric Tain | Summary renamed "Update Checkout UX" → "Update Checkout Form UX" |
| 2026-11-10 09:22 | Nicolas-Eric Tain | Selected for Development → In Progress |
| 2026-11-10 11:49 | Nicolas-Eric Tain | Summary renamed → "Quote checkout: Update vehicle card info" → "Quote checkout: Update vehicle card UX" |
| 2026-11-10 12:09 | Nicolas-Eric Tain | Assigned to Ken Nguyen |
| 2026-11-10 12:11 | Nicolas-Eric Tain | Description replaced by the text above ("Update the Vehicle information card in the quote checkout page …") |
| 2026-11-10 11:48–16:51 | Nicolas-Eric Tain | The five attachments uploaded |
| 2026-11-11 21:24 | Ken Nguyen | In Progress → Deploy to staging |
| 2026-11-18 21:06 | Ken Nguyen | Deploy to staging → QC; assigned to Vinh Le - QC |

Development panel: one pull request MERGED (last updated 2026-11-11 21:24 -0500).
