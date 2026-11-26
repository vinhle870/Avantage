# AP-2562 — Quote checkout : Process update

**Spec ID:** AP-2562
**Source:** Jira [AP-2562](https://garantieavantageplus.atlassian.net/browse/AP-2562) — Project *AP*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Vinh Le - QC
**Created:** 2026-11-12 · **Last updated:** 2026-11-18 (21:06 -0500, i.e. 2026-11-19T02:06Z)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria (field `customfield_10150`, read with `--raw` and REST v2), 0 comments and 4 attachments (all four viewed — they are the images embedded in the acceptance criteria).
**Parent:** None. No issue links, no sprint, no fix version, no labels, no components.

> Faithful transcription of AP-2562 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket.

## Original requirement text

> Clarify the dealer checkout experience

## Acceptance criteria (verbatim)

> Transcription note: Jira returns the quotation marks around Generate contract as the
> replacement character U+FFFD (both through the CLI `--raw` output and the REST v2 API); they
> are shown below as “ ”. Bold Given / When / Then markers are kept.

**Given** a dealer checks out a quote without a VIN and a client
**When** the dealer clicks on “Generate contract”
**Then** the checkout page shows the dealer what needs to be completed

*Image: `image-20261113-022346.png`*

**Given** the dealer adds a VIN the vehicle
**When** the dealer saves the vehicle
**Then** a flash message confirms the update and the form will be hidden.

*Image: `image-20261113-022712.png`*

**Given** the dealer fills the clients information
**When** the dealer saves the client information
**Then** a flash message confirms the update and the form will be hidden.

*Image: `image-20261113-023636.png`*

**Given** the dealer validates all the fields
**When** the dealer clicks on “Generate contract”
**Then** it will create the contracts and redirects to the quote detail

*Image: `image-20261113-023457.png`*

## Attachments

| File | Read? |
|---|---|
| image-20261113-022346.png (AC block 1) | Yes — viewed. Page "Checkout quote #217747" (dealer "Test Dealer 2"). Left column: card "Vehicle" with a red badge "1", a pencil icon, a red box "VIN: This value should not be blank.", the summary "TESLA Model 3 2020 / VIN: / Mileage: 100km / Designation:", and an open form inside the card: "VIN*" (empty, "ERROR This value should not be blank."), "Delivery date" 2026-11-12, red "Save" button. Card "Client" with a red badge "8", a pencil icon, a red box listing First name, Last name, Address, City, Postal code, Email, Home phone, Work phone — each "This value should not be blank.", the text "Québec", and an open form inside the card (Email*, First name*, Last name*, Company …, each required one with "ERROR This value should not be blank."). Right column: cards "Extended warranty" (Program Term AVLX — AVLXM, Term 12m/0km, Start Date, End date, Financing company "Automobile S. Lambert", Sale Price CA$2,000.00), "Esthetic protection" (Program Term test 2, Selected protection products "TEst", Total CA$200.00) and "Roadside Protection" with a red badge "2" and a red box starting "Stock number: This value should not be blank." (cut off) |
| image-20261113-022712.png (AC block 2) | Yes — viewed. Green flash "Vehicle saved" (with a close ×) above the heading "Checkout quote #217747". The Vehicle card now shows only the summary "TESLA Model 3 2020 / VIN: 5YJ3E1EA0LF734293 / Mileage: 100km / Designation:" and the pencil icon — no badge, no error box, no form |
| image-20261113-023636.png (AC block 3) | Yes — viewed. Green flash "Client saved" above "Checkout quote #217746" (a different quote from the other images). Vehicle card: summary only ("VIN: 123456"). Client card: summary only (name "Nicolas-Eric Tain", the rest pixelated), pencil icon, no badge, no form. Extended warranty card: red badge "1", red box "Financing company: This value should not be blank.", Term 48m/0km, Financing company select "Choose" with "ERROR This value should not be blank." |
| image-20261113-023457.png (AC block 4) | Yes — viewed. Green flash "The contracts have been generated successfully" above the quote details heading "#217747 - Nicolas-Eric Tain 5YJ3E1EA0LF734293" with "Back", "Send compliance documents" and "Archive" buttons; Vehicle card ("Edit" link) and "Summary of products" listing TESLA Model 3 2020 (CA$30,000.00, Delivery date Nov 12, 2026) and "Extended warranty" (CA$2,000.00, contract link "AVLXM-180204", a download icon) |

Removed during editing (history only, no longer attached): `image-20261113-022933.png` (first image for AC block 3, replaced 2026-11-12 21:36 -0500) and `image-20261113-023412.png` (an image between "Given the dealer validates all the fields" and "When …" of AC block 4, removed 2026-11-12 21:38 -0500).

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| — | — | No comments on the ticket (0). |

## Ticket history (from the Jira changelog, for context)

| Date (-0500) | Who | Change |
|---|---|---|
| 2026-11-12 14:43 | Nicolas-Eric Tain | Created (summary "Quote checkout"); Backlog → Selected for Development |
| 2026-11-12 21:14 / 21:19 | Nicolas-Eric Tain | Summary → "Quote checkout : Update " → "Quote checkout : Process update " |
| 2026-11-12 21:20 | Nicolas-Eric Tain | Description set |
| 2026-11-12 21:30 – 21:38 | Nicolas-Eric Tain | Acceptance criteria written and edited four times (final text above) |
| 2026-11-13 09:43 / 09:47 | Nicolas-Eric Tain | Selected for Development → In Progress; assigned to Ken Nguyen |
| 2026-11-13 13:57 | Ken Nguyen | In Progress → Deploy to staging (one pull request MERGED, deployment "develop" DEPLOYED 2026-11-13 19:01Z per the development field) |
| 2026-11-18 21:06 | Ken Nguyen | Deploy to staging → QC; assigned to Vinh Le - QC |
