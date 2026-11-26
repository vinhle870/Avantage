# AP-2544 — Standardize the vehicule section when generating a contract

**Spec ID:** AP-2544
**Source:** Jira Story [AP-2544](https://garantieavantageplus.atlassian.net/browse/AP-2544) — Project *AP*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Vinh Le - QC
**Created:** 2026-11-04 · **Last updated:** 2026-11-18 (21:05 -05:00)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria (field `customfield_10150`, read with `--raw`), 1 comment and 2 attachments.
**Parent:** None
**Sprint / fix version:** none / none — run folder `no-sprint` (gate_mode reviewer)
**Linked issues:** none · **Development:** one pull request, state MERGED (last updated 2026-11-06)

> Faithful transcription of AP-2544 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket.

## Original requirement text

> Update the “Vehicle information” section when the dealer view when generating contract in order the standardize the “check out” process. The change affects all quote products:
>
> - Extended Warranty
> - Esthetic Protection
> - GAP
> - Creditor Insurance
> - Roadside Protection

## Acceptance criteria (verbatim)

> **GIVEN** a dealer is generating contract
> **WHEN** a dealer see the “check out” page
> **THEN** the “Vehicle information” card is shown above the “Owner information”
>
> [image: image-20261104-194442.png]
>
> **THEN** the “Vehicule information” card is presented in a form view styled like the “Owner information” card. All inputs are read-only except for the VIN input. Display the input from the form in `/vehicle/{vehicleId}/edit` (**do not include** “Manufacturer warranty” section).
>
> [image: image-20261104-202105.png]
>
> **THEN** the form is prefilled with the quote’s vehicle information.
>
> **GIVEN** a dealer wants to add the vehicule “In service date”
> **WHEN** the page load
> **THEN** an date input is available in the Vehicle information card.
>
> **GIVEN** a dealer provide the VIN (required) and In service date (optional)
> **WHEN** the dealer clicks on “Generate contract”
> **THEN** it generates the contract as usual and saves the vin and service date in `vehicle`.
>
> ### Exceptions for Roadside protection product
>
> The roadside protection **requires** the VIN and the “In service date” when generating the contract. The `Purchase date` and `Delivery date` inputs are move to the “Product Summary”. When the contract is generated, save the `Purchase date` and `Delivery date` in `quote_vehicle`.

## Attachments

| File | Read? |
|---|---|
| image-20261104-194442.png | Yes — embedded in the AC after the first THEN. A screenshot of the "Extended Warranty Contract" page (Test Dealer 2) with "Owner information" in the left column and a "Vehicle identification" block (VIN, Mileage, Year, Make, Model, Delivery date, Cylinders, Engine size, Transmission, Condition, Diesel, Turbo, 4x4, FWD as label/value pairs) in the right column, boxed in black, with an arrow pointing from it to the top of the left column, above "Owner information". Copy: `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP-2544_attachment_image-20261104-194442.png` |
| image-20261104-202105.png | Yes — embedded in the AC after the second THEN. The lower part of the vehicle edit form (Designation "Particular", Turbo engine / 4x4 / All Wheel Drive checkboxes, then the "Manufacturer warranty" section with Full coverage and Powertrain coverage End date / Max mileage) with the whole "Manufacturer warranty" section crossed out in red. Copy: `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP-2544_attachment_image-20261104-202105.png` |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| 2026-11-05 | Ken Nguyen | Asks Nicolas-Eric Tain to review his comments in the pull request ("please review my comments in the pr"); the PR comments themselves are not in Jira. |
