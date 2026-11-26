# AP-2567 — Quote checkout : Add a step wizard

**Spec ID:** AP-2567
**Source:** Jira [AP-2567](https://garantieavantageplus.atlassian.net/browse/AP-2567) — Project *AP*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Vinh Le - QC
**Created:** 2026-11-16 · **Last updated:** 2026-11-18 (21:06 -0500)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria, 0 comments and 4 attachments.
**Parent:** None

> Faithful transcription of AP-2567 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket.

## Original requirement text

> Improve the dealer checkout experience by adding a step wizard components in order to clarify and simplify the checkout process.

## Acceptance criteria (verbatim)

Transcribed word for word from `customfield_10150` (read with `jira.sh issue view --raw`;
`--plain` hides it), including the ticket's own wording ("click on", "redirect to", "a step
wizard components"). Jira returns the quotation marks around Generate Contract and Save as
the replacement character U+FFFD (in the `--raw` output and in the REST changelog); they are
shown below as “ ”. Bold Given / When / Then markers and the four embedded images are kept
where they sit.

> **Given** the dealer has a product selected in a quote
> **When** the dealer clicks on “Generate Contract” on the details page
> **Then** the dealer will be redirected to the checkout summary page **(Step 4)**
>
> ### Step 1 - Vehicle
>
> **Given** the system renders the checkout vehicle page
> **When** the dealer fills the vehicle form and click on “Save”
> **Then** the system saves the validated information and redirect to the summary page **(Step 4)**
>
> ### Step 2 - Client
>
> **Given** the system renders the checkout client page
> **When** the dealer fills the client form and click on “Save”
> **Then** the system saves the validated information and redirect to the summary page **(Step 4)**
>
> ### Step 3 - Products
>
> **Given** the system renders the checkout products page
> **When** the dealer fills the products form and click on “Save”
> **Then** the system saves the validated information and redirect to the summary page **(Step 4)**
>
> ### Step 4 - Summary
>
> **Given** the system renders the summary page
> **When** the system finds an invalid vehicle information required for the contract generation
> **Then** the dealer will be redirected to the Vehicle checkout page **(Step 1)**
>
> *[image: image-20261117-151603.png]*
>
> **When** the system finds an invalid client information required for the contract generation
> **Then** the dealer will be redirected to the Client checkout page **(Step 2)**
>
> *[image: image-20261117-152105.png]*
>
> **When** the system finds an invalid product information required for the contract generation
> **Then** the dealer will be redirected to the Products checkout page **(Step 3)**
>
> *[image: image-20261117-152841.png]*
>
> **When** no error is found
> **Then** dealer sees the summary page and can “Generate Contract”
>
> *[image: image-20261117-153040.png]*

## Attachments

All four are embedded in the acceptance-criteria field; uploaded by Nicolas-Eric Tain on
2026-11-17. Each was downloaded to the worker's scratch folder and viewed. The description
column states only what is visible in the image.

| File | Read? |
|---|---|
| image-20261117-151603.png | Yes — viewed. "Checkout quote #217752" (Test Dealer 2). A 4-step indicator across the top: 1 Vehicle (current, green), 2 Client, 3 Products, 4 Summary. Left card "Vehicle": VIN* with a red "ERROR This value should not be blank." above an input that holds "5YJ3E1EA0LF734293", Delivery date "2026-11-17", red "Save" button. Right card "Summary of products": TESLA Model 3 2020 (CA$0.00, Delivery date Nov 17, 2026), Extended warranty CA$2,975.00, Esthetic protection CA$300.00, Roadside Protection CA$1,475.00, Gap Insurance CA$3,016.00, Creditors insurance CA$2,557.11, Subtotal CA$10,323.11. "Back" link top right. |
| image-20261117-152105.png | Yes — viewed. Same quote. Step indicator: 1 Vehicle ticked, 2 Client current. Left card "Client": Email*, First name*, Last name*, Address*, City*, Postal code*, Home phone*, Work phone* each with "ERROR This value should not be blank." and an empty input; Company, Distributor name, Address 2, Indian status certificate, Drivers license (no asterisk); Province* select "Québec"; "Save" button. Same "Summary of products" card on the right. |
| image-20261117-152841.png | Yes — viewed. Same quote. Step indicator: 1 Vehicle and 2 Client ticked, 3 Products current. Left column: "Extended warranty" card (Program AVEX — AVEX, Term 12m/20000km, Sale Price CA$2,975.00, pencil icon), "Esthetic protection" card (Program test, Total CA$300.00, pencil icon), "Roadside Protection" card with a red badge "2", a pink box "Stock number: This value should not be blank." / "In service date: This value should not be blank.", then Road Side Protection Option, Sale Price, Delivery date, Purchase date, Policy Sale price*, Purchase type* (FINANCE), Financed amount, Interest rate (cut off at the bottom). Same "Summary of products" card on the right. |
| image-20261117-153040.png | Yes — viewed. Same quote. Step indicator: all four steps ticked/green, 4 Summary current. Left column: "Vehicle" card (TESLA Model 3 2020, VIN 5YJ3E1EA0LF734293, Mileage 130000km, Designation empty, pencil icon), "Client" card (Nicolas-Eric Tain, address in Gatineau Québec J8Y 3C4, email, two phone numbers, pencil icon), "Financing" card (Banque Royal - Financing (36 months), Type Financing, Financed amount 30,000.00$, Residual 0.00$, Term 36, Interest rate 3.0000%, Payment amount 872.44$ Monthly). Right: "Summary of products" card and below it a full-width red "Generate Contract" button. |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| — | — | No comments on the ticket (0). |

## Ticket history (from the Jira changelog, for context)

| Date (-0500) | Author | Change |
|---|---|---|
| 2026-11-16 11:48 | Nicolas-Eric Tain | Created (summary "Checkout validation"); Backlog → Selected for Development |
| 2026-11-17 09:48 | Nicolas-Eric Tain | Summary renamed "Checkout validation" → "Quote checkout : Add a step wizard" |
| 2026-11-17 09:50 | Nicolas-Eric Tain | Description set (text above) |
| 2026-11-17 10:12 | Nicolas-Eric Tain | Acceptance criteria written (same text as above, without images; the last block began "*Then* no error is found") |
| 2026-11-17 10:30 | Nicolas-Eric Tain | Four images uploaded and embedded in the acceptance criteria |
| 2026-11-17 10:34 | Nicolas-Eric Tain | Selected for Development → In Progress |
| 2026-11-17 10:36 | Nicolas-Eric Tain | Acceptance criteria edited: "*Then* no error is found" corrected to "*When* no error is found" (final text above) |
| 2026-11-17 13:12 | Nicolas-Eric Tain | Assigned to Ken Nguyen |
| 2026-11-17 16:01 | Ken Nguyen | In Progress → Deploy to staging (one pull request MERGED 2026-11-17 16:01, per the development field) |
| 2026-11-18 21:06 | Ken Nguyen | Deploy to staging → QC; assigned to Vinh Le - QC |

No parent, no linked issues, no sprint, no fix version, no labels, no components.
