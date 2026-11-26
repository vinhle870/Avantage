# AP-2560 — Quote checkout: Update client card UX

**Spec ID:** AP-2560
**Source:** Jira Story [AP-2560](https://garantieavantageplus.atlassian.net/browse/AP-2560) — Project *AP*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Vinh Le - QC
**Created:** 2026-11-10 (12:09 -0500) · **Last updated:** 2026-11-18 (21:04 -0500 — moved Deploy to staging → QC and assigned to Vinh Le - QC by Ken Nguyen)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria (field `customfield_10150`, read with `--raw`), 0 comments and 5 attachments.
**Parent:** None · **Links:** clones AP-2559 "Quote checkout: Update vehicle card UX" (Story, QC) · **Sprint / fix version:** None

> Faithful transcription of AP-2560 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket.

## Original requirement text

> Update the Client information card in the quote checkout page to clarify the checkout process for the dealer

## Acceptance criteria (verbatim)

Transcribed word for word from `customfield_10150`, including the ticket's own wording
("the the Client card", "a dealer \"Generate contract\" in …", "a limited fields"). The five
images are embedded in the field at the places shown.

> **Given** a dealer generates contract of a quote
> **When** the current quote is missing a value from the Client Information
> **Then** the error message is shown in the the Client card in the checkout page
>
> [image `image-20261112-155824.png`]
>
> **Given** a dealer "Generate contract" in the quote’s checkout page
> **When** a dealer submit without a valid client information
> **Then** the error message will be shown in the client card
>
> [image `image-20261112-155854.png`]
>
> **When** the client errors are shown
> **Then** these errors only shown in the "Client" card
>
> [image `image-20261112-155923.png`]
>
> **Given** the client errors are shown
> **When** the dealer edit the client
> **Then** the modal shows a limited fields.
>
> [image `image-20261112-155957.png`]
>
> **Given** the dealer submit the client information
> **When** it saves the data
> **Then** it flashes a success message, re-validates the checkout form and show error messages.
>
> [image `image-20261112-160057.png`]

## Attachments

All five were downloaded at intake and viewed (scratch copies only; none is stored in the repository).

| File | Read? |
|---|---|
| image-20261112-155824.png | Yes — "Checkout quote #217743": Vehicle card (badge 1, "VIN: This value should not be blank."), Client card (badge 9, header action "Add", red box listing First name, Last name, Address, City, Province, Postal code, Email, Home phone, Work phone — each "This value should not be blank."), Extended warranty card (badge 1, Financing company error), "Generate Contract" button |
| image-20261112-155854.png | Yes — the Client card alone, same nine errors, badge 9, "Add" |
| image-20261112-155923.png | Yes — the Extended warranty card alone: its own error "Financing company: This value should not be blank."; no client error in it |
| image-20261112-155957.png | Yes — modal "Edit client": Email*, First name*, Last name*, Company, Distributor name, Address*, Address 2, City*, Province* (Choose), Postal code*, Home phone*, Work phone*, Indian status certificate, Drivers license, Save. No checkboxes |
| image-20261112-160057.png | Yes — flash "Client saved"; Client card now shows the client (name, address, email, phone), header action "Edit", no badge, no errors; Vehicle and Extended warranty cards still show their errors |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| — | — | No comments on the ticket. |

> **Clone check — 2026-11-19 (pipeline intake).** AP-2560 was cloned from AP-2559 (vehicle
> card) on 2026-11-10. Every sentence of the description and the acceptance criteria now
> names the client ("Client information card", "Client Information", "Client card",
> "client information", "client errors", "edit the client"), and all five images were
> replaced on 2026-11-12 with client-card images. AP-2559's extra "Additional fixes" block
> (Financing information card) is not in AP-2560. No text copied from AP-2559 still names
> the vehicle card.
